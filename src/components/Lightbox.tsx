import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { HotelImage } from '../data/hotelData';

interface LightboxProps {
  images: HotelImage[];
  currentIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({ images, currentIndex, onClose, onPrev, onNext }: LightboxProps) {
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < images.length;
  const currentImage = isOpen ? images[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {isOpen && currentImage && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery photo viewer: ${currentImage.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1D19]/95 p-4 backdrop-blur-md sm:p-8"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo lightbox"
            className="absolute top-4 right-4 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C5A46D]/45 bg-[#173D35]/90 text-white transition-colors hover:border-[#C5A46D] hover:bg-[#1F4E44] sm:top-6 sm:right-6"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Main Lightbox Frame */}
          <motion.div
            key={currentImage.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center"
          >
            <div className="relative flex w-full items-center justify-center">
              {/* Prev Arrow */}
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous photograph"
                  className="absolute left-2 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C5A46D]/50 bg-[#102B25]/85 text-white transition-all hover:bg-[#173D35] sm:-left-14 sm:h-12 sm:w-12"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <div className="aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-sm border border-[#C5A46D]/30 bg-[#102B25] shadow-2xl">
                <picture className="block h-full w-full">
                  <source srcSet={`/images/${currentImage.slug}.webp`} type="image/webp" />
                  <img
                    src={`/images/${currentImage.slug}.jpg`}
                    alt={currentImage.alt}
                    className="h-full w-full object-contain bg-[#0E221D]"
                  />
                </picture>
              </div>

              {/* Next Arrow */}
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next photograph"
                  className="absolute right-2 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C5A46D]/50 bg-[#102B25]/85 text-white transition-all hover:bg-[#173D35] sm:-right-14 sm:h-12 sm:w-12"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Caption Bar */}
            <div className="mt-4 flex w-full max-w-4xl flex-col justify-between gap-2 text-left sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A46D]">
                  {currentImage.category}
                </p>
                <h3 className="mt-0.5 font-display text-xl font-medium text-white sm:text-2xl">
                  {currentImage.title}
                </h3>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#F8F6F0]/80 sm:text-sm">
                  {currentImage.caption}
                </p>
              </div>
              <p className="shrink-0 text-xs font-medium tracking-widest text-[#D9BF92]">
                {currentIndex + 1} / {images.length}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
