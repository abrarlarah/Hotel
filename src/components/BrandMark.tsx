interface BrandMarkProps {
  className?: string;
}

/**
 * Geometric architectural crest inspired by the gabled portico of Irman Luxury Hotel.
 */
export function BrandMark({ className = 'h-9 w-9' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="44" height="44" rx="2" stroke="#C5A46D" strokeWidth="1.25" />
      <path
        d="M11 36V19.5L24 11L37 19.5V36"
        stroke="#C5A46D"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 36V26.5C18 23.1863 20.6863 20.5 24 20.5C27.3137 20.5 30 23.1863 30 26.5V36"
        stroke="#C5A46D"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line x1="9" y1="36" x2="39" y2="36" stroke="#C5A46D" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}
