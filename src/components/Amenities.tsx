import {
  Armchair,
  ArrowUpDown,
  BedDouble,
  Car,
  Plane,
  Sparkles,
  Thermometer,
  UtensilsCrossed,
  Wifi,
} from 'lucide-react';
import { AMENITIES, type AmenityItem } from '../data/hotelData';
import { Reveal } from './Reveal';

function AmenityIcon({ iconName }: { iconName: AmenityItem['iconName'] }) {
  const iconClass = 'h-5 w-5 text-[#173D35] transition-colors duration-300 group-hover:text-[#C5A46D]';

  switch (iconName) {
    case 'bedDouble':
      return <BedDouble className={iconClass} aria-hidden="true" />;
    case 'thermometer':
      return <Thermometer className={iconClass} aria-hidden="true" />;
    case 'wifi':
      return <Wifi className={iconClass} aria-hidden="true" />;
    case 'utensils':
      return <UtensilsCrossed className={iconClass} aria-hidden="true" />;
    case 'arrowUpDown':
      return <ArrowUpDown className={iconClass} aria-hidden="true" />;
    case 'car':
      return <Car className={iconClass} aria-hidden="true" />;
    case 'armchair':
      return <Armchair className={iconClass} aria-hidden="true" />;
    case 'plane':
      return <Plane className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
  }
}

export function Amenities() {
  return (
    <section id="facilities" className="bg-[#F8F6F0] py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8C6E3B]">
            Everything You Need for a Comfortable Stay
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium leading-[1.18] text-[#173D35] sm:text-4xl lg:text-[2.75rem]">
            Hotel Facilities &amp; Amenities
          </h2>
          <div className="mx-auto mt-5 h-[1px] w-16 bg-[#C5A46D]" aria-hidden="true" />
          <p className="mt-5 text-base leading-relaxed text-[#52524E] sm:text-lg">
            Thoughtfully curated facilities designed to support effortless arrivals, peaceful nights,
            and warm Srinagar hospitality.
          </p>
        </Reveal>

        {/* 9-Item Editorial Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AMENITIES.map((amenity, idx) => (
            <Reveal key={amenity.id} delay={(idx % 3) * 0.06} className="flex">
              <div className="group flex w-full flex-col rounded-sm border border-[#C5A46D]/25 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A46D] hover:shadow-lg">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-[#C5A46D]/45 bg-[#F8F6F0] transition-colors duration-300 group-hover:border-[#173D35] group-hover:bg-[#173D35]">
                    <AmenityIcon iconName={amenity.iconName} />
                  </div>
                  <span className="font-display text-sm font-medium text-[#8C6E3B]/75">
                    0{amenity.id}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-medium text-[#173D35]">
                  {amenity.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52524E]">
                  {amenity.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
