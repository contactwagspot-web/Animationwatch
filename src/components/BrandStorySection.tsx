import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRECISION_MEDIA } from '../data/watches';

gsap.registerPlugin(ScrollTrigger);

export const BrandStorySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgImageRef = useRef<HTMLImageElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (bgImageRef.current) {
        gsap.fromTo(
          bgImageRef.current,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#050505] py-32 sm:py-40 lg:py-48"
    >
      {/* Parallax Atelier Backdrop */}
      {!imgError && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            ref={bgImageRef}
            src={PRECISION_MEDIA.atelierStory}
            alt="CHRONOS Swiss master watchmaking workbench in Geneva"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-[118%] w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/70 to-[#050505]" />
        </div>
      )}

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center"
      >
        <span className="h-12 w-px bg-gradient-to-b from-transparent via-[#C8A464] to-[#C8A464]" />

        <p className="mt-6 text-xs font-medium tracking-[0.28em] text-[#C8A464] uppercase">
          Our Heritage · Geneva Atelier
        </p>

        <h2
          className="font-editorial mt-5 text-4xl font-normal tracking-[0.02em] text-[#F5F3EE] sm:text-5xl lg:text-6xl"
          style={{ lineHeight: 1.06, textWrap: 'balance' }}
        >
          MORE THAN A MEASUREMENT OF TIME.
        </h2>

        <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#C5C1B9] sm:text-lg">
          Inspired by the art of traditional watchmaking, CHRONOS represents the perfect balance
          between engineering, elegance and timeless design.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs tracking-[0.2em] text-[#9E9B93] uppercase">
          <span>Hand-Assembled in Geneva</span>
          <span aria-hidden="true" className="text-[#C8A464]">
            ·
          </span>
          <span>COSC Chronometer Certified</span>
          <span aria-hidden="true" className="text-[#C8A464]">
            ·
          </span>
          <span>Individual Serial Engraving</span>
        </div>
      </div>
    </section>
  );
};
