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
  | { status: 'error'; message: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;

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

  if (!data.checkIn) {
    errors.checkIn = 'Please select a check-in date.';
  }

  if (!data.checkOut) {
    errors.checkOut = 'Please select a check-out date.';
  } else if (data.checkIn && data.checkOut <= data.checkIn) {
    errors.checkOut = 'Check-out date must be after check-in date.';
  }

  const guestCount = Number(data.guests);
  if (!data.guests || Number.isNaN(guestCount) || guestCount < 1) {
    errors.guests = 'Please specify the number of guests.';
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

/**
 * Integration-ready enquiry handler.
 * Configure VITE_ENQUIRY_ENDPOINT (e.g. Formspree, Web3Forms, or hotel booking API)
 * to enable direct online submission. Never fakes a successful delivery when unconfigured.
 */
export async function submitEnquiry(data: EnquiryFormData): Promise<EnquirySubmissionResult> {
  const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT?.trim();

  if (!endpoint) {
    return {
      status: 'not_configured',
      formattedSummary: formatEnquirySummary(data),
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        hotel: 'Irman Luxury Hotel',
        _subject: `New Stay Enquiry — ${data.name.trim()} (${data.checkIn} to ${data.checkOut})`,
        _replyto: data.email.trim(),
        ...data,
      }),
    });

    if (!response.ok) {
      return {
        status: 'error',
        message: 'We could not send your enquiry right now. Please call 0194-3518887 directly.',
      };
    }

    return { status: 'sent' };
  } catch {
    return {
      status: 'error',
      message: 'Network error while submitting your enquiry. Please call 0194-3518887 directly.',
    };
  }
}
