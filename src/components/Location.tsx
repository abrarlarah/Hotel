import { Clock, ExternalLink, MapPin, Navigation, Phone, Plane } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import { Reveal } from './Reveal';

export function Location() {
  return (
    <section id="location" className="bg-[#F8F6F0] py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Information Card */}
          <Reveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8C6E3B]">
                Location &amp; Connectivity
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium leading-[1.18] text-[#173D35] sm:text-4xl">
                The Perfect Location
              </h2>
              <div className="mt-5 h-[1px] w-14 bg-[#C5A46D]" aria-hidden="true" />

              <p className="mt-6 text-base leading-relaxed text-[#242424]/90">
                Located at Humhama Heights, Airport Avenue, Budgam, Irman Luxury Hotel offers
                exceptional accessibility for travellers arriving at or departing from Srinagar
                International Airport.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#52524E]">
                Enjoy a hassle-free stay with convenient access to the airport and surrounding areas.
              </p>

              {/* Address Card */}
              <div className="mt-8 space-y-5 rounded-sm border border-[#C5A46D]/35 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#173D35] text-[#C5A46D]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6E3B]">
                      Hotel Address
                    </p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-[#242424]">
                      {HOTEL_INFO.address}.
                    </p>
                  </div>
                </div>

                <div className="h-[1px] bg-[#C5A46D]/20" aria-hidden="true" />

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#F8F6F0] text-[#173D35] border border-[#C5A46D]/40">
                    <Plane className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6E3B]">
                      Airport Accessibility
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#173D35]">
                      {HOTEL_INFO.airportHighlightLocation}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#52524E]">
                      Ideal for business travellers, leisure itineraries across Kashmir, and seamless
                      short transit stays.
                    </p>
                  </div>
                </div>

                <div className="h-[1px] bg-[#C5A46D]/20" aria-hidden="true" />

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#F8F6F0] text-[#173D35] border border-[#C5A46D]/40">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6E3B]">
                      Front Desk Assistance
                    </p>
                    <p className="mt-1 text-sm text-[#242424]">
                      Telephone:{' '}
                      <a
                        href={HOTEL_INFO.telephoneHref}
                        className="font-semibold text-[#173D35] underline decoration-[#C5A46D] underline-offset-4 hover:text-[#8C6E3B]"
                      >
                        {HOTEL_INFO.telephoneDisplay}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={HOTEL_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#173D35] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F0] transition-colors hover:bg-[#1F4E44] sm:flex-none"
              >
                <Navigation className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              </a>

              <a
                href={HOTEL_INFO.telephoneHref}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-[#173D35]/35 bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#173D35] transition-colors hover:border-[#173D35] hover:bg-[#EFEBE0] sm:flex-none"
              >
                <Phone className="h-4 w-4 text-[#8C6E3B]" aria-hidden="true" />
                <span>Call Front Desk</span>
              </a>
            </div>
          </Reveal>

          {/* Embedded Google Map */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="flex h-full min-h-[380px] flex-col overflow-hidden rounded-sm border border-[#C5A46D]/40 bg-white shadow-md sm:min-h-[460px]">
              <iframe
                title="Google Map showing Humhama Heights, Airport Avenue, Budgam, Jammu & Kashmir"
                src={HOTEL_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full flex-1 border-0"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#C5A46D]/25 bg-white px-5 py-3 text-xs text-[#52524E]">
                <span>
                  Centered on verified address: <strong className="text-[#173D35]">Humhama Heights, Airport Avenue, Budgam</strong>
                </span>
                <a
                  href={HOTEL_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#173D35] underline decoration-[#C5A46D] underline-offset-4 hover:text-[#8C6E3B]"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
