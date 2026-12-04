import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  compact = false,
}) => {
  const isLight = variant === 'light';
  const primaryText = isLight ? 'text-[#F8F5EF]' : 'text-[#151515]';
  const secondaryText = isLight ? 'text-[#D9CCB8]' : 'text-[#5C564E]';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${
          isLight
            ? 'border-[#C6A66B]/70 bg-[#151515]/80'
            : 'border-[#C6A66B] bg-[#151515]'
        }`}
      >
        <span className="absolute inset-[3px] rounded-full border border-[#C6A66B]/30" />
        <span className="font-editorial text-[15px] font-medium tracking-[0.06em] text-[#C6A66B]">
          WP
        </span>
      </span>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-editorial whitespace-nowrap text-[16px] sm:text-[18px] font-semibold tracking-[0.02em] ${primaryText}`}
          >
            Lucknow Wedding Planner
          </span>
          <span
            className={`mt-1 hidden whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.2em] sm:block ${secondaryText}`}
          >
            Creating Entrances · Crafting Memories
          </span>
        </span>
      )}
    </span>
  );
};
