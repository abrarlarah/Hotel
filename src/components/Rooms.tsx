import { ArrowRight, CheckCircle2, Expand, Phone } from 'lucide-react';
import { HOTEL_INFO, ROOM_SHOWCASE_CARDS } from '../data/hotelData';
import { HotelPicture } from './HotelPicture';
import { Reveal } from './Reveal';

interface RoomsProps {
  onEnquireRooms: (contextNote?: string) => void;
  onInspectPhoto: (slug: string) => void;
}

export function Rooms({ onEnquireRooms, onInspectPhoto }: RoomsProps) {
  return (
    <section id="rooms" className="bg-white py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8C6E3B]">
            {HOTEL_INFO.totalRooms} Premium Rooms
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium leading-[1.18] text-[#173D35] sm:text-4xl lg:text-[2.75rem]">
            Experience Comfort &amp; Convenience
          </h2>
          <div className="mx-auto mt-5 h-[1px] w-16 bg-[#C5A46D]" aria-hidden="true" />
          <p className="mt-5 text-base leading-relaxed text-[#52524E] sm:text-lg">
            Enjoy a relaxing stay in our well-appointed rooms, designed to provide comfort and
            convenience.
          </p>
        </Reveal>

        {/* Room Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {ROOM_SHOWCASE_CARDS.map((card, idx) => (
            <Reveal key={card.id} delay={idx * 0.08} className="flex">
              <article className="group flex w-full flex-col overflow-hidden rounded-sm border border-[#C5A46D]/30 bg-[#F8F6F0] transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A46D]/75 hover:shadow-xl">
                {/* 4:3 Room Photograph */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#173D35]">
                  <HotelPicture
                    slug={card.imageSlug}
                    alt={card.alt}
                    sizes="(min-width: 1280px) 384px, (min-width: 1024px) 300px, (min-width: 768px) 344px, 100vw"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={() => onInspectPhoto(card.imageSlug)}
                    aria-label={`View full size photo: ${card.title} (${card.perspectiveLabel})`}
                    className="absolute right-3 bottom-3 inline-flex cursor-pointer items-center gap-1.5 rounded-sm bg-[#102B25]/80 px-2.5 py-1.5 text-[11px] font-medium tracking-wider text-white opacity-90 backdrop-blur-sm transition-all hover:bg-[#173D35] hover:opacity-100"
                  >
                    <Expand className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
                    <span>View Photo</span>
                  </button>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C6E3B]">
                    {card.perspectiveLabel}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-medium text-[#173D35]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#242424]/85">
                    {card.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#C5A46D]/25 pt-4">
                    {card.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-xs font-medium text-[#242424]">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#173D35]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <p className="mb-3 text-xs font-medium italic text-[#52524E]">
                      Contact for room availability
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        onEnquireRooms(
                          `Enquiry regarding availability for the ${card.title} at Irman Luxury Hotel.`
                        )
                      }
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#173D35] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F0] transition-colors duration-300 hover:bg-[#1F4E44]"
                    >
                      <span>Enquire About Rooms</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Section Bottom CTA Strip */}
        <Reveal delay={0.15} className="mt-14">
          <div className="flex flex-col items-center justify-between gap-6 rounded-sm border border-[#C5A46D]/40 bg-[#173D35] px-6 py-7 text-center sm:px-10 md:flex-row md:text-left">
            <div>
              <h3 className="font-display text-xl font-medium text-white sm:text-2xl">
                Planning Your Stay Across Our {HOTEL_INFO.totalRooms} Premium Guest Rooms?
              </h3>
              <p className="mt-1 text-sm text-[#F8F6F0]/85">
                Speak directly with our front desk or send an availability enquiry for your travel dates.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
              <a
                href={HOTEL_INFO.telephoneHref}
                className="inline-flex items-center gap-2 rounded-sm border border-[#C5A46D]/60 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#F8F6F0] transition-colors hover:bg-[#1F4E44]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
                <span>{HOTEL_INFO.telephoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => onEnquireRooms('Enquiry regarding room availability at Irman Luxury Hotel.')}
                className="cursor-pointer rounded-sm bg-[#C5A46D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#173D35] transition-colors hover:bg-[#D9BF92]"
              >
                Enquire About Rooms
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
