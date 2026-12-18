import React, { useEffect, useState } from 'react';
import { Watch, X } from 'lucide-react';
import type { WatchProduct } from '../data/watches';

interface WatchDetailModalProps {
  watch: WatchProduct | null;
  onClose: () => void;
  onInquire: (watchName: string) => void;
}

export const WatchDetailModal: React.FC<WatchDetailModalProps> = ({
  watch,
  onClose,
  onInquire,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [watch?.id]);

  useEffect(() => {
    if (!watch) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [watch, onClose]);

  if (!watch) return null;

  const specRows = [
    { label: 'Caliber', value: watch.caliber },
    { label: 'Case Architecture', value: watch.caseMaterial },
    { label: 'Dimensions', value: watch.diameter },
    { label: 'Crystal', value: watch.crystal },
    { label: 'Power Reserve', value: watch.powerReserve },
    { label: 'Water Resistance', value: watch.waterResistance },
    { label: 'Strap / Bracelet', value: watch.strap },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-watch-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto border border-white/15 bg-[#09090C] lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close timepiece details"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-[#050505]/90 text-[#F5F3EE] transition-colors hover:border-[#C8A464] hover:text-[#E4C98E] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E4C98E]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Image Column */}
        <div className="flex flex-col justify-between border-b border-white/10 bg-[#050505] lg:col-span-5 lg:border-r lg:border-b-0">
          <div className="aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:h-full">
            {!imgError ? (
              <img
                src={watch.image}
                alt={`${watch.name} studio detail`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[260px] w-full flex-col items-center justify-center gap-3 bg-[#08080A]">
                <Watch className="h-10 w-10 text-[#C8A464]" strokeWidth={1.25} />
                <span className="font-editorial text-lg text-[#F5F3EE]">{watch.name}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Specifications & Inquiry Module */}
        <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
          <div>
            <p className="font-mono-specs text-xs tracking-[0.2em] text-[#C8A464] uppercase">
              {watch.reference} · {watch.edition}
            </p>
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
              <h3
                id="modal-watch-title"
                className="font-editorial text-3xl font-normal tracking-[0.03em] text-[#F5F3EE] sm:text-4xl"
              >
                {watch.name}
              </h3>
              <span className="font-mono-specs text-xl font-medium text-[#E4C98E]">
                {watch.price}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#A8A49B]">{watch.story}</p>

            <dl className="mt-7 divide-y divide-white/10 border-t border-b border-white/10">
              {specRows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center sm:gap-4"
                >
                  <dt className="text-xs tracking-[0.14em] text-[#8D8981] uppercase">
                    {row.label}
                  </dt>
                  <dd className="text-sm text-[#F5F3EE] sm:text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onInquire(watch.name)}
              className="flex-1 border border-[#C8A464] bg-[#C8A464] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#050505] uppercase whitespace-nowrap transition-colors hover:bg-[#E4C98E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C98E]"
            >
              Inquire About This Timepiece
            </button>
            <button
              type="button"
              onClick={onClose}
              className="border border-white/15 bg-transparent px-5 py-3.5 text-xs font-medium tracking-[0.16em] text-[#D8D4CC] uppercase whitespace-nowrap transition-colors hover:border-white/35 hover:text-[#F5F3EE]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
