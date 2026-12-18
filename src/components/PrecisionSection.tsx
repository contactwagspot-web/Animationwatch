import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Watch } from 'lucide-react';
import { PRECISION_MEDIA } from '../data/watches';

gsap.registerPlugin(ScrollTrigger);

export const PrecisionSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const goldLineRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (goldLineRef.current) {
        gsap.fromTo(
          goldLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }

      if (copyRef.current) {
        gsap.fromTo(
          copyRef.current,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              once: true,
            },
          }
        );
      }

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { yPercent: -5 },
          {
            yPercent: 5,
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#0D0D10] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-stretch gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left Editorial Narrative */}
        <div ref={copyRef} className="flex flex-col justify-center lg:col-span-6">
          <div className="mb-6 flex items-center gap-4">
            <div ref={goldLineRef} className="h-px w-14 origin-left bg-[#C8A464]" />
            <span className="text-xs font-medium tracking-[0.26em] text-[#C8A464] uppercase">
              The Art of Precision
            </span>
          </div>

          <h2
            className="font-editorial text-4xl font-normal tracking-[0.02em] text-[#F5F3EE] sm:text-5xl lg:text-6xl"
            style={{ lineHeight: 1.06, textWrap: 'balance' }}
          >
            ENGINEERED TO PERFECTION.
          </h2>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-[#A8A49B] sm:text-lg">
            Every second tells a story of craftsmanship, precision and mechanical excellence.
            Discover the extraordinary engineering hidden inside every CHRONOS timepiece.
          </p>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
            <div>
              <p className="font-mono-specs text-xl font-medium text-[#F5F3EE] sm:text-2xl">
                28,800
              </p>
              <p className="mt-1 text-xs tracking-[0.12em] text-[#9E9B93] uppercase">
                Vibrations / Hr
              </p>
            </div>
            <div>
              <p className="font-mono-specs text-xl font-medium text-[#F5F3EE] sm:text-2xl">
                312
              </p>
              <p className="mt-1 text-xs tracking-[0.12em] text-[#9E9B93] uppercase">
                Caliber Parts
              </p>
            </div>
            <div>
              <p className="font-mono-specs text-xl font-medium text-[#E4C98E] sm:text-2xl">
                ±2s
              </p>
              <p className="mt-1 text-xs tracking-[0.12em] text-[#9E9B93] uppercase">
                Daily Precision
              </p>
            </div>
          </div>
        </div>

        {/* Right Macro Horological Media */}
        <div className="relative overflow-hidden border border-white/10 bg-[#050505] lg:col-span-6">
          <div className="aspect-[4/3] h-full w-full overflow-hidden">
            {!imgError ? (
              <img
                ref={imageRef}
                src={PRECISION_MEDIA.caliberMacro}
                alt="Macro view of CHRONOS Swiss mechanical watch caliber with champagne gold balance wheel and Côtes de Genève bridges"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full scale-110 object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#09090B] text-[#9E9B93]">
                <Watch className="h-10 w-10 text-[#C8A464]" strokeWidth={1.25} />
                <span className="font-editorial text-lg text-[#F5F3EE]">Calibre CH-890</span>
              </div>
            )}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent"
          />
          <div className="absolute right-6 bottom-5 left-6 flex items-center justify-between text-xs tracking-[0.16em] text-[#D8D4CC] uppercase">
            <span>Calibre CH-890</span>
            <span className="font-mono-specs text-[#C8A464]">25 Jewels · Geneva</span>
          </div>
        </div>
      </div>
    </section>
  );
};
