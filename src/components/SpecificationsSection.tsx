import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, Cog, Diamond, Shield } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const SPECIFICATIONS = [
  {
    label: 'Movement',
    value: 'Automatic Mechanical',
    detail: 'In-house self-winding caliber with bidirectional 22k gold rotor.',
    Icon: Cog,
  },
  {
    label: 'Case',
    value: 'Premium Stainless Steel',
    detail: 'Hand-brushed 904L alloy flanks with mirror-chamfered bezels.',
    Icon: Shield,
  },
  {
    label: 'Crystal',
    value: 'Sapphire Crystal',
    detail: 'Scratch-resistant curved crystal with dual anti-reflective coating.',
    Icon: Diamond,
  },
  {
    label: 'Power Reserve',
    value: '72 Hours',
    detail: 'Twin-barrel architecture maintaining constant amplitude for three days.',
    Icon: Clock,
  },
] as const;

export const SpecificationsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.spec-item',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="border-t border-white/10 bg-[#050505] py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.26em] text-[#C8A464] uppercase">
              Technical Architecture
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-normal tracking-[0.02em] text-[#F5F3EE] sm:text-4xl">
              Watch Specifications
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9E9B93]">
            Every CHRONOS timepiece undergoes 500 hours of thermal, pressure, and positional testing
            prior to final certification.
          </p>
        </div>

        <div className="grid grid-cols-1 divide-y divide-white/10 border border-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {SPECIFICATIONS.map(({ label, value, detail, Icon }, idx) => (
            <div
              key={label}
              className={`spec-item group relative flex flex-col justify-between bg-[#050505] p-8 transition-colors duration-300 hover:bg-[#0B0B0E] ${
                idx >= 2 ? 'sm:border-t sm:border-white/10 lg:border-t-0' : ''
              }`}
            >
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <Icon
                    className="h-6 w-6 text-[#C8A464] transition-transform duration-300 group-hover:scale-105"
                    strokeWidth={1.25}
                  />
                  <span className="font-mono-specs text-[11px] tracking-[0.2em] text-[#78756E]">
                    0{idx + 1}
                  </span>
                </div>

                <p className="text-xs font-medium tracking-[0.2em] text-[#9E9B93] uppercase">
                  {label}
                </p>
                <h3 className="font-editorial mt-2 text-2xl font-normal text-[#F5F3EE]">
                  {value}
                </h3>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#8D8981]">{detail}</p>

              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#C8A464] transition-transform duration-300 group-hover:scale-x-100"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
