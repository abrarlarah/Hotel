import { isTurnstileDisabled } from '@/services/enquiryService';

const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const MAX_TOKEN_LENGTH = 4096;

export interface TurnstileVerification {
  ok: boolean;
  /** Why the check failed or was skipped. */
  reason: 'passed' | 'disabled' | 'not_configured' | 'missing_token' | 'rejected' | 'unavailable';
}

interface SiteverifyResponse {
  success?: boolean;
  'error-codes'?: string[];
}

/**
 * Verifies the Cloudflare Turnstile token from the form with Cloudflare.
 *
 * Optional, matching the NxaCraft website: when TURNSTILE_SECRET_KEY is not set
 * the check is skipped and the form relies on rate limiting and the honeypot.
 * NEXT_PUBLIC_TURNSTILE_ENABLED=false switches the whole captcha off, on both
 * the browser and the server. Once the key is set and the captcha is on, a
 * missing or invalid token is always rejected, including when Cloudflare cannot
 * be reached, so an outage cannot open the form to bots.
 */
export async function verifyTurnstileToken(token: string, clientIp: string): Promise<TurnstileVerification> {
  if (isTurnstileDisabled()) {
    return { ok: true, reason: 'disabled' };
  }

  const secretKey = process.env.TURNSTILE_SECRET_KEY?.trim();

  if (!secretKey) {
    return { ok: true, reason: 'not_configured' };
  }

  if (!token || token.length > MAX_TOKEN_LENGTH) {
    return { ok: false, reason: 'missing_token' };
  }

  const body = new URLSearchParams({ secret: secretKey, response: token });
  if (clientIp !== 'unknown') {
    body.set('remoteip', clientIp);
  }

  try {
    const response = await fetch(SITEVERIFY_URL, {
      method: 'POST',
      body,
      signal: AbortSignal.timeout(8000),
      cache: 'no-store',
    });

    if (!response.ok) {
      console.error('Turnstile siteverify responded', response.status);
      return { ok: false, reason: 'unavailable' };
    }

    const result = (await response.json()) as SiteverifyResponse;
    if (result.success === true) {
      return { ok: true, reason: 'passed' };
    }

    console.warn('Turnstile rejected a submission', result['error-codes'] ?? []);
    return { ok: false, reason: 'rejected' };
  } catch (error) {
    console.error('Turnstile siteverify request failed', error);
    return { ok: false, reason: 'unavailable' };
  }
}
