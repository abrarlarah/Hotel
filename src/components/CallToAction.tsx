import { ArrowRight, Phone } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import { HotelPicture } from './HotelPicture';
import { Reveal } from './Reveal';

interface CallToActionProps {
  onEnquireClick: () => void;
}

export function CallToAction({ onEnquireClick }: CallToActionProps) {
  return (
    <section
      aria-label="Enquire about your stay"
      className="relative overflow-hidden bg-[#102B25] py-24 md:py-32"
    >
      {/* Background Photograph */}
      <div className="absolute inset-0">
        <HotelPicture
          slug="room-snow-vista"
          alt="Warmly illuminated guest room overlooking snow-dusted Kashmir pines at Irman Luxury Hotel"
          sizes="100vw"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0E2620]/92 via-[#173D35]/82 to-[#0E2620]/88"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D9BF92]">
            {HOTEL_INFO.name} • Srinagar
          </p>
          <div className="mx-auto mt-4 h-[1px] w-16 bg-[#C5A46D]" aria-hidden="true" />

          <h2 className="mt-6 font-display text-3xl font-medium leading-[1.16] text-white sm:text-4xl md:text-5xl">
            Your Gateway to Kashmir Awaits.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base font-light leading-relaxed text-[#F8F6F0]/90 sm:text-lg">
            Experience comfort, convenience and warm hospitality at Irman Luxury Hotel.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={HOTEL_INFO.telephoneHref}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-[#C5A46D] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#173D35] shadow-lg transition-all duration-300 hover:bg-[#D9BF92] sm:w-auto"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Now • {HOTEL_INFO.telephoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={onEnquireClick}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#F8F6F0]/75 bg-[#102B25]/45 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-all duration-300 hover:border-[#C5A46D] hover:bg-[#173D35] sm:w-auto"
            >
              <span>Enquire About Your Stay</span>
              <ArrowRight className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
