import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import {
  AlertCircle,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Info,
  MapPin,
  Phone,
  Plane,
  Send,
} from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import {
  submitEnquiry,
  validateEnquiryForm,
  type EnquiryErrors,
  type EnquiryFormData,
  type EnquirySubmissionResult,
} from '../services/enquiryService';
import { Reveal } from './Reveal';

interface ContactProps {
  prefilledMessage: string;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

const getTodayISO = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export function Contact({ prefilledMessage, nameInputRef }: ContactProps) {
  const todayISO = getTodayISO();

  const [formData, setFormData] = useState<EnquiryFormData>({
    name: '',
    phone: '',
    email: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    message: '',
  });

  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<EnquirySubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledMessage) {
      setFormData((prev) => ({
        ...prev,
        message: prefilledMessage,
      }));
      setErrors((prev) => ({ ...prev, message: undefined }));
    }
  }, [prefilledMessage]);

  const handleFieldChange = (field: keyof EnquiryFormData, value: string) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'checkIn' && prev.checkOut && value >= prev.checkOut) {
        next.checkOut = '';
      }
      return next;
    });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (result) {
      setResult(null);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateEnquiryForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    const submissionResult = await submitEnquiry(formData);
    setSubmitting(false);
    setResult(submissionResult);

    if (submissionResult.status === 'sent') {
      setFormData({
        name: '',
        phone: '',
        email: '',
        checkIn: '',
        checkOut: '',
        guests: '2',
        message: '',
      });
    }
  };

  const handleCopySummary = async (summaryText: string) => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputBaseClass =
    'mt-1.5 w-full rounded-sm border bg-white px-4 py-3 text-sm text-[#242424] placeholder:text-[#52524E]/60 transition-colors focus:outline-none focus:ring-1';

  return (
    <section id="contact" className="bg-white py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8C6E3B]">
            Reservations &amp; Direct Enquiries
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium leading-[1.18] text-[#173D35] sm:text-4xl lg:text-[2.75rem]">
            We Would Love to Welcome You.
          </h2>
          <div className="mx-auto mt-5 h-[1px] w-16 bg-[#C5A46D]" aria-hidden="true" />
          <p className="mt-5 text-base leading-relaxed text-[#52524E] sm:text-lg">
            Reach out to check room availability across our 24 premium guest rooms or speak directly
            with our front desk team in Srinagar.
          </p>
        </Reveal>

        {/* Two-Column Contact Layout */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Hotel Contact Details Panel */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-sm border border-[#C5A46D]/35 bg-[#173D35] p-8 text-[#F8F6F0] shadow-lg sm:p-10">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D9BF92]">
                  Direct Hospitality Desk
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium text-white sm:text-3xl">
                  {HOTEL_INFO.displayName}
                </h3>
                <div className="mt-4 h-[1px] w-12 bg-[#C5A46D]/80" aria-hidden="true" />

                <div className="mt-8 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#C5A46D]/40 bg-[#102B25] text-[#C5A46D]">
                      <Building2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D9BF92]">
                        Hotel
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        {HOTEL_INFO.displayName}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#C5A46D]/40 bg-[#102B25] text-[#C5A46D]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D9BF92]">
                        Address
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#F8F6F0]/90">
                        {HOTEL_INFO.shortAddress}.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#C5A46D]/40 bg-[#102B25] text-[#C5A46D]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D9BF92]">
                        Telephone
                      </p>
                      <a
                        href={HOTEL_INFO.telephoneHref}
                        className="mt-1 inline-block text-lg font-semibold tracking-wide text-white underline decoration-[#C5A46D]/70 underline-offset-4 transition-colors hover:text-[#D9BF92]"
                      >
                        {HOTEL_INFO.telephoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#C5A46D]/40 bg-[#102B25] text-[#C5A46D]">
                      <Plane className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D9BF92]">
                        Airport Access
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#F8F6F0]/85">
                        {HOTEL_INFO.airportProximity}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Click-to-Call Button */}
              <div className="mt-10 border-t border-[#C5A46D]/25 pt-7">
                <a
                  href={HOTEL_INFO.telephoneHref}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-[#C5A46D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#173D35] shadow-md transition-all hover:bg-[#D9BF92]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now • {HOTEL_INFO.telephoneDisplay}</span>
                </a>
                <p className="mt-3 text-center text-xs text-[#F8F6F0]/75">
                  Direct telephone enquiries for room availability and stay assistance.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Enquiry Form Panel */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-sm border border-[#C5A46D]/35 bg-[#F8F6F0] p-6 shadow-sm sm:p-10">
              <h3 className="font-display text-2xl font-medium text-[#173D35]">
                Stay &amp; Room Availability Enquiry
              </h3>
              <p className="mt-1.5 text-sm text-[#52524E]">
                Share your dates and guest requirements below to prepare your stay enquiry.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label htmlFor="enquiry-name" className="block text-xs font-semibold uppercase tracking-wider text-[#173D35]">
                      Name <span className="text-[#8C6E3B]">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="enquiry-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={`${inputBaseClass} ${
                        errors.name
                          ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
                          : 'border-[#C5A46D]/45 focus:border-[#173D35] focus:ring-[#173D35]'
                      }`}
                    />
                    {errors.name && (
                      <p id="error-name" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label htmlFor="enquiry-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#173D35]">
                      Phone Number <span className="text-[#8C6E3B]">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="e.g. +91 98XXXXXXXX"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`${inputBaseClass} ${
                        errors.phone
                          ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
                          : 'border-[#C5A46D]/45 focus:border-[#173D35] focus:ring-[#173D35]'
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Email & Guests */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enquiry-email" className="block text-xs font-semibold uppercase tracking-wider text-[#173D35]">
                      Email <span className="text-[#8C6E3B]">*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`${inputBaseClass} ${
                        errors.email
                          ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
                          : 'border-[#C5A46D]/45 focus:border-[#173D35] focus:ring-[#173D35]'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="enquiry-guests" className="block text-xs font-semibold uppercase tracking-wider text-[#173D35]">
                      Number of Guests <span className="text-[#8C6E3B]">*</span>
                    </label>
                    <input
                      id="enquiry-guests"
                      type="number"
                      name="guests"
                      min={1}
                      max={48}
                      value={formData.guests}
                      onChange={(e) => handleFieldChange('guests', e.target.value)}
                      aria-invalid={Boolean(errors.guests)}
                      aria-describedby={errors.guests ? 'error-guests' : undefined}
                      className={`${inputBaseClass} ${
                        errors.guests
                          ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
                          : 'border-[#C5A46D]/45 focus:border-[#173D35] focus:ring-[#173D35]'
                      }`}
                    />
                    {errors.guests && (
                      <p id="error-guests" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.guests}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enquiry-checkin" className="block text-xs font-semibold uppercase tracking-wider text-[#173D35]">
                      Check-in Date <span className="text-[#8C6E3B]">*</span>
                    </label>
                    <input
                      id="enquiry-checkin"
                      type="date"
                      name="checkIn"
                      min={todayISO}
                      value={formData.checkIn}
                      onChange={(e) => handleFieldChange('checkIn', e.target.value)}
                      aria-invalid={Boolean(errors.checkIn)}
                      aria-describedby={errors.checkIn ? 'error-checkin' : undefined}
                      className={`${inputBaseClass} ${
                        errors.checkIn
                          ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
                          : 'border-[#C5A46D]/45 focus:border-[#173D35] focus:ring-[#173D35]'
                      }`}
                    />
                    {errors.checkIn && (
                      <p id="error-checkin" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.checkIn}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="enquiry-checkout" className="block text-xs font-semibold uppercase tracking-wider text-[#173D35]">
                      Check-out Date <span className="text-[#8C6E3B]">*</span>
                    </label>
                    <input
                      id="enquiry-checkout"
                      type="date"
                      name="checkOut"
                      min={formData.checkIn || todayISO}
                      value={formData.checkOut}
                      onChange={(e) => handleFieldChange('checkOut', e.target.value)}
                      aria-invalid={Boolean(errors.checkOut)}
                      aria-describedby={errors.checkOut ? 'error-checkout' : undefined}
                      className={`${inputBaseClass} ${
                        errors.checkOut
                          ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
                          : 'border-[#C5A46D]/45 focus:border-[#173D35] focus:ring-[#173D35]'
                      }`}
                    />
                    {errors.checkOut && (
                      <p id="error-checkout" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.checkOut}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="enquiry-message" className="block text-xs font-semibold uppercase tracking-wider text-[#173D35]">
                    Message <span className="text-[#8C6E3B]">*</span>
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Please share room availability questions, arrival timing, or stay notes..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className={`${inputBaseClass} resize-y ${
                      errors.message
                        ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
                        : 'border-[#C5A46D]/45 focus:border-[#173D35] focus:ring-[#173D35]'
                    }`}
                  />
                  {errors.message && (
                    <p id="error-message" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#173D35] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F6F0] shadow-sm transition-colors hover:bg-[#1F4E44] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                  <span>{submitting ? 'Submitting Enquiry...' : 'Submit Stay Enquiry'}</span>
                </button>
              </form>

              {/* Result Feedback States */}
              {result?.status === 'sent' && (
                <div
                  role="status"
                  className="mt-6 rounded-sm border border-emerald-700/30 bg-emerald-50 p-4 text-sm text-emerald-950"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Enquiry Submitted</p>
                      <p className="mt-1 text-xs leading-relaxed">
                        Thank you. Your stay enquiry has been received. For urgent room availability,
                        you may also call {HOTEL_INFO.telephoneDisplay}.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {result?.status === 'error' && (
                <div
                  role="alert"
                  className="mt-6 rounded-sm border border-red-700/30 bg-red-50 p-4 text-sm text-red-950"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Unable to Send Automatically</p>
                      <p className="mt-1 text-xs leading-relaxed">{result.message}</p>
                    </div>
                  </div>
                </div>
              )}

              {result?.status === 'not_configured' && (
                <div
                  role="status"
                  className="mt-6 rounded-sm border border-[#C5A46D]/60 bg-white p-5 text-sm text-[#242424] shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#8C6E3B]" aria-hidden="true" />
                    <div className="flex-1">
                      <p className="font-semibold text-[#173D35]">
                        Online Form Endpoint Not Connected Yet
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#52524E]">
                        Your details have been validated, and this form is ready for backend/email
                        integration via <code className="rounded bg-[#F8F6F0] px-1 py-0.5 text-[11px]">VITE_ENQUIRY_ENDPOINT</code>.
                        To confirm room availability immediately, please call our front desk or copy
                        your prepared enquiry summary below.
                      </p>

                      <pre className="mt-3 overflow-x-auto rounded-sm border border-[#C5A46D]/30 bg-[#F8F6F0] p-3 text-xs leading-relaxed text-[#242424]">
                        {result.formattedSummary}
                      </pre>

                      <div className="mt-4 flex flex-wrap gap-2.5">
                        <a
                          href={HOTEL_INFO.telephoneHref}
                          className="inline-flex items-center gap-1.5 rounded-sm bg-[#173D35] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#1F4E44]"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
                          <span>Call {HOTEL_INFO.telephoneDisplay}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopySummary(result.formattedSummary)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[#C5A46D] bg-[#F8F6F0] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#173D35] transition-colors hover:bg-[#EFEBE0]"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                              <span>Copied Summary</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 text-[#8C6E3B]" aria-hidden="true" />
                              <span>Copy Enquiry Summary</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
