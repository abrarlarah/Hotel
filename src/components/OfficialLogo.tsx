interface OfficialLogoProps {
  size?: 'header' | 'footer' | 'page';
  className?: string;
}

/**
 * Displays the official Irman Luxury logo inside a crisp warm-white architectural plaque
 * so the dark navy wordmark and maple leaf motif remain high-contrast on dark forest backgrounds.
 */
export function OfficialLogo({ size = 'header', className = '' }: OfficialLogoProps) {
  const sizeStyles =
    size === 'footer'
      ? 'px-4 py-2.5 shadow-md'
      : size === 'page'
        ? 'px-4 py-2.5 shadow-sm'
        : 'px-2.5 py-1 shadow-sm';

  const imgHeight =
    size === 'footer'
      ? 'h-12 sm:h-14'
      : size === 'page'
        ? 'h-12'
        : 'h-8 sm:h-9';

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-sm border border-[#C5A46D]/60 bg-white transition-transform duration-300 ${sizeStyles} ${className}`}
    >
      <img
        src="/images/irman-logo.png"
        alt="Irman Luxury Hotel official logo"
        width={747}
        height={311}
        decoding="async"
        className={`${imgHeight} w-auto object-contain`}
      />
    </span>
  );
}
