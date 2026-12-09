import React from 'react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data/menuData';
import { BrandItemGraphic } from './BrandItemGraphic';
import { Plus, ArrowRight } from 'lucide-react';

interface HighlightsViewProps {
  onSelectItem: (item: MenuItem) => void;
  onGoToMenu: () => void;
}

export const HighlightsView: React.FC<HighlightsViewProps> = ({
  onSelectItem,
  onGoToMenu,
}) => {
  const highlights = MENU_ITEMS.filter((item) => item.isHighlight);
  const fullBurgers = MENU_ITEMS.filter((item) => item.category !== 'bebidas');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-10">
      {/* Page Hero */}
      <section className="rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-950 border border-[#C8102E]/45 dark:border-amber-500/40 p-2 sm:p-3">
        <div className="rounded-[12px] border-2 border-dotted border-[#C8102E]/80 dark:border-amber-400/75 px-5 py-8 sm:px-8 sm:py-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B91C1C] dark:text-amber-400">
              Seleção Oficial · Preços do Cardápio
            </p>
            <h1 className="font-brand text-3xl sm:text-5xl uppercase tracking-wide text-zinc-950 dark:text-white text-balance">
              Destaques Barbos Burguer
            </h1>
            <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
              Conheça os principais hambúrgueres das linhas Simples, Duplos e Nobres preparados na casa, com os ingredientes e valores exatos do nosso cardápio.
            </p>
          </div>

          <button
            type="button"
            onClick={onGoToMenu}
            className="min-h-[44px] px-5 py-2.5 rounded-[10px] bg-[#C8102E] hover:bg-[#A60D26] text-white dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-zinc-950 font-bold text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start md:self-auto transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
          >
            <span>Abrir cardápio completo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Main Highlights Grid */}
      <section aria-labelledby="destaques-principais" className="space-y-4">
        <h2 id="destaques-principais" className="font-brand text-2xl sm:text-3xl uppercase tracking-wide text-zinc-950 dark:text-white border-b border-[#E5DAC7] dark:border-zinc-800 pb-2">
          Principais por Linha
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {highlights.map((item) => {
            const isNobre = item.category === 'nobres';
            return (
              <article
                key={item.id}
                className={`group rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-900 border p-5 flex flex-col justify-between gap-5 ${
                  isNobre
                    ? 'border-[#C8102E]/65 dark:border-red-600/60'
                    : 'border-[#E5DAC7] dark:border-zinc-800'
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
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300 uppercase font-semibold">
                      <span
                        className={
                          isNobre
                            ? 'bg-zinc-950 text-white dark:bg-red-600 px-2 py-0.5 rounded-[4px]'
                            : 'text-[#B91C1C] dark:text-amber-400'
                        }
                      >
                        Linha {item.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.specLabel}</span>
                    </div>
                    <h3 className="font-brand text-2xl sm:text-3xl uppercase tracking-wide text-zinc-950 dark:text-white">
                      {item.name}
                    </h3>
                    <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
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

      {/* Complete Burger Comparison List */}
      <section aria-labelledby="todos-hamburgueres" className="space-y-4">
        <h2 id="todos-hamburgueres" className="font-brand text-2xl sm:text-3xl uppercase tracking-wide text-zinc-950 dark:text-white border-b border-[#E5DAC7] dark:border-zinc-800 pb-2">
          Todos os Hambúrgueres do Cardápio
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fullBurgers.map((item) => {
            const isNobre = item.category === 'nobres';
            return (
              <div
                key={item.id}
                className={`group rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-900 border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isNobre
                    ? 'border-[#C8102E]/65 dark:border-red-600/50'
                    : 'border-[#E5DAC7] dark:border-zinc-800'
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <BrandItemGraphic
                    category={item.category}
                    specLabel={item.specLabel}
                    itemName={item.name}
                    image={item.image}
                    compact
                  />
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300">
                      <span
                        className={`font-bold uppercase ${
                          isNobre
                            ? 'bg-zinc-950 text-white dark:bg-red-600 px-2 py-0.5 rounded-[4px]'
                            : 'text-[#B91C1C] dark:text-amber-400'
                        }`}
                      >
                        {item.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.specLabel}</span>
                    </div>
                    <h3 className="font-brand text-xl uppercase text-zinc-950 dark:text-white">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#E5DAC7] dark:border-zinc-800 shrink-0">
                  <span className="font-numeric font-extrabold text-xl sm:text-2xl text-[#B91C1C] dark:text-amber-400 whitespace-nowrap">
                    R$ {item.price.toFixed(2).replace('.', ',')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="min-h-[44px] px-4 rounded-[10px] bg-zinc-950 hover:bg-[#C8102E] text-white dark:bg-zinc-800 dark:hover:bg-amber-400 dark:hover:text-zinc-950 border border-zinc-950 dark:border-zinc-700 dark:hover:border-amber-400 font-bold text-xs uppercase tracking-wider transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
                  >
                    Pedir
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
