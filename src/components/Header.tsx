import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { HOTEL_INFO, NAV_LINKS } from '../data/hotelData';
import { OfficialLogo } from './OfficialLogo';

interface HeaderProps {
  onBookStay: () => void;
}

export function Header({ onBookStay }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerBarRef = useRef<HTMLDivElement | null>(null);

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

  // Ensure body scrolling is never left locked on any mobile browser
  useEffect(() => {
    document.body.style.overflow = '';
  }, [mobileOpen]);

  const scrollToHref = (href: string) => {
    const targetId = href.replace(/^#/, '');
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    // Measure only the top bar. The closing drawer stays inside <header> while it
    // fades out, so measuring the whole header would count it and leave every
    // section roughly 500px below where it should be.
    const headerHeight = headerBarRef.current?.offsetHeight ?? 68;
    const top = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - headerHeight);
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string, isMobile = false) => {
    e.preventDefault();
    if (isMobile) {
      setMobileOpen(false);
      window.setTimeout(() => scrollToHref(href), 50);
    } else {
      scrollToHref(href);
    }
  };

  const handleMobileBookStay = () => {
    setMobileOpen(false);
    window.setTimeout(() => {
      onBookStay();
    }, 50);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-[#F8F6F0] transition-shadow duration-300 ${
        scrolled || mobileOpen
          ? 'border-[#C5A46D]/40 shadow-md'
          : 'border-[#C5A46D]/25'
      }`}
    >
      <div
        ref={headerBarRef}
        className="relative z-50 mx-auto flex max-w-7xl items-center justify-between gap-4 bg-[#F8F6F0] px-4 py-2.5 sm:px-6 lg:gap-5 lg:px-8 xl:gap-8"
      >
        {/* Brand Identity (Transparent Official Logo on Warm Ivory) */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home', mobileOpen)}
          className="group flex shrink-0 items-center gap-3 focus-visible:outline-none"
          aria-label="Irman Luxury Hotel Home"
        >
          <OfficialLogo variant="dark" size="header" className="group-hover:scale-[1.02]" />
          <div className="hidden flex-col border-l border-[#C5A46D]/45 pl-3 whitespace-nowrap sm:flex">
            <span className="font-display text-xs font-semibold tracking-[0.11em] text-[#173D35] 2xl:text-sm">
              {HOTEL_INFO.name}
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8C6E3B]">
              AIRPORT AVENUE
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-3 lg:flex xl:gap-4 2xl:gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="relative whitespace-nowrap py-1 text-xs font-medium tracking-wide text-[#173D35] transition-colors hover:text-[#8C6E3B] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#C5A46D] after:transition-all after:duration-300 hover:after:w-full 2xl:text-[13px]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden shrink-0 items-center gap-3.5 lg:flex xl:gap-4">
          <a
            href={HOTEL_INFO.telephoneHref}
            className="hidden items-center gap-1.5 whitespace-nowrap text-xs font-semibold tracking-wide text-[#173D35] transition-colors hover:text-[#8C6E3B] xl:inline-flex"
            aria-label={`Call ${HOTEL_INFO.displayName} at ${HOTEL_INFO.telephoneDisplay}`}
          >
            <Phone className="h-3.5 w-3.5 text-[#8C6E3B]" aria-hidden="true" />
            <span>{HOTEL_INFO.telephoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={onBookStay}
            className="cursor-pointer whitespace-nowrap rounded-sm bg-[#C5A46D] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.13em] text-[#173D35] shadow-sm transition-all duration-300 hover:bg-[#D9BF92] hover:shadow-md active:scale-[0.98] xl:px-4 xl:py-2.5 xl:text-xs"
          >
            Book Your Stay
          </button>
        </div>

        {/* Mobile Quick Call & Menu Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={HOTEL_INFO.telephoneHref}
            aria-label={`Call ${HOTEL_INFO.displayName} at ${HOTEL_INFO.telephoneDisplay}`}
            className="inline-flex h-11 w-11 touch-manipulation items-center justify-center rounded-sm border border-[#C5A46D]/50 bg-white text-[#173D35] transition-colors active:bg-[#EFEBE0]"
          >
            <Phone className="h-4 w-4 text-[#8C6E3B]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 touch-manipulation cursor-pointer items-center justify-center rounded-sm border border-[#C5A46D]/60 bg-white text-[#173D35] transition-colors active:bg-[#EFEBE0]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer + Tap-Outside Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 z-40 bg-[#0E2620]/45 lg:hidden"
            />

            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-[#C5A46D]/30 bg-[#F8F6F0] shadow-xl lg:hidden"
            >
              <nav aria-label="Mobile Navigation" className="mx-auto flex max-w-7xl flex-col px-5 py-4 pb-6">
                <div className="flex flex-col divide-y divide-[#C5A46D]/20">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href, true)}
                      className="block touch-manipulation py-3.5 text-base font-medium tracking-wide text-[#173D35] transition-colors active:text-[#8C6E3B]"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
                <div className="mt-5 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={handleMobileBookStay}
                    className="w-full touch-manipulation cursor-pointer rounded-sm bg-[#C5A46D] px-5 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#173D35] transition-colors active:bg-[#D9BF92]"
                  >
                    Book Your Stay
                  </button>
                  <a
                    href={HOTEL_INFO.telephoneHref}
                    className="flex w-full touch-manipulation items-center justify-center gap-2 rounded-sm border border-[#173D35]/35 bg-white px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#173D35] transition-colors active:bg-[#EFEBE0]"
                  >
                    <Phone className="h-4 w-4 text-[#8C6E3B]" aria-hidden="true" />
                    <span>Call {HOTEL_INFO.telephoneDisplay}</span>
                  </a>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
