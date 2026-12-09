import React, { useEffect, useState } from 'react';
import { Category } from '../types';

interface BrandItemGraphicProps {
  category: Category;
  specLabel: string;
  itemName: string;
  image?: string;
  compact?: boolean;
  variant?: 'row' | 'top';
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
  image,
  compact = false,
  variant = 'row',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [image]);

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

  const containerSizeClass = compact
    ? 'w-20 aspect-[4/3] shrink-0'
    : variant === 'top'
    ? 'w-full aspect-[4/3]'
    : 'w-full aspect-[4/3] sm:w-44 sm:h-[132px] sm:aspect-auto shrink-0';

  if (image && !imgFailed) {
    return (
      <div
        className={`${containerSizeClass} rounded-[10px] overflow-hidden border border-[#E5DAC7] dark:border-zinc-800 bg-zinc-950`}
      >
        <img
          src={image}
          alt={itemName}
          className="w-full h-full object-cover object-[50%_58%] block transition-transform duration-300 group-hover:scale-[1.03]"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  if (compact) {
    return (
      <div
        className={`${containerSizeClass} rounded-[10px] bg-[#FAF5EB] dark:bg-zinc-950 border border-dotted ${dottedBorderClass} flex flex-col items-center justify-center p-1.5 text-center select-none`}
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
      className={`relative ${containerSizeClass} rounded-[10px] bg-[#F3ECE0] dark:bg-zinc-950 p-2 flex flex-col justify-between overflow-hidden border border-[#E5DAC7] dark:border-zinc-800 select-none`}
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
