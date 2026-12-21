import type { EmailProvider, EnquiryEmail } from './email';

const RESEND_EMAILS_URL = 'https://api.resend.com/emails';
const REQUEST_TIMEOUT_MS = 8_000;
const MAX_ATTEMPTS = 2;

export const resendProvider: EmailProvider = {
  name: 'resend',

  isConfigured: () => Boolean(process.env.RESEND_API_KEY?.trim()),

  /**
   * A network error or a 5xx from Resend is retried once with the same
   * idempotency key, so a hiccup does not lose a genuine enquiry and a retry
   * can never send it twice. A 4xx (bad key, unverified sender, refused
   * recipient) would fail again, so it returns false at once and lets the
   * backup provider take over.
   */
  async send(email: EnquiryEmail) {
    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!apiKey) return false;

    const idempotencyKey = crypto.randomUUID();

    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      try {
        const response = await fetch(RESEND_EMAILS_URL, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
            'Idempotency-Key': idempotencyKey,
          },
          body: JSON.stringify({
            from: email.from,
            to: email.to,
            reply_to: email.replyTo,
            subject: email.subject,
            text: email.text,
            html: email.html,
          }),
          signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
          cache: 'no-store',
        });

        if (response.ok) {
          return true;
        }

        const details = await response.text();
        console.error(`Resend rejected the enquiry email (attempt ${attempt})`, response.status, details);

        if (response.status < 500) {
          return false;
        }
      } catch (error) {
        console.error(`Resend enquiry email request failed (attempt ${attempt})`, error);
      }
    }

    return false;
  },
};
