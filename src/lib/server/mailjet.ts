import type { EmailProvider, EnquiryEmail } from './email';

const MAILJET_SEND_URL = 'https://api.mailjet.com/v3.1/send';
const REQUEST_TIMEOUT_MS = 8_000;
const MAX_ATTEMPTS = 2;

/** Splits "Irman Luxury Hotel <stay@example.com>" into its name and address. */
export function parseSender(from: string): { Email: string; Name?: string } {
  const match = /^(.*?)\s*<([^<>]+)>\s*$/.exec(from.trim());
  if (!match) {
    return { Email: from.trim() };
  }

  const name = match[1].trim();
  return { Email: match[2].trim(), ...(name ? { Name: name } : {}) };
}

interface MailjetSendResponse {
  Messages?: { Status?: string }[];
}

export const mailjetProvider: EmailProvider = {
  name: 'mailjet',

  isConfigured: () => Boolean(process.env.MAILJET_API_KEY?.trim() && process.env.MAILJET_SECRET_KEY?.trim()),

  /**
   * Mailjet has no idempotency key, so a request that fails without a
   * response is never repeated: it might already have been accepted, and
   * repeating it could deliver the enquiry twice. Only a clear server error
   * is retried, since the message was not accepted in that case.
   */
  async send(email: EnquiryEmail) {
    const apiKey = process.env.MAILJET_API_KEY?.trim();
    const secretKey = process.env.MAILJET_SECRET_KEY?.trim();
    if (!apiKey || !secretKey) return false;

    const sender = parseSender(process.env.MAILJET_FROM_EMAIL?.trim() || email.from);

    // One message per recipient, so no recipient can see the others.
    const messages = email.to.map((address) => ({
      From: sender,
      To: [{ Email: address }],
      ReplyTo: { Email: email.replyTo },
      Subject: email.subject,
      TextPart: email.text,
      HTMLPart: email.html,
      CustomID: crypto.randomUUID(),
    }));

    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      let response: Response;

      try {
        response = await fetch(MAILJET_SEND_URL, {
          method: 'POST',
          headers: {
            Authorization: `Basic ${Buffer.from(`${apiKey}:${secretKey}`).toString('base64')}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ Messages: messages }),
          signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
          cache: 'no-store',
        });
      } catch (error) {
        console.error('Mailjet enquiry email request failed; not retried because it may have been accepted', error);
        return false;
      }

      if (response.ok) {
        const result = (await response.json().catch(() => null)) as MailjetSendResponse | null;
        const failed = result?.Messages?.filter((message) => message.Status !== 'success').length ?? 0;

        if (failed === 0) {
          return true;
        }

        console.error('Mailjet did not accept the enquiry for every recipient', result);
        return false;
      }

      const details = await response.text();
      console.error(`Mailjet rejected the enquiry email (attempt ${attempt})`, response.status, details.slice(0, 500));

      if (response.status < 500) {
        return false;
      }
    }

    return false;
  },
};
