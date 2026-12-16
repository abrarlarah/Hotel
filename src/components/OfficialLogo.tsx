import Image from 'next/image';

interface OfficialLogoProps {
  variant?: 'dark' | 'light';
  size?: 'header' | 'footer' | 'page';
  className?: string;
}

/**
 * Displays the official transparent Irman Luxury logo without any rectangular background box.
 * - 'dark': Original navy + chinar leaf transparent PNG for light/ivory surfaces.
 * - 'light': Warm ivory + chinar leaf transparent PNG for deep forest green surfaces.
 *
 * Served unoptimized so the brand artwork is byte-for-byte the approved file.
 * Only the header logo is above the fold; the footer one must not be preloaded
 * ahead of the hero photo.
 */
export function OfficialLogo({
  variant = 'dark',
  size = 'header',
  className = '',
}: OfficialLogoProps) {
  const src = variant === 'light' ? '/images/irman-logo-light.png' : '/images/irman-logo.png';

  const imgHeight =
    size === 'footer'
      ? 'h-14 sm:h-16'
      : size === 'page'
        ? 'h-14'
        : 'h-10 sm:h-11';

  return (
    <Image
      src={src}
      alt="Irman Luxury Hotel official logo"
      width={684}
      height={267}
      unoptimized
      loading={size === 'footer' ? 'lazy' : 'eager'}
      className={`${imgHeight} w-auto shrink-0 object-contain transition-transform duration-300 ${className}`}
    />
  );
}
