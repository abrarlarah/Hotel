import { HOTEL_INFO } from '@/data/hotelData';
import {
  validateEnquiryForm,
  type EnquiryApiError,
  type EnquiryErrorCode,
  type EnquiryErrors,
  type EnquiryFormData,
} from '@/services/enquiryService';
import { sendEnquiryEmail } from './email';
import { checkEnquiryRateLimit } from './rateLimit';
import { verifyTurnstileToken } from './turnstile';

/** Generous for a valid enquiry, yet small enough to stop oversized payloads early. */
const MAX_BODY_BYTES = 16 * 1024;

interface NormalizedEnquiry extends EnquiryFormData {
  /** Honeypot field. Any value means the sender is a bot. */
  website: string;
  turnstileToken: string;
}

/** Longest accepted value per field. Anything longer is truncated. */
const FIELD_LIMITS = {
  name: 120,
  phone: 32,
  email: 180,
  checkIn: 10,
  checkOut: 10,
  guests: 3,
  message: 2000,
  website: 200,
  turnstileToken: 4096,
} as const satisfies Record<keyof NormalizedEnquiry, number>;

const CALL_US = `Please call ${HOTEL_INFO.telephoneDisplay} directly.`;

const RATE_LIMIT_MESSAGES: Record<'global' | 'ip', string> = {
  global: `We are receiving a high volume of enquiries right now. Please try again later, or ${CALL_US}`,
  ip: `Too many enquiries have been sent from this connection. Please wait a few minutes and try again, or ${CALL_US}`,
};

/** Non-strings become empty, which then fails validation with a clear message. */
function clean(value: unknown, maxLength: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

export function normalizeEnquiry(raw: Record<string, unknown>): NormalizedEnquiry {
  return {
    name: clean(raw.name, FIELD_LIMITS.name).replace(/[\r\n\t]+/g, ' '),
    phone: clean(raw.phone, FIELD_LIMITS.phone),
    email: clean(raw.email, FIELD_LIMITS.email),
    checkIn: clean(raw.checkIn, FIELD_LIMITS.checkIn),
    checkOut: clean(raw.checkOut, FIELD_LIMITS.checkOut),
    guests: clean(raw.guests, FIELD_LIMITS.guests),
    message: clean(raw.message, FIELD_LIMITS.message),
    website: clean(raw.website, FIELD_LIMITS.website),
    turnstileToken: clean(raw.turnstileToken, FIELD_LIMITS.turnstileToken),
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function firstError(errors: EnquiryErrors): string | undefined {
  const firstField = Object.keys(errors)[0] as keyof EnquiryErrors | undefined;
  return firstField ? errors[firstField] : undefined;
}

/**
 * Real client IP as set by the hosting platform. Vercel overwrites the header
 * with the true address; platforms that append instead put the true client
 * last, so a caller cannot dodge the limit by sending their own list.
 */
export function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get('x-forwarded-for');
  const lastForwarded = forwardedFor
    ?.split(',')
    .map((entry) => entry.trim())
    .filter(Boolean)
    .pop();

  const ip = (lastForwarded ?? request.headers.get('x-real-ip') ?? '')
    .replace(/[^a-zA-Z0-9.:]/g, '')
    .slice(0, 64);

  return ip || 'unknown';
}

function jsonResponse(status: number, body: unknown, headers?: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...headers,
    },
  });
}

function errorResponse(
  status: number,
  code: EnquiryErrorCode,
  error: string,
  headers?: Record<string, string>
): Response {
  const body: EnquiryApiError = { code, error };
  return jsonResponse(status, body, headers);
}

/** Built per request: a Response body can only be read once, so never share one. */
function okResponse(): Response {
  return jsonResponse(200, { ok: true });
}

/**
 * Handles a stay enquiry, in order of cost:
 *   request shape → honeypot → field validation → Turnstile → rate limit → email.
 *
 * Cheap checks run first so bad traffic is turned away before it can reach
 * Cloudflare, Redis or Resend.
 */
export async function handleEnquirySubmission(request: Request): Promise<Response> {
  try {
    const contentType = request.headers.get('content-type') ?? '';
    if (!contentType.toLowerCase().startsWith('application/json')) {
      return errorResponse(415, 'INVALID_SUBMISSION', 'Unsupported request format.');
    }

    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_BYTES) {
      return errorResponse(413, 'INVALID_SUBMISSION', 'Your enquiry is too large to send.');
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(rawBody);
    } catch {
      return errorResponse(400, 'INVALID_SUBMISSION', 'Malformed request.');
    }

    if (!isRecord(parsed)) {
      return errorResponse(400, 'INVALID_SUBMISSION', 'Malformed request.');
    }

    const enquiry = normalizeEnquiry(parsed);

    // Honeypot: give bots the same success response a real submission gets,
    // so they learn nothing and send nothing.
    if (enquiry.website) {
      return okResponse();
    }

    const validationError = firstError(validateEnquiryForm(enquiry));
    if (validationError) {
      return errorResponse(400, 'INVALID_SUBMISSION', validationError);
    }

    const clientIp = getClientIp(request);

    const turnstile = await verifyTurnstileToken(enquiry.turnstileToken, clientIp);
    if (!turnstile.ok) {
      console.warn(`Enquiry rejected by Turnstile (${turnstile.reason})`);
      return errorResponse(
        403,
        'SPAM_PROTECTION_FAILED',
        'We could not confirm you are not a robot. Please refresh the page and try again.'
      );
    }

    // Runs after Turnstile so bots that fail the challenge never use up the
    // quota that real guests depend on.
    const rateLimit = await checkEnquiryRateLimit(clientIp);
    if (!rateLimit.allowed) {
      const scope = rateLimit.scope ?? 'ip';
      console.warn(`Enquiry rate limit exceeded (${scope}) for ${clientIp}`);
      return errorResponse(429, 'RATE_LIMITED', RATE_LIMIT_MESSAGES[scope], {
        'Retry-After': String(rateLimit.retryAfterSeconds),
      });
    }

    const email = await sendEnquiryEmail(enquiry);
    if (!email.ok) {
      return email.code === 'EMAIL_NOT_CONFIGURED'
        ? errorResponse(500, email.code, `Online submission is not available right now. ${CALL_US}`)
        : errorResponse(502, email.code, `We could not deliver your enquiry. ${CALL_US}`);
    }

    return okResponse();
  } catch (error) {
    console.error('Unhandled enquiry submission error', error);
    return errorResponse(500, 'INTERNAL_ERROR', `Something went wrong while sending your enquiry. ${CALL_US}`);
  }
}
