import { MapPin, Phone } from 'lucide-react';
import { HOTEL_INFO, NAV_LINKS } from '../data/hotelData';
import { useClientOnlyValue } from '../hooks/useClientOnlyValue';
import { OfficialLogo } from './OfficialLogo';
import { VisitorCounter } from './VisitorCounter';

/** Inlined at build time by next.config.ts, so the static HTML and first client render agree. */
const BUILD_YEAR = Number(process.env.NEXT_PUBLIC_BUILD_YEAR) || new Date().getFullYear();

export function Footer() {
  // Corrected on the client if the site is still running from a build made in a previous year.
  const currentYear = useClientOnlyValue(() => new Date().getFullYear(), BUILD_YEAR);

  return (
    <footer className="border-t border-[#C5A46D]/35 bg-[#102B25] text-[#F8F6F0]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" className="group inline-flex flex-col items-start gap-3">
              <OfficialLogo variant="light" size="footer" className="group-hover:scale-[1.02]" />
              <div>
                <p className="font-display text-base font-semibold tracking-[0.14em] text-white sm:text-lg">
                  {HOTEL_INFO.name}
                </p>
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D9BF92]">
                  AIRPORT AVENUE
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F8F6F0]/80">
              A comfortable and convenient boutique stay in Srinagar offering {HOTEL_INFO.totalRooms}{' '}
              premium guest rooms just 5 minutes&apos; walking distance from Srinagar International
              Airport.
            </p>

            <p className="mt-5 font-display text-base italic text-[#D9BF92]">
              &ldquo;{HOTEL_INFO.brandStatement}&rdquo;
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C5A46D]">
              Quick Links
            </p>
            <ul className="mt-5 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#F8F6F0]/85 transition-colors hover:text-[#D9BF92]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C5A46D]">
              Contact Details
            </p>
            <ul className="mt-5 space-y-4 text-sm text-[#F8F6F0]/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                <span>{HOTEL_INFO.address}.</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                <a
                  href={HOTEL_INFO.telephoneHref}
                  className="font-medium text-white underline decoration-[#C5A46D]/60 underline-offset-4 transition-colors hover:text-[#D9BF92]"
                >
                  {HOTEL_INFO.telephoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#C5A46D]/20 pt-8 text-xs text-[#F8F6F0]/70 md:flex-row">
          <p>
            &copy; {currentYear} {HOTEL_INFO.displayName}. All rights reserved.
          </p>
          <VisitorCounter />
          <p className="text-center tracking-wide text-[#D9BF92]/90">
            {HOTEL_INFO.brandStatement}
          </p>
        </div>
      </div>
    </footer>
  );
}
