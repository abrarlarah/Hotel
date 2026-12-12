import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { HOTEL_INFO, NAV_LINKS } from '../data/hotelData';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onBookStay: () => void;
}

export function Header({ onBookStay }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#173D35]/95 shadow-lg backdrop-blur-md border-b border-[#C5A46D]/25'
          : 'bg-gradient-to-b from-[#0E2620]/85 via-[#0E2620]/45 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="group flex shrink-0 items-center gap-3 focus-visible:outline-none"
          aria-label="Irman Luxury Hotel Home"
        >
          <BrandMark className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col whitespace-nowrap">
            <span className="font-display text-sm font-semibold tracking-[0.14em] text-[#FFFFFF] sm:text-base xl:text-lg">
              IRMAN LUXURY HOTEL
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#D9BF92]">
              Srinagar • Airport Avenue
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-4 lg:flex xl:gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap py-1 text-xs font-medium tracking-wide text-[#F8F6F0]/90 transition-colors hover:text-[#D9BF92] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#C5A46D] after:transition-all after:duration-300 hover:after:w-full xl:text-[13px]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <a
            href={HOTEL_INFO.telephoneHref}
            className="hidden items-center gap-1.5 whitespace-nowrap text-xs font-medium tracking-wider text-[#D9BF92] transition-colors hover:text-white xl:inline-flex"
            aria-label={`Call ${HOTEL_INFO.displayName} at ${HOTEL_INFO.telephoneDisplay}`}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{HOTEL_INFO.telephoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={onBookStay}
            className="cursor-pointer whitespace-nowrap rounded-sm bg-[#C5A46D] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#173D35] shadow-sm transition-all duration-300 hover:bg-[#D9BF92] hover:shadow-md active:scale-[0.98] xl:px-5"
          >
            Book Your Stay
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-sm border border-[#C5A46D]/40 p-2 text-[#F8F6F0] transition-colors hover:bg-[#1F4E44] lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-[#C5A46D]/20 bg-[#173D35] lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="mx-auto flex max-w-7xl flex-col px-6 py-6">
              <div className="flex flex-col divide-y divide-[#C5A46D]/15">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    className="py-3.5 text-sm font-medium tracking-wide text-[#F8F6F0] transition-colors hover:text-[#D9BF92]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookStay();
                  }}
                  className="w-full cursor-pointer rounded-sm bg-[#C5A46D] px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#173D35] transition-colors hover:bg-[#D9BF92]"
                >
                  Book Your Stay
                </button>
                <a
                  href={HOTEL_INFO.telephoneHref}
                  className="flex w-full items-center justify-center gap-2 rounded-sm border border-[#C5A46D]/50 px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#F8F6F0] transition-colors hover:bg-[#1F4E44]"
                >
                  <Phone className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                  <span>Call {HOTEL_INFO.telephoneDisplay}</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
