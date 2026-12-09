import React, { useEffect, useRef, useState } from 'react';
import { Category, MenuItem } from '../types';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import { BrandItemGraphic } from './BrandItemGraphic';
import { Search, Plus, X, Info } from 'lucide-react';

interface MenuSectionProps {
  onSelectItem: (item: MenuItem) => void;
  initialCategory?: Category | null;
  onClearInitialCategory?: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  onSelectItem,
  initialCategory,
  onClearInitialCategory,
}) => {
  const [activeCategory, setActiveCategory] = useState<Category>(initialCategory || 'simples');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const sectionRefs = useRef<Record<Category, HTMLElement | null>>({
    simples: null,
    duplos: null,
    nobres: null,
    bebidas: null,
  });

  const normalizedQuery = searchQuery.trim().toLowerCase();

  useEffect(() => {
    if (initialCategory) {
      setActiveCategory(initialCategory);
      const target = sectionRefs.current[initialCategory];
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
      onClearInitialCategory?.();
    }
  }, [initialCategory, onClearInitialCategory]);

  useEffect(() => {
    if (normalizedQuery) return;

    const handleScroll = () => {
      const offset = 180;
      let current: Category = 'simples';

      for (const cat of MENU_CATEGORIES) {
        const el = sectionRefs.current[cat.id];
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            current = cat.id;
          }
        }
      }
      setActiveCategory(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [normalizedQuery]);

  const scrollToCategory = (category: Category) => {
    setActiveCategory(category);
    if (normalizedQuery) {
      setSearchQuery('');
      setTimeout(() => {
        sectionRefs.current[category]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    sectionRefs.current[category]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredByCategory = MENU_CATEGORIES.map((cat) => {
    const items = MENU_ITEMS.filter((item) => {
      if (item.category !== cat.id) return false;
      if (!normalizedQuery) return true;
      return (
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery)
      );
    });
    return { ...cat, items };
  }).filter((group) => group.items.length > 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-10 space-y-6">
      {/* Header & Search */}
      <section className="rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-950 border border-[#C8102E]/45 dark:border-amber-500/40 p-2 sm:p-3">
        <div className="rounded-[12px] border-2 border-dotted border-[#C8102E]/80 dark:border-amber-400/75 px-5 py-6 sm:px-8 sm:py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B91C1C] dark:text-amber-400">
              Cardápio Digital · Barbos Burguer
            </p>
            <h1 className="font-brand text-3xl sm:text-5xl uppercase tracking-wide text-zinc-950 dark:text-white leading-none">
              Cardápio &amp; Pedidos
            </h1>
            <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
              Selecione um item para definir quantidade, observações e adicionar ao carrinho.
            </p>
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por nome ou ingrediente..."
              aria-label="Buscar no cardápio por nome ou ingrediente"
              className="w-full min-h-[44px] bg-white dark:bg-zinc-900 border border-[#D4C7B2] dark:border-zinc-700 rounded-[10px] pl-10 pr-10 py-2.5 text-sm text-zinc-950 dark:text-white placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none focus:border-[#C8102E] dark:focus:border-amber-400 focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-[8px] flex items-center justify-center text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
                aria-label="Limpar busca"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Sticky Category Bar (Scrollspy + Anchor) */}
      <div className="sticky top-16 z-30 bg-[#FAF5EB]/95 dark:bg-zinc-950/95 backdrop-blur-md py-3 border-b border-[#E5DAC7] dark:border-zinc-800">
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar"
          role="tablist"
          aria-label="Categorias do cardápio"
        >
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id && !normalizedQuery;
            const isNobre = cat.accent === 'red';
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => scrollToCategory(cat.id)}
                className={`min-h-[44px] px-4 sm:px-5 rounded-[10px] font-brand text-base sm:text-lg uppercase tracking-wider whitespace-nowrap shrink-0 border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400 ${
                  isActive
                    ? isNobre
                      ? 'bg-zinc-950 border-zinc-950 text-white dark:bg-red-600 dark:border-red-500 dark:text-white'
                      : 'bg-[#C8102E] border-[#C8102E] text-white dark:bg-amber-400 dark:border-amber-400 dark:text-zinc-950'
                    : isNobre
                    ? 'bg-[#FFFDF9] border-[#C8102E]/70 text-zinc-950 hover:border-[#C8102E] dark:bg-zinc-900 dark:border-red-500/70 dark:text-white dark:hover:border-red-400 dark:hover:bg-red-950/40'
                    : 'bg-[#FFFDF9] border-[#E5DAC7] text-zinc-900 hover:border-[#C8102E] dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-200 dark:hover:border-amber-400/70 dark:hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Sections */}
      {filteredByCategory.length > 0 ? (
        <div className="space-y-10">
          {filteredByCategory.map((group) => {
            const isNobre = group.accent === 'red';
            const isDuplo = group.accent === 'orange';

            return (
              <section
                key={group.id}
                id={`cat-${group.id}`}
                ref={(el) => {
                  sectionRefs.current[group.id] = el;
                }}
                className="scroll-mt-36 space-y-4"
                aria-labelledby={`heading-${group.id}`}
              >
                {/* Category Section Header */}
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[#E5DAC7] dark:border-zinc-800 pb-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-brand text-xl sm:text-2xl uppercase tracking-wider px-3.5 py-1 rounded-[10px] ${
                        isNobre
                          ? 'bg-zinc-950 text-white border border-[#C8102E] dark:bg-red-600 dark:border-red-600'
                          : isDuplo
                          ? 'bg-[#C8102E] text-white dark:bg-orange-500 dark:text-zinc-950'
                          : 'bg-[#C8102E] text-white dark:bg-amber-400 dark:text-zinc-950'
                      }`}
                    >
                      <span id={`heading-${group.id}`}>{group.title}</span>
                    </span>
                    <span className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-medium">
                      {group.subtitle}
                    </span>
                  </div>
                </div>

                {/* 2-Column Desktop / 1-Column Mobile Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  {group.items.map((item) => (
                    <article
                      key={item.id}
                      onClick={() => onSelectItem(item)}
                      className={`rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-900 border p-4 flex flex-col sm:flex-row gap-4 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer group ${
                        isNobre
                          ? 'border-[#C8102E]/60 hover:border-[#C8102E] dark:border-red-600/50 dark:hover:border-red-500'
                          : 'border-[#E5DAC7] hover:border-[#C8102E] dark:border-zinc-800 dark:hover:border-amber-400/80'
                      }`}
                    >
                      <BrandItemGraphic
                        category={item.category}
                        specLabel={item.specLabel}
                        itemName={item.name}
                        image={item.image}
                        variant="row"
                      />

                      <div className="flex-1 flex flex-col justify-between gap-4 min-w-0">
                        <div className="space-y-1.5">
                          <h3 className="font-brand text-2xl uppercase tracking-wide text-zinc-950 group-hover:text-[#B91C1C] dark:text-white dark:group-hover:text-amber-300 transition-colors leading-tight">
                            {item.name}
                          </h3>
                          <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#E5DAC7] dark:border-zinc-800">
                          <span className="font-numeric font-extrabold text-xl sm:text-2xl text-[#B91C1C] dark:text-amber-400 whitespace-nowrap">
                            R$ {item.price.toFixed(2).replace('.', ',')}
                          </span>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectItem(item);
                            }}
                            className="min-h-[44px] px-4 rounded-[10px] bg-[#C8102E] hover:bg-[#A60D26] text-white dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-zinc-950 font-bold text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
                          >
                            <Plus className="w-4 h-4" />
                            <span>Adicionar</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {group.id === 'bebidas' && (
                  <p className="text-xs sm:text-sm text-[#9E0B22] dark:text-amber-300/90 font-semibold pt-1">
                    * Consultar o estabelecimento sobre os sabores disponíveis.
                  </p>
                )}
              </section>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 px-4 rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-900 border border-[#E5DAC7] dark:border-zinc-800 space-y-3">
          <Info className="w-8 h-8 text-[#C8102E] dark:text-amber-400 mx-auto" />
          <p className="text-zinc-950 dark:text-zinc-100 font-bold text-base">
            Nenhum item encontrado para &ldquo;{searchQuery}&rdquo;.
          </p>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm">
            Tente outro nome de hambúrguer ou ingrediente, ou limpe a busca para ver todas as categorias.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="min-h-[44px] px-5 rounded-[10px] bg-[#C8102E] hover:bg-[#A60D26] text-white dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-zinc-950 font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
          >
            Limpar busca
          </button>
        </div>
      )}
    </div>
  );
};
