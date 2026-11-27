import React from 'react';

export const FallbackHeroBackdrop: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="absolute right-[8%] top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full border border-[#C9A24D]/30 sm:h-[520px] sm:w-[520px]" />
      <div className="absolute right-[11%] top-1/2 h-[300px] w-[300px] -translate-y-1/2 rounded-full border border-[#17324A] sm:h-[420px] sm:w-[420px]" />
    </div>
  );
};
