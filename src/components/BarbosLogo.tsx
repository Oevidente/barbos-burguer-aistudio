import React from 'react';

interface BarbosLogoProps {
  size?: 'sm' | 'md' | 'lg';
  tone?: 'on-header' | 'on-surface';
  className?: string;
}

export const BarbosLogo: React.FC<BarbosLogoProps> = ({
  size = 'sm',
  tone = 'on-surface',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'text-[21px] sm:text-[23px]',
    md: 'text-[30px] sm:text-[36px]',
    lg: 'text-[44px] sm:text-[60px] md:text-[70px]',
  };

  const toneClasses =
    tone === 'on-header'
      ? 'text-white'
      : 'text-[#C8102E] dark:text-white';

  const subToneClasses =
    tone === 'on-header'
      ? 'text-red-50 dark:text-zinc-100'
      : 'text-[#9E0B22] dark:text-zinc-100';

  const letters = ['B', 'U', 'R', 'G', 'U', 'E', 'R'];

  return (
    <span
      className={`inline-flex flex-col items-stretch font-brand uppercase select-none whitespace-nowrap shrink-0 leading-none ${sizeClasses[size]} ${toneClasses} ${className}`}
      aria-label="Barbos Burguer"
    >
      <span className="inline-flex items-baseline justify-center leading-[0.84]" aria-hidden="true">
        <span className="text-[1.18em] leading-[0.84]">B</span>
        <span className="text-[1em] leading-[0.84] tracking-[0.04em] px-[0.02em]">ARBO</span>
        <span className="text-[1.18em] leading-[0.84]">S</span>
      </span>

      <span
        className={`w-full flex items-center justify-between text-[0.52em] leading-[0.9] mt-[0.14em] ${subToneClasses}`}
        aria-hidden="true"
      >
        {letters.map((char, idx) => (
          <span key={idx}>{char}</span>
        ))}
      </span>
    </span>
  );
};
