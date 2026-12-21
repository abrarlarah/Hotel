import Link from 'next/link';
import { ArrowLeft, Phone } from 'lucide-react';
import { OfficialLogo } from '../components/OfficialLogo';
import { HOTEL_INFO } from '../data/hotelData';

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-[#F8F6F0] px-6 text-center text-[#242424]">
      <OfficialLogo variant="dark" size="page" className="mb-5" />
      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8C6E3B]">
        {HOTEL_INFO.name}
      </p>
      <h1 className="mt-3 font-display text-3xl font-medium text-[#173D35]">Page Not Found</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#52524E]">
        The page you are looking for does not exist or may have moved.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-sm bg-[#173D35] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#1F4E44]"
        >
          <ArrowLeft className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <a
          href={HOTEL_INFO.telephoneHref}
          className="inline-flex items-center gap-2 rounded-sm border border-[#C5A46D] bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#173D35]"
        >
          <Phone className="h-4 w-4 text-[#8C6E3B]" aria-hidden="true" />
          <span>Call {HOTEL_INFO.telephoneDisplay}</span>
        </a>
      </div>
    </section>
  );
}
