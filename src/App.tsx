import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { HeroCanvasSection } from './components/HeroCanvasSection';
import { PrecisionSection } from './components/PrecisionSection';
import { SpecificationsSection } from './components/SpecificationsSection';
import { CollectionSection } from './components/CollectionSection';
import { WatchDetailModal } from './components/WatchDetailModal';
import { BrandStorySection } from './components/BrandStorySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { loadWatchFramesProgressively } from './utils/watchFrameRenderer';
import { WATCH_COLLECTION, type WatchProduct } from './data/watches';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const [totalFrames, setTotalFrames] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [loadProgress, setLoadProgress] = useState(0);
  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const [isFullyLoaded, setIsFullyLoaded] = useState(false);
  const [missingReason, setMissingReason] = useState<string | undefined>(undefined);
  const [selectedWatch, setSelectedWatch] = useState<WatchProduct | null>(null);
  const [inquiryModel, setInquiryModel] = useState<string>(WATCH_COLLECTION[0].name);

  useEffect(() => {
    let cancelled = false;

    loadWatchFramesProgressively(
      {
        onDiscovered: (total) => {
          if (cancelled) return;
          framesRef.current = new Array(total).fill(null);
          setTotalFrames(total);
        },
        onFirstFrame: (firstImage) => {
          if (cancelled) return;
          framesRef.current[0] = firstImage;
          // Dismiss the full-screen loader immediately once the real first watch frame is ready
          setFirstFrameReady(true);
          requestAnimationFrame(() => {
            ScrollTrigger.refresh();
          });
        },
        onFrameLoaded: (index, img, count) => {
          if (cancelled) return;
          framesRef.current[index] = img;
          setLoadedCount(count);
        },
        onProgress: (percent, count, total) => {
          if (cancelled) return;
          setLoadProgress(percent);
          if (total > 0 && count >= total) {
            setIsFullyLoaded(true);
          }
        },
        onMissing: (reason) => {
          if (cancelled) return;
          setMissingReason(reason);
          setFirstFrameReady(true);
          setIsFullyLoaded(true);
        },
      },
      () => cancelled
    );

    return () => {
      cancelled = true;
    };
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleInquireFromModal = useCallback(
    (watchName: string) => {
      setInquiryModel(watchName);
      setSelectedWatch(null);
      setTimeout(() => {
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
          contactForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          handleNavigate('contact');
        }
      }, 100);
    },
    [handleNavigate]
  );

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F3EE]">
      <LoadingScreen progress={loadProgress} isLoaded={firstFrameReady} />
      <Navbar onNavigate={handleNavigate} />

      <main>
        <HeroCanvasSection
          framesRef={framesRef}
          totalFrames={totalFrames}
          loadedCount={loadedCount}
          firstFrameReady={firstFrameReady}
          isFullyLoaded={isFullyLoaded}
          missingReason={missingReason}
        />
        <PrecisionSection />
        <SpecificationsSection />
        <CollectionSection onSelectWatch={setSelectedWatch} />
        <BrandStorySection />
        <ContactSection
          selectedModel={inquiryModel}
          onExploreCollection={() => handleNavigate('collection')}
        />
      </main>

      <Footer onNavigate={handleNavigate} />

      <WatchDetailModal
        watch={selectedWatch}
        onClose={() => setSelectedWatch(null)}
        onInquire={handleInquireFromModal}
      />
    </div>
  );
}

export default App;
