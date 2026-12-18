import React from 'react';

interface LoadingScreenProps {
  progress: number;
  isLoaded: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ progress, isLoaded }) => {
  return (
    <div
      aria-hidden={isLoaded}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] transition-opacity duration-700 ease-out ${
        isLoaded ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-6 px-6 text-center">
        <span className="font-editorial text-3xl tracking-[0.35em] text-[#F5F3EE] sm:text-4xl">
          CHRONOS
        </span>

        <div className="h-px w-52 overflow-hidden bg-white/10 sm:w-64">
          <div
            className="h-full bg-[#C8A464] transition-[width] duration-150 ease-out"
            style={{ width: `${Math.max(4, Math.min(100, progress))}%` }}
          />
        </div>

        <span className="font-mono-specs text-xs tracking-[0.25em] text-[#9E9B93]">
          CALIBRATING MOVEMENT · {String(progress).padStart(2, '0')}%
        </span>
      </div>
    </div>
  );
};
