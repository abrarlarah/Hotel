import { HOTEL_INFO } from '@/data/hotelData';
import type { EnquiryFormData } from '@/services/enquiryService';
import { mailjetProvider } from './mailjet';
import { resendProvider } from './resend';

export type EmailProviderName = 'resend' | 'mailjet';

/** A composed enquiry email, in provider-neutral form. */
export interface EnquiryEmail {
  /** Display name and address, e.g. "Irman Luxury Hotel <stay@example.com>". */
  from: string;
  to: string[];
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}

export interface EmailProvider {
  name: EmailProviderName;
  /** True when the credentials this provider needs are present. */
  isConfigured(): boolean;
  /** Resolves to true only when the provider accepted the email for delivery. */
  send(email: EnquiryEmail): Promise<boolean>;
}

export type SendEnquiryEmailResult =
  | { ok: true; provider: EmailProviderName }
  | { ok: false; code: 'EMAIL_NOT_CONFIGURED' | 'EMAIL_PROVIDER_FAILED' };

const DEFAULT_FROM = 'Irman Luxury Hotel <onboarding@resend.dev>';

/** Tried in order: the first configured provider is the primary, the rest are backups. */
const PROVIDERS: EmailProvider[] = [resendProvider, mailjetProvider];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * "2026-12-20" becomes "Sat, 20 Dec 2026". Formatted by hand in UTC so the
 * result is the same on every server regardless of locale or ICU version.
 */
function formatDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return `${WEEKDAYS[date.getUTCDay()]}, ${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

function nightsBetween(checkIn: string, checkOut: string): number {
  const msPerDay = 24 * 60 * 60_000;
  const start = new Date(`${checkIn}T00:00:00Z`).getTime();
  const end = new Date(`${checkOut}T00:00:00Z`).getTime();
  return Math.round((end - start) / msPerDay);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildEnquiryEmail(enquiry: EnquiryFormData, from: string, to: string[]): EnquiryEmail {
  const { name, phone, email, checkIn, checkOut, guests, message } = enquiry;
  const checkInLabel = formatDate(checkIn);
  const checkOutLabel = formatDate(checkOut);
  const nights = nightsBetween(checkIn, checkOut);

  const text = [
    `New stay enquiry — ${HOTEL_INFO.displayName}`,
    '',
    `Guest name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Check-in: ${checkInLabel}`,
    `Check-out: ${checkOutLabel} (${nights} night${nights === 1 ? '' : 's'})`,
    `Guests: ${guests}`,
    '',
    'Message:',
    message,
    '',
    `Reply directly to this email to answer ${name}.`,
  ].join('\n');

  const rows: [string, string][] = [
    ['Guest name', name],
    ['Phone', phone],
    ['Email', email],
    ['Check-in', checkInLabel],
    ['Check-out', `${checkOutLabel} (${nights} night${nights === 1 ? '' : 's'})`],
    ['Guests', guests],
  ];

  const html = `
    <div style="font-family: Arial, sans-serif; color: #242424; line-height: 1.6;">
      <h1 style="margin: 0 0 4px; font-size: 20px;">New stay enquiry — ${escapeHtml(HOTEL_INFO.displayName)}</h1>
      <p style="margin: 0 0 16px; color: #52524E; font-size: 13px;">Hit "Reply" to answer the guest directly.</p>
      <table style="border-collapse: collapse; width: 100%; max-width: 560px;">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td style="padding: 6px 16px 6px 0; white-space: nowrap; color: #52524E; font-size: 14px;">${escapeHtml(label)}</td><td style="padding: 6px 0; font-size: 14px; font-weight: 600;">${escapeHtml(value)}</td></tr>`
          )
          .join('')}
      </table>
      <h2 style="margin: 24px 0 8px; font-size: 16px;">Message</h2>
      <pre style="white-space: pre-wrap; font-family: Arial, sans-serif; font-size: 14px; background: #F8F6F0; border: 1px solid #E2E8F0; border-radius: 12px; padding: 16px;">${escapeHtml(message)}</pre>
    </div>
  `;

  return {
    from,
    to,
    replyTo: email,
    subject: `New stay enquiry — ${name} (${checkIn} to ${checkOut})`,
    text,
    html,
  };
}

/**
 * Sends the enquiry to the hotel, using Resend and, if that fails for any
 * reason, Mailjet as a backup. Each configured provider is tried in turn, so
 * an outage or a rejected send at the primary never loses an enquiry while a
 * backup is still able to deliver it.
 */
export async function sendEnquiryEmail(enquiry: EnquiryFormData): Promise<SendEnquiryEmailResult> {
  const to = (process.env.CONTACT_TO_EMAIL ?? '')
    .split(',')
    .map((recipient) => recipient.trim())
    .filter(Boolean);
  const providers = PROVIDERS.filter((provider) => provider.isConfigured());

  if (to.length === 0 || providers.length === 0) {
    console.error(
      'Enquiry form is missing email settings: it needs CONTACT_TO_EMAIL and a provider API key (RESEND_API_KEY, or MAILJET_API_KEY and MAILJET_SECRET_KEY)'
    );
    return { ok: false, code: 'EMAIL_NOT_CONFIGURED' };
  }

  const from = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM;
  const email = buildEnquiryEmail(enquiry, from, to);

  for (const [index, provider] of providers.entries()) {
    try {
      if (await provider.send(email)) {
        if (index > 0) {
          console.warn(`Enquiry email delivered by the backup provider (${provider.name})`);
        }
        return { ok: true, provider: provider.name };
      }
    } catch (error) {
      console.error(`Email provider "${provider.name}" threw while sending the enquiry`, error);
    }

    if (index < providers.length - 1) {
      console.error(`Falling back to the next email provider (${providers[index + 1].name})`);
    }
  }

  return { ok: false, code: 'EMAIL_PROVIDER_FAILED' };
}
