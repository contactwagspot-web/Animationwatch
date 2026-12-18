import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { computeContainRect, progressToFrameIndex } from '../utils/watchSequence';
import { findNearestLoadedFrame } from '../utils/watchFrameRenderer';

gsap.registerPlugin(ScrollTrigger);

interface HeroCanvasSectionProps {
  framesRef: React.MutableRefObject<(HTMLImageElement | null)[]>;
  totalFrames: number;
  loadedCount: number;
  firstFrameReady: boolean;
  isFullyLoaded: boolean;
  missingReason?: string;
}

export const HeroCanvasSection: React.FC<HeroCanvasSectionProps> = ({
  framesRef,
  totalFrames,
  loadedCount,
  firstFrameReady,
  isFullyLoaded,
  missingReason,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const heroOverlayRef = useRef<HTMLDivElement | null>(null);
  const scrollHintRef = useRef<HTMLDivElement | null>(null);
  const caliberNoteRef = useRef<HTMLDivElement | null>(null);
  const currentFrameRef = useRef<number>(0);

  const [activeFrameIndex, setActiveFrameIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const drawFrame = useCallback(
    (index: number) => {
      const canvas = canvasRef.current;
      const frames = framesRef.current;
      if (!canvas || frames.length === 0) return;

      const frame = findNearestLoadedFrame(frames, index);
      if (!frame) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssWidth = canvas.clientWidth;
      const cssHeight = canvas.clientHeight;
      const targetWidth = Math.max(1, Math.round(cssWidth * dpr));
      const targetHeight = Math.max(1, Math.round(cssHeight * dpr));

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      // Match the exact pure #000000 background of the uploaded watch WebP frames
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, targetWidth, targetHeight);

      const { dx, dy, dw, dh } = computeContainRect(
        frame.naturalWidth,
        frame.naturalHeight,
        targetWidth,
        targetHeight
      );

      if (dw > 0 && dh > 0) {
        ctx.drawImage(frame, dx, dy, dw, dh);
      }
    },
    [framesRef]
  );

  // Paint the first actual uploaded watch frame immediately as soon as it decodes
  useEffect(() => {
    if (!firstFrameReady || totalFrames === 0) return;
    drawFrame(currentFrameRef.current);
  }, [firstFrameReady, totalFrames, loadedCount, drawFrame]);

  // Keep canvas crisp on resize
  useEffect(() => {
    if (!firstFrameReady || totalFrames === 0) return;
    const handleResize = () => {
      drawFrame(currentFrameRef.current);
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [firstFrameReady, totalFrames, drawFrame]);

  // GSAP ScrollTrigger pinned scrub synchronized 1:1 with the 180 extracted frames
  useEffect(() => {
    if (!firstFrameReady || totalFrames === 0 || !sectionRef.current) return;

    const sectionEl = sectionRef.current;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top top',
        end: '+=320%',
        pin: true,
        scrub: 0.25,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          const nextFrame = progressToFrameIndex(p, totalFrames);

          if (nextFrame !== currentFrameRef.current) {
            currentFrameRef.current = nextFrame;
            drawFrame(nextFrame);
            setActiveFrameIndex(nextFrame);
          }
          setScrollProgress(Number(p.toFixed(3)));

          if (heroOverlayRef.current) {
            const textFade = Math.max(0, 1 - p / 0.24);
            const textShiftY = -Math.min(1, p / 0.28) * 32;
            gsap.set(heroOverlayRef.current, {
              opacity: textFade,
              y: textShiftY,
            });
          }

          if (scrollHintRef.current) {
            const hintFade = Math.max(0, 1 - p / 0.12);
            gsap.set(scrollHintRef.current, {
              opacity: hintFade,
            });
          }

          if (caliberNoteRef.current) {
            const reveal = Math.max(0, Math.min(1, (p - 0.78) / 0.18));
            gsap.set(caliberNoteRef.current, {
              opacity: reveal,
              y: (1 - reveal) * 14,
            });
          }
        },
      });
    }, sectionEl);

    return () => ctx.revert();
  }, [firstFrameReady, totalFrames, drawFrame]);

  const hasFrames = totalFrames > 0;
  const bufferPercent = totalFrames > 0 ? Math.round((loadedCount / totalFrames) * 100) : 0;

  return (
    <section
      id="home"
      ref={sectionRef}
      data-testid="hero-section"
      data-frame-index={activeFrameIndex}
      data-total-frames={totalFrames}
      data-loaded-frames={loadedCount}
      data-progress={scrollProgress}
      className="relative h-screen w-full overflow-hidden bg-[#000000]"
    >
      {/* Full-viewport HTML5 Canvas rendering the actual extracted WebP frames */}
      {hasFrames && (
        <canvas
          ref={canvasRef}
          data-testid="hero-watch-canvas"
          aria-label="Scroll-controlled mechanical watch exploded animation"
          className="block h-full w-full"
        />
      )}

      {/* Seamless bottom feather into the next dark charcoal section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050505] via-black/55 to-transparent"
      />

      {/* Editorial Hero Typography (includes top legibility scrim that fades with scroll) */}
      <div
        ref={heroOverlayRef}
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between px-6 pt-20 pb-8 text-center sm:pt-24 sm:pb-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[44%] bg-gradient-to-b from-black/90 via-black/55 to-transparent"
        />
        <div className="flex max-w-3xl flex-col items-center gap-2.5 drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
          <p className="text-[11px] font-medium tracking-[0.34em] text-[#E4C98E] uppercase sm:text-xs">
            CHRONOS — SWISS MECHANICAL ENGINEERING
          </p>
          <h1
            className="font-editorial text-5xl font-normal tracking-[0.04em] text-[#F5F3EE] sm:text-6xl lg:text-[4.5rem]"
            style={{ lineHeight: 0.98, textWrap: 'balance' }}
          >
            TIME, REVEALED.
          </h1>
          <p className="max-w-lg text-sm leading-relaxed tracking-[0.02em] text-[#E8E4DC] sm:text-base">
            Beyond the dial lies a world of extraordinary precision.
          </p>
        </div>

        {/* Diagnostic notice only if manifest/frames are genuinely absent */}
        {!hasFrames && missingReason && (
          <div
            role="status"
            data-testid="missing-frames-notice"
            className="pointer-events-auto max-w-lg border border-[#C8A464]/40 bg-[#0A0A0D]/95 px-6 py-5 text-left"
          >
            <p className="font-mono-specs text-[11px] tracking-[0.2em] text-[#E4C98E] uppercase">
              Missing Watch Frames
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#D8D4CC]">{missingReason}</p>
          </div>
        )}

        <div ref={scrollHintRef} className="flex flex-col items-center gap-2.5">
          {!isFullyLoaded && hasFrames && (
            <div className="mb-1 flex items-center gap-3">
              <div className="h-px w-20 overflow-hidden bg-white/15">
                <div
                  className="h-full bg-[#C8A464] transition-[width] duration-150 ease-out"
                  style={{ width: `${bufferPercent}%` }}
                />
              </div>
              <span className="font-mono-specs text-[10px] tracking-[0.2em] text-[#C8A464]">
                {String(bufferPercent).padStart(2, '0')}%
              </span>
            </div>
          )}
          <span className="text-[10px] font-medium tracking-[0.3em] text-[#E4C98E] uppercase sm:text-[11px]">
            SCROLL TO DISCOVER
          </span>
          <span className="h-7 w-px bg-gradient-to-b from-[#C8A464] to-transparent" />
        </div>
      </div>

      {/* Exploded movement caption revealed at the climax of the scroll sequence */}
      {hasFrames && (
        <div
          ref={caliberNoteRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-x-0 bottom-8 flex flex-col items-center gap-2 px-6 text-center drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]"
        >
          <div className="h-px w-12 bg-[#C8A464]/80" />
          <p className="font-mono-specs text-[11px] tracking-[0.22em] text-[#E4C98E] uppercase">
            CALIBRE CH-890 · FULLY EXPLODED ARCHITECTURE
          </p>
        </div>
      )}
    </section>
  );
};
