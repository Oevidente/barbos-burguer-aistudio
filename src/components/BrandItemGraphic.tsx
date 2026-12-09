import React from 'react';
import { Category } from '../types';

interface BrandItemGraphicProps {
  category: Category;
  specLabel: string;
  itemName: string;
  compact?: boolean;
}

const CATEGORY_LABEL: Record<Category, string> = {
  simples: 'SIMPLES',
  duplos: 'DUPLOS',
  nobres: 'NOBRES',
  bebidas: 'BEBIDAS',
};

export const BrandItemGraphic: React.FC<BrandItemGraphicProps> = ({
  category,
  specLabel,
  itemName,
  compact = false,
}) => {
  const isNobre = category === 'nobres';
  const isDuplo = category === 'duplos';

  const dottedBorderClass = isNobre
    ? 'border-[#C8102E]/75 dark:border-red-500/65'
    : isDuplo
    ? 'border-[#C8102E]/60 dark:border-orange-500/65'
    : 'border-[#C8102E]/60 dark:border-amber-400/65';

  const kickerClass = isNobre
    ? 'text-[#9E0B22] dark:text-white'
    : isDuplo
    ? 'text-[#B91C1C] dark:text-orange-400'
    : 'text-[#B91C1C] dark:text-amber-400';

  const accentBarClass = isNobre
    ? 'bg-[#C8102E] dark:bg-red-600'
    : isDuplo
    ? 'bg-[#C8102E] dark:bg-orange-500'
    : 'bg-[#C8102E] dark:bg-amber-400';

  if (compact) {
    return (
      <div
        className={`w-16 h-16 shrink-0 rounded-[10px] bg-[#FAF5EB] dark:bg-zinc-950 border border-dotted ${dottedBorderClass} flex flex-col items-center justify-center p-1.5 text-center select-none`}
        aria-hidden="true"
      >
        <span className={`font-brand text-[10px] uppercase tracking-wider ${kickerClass} leading-none`}>
          {CATEGORY_LABEL[category] || 'ITEM'}
        </span>
        <span className="font-numeric font-extrabold text-[11px] text-zinc-950 dark:text-white uppercase leading-tight mt-1">
          {specLabel}
        </span>
      </div>
    );
  }

  return (
    <div
      className="relative w-full sm:w-36 h-28 sm:h-full min-h-[112px] shrink-0 rounded-[10px] bg-[#F3ECE0] dark:bg-zinc-950 p-2 flex flex-col justify-between overflow-hidden border border-[#E5DAC7] dark:border-zinc-800 select-none"
      aria-hidden="true"
    >
      <div
        className={`w-full h-full rounded-[6px] border-2 border-dotted ${dottedBorderClass} p-3 flex flex-col items-center justify-center text-center relative`}
      >
        <span className={`font-brand text-[11px] uppercase tracking-[0.14em] ${kickerClass}`}>
          {CATEGORY_LABEL[category] || 'ITEM'}
        </span>
        <div className={`w-8 h-[2px] ${accentBarClass} my-1.5`} />
        <span className="font-numeric font-extrabold text-sm sm:text-[15px] text-zinc-950 dark:text-white uppercase leading-none tracking-tight">
          {specLabel}
        </span>
        <span className="text-[10px] text-zinc-600 dark:text-zinc-400 font-medium mt-1.5 line-clamp-1 max-w-full px-1">
          {itemName}
        </span>
      </div>
    </div>
  );
};
