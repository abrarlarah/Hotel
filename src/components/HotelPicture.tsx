import Image from 'next/image';

interface HotelPictureProps {
  slug: string;
  alt: string;
  /** For the above-the-fold hero: preloads the photo and loads it eagerly. */
  priority?: boolean;
  /** How wide the photo renders, e.g. "(min-width: 1024px) 50vw, 100vw". */
  sizes: string;
  className?: string;
}

/**
 * Most photos are 1440x1080; these are exported larger by scripts/optimize-images.mjs.
 * Keep in sync with the `maxWidth` values in that script.
 */
const LARGER_PHOTOS: Record<string, { width: number; height: number }> = {
  'hotel-exterior': { width: 1920, height: 1440 },
  'room-snow-vista': { width: 1920, height: 1440 },
  'hotel-restaurant': { width: 1600, height: 1200 },
};

const DEFAULT_SIZE = { width: 1440, height: 1080 };

/**
 * Serves the hotel photography through next/image, so phones receive a size
 * appropriate to their screen instead of the full 1920px file. The intrinsic
 * 4:3 size is declared up front to prevent layout shift.
 */
export function HotelPicture({ slug, alt, priority = false, sizes, className = '' }: HotelPictureProps) {
  const { width, height } = LARGER_PHOTOS[slug] ?? DEFAULT_SIZE;

  return (
    <Image
      src={`/images/${slug}.webp`}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      preload={priority}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      className={className}
    />
  );
}
