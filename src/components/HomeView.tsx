import React from 'react';
import { Category, MenuItem, RestaurantConfig } from '../types';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import { BarbosLogo } from './BarbosLogo';
import { BrandItemGraphic } from './BrandItemGraphic';
import { ArrowRight, Plus } from 'lucide-react';

interface HomeViewProps {
  config: RestaurantConfig;
  onGoToMenu: (category?: Category) => void;
  onSelectItem: (item: MenuItem) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  config,
  onGoToMenu,
  onSelectItem,
}) => {
  const highlightedItems = MENU_ITEMS.filter((item) => item.isHighlight);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-8 space-y-10 md:space-y-12">
      {/* Hero Banner: Edge-to-edge showcase pairing the 3-burger photo and dominant headline */}
      <section className="rounded-[16px] overflow-hidden bg-[#FFFDF9] dark:bg-zinc-950 border-2 border-[#C8102E]/65 dark:border-amber-500/45 shadow-xl dark:shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Headline, Brand Mark & Primary CTA */}
          <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col justify-between p-5 sm:p-7 lg:p-6 xl:p-9 bg-[#FFFDF9] dark:bg-zinc-950">
            <div className="space-y-3.5 sm:space-y-4">
              <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1 pb-3 border-b-2 border-dotted border-[#C8102E]/45 dark:border-amber-400/45">
                <BarbosLogo size="sm" tone="on-surface" />
                <span className="text-zinc-400 dark:text-zinc-600" aria-hidden="true">·</span>
                <span className="text-xs font-bold text-[#B91C1C] dark:text-amber-400 uppercase tracking-[0.15em]">
                  Recife, PE
                </span>
              </div>

              <h1 className="font-brand text-[34px] sm:text-5xl lg:text-[40px] xl:text-[50px] uppercase tracking-wide text-zinc-950 dark:text-white leading-[0.98] text-balance">
                Do Smash <span className="font-numeric font-extrabold text-[#C8102E] dark:text-amber-400">90g</span> aos Nobres de <span className="font-numeric font-extrabold text-[#C8102E] dark:text-amber-400">180g</span>, feito na chapa para você.
              </h1>

              <p className="text-zinc-700 dark:text-zinc-300 text-sm sm:text-[15px] leading-relaxed">
                Receitas da família Barbosa preparadas no pão bola com carnes de 90g e 180g, molho barbecue e maionese caseira.
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onGoToMenu()}
                  className="w-full sm:w-auto min-h-[50px] px-7 py-3 rounded-[10px] bg-[#C8102E] hover:bg-[#A60D26] text-white dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-zinc-950 font-extrabold text-sm sm:text-base uppercase tracking-wider inline-flex items-center justify-center gap-2.5 shadow-sm transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF9] dark:focus-visible:ring-offset-zinc-950"
                >
                  <span>Ver cardápio e pedir</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="mt-5 pt-3.5 border-t border-[#E5DAC7] dark:border-zinc-800 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-600 dark:text-zinc-400 font-medium">
              <span>{config.addressFull}</span>
              <span aria-hidden="true">·</span>
              <span>Seg a Sex: {config.hours.weekdays}</span>
              <span aria-hidden="true">·</span>
              <span>Sáb: {config.hours.saturdays}</span>
              <span aria-hidden="true">·</span>
              <span>Dom: {config.hours.sundays}</span>
            </div>
          </div>

          {/* Full-bleed 3-Burger Hero Photo */}
          <div className="lg:col-span-7 order-1 lg:order-2 relative bg-zinc-950 aspect-video lg:aspect-auto lg:min-h-[370px] xl:min-h-[420px] border-b-2 lg:border-b-0 lg:border-l-2 border-dotted border-[#C8102E]/55 dark:border-amber-400/50 overflow-hidden">
            <img
              src={`${import.meta.env.BASE_URL}assets/aistudio/234249_10_5igq_eeee239b.jpg`}
              alt="Três hambúrgueres artesanais da Barbos Burguer sobre mesa de madeira"
              className="w-full h-full object-cover object-center block"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* 4 Category Shortcuts */}
      <section aria-labelledby="home-categories-heading" className="space-y-5">
        <div className="flex items-end justify-between gap-4 border-b border-[#E5DAC7] dark:border-zinc-800 pb-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B91C1C] dark:text-amber-400">
              Categorias
            </p>
            <h2 id="home-categories-heading" className="font-brand text-2xl sm:text-3xl uppercase tracking-wide text-zinc-950 dark:text-white mt-0.5">
              Explore o Cardápio
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onGoToMenu()}
            className="min-h-[44px] px-3 text-xs sm:text-sm font-bold text-[#B91C1C] hover:text-[#9E0B22] dark:text-amber-400 dark:hover:text-amber-300 inline-flex items-center gap-1.5 whitespace-nowrap rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
          >
            <span>Cardápio completo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MENU_CATEGORIES.map((cat) => {
            const isNobre = cat.accent === 'red';
            const isDuplo = cat.accent === 'orange';

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onGoToMenu(cat.id)}
                className={`text-left rounded-[16px] p-5 bg-[#FFFDF9] dark:bg-zinc-900 border transition-all duration-150 hover:-translate-y-0.5 flex flex-col justify-between gap-4 min-h-[140px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400 ${
                  isNobre
                    ? 'border-[#C8102E]/65 hover:border-[#C8102E] dark:border-red-600/60 dark:hover:border-red-500'
                    : isDuplo
                    ? 'border-[#E5DAC7] hover:border-[#C8102E] dark:border-orange-500/40 dark:hover:border-orange-400'
                    : 'border-[#E5DAC7] hover:border-[#C8102E] dark:border-zinc-800 dark:hover:border-amber-400'
                }`}
              >
                <div>
                  <span
                    className={`inline-block font-brand text-xs uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-[6px] mb-2.5 ${
                      isNobre
                        ? 'bg-zinc-950 text-white border border-[#C8102E] dark:bg-red-600 dark:text-white dark:border-red-600'
                        : isDuplo
                        ? 'bg-[#C8102E] text-white dark:bg-orange-500 dark:text-zinc-950'
                        : 'bg-[#C8102E] text-white dark:bg-amber-400 dark:text-zinc-950'
                    }`}
                  >
                    {cat.title}
                  </span>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium leading-snug">
                    {cat.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#E5DAC7] dark:border-zinc-800">
                  <span className="text-xs font-bold text-[#B91C1C] dark:text-amber-400 tabular-nums">
                    {cat.summaryPrice}
                  </span>
                  <ArrowRight className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Real Menu Highlights */}
      <section aria-labelledby="home-highlights-heading" className="space-y-5">
        <div className="border-b border-[#E5DAC7] dark:border-zinc-800 pb-3">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B91C1C] dark:text-amber-400">
            Seleção do Cardápio
          </p>
          <h2 id="home-highlights-heading" className="font-brand text-2xl sm:text-3xl uppercase tracking-wide text-zinc-950 dark:text-white mt-0.5">
            Destaques da Casa
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {highlightedItems.map((item) => {
            const isNobre = item.category === 'nobres';
            return (
              <article
                key={item.id}
                className={`group rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-900 border p-4 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5 ${
                  isNobre
                    ? 'border-[#C8102E]/60 hover:border-[#C8102E] dark:border-red-600/50 dark:hover:border-red-500'
                    : 'border-[#E5DAC7] hover:border-[#C8102E] dark:border-zinc-800 dark:hover:border-amber-400/80'
                }`}
              >
                <div className="space-y-3">
                  <BrandItemGraphic
                    category={item.category}
                    specLabel={item.specLabel}
                    itemName={item.name}
                    image={item.image}
                    variant="top"
                  />
                  <div>
                    <h3 className="font-brand text-2xl uppercase tracking-wide text-zinc-950 dark:text-white">
                      {item.name}
                    </h3>
                    <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mt-1.5">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E5DAC7] dark:border-zinc-800">
                  <span className="font-numeric font-extrabold text-xl sm:text-2xl text-[#B91C1C] dark:text-amber-400 whitespace-nowrap">
                    R$ {item.price.toFixed(2).replace('.', ',')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="min-h-[44px] px-4 rounded-[10px] bg-[#C8102E] hover:bg-[#A60D26] text-white dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-zinc-950 font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Adicionar</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
