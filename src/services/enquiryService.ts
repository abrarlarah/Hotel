export interface EnquiryFormData {
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  message: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryFormData, string>>;

export type EnquirySubmissionResult =
  | { status: 'sent' }
  | { status: 'not_configured'; formattedSummary: string }
  | { status: 'error'; code: string; message: string };

export type EnquiryErrorCode =
  | 'INVALID_SUBMISSION'
  | 'SPAM_PROTECTION_FAILED'
  | 'RATE_LIMITED'
  | 'EMAIL_NOT_CONFIGURED'
  | 'EMAIL_PROVIDER_FAILED'
  | 'INTERNAL_ERROR';

/** Error body returned by the enquiry API. */
export interface EnquiryApiError {
  code: EnquiryErrorCode;
  error: string;
}

/** Server endpoint that receives enquiries (app/api/enquiry/route.ts). */
const ENQUIRY_ENDPOINT = '/api/enquiry';

/**
 * One switch for the captcha, read by both the browser and the server.
 *
 * Set NEXT_PUBLIC_TURNSTILE_ENABLED=false to switch the captcha off completely,
 * for example to test on a hostname the Turnstile widget does not cover yet.
 * Leave it unset to keep the captcha on whenever both keys are configured.
 */
export function isTurnstileDisabled(): boolean {
  return /^(false|0|off|no)$/i.test(process.env.NEXT_PUBLIC_TURNSTILE_ENABLED ?? '');
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const MAX_GUESTS = 48;

/**
 * Accepts "YYYY-MM-DD" only when it is a real calendar date, so impossible
 * values such as 2026-02-31 or 2026-13-01 are rejected on the server too.
 */
export function isIsoDate(value: string): boolean {
  if (!ISO_DATE_REGEX.test(value)) return false;

  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

/**
 * Runs in the browser for inline field errors and again on the server as the
 * authoritative check, so the rules live in exactly one place.
 */
export function validateEnquiryForm(data: EnquiryFormData): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  if (!data.phone.trim() || !PHONE_REGEX.test(data.phone.trim())) {
    errors.phone = 'Please enter a valid contact phone number.';
  }

  if (!data.email.trim() || !EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!isIsoDate(data.checkIn)) {
    errors.checkIn = 'Please select a check-in date.';
  }

  if (!isIsoDate(data.checkOut)) {
    errors.checkOut = 'Please select a check-out date.';
  } else if (isIsoDate(data.checkIn) && data.checkOut <= data.checkIn) {
    errors.checkOut = 'Check-out date must be after check-in date.';
  }

  const guestCount = Number(data.guests);
  if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > MAX_GUESTS) {
    errors.guests = `Please specify the number of guests (1 to ${MAX_GUESTS}).`;
  }

  if (!data.message.trim() || data.message.trim().length < 5) {
    errors.message = 'Please share a brief note about your stay enquiry.';
  }

  return errors;
}

export function formatEnquirySummary(data: EnquiryFormData): string {
  return [
    'Stay Enquiry — Irman Luxury Hotel',
    `Guest Name: ${data.name.trim()}`,
    `Phone: ${data.phone.trim()}`,
    `Email: ${data.email.trim()}`,
    `Check-in: ${data.checkIn}`,
    `Check-out: ${data.checkOut}`,
    `Number of Guests: ${data.guests}`,
    `Message: ${data.message.trim()}`,
  ].join('\n');
}

export interface SubmitEnquiryOptions {
  /** Cloudflare Turnstile token. Empty when spam protection is not configured. */
  turnstileToken?: string;
  /** Honeypot value. Anything other than an empty string marks the sender as a bot. */
  website?: string;
}

const GENERIC_FAILURE_MESSAGE =
  'We could not send your enquiry right now. Please call 0194-3518887 directly.';

/**
 * Posts the enquiry to the server, which verifies it and emails the hotel.
 * Never reports success unless the server confirmed the email was accepted.
 */
export async function submitEnquiry(
  data: EnquiryFormData,
  { turnstileToken = '', website = '' }: SubmitEnquiryOptions = {}
): Promise<EnquirySubmissionResult> {
  try {
    const response = await fetch(ENQUIRY_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ ...data, website, turnstileToken }),
      // AbortSignal.timeout is absent on older Safari, where the browser default applies.
      signal: typeof AbortSignal.timeout === 'function' ? AbortSignal.timeout(20_000) : undefined,
    });

    const result = (await response.json().catch(() => null)) as Partial<EnquiryApiError> | null;

    if (response.ok) {
      return { status: 'sent' };
    }

    if (result?.code === 'EMAIL_NOT_CONFIGURED') {
      return {
        status: 'not_configured',
        formattedSummary: formatEnquirySummary(data),
      };
    }

    return {
      status: 'error',
      code: result?.code ?? 'SUBMISSION_FAILED',
      message: result?.error || GENERIC_FAILURE_MESSAGE,
    };
  } catch {
    return {
      status: 'error',
      code: 'NETWORK_ERROR',
      message: 'Network error while submitting your enquiry. Please call 0194-3518887 directly.',
    };
  }
}
