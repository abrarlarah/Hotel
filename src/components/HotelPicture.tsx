import type { ImgHTMLAttributes } from 'react';

interface HotelPictureProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  slug: string;
  alt: string;
  priority?: boolean;
  pictureClassName?: string;
}

/**
 * Renders optimized WebP with progressive JPEG fallback for verified hotel photography.
 * Preserves natural 4:3 intrinsic aspect dimensions to prevent layout shift.
 */
export function HotelPicture({
  slug,
  alt,
  priority = false,
  className = '',
  pictureClassName = 'block w-full h-full',
  ...imgProps
}: HotelPictureProps) {
  return (
    <picture className={pictureClassName}>
      <source srcSet={`/images/${slug}.webp`} type="image/webp" />
      <img
        src={`/images/${slug}.jpg`}
        alt={alt}
        width={1440}
        height={1080}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={className}
        {...imgProps}
      />
    </picture>
  );
}
