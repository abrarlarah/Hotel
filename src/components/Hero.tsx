import { motion } from 'framer-motion';
import { ArrowDown, MapPin } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import { HotelPicture } from './HotelPicture';

interface HeroProps {
  onContactClick: () => void;
}

export function Hero({ onContactClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[94vh] items-center justify-center overflow-hidden bg-[#102B25] pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Cinematic Full-Width Exterior Photograph */}
      <div className="absolute inset-0">
        <HotelPicture
          slug="hotel-exterior"
          alt="Illuminated dusk facade of Irman Luxury Hotel at Humhama Heights, Srinagar"
          priority
          className="h-full w-full object-cover object-center scale-[1.01]"
        />
        {/* Layered Editorial Scrim for Optimal Contrast While Preserving Portico Detail */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0E2620]/85 via-[#102B25]/60 to-[#0E2620]/90"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-radial from-transparent via-[#0E2620]/25 to-[#0E2620]/70"
          aria-hidden="true"
        />
      </div>

      {/* Hero Editorial Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 inline-block text-[11px] font-semibold uppercase tracking-[0.32em] text-[#D9BF92] sm:text-xs">
            WELCOME TO {HOTEL_INFO.name}
          </p>

          <div className="mx-auto mb-6 h-[1px] w-16 bg-[#C5A46D]/80" aria-hidden="true" />

          <h1 className="font-display text-4xl font-medium leading-[1.14] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4rem]">
            {HOTEL_INFO.tagline}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-[#F8F6F0]/90 sm:text-lg md:text-xl">
            Experience comfort, convenience and warm hospitality in the heart of Srinagar.
          </p>

          {/* Subtle Location Highlight Pill */}
          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/45 bg-[#102B25]/75 px-4 py-2 text-xs font-medium tracking-wide text-[#F8F6F0] backdrop-blur-sm sm:text-sm">
            <MapPin className="h-4 w-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
            <span>{HOTEL_INFO.airportHighlightShort}</span>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#rooms"
              className="w-full rounded-sm bg-[#C5A46D] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#173D35] shadow-lg transition-all duration-300 hover:bg-[#D9BF92] hover:shadow-xl sm:w-auto"
            >
              Explore Our Rooms
            </a>
            <button
              type="button"
              onClick={onContactClick}
              className="w-full cursor-pointer rounded-sm border border-[#F8F6F0]/70 bg-[#173D35]/40 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-all duration-300 hover:border-[#C5A46D] hover:bg-[#173D35]/80 sm:w-auto"
            >
              Contact Us
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Affordance */}
      <a
        href="#about"
        aria-label="Scroll to About Irman Luxury Hotel"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.26em] text-[#D9BF92]/90 transition-colors hover:text-white"
      >
        <span>Discover</span>
        <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
