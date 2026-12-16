import { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Amenities } from './components/Amenities';
import { CallToAction } from './components/CallToAction';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Lightbox } from './components/Lightbox';
import { Location } from './components/Location';
import { Rooms } from './components/Rooms';
import { HOTEL_GALLERY_IMAGES, type HotelImage } from './data/hotelData';

interface LightboxState {
  images: HotelImage[];
  index: number;
}

export function App() {
  const [lightboxState, setLightboxState] = useState<LightboxState | null>(null);
  const [prefilledMessage, setPrefilledMessage] = useState('');
  const contactNameRef = useRef<HTMLInputElement | null>(null);

  const scrollToContact = useCallback((contextNote?: string) => {
    if (contextNote) {
      setPrefilledMessage(contextNote);
    }

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        contactNameRef.current?.focus({ preventScroll: true });
      }, 550);
    }
  }, []);

  const handleOpenLightbox = useCallback((images: HotelImage[], index: number) => {
    setLightboxState({ images, index });
  }, []);

  const handleInspectPhotoBySlug = useCallback((slug: string) => {
    const matchIndex = HOTEL_GALLERY_IMAGES.findIndex((img) => img.slug === slug);
    if (matchIndex !== -1) {
      setLightboxState({ images: HOTEL_GALLERY_IMAGES, index: matchIndex });
    }
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxState(null);
  }, []);

  const handlePrevLightbox = useCallback(() => {
    setLightboxState((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        index: (prev.index - 1 + prev.images.length) % prev.images.length,
      };
    });
  }, []);

  const handleNextLightbox = useCallback(() => {
    setLightboxState((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        index: (prev.index + 1) % prev.images.length,
      };
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#F8F6F0] text-[#242424]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-sm focus:bg-[#173D35] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Header onBookStay={() => scrollToContact('Stay enquiry for Irman Luxury Hotel.')} />

        <main id="main-content">
          <Hero onContactClick={() => scrollToContact()} />
          <About />
          <Rooms
            onEnquireRooms={(note) => scrollToContact(note)}
            onInspectPhoto={handleInspectPhotoBySlug}
          />
          <Amenities />
          <Gallery onOpenLightbox={handleOpenLightbox} />
          <Location />
          <CallToAction onEnquireClick={() => scrollToContact('Enquiry about staying at Irman Luxury Hotel.')} />
          <Contact prefilledMessage={prefilledMessage} nameInputRef={contactNameRef} />
        </main>

        <Footer />

        <Lightbox
          images={lightboxState?.images ?? []}
          currentIndex={lightboxState?.index ?? null}
          onClose={handleCloseLightbox}
          onPrev={handlePrevLightbox}
          onNext={handleNextLightbox}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
