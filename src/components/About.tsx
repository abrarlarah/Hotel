import { Check } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import { HotelPicture } from './HotelPicture';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section id="about" className="bg-[#F8F6F0] py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Photograph Column */}
          <Reveal className="relative sm:pb-6 lg:col-span-6 lg:pb-0">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Subtle Architectural Gold Accent Frame */}
              <div
                className="pointer-events-none absolute -top-3 -left-3 hidden h-full w-full border border-[#C5A46D]/60 sm:block"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[#173D35] shadow-xl">
                <HotelPicture
                  slug="hotel-exterior"
                  alt="Illuminated exterior architectural facade of Irman Luxury Hotel at Humhama Heights, Srinagar"
                  sizes="(min-width: 576px) 576px, 100vw"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              {/* Editorial Fact Strip */}
              <div className="mt-4 grid grid-cols-2 divide-x divide-[#C5A46D]/30 border border-[#C5A46D]/35 bg-white p-4 shadow-md sm:absolute sm:-right-4 sm:-bottom-6 sm:mt-0 sm:w-80">
                <div className="pr-4">
                  <p className="font-display text-2xl font-semibold text-[#173D35] sm:text-3xl">
                    {HOTEL_INFO.totalRooms}
                  </p>
                  <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-[#52524E]">
                    Premium Rooms
                  </p>
                </div>
                <div className="pl-4">
                  <p className="font-display text-2xl font-semibold text-[#173D35] sm:text-3xl">
                    5 Min
                  </p>
                  <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-[#52524E]">
                    Walk to Airport
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Copy Column */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8C6E3B]">
              About Irman Luxury Hotel
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-[1.18] text-[#173D35] sm:text-4xl lg:text-[2.65rem]">
              A Stay Designed Around Your Comfort.
            </h2>
            <div className="mt-5 h-[1px] w-14 bg-[#C5A46D]" aria-hidden="true" />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#242424]/90">
              {HOTEL_INFO.descriptionParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Key Highlights */}
            <div className="mt-8 border-t border-[#C5A46D]/30 pt-7">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#173D35]">
                Key Property Highlights
              </p>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {HOTEL_INFO.aboutHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-3 text-sm font-medium text-[#242424]">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#C5A46D]/60 bg-white text-[#173D35]">
                      <Check className="h-3.5 w-3.5 text-[#8C6E3B]" aria-hidden="true" />
                    </span>
                    <span className="capitalize">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
