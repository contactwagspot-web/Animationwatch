import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Watch } from 'lucide-react';
import { WATCH_COLLECTION, type WatchProduct } from '../data/watches';

gsap.registerPlugin(ScrollTrigger);

interface CollectionSectionProps {
  onSelectWatch: (watch: WatchProduct) => void;
}

export const CollectionSection: React.FC<CollectionSectionProps> = ({ onSelectWatch }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const goldDividerRef = useRef<HTMLDivElement | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (goldDividerRef.current) {
        gsap.fromTo(
          goldDividerRef.current,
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

      gsap.fromTo(
        '.watch-card',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="border-t border-white/10 bg-[#0D0D10] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 flex items-center gap-4">
              <div ref={goldDividerRef} className="h-px w-12 origin-left bg-[#C8A464]" />
              <span className="text-xs font-medium tracking-[0.26em] text-[#C8A464] uppercase">
                Signature Timepieces
              </span>
            </div>
            <h2
              className="font-editorial text-4xl font-normal tracking-[0.02em] text-[#F5F3EE] sm:text-5xl lg:text-6xl"
              style={{ lineHeight: 1.05, textWrap: 'balance' }}
            >
              THE COLLECTION.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#9E9B93]">
            Three flagship mechanical references crafted in limited annual allocations at our
            Geneva workshop.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {WATCH_COLLECTION.map((watch) => {
            const hasFailed = Boolean(failedImages[watch.id]);
            return (
              <article
                key={watch.id}
                className="watch-card group flex flex-col justify-between border border-white/10 bg-[#050505] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C8A464]/50"
              >
                <div>
                  {/* 4:3 Studio Product Photography */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#050505]">
                    {!hasFailed ? (
                      <img
                        src={watch.image}
                        alt={`${watch.name} — ${watch.subtitle}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [watch.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#09090B]">
                        <Watch className="h-10 w-10 text-[#C8A464]" strokeWidth={1.25} />
                        <span className="font-editorial text-xl text-[#F5F3EE]">{watch.name}</span>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/45 via-transparent to-transparent"
                    />
                  </div>

                  {/* Card Details */}
                  <div className="p-7 pb-0">
                    <p className="font-mono-specs truncate text-[11px] tracking-[0.18em] text-[#9E9B93] uppercase">
                      {watch.reference} · {watch.edition}
                    </p>
                    <h3 className="font-editorial mt-3 text-2xl font-normal tracking-[0.04em] text-[#F5F3EE]">
                      {watch.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A8A49B]">
                      {watch.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 px-7 py-5">
                  <span className="font-mono-specs text-lg font-medium text-[#E4C98E]">
                    {watch.price}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectWatch(watch)}
                    aria-label={`View Details for ${watch.name}`}
                    className="inline-flex items-center gap-2 border border-white/15 bg-transparent px-4 py-2 text-xs font-medium tracking-[0.16em] text-[#F5F3EE] uppercase whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#C8A464] hover:bg-[#C8A464] hover:text-[#050505] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E4C98E]"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
