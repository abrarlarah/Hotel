import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  HOTEL_GALLERY_IMAGES,
  type GalleryCategory,
  type HotelImage,
} from '../data/hotelData';
import { HotelPicture } from './HotelPicture';
import { Reveal } from './Reveal';

interface GalleryProps {
  onOpenLightbox: (images: HotelImage[], index: number) => void;
}

function getGridSpanClass(category: GalleryCategory, index: number, total: number): string {
  if (total === 1) return '';

  if (category === 'All') {
    if (index === 0 || index === 5) return 'sm:col-span-2 lg:col-span-2';
    if (index === 8) return 'lg:col-span-2';
    return '';
  }

  if (category === 'Guest Rooms') {
    if (index === 0) return 'sm:col-span-2 lg:col-span-2';
    if (index === 3) return 'lg:col-span-2';
    return '';
  }

  if (category === 'Hotel Interiors') {
    if (index === 0) return 'sm:col-span-2 lg:col-span-1';
    return '';
  }

  return '';
}

/**
 * Mirrors the grid: three columns from 1024px, two from 640px, otherwise one.
 * Photos that span two columns need a correspondingly larger file.
 */
function getImageSizes(spanClass: string): string {
  const desktopWidth = spanClass.includes('lg:col-span-2') ? 794 : 300;
  const tabletWidth = spanClass.includes('sm:col-span-2') ? 608 : 292;

  return `(min-width: 1280px) ${spanClass.includes('lg:col-span-2') ? 794 : 384}px, (min-width: 1024px) ${desktopWidth}px, (min-width: 640px) ${tabletWidth}px, 100vw`;
}

export function Gallery({ onOpenLightbox }: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');

  const filteredImages = useMemo(() => {
    if (activeCategory === 'All') return HOTEL_GALLERY_IMAGES;
    return HOTEL_GALLERY_IMAGES.filter((img) => img.category === activeCategory);
  }, [activeCategory]);

  const isSingleItem = filteredImages.length === 1;

  return (
    <section id="gallery" className="bg-white py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8C6E3B]">
            Property Photography
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium leading-[1.18] text-[#173D35] sm:text-4xl lg:text-[2.75rem]">
            Experience Irman Luxury Hotel.
          </h2>
          <div className="mx-auto mt-5 h-[1px] w-16 bg-[#C5A46D]" aria-hidden="true" />
          <p className="mt-5 text-base leading-relaxed text-[#52524E] sm:text-lg">
            Explore genuine photographs of our exterior facade, guest rooms, in-house restaurant, and
            welcoming hotel interiors.
          </p>
        </Reveal>

        {/* Filter Tabs */}
        <Reveal delay={0.08} className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'All'
                ? HOTEL_GALLERY_IMAGES.length
                : HOTEL_GALLERY_IMAGES.filter((img) => img.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`cursor-pointer rounded-sm border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${
                  isActive
                    ? 'border-[#173D35] bg-[#173D35] text-[#F8F6F0] shadow-sm'
                    : 'border-[#C5A46D]/40 bg-[#F8F6F0] text-[#173D35] hover:border-[#C5A46D] hover:bg-[#EFEBE0]'
                }`}
              >
                {category} <span className="ml-1 opacity-70">({count})</span>
              </button>
            );
          })}
        </Reveal>

        {/* Editorial Responsive Masonry-Style 4:3 Grid (Preserves Native Image Aspect Ratios) */}
        <motion.div
          layout
          className={
            isSingleItem
              ? 'mx-auto mt-12 max-w-3xl'
              : 'mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'
          }
        >
          {filteredImages.map((image, idx) => {
            const spanClass = getGridSpanClass(activeCategory, idx, filteredImages.length);
            const imageSizes = isSingleItem
              ? '(min-width: 832px) 768px, 100vw'
              : getImageSizes(spanClass);

            return (
              <motion.figure
                layout
                key={image.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative overflow-hidden rounded-sm border border-[#C5A46D]/25 bg-[#102B25] ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(filteredImages, idx)}
                  aria-label={`Open ${image.title} in full-screen viewer`}
                  className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden text-left focus-visible:outline-none"
                >
                  <HotelPicture
                    slug={image.slug}
                    alt={image.alt}
                    sizes={imageSizes}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Gradient Hover / Subtle Bottom Overlay */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0E2620]/85 via-[#0E2620]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                    aria-hidden="true"
                  />

                  {/* Expand Pill */}
                  <span className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-[#C5A46D]/60 bg-[#102B25]/80 text-white opacity-85 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-[#173D35] group-hover:opacity-100">
                    <Expand className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                  </span>

                  {/* Caption Overlay */}
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D9BF92]">
                      {image.category}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-medium text-white sm:text-xl">
                      {image.title}
                    </h3>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
