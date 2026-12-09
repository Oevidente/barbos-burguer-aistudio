import React, { useState } from 'react';
import { ActiveTab } from '../types';
import { BarbosLogo } from './BarbosLogo';
import { ShoppingBag, Menu, X, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  cartCount: number;
  openCart: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  openCart,
  theme,
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'inicio', label: 'Início' },
    { id: 'destaques', label: 'Destaques' },
    { id: 'sobre', label: 'Sobre nós' },
    { id: 'localizacoes', label: 'Localizações' },
    { id: 'contato', label: 'Contato' },
  ];

  const handleNavClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 bg-[#C8102E] dark:bg-zinc-950/95 backdrop-blur-md text-white border-b border-[#9E0B22] dark:border-zinc-800 transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[10px] border border-white/25 dark:border-zinc-800 bg-[#A60D26] dark:bg-zinc-900 text-white hover:bg-[#8E0A20] dark:hover:border-amber-400/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white dark:focus-visible:ring-amber-400"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('inicio')}
            className="flex items-center text-left py-1 rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white dark:focus-visible:ring-amber-400"
            aria-label="Ir para o início da Barbos Burguer"
          >
            <BarbosLogo size="sm" tone="on-header" />
          </button>
        </div>

        {/* Zone 2: Desktop Single-Line Text Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Navegação principal">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative min-h-[44px] px-1 flex items-center text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white dark:focus-visible:ring-amber-400 rounded-[6px] ${
                  isActive
                    ? 'text-white dark:text-amber-400'
                    : 'text-red-50/90 hover:text-white dark:text-zinc-300 dark:hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="absolute bottom-1.5 left-0 right-0 h-[2px] bg-[#FAF5EB] dark:bg-amber-400 rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Primary Order CTA + Cart Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? 'Mudar para tema claro da marca' : 'Mudar para modo escuro'}
            title={isDark ? 'Tema claro (Vermelho)' : 'Modo escuro (Preto e Laranja)'}
            className="w-11 h-11 rounded-[10px] bg-[#A60D26] hover:bg-[#8E0A20] border border-white/25 text-white dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:border-zinc-700 dark:hover:border-amber-400/70 dark:text-amber-400 inline-flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white dark:focus-visible:ring-amber-400"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('cardapio')}
            className={`h-11 px-3.5 sm:px-5 rounded-[10px] font-bold text-xs sm:text-sm uppercase tracking-wider whitespace-nowrap shrink-0 transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white dark:focus-visible:ring-amber-400 ${
              activeTab === 'cardapio'
                ? 'bg-zinc-950 text-white ring-2 ring-white/60 dark:bg-amber-300 dark:text-zinc-950 dark:ring-amber-400/50'
                : 'bg-[#FAF5EB] hover:bg-white text-[#9E0B22] dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-zinc-950'
            }`}
          >
            Fazer pedido
          </button>

          <button
            type="button"
            onClick={openCart}
            id="cart-trigger-btn"
            className="h-11 px-3 sm:px-4 rounded-[10px] bg-zinc-950 hover:bg-zinc-900 border border-zinc-950 text-white dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:border-zinc-700 dark:hover:border-amber-400/70 font-semibold text-xs sm:text-sm whitespace-nowrap shrink-0 inline-flex items-center gap-2 transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white dark:focus-visible:ring-amber-400"
            aria-label={`Abrir carrinho com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
          >
            <ShoppingBag className="w-4 h-4 text-[#FAF5EB] dark:text-amber-400 shrink-0" />
            <span className="hidden sm:inline">Carrinho</span>
            {cartCount > 0 && (
              <span className="bg-[#FAF5EB] text-[#9E0B22] dark:bg-amber-400 dark:text-zinc-950 text-xs font-extrabold tabular-nums px-1.5 py-0.5 rounded-[6px] min-w-[22px] text-center leading-none">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          className="lg:hidden border-t border-[#9E0B22] dark:border-zinc-800 bg-[#B00E28] dark:bg-zinc-950 px-4 py-3 space-y-1"
          aria-label="Navegação mobile"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full min-h-[44px] px-3 rounded-[10px] flex items-center justify-between text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white dark:focus-visible:ring-amber-400 ${
                  isActive
                    ? 'bg-zinc-950 text-white border-b-2 border-[#FAF5EB] dark:bg-zinc-900 dark:text-amber-400 dark:border-amber-400'
                    : 'text-red-50 hover:bg-[#9E0B22] hover:text-white dark:text-zinc-200 dark:hover:bg-zinc-900/70'
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="text-xs font-bold">Atual</span>}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNavClick('cardapio')}
            aria-current={activeTab === 'cardapio' ? 'page' : undefined}
            className={`w-full min-h-[44px] px-3 rounded-[10px] flex items-center justify-between text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white dark:focus-visible:ring-amber-400 ${
              activeTab === 'cardapio'
                ? 'bg-zinc-950 text-white border-b-2 border-[#FAF5EB] dark:bg-zinc-900 dark:text-amber-400 dark:border-amber-400'
                : 'text-red-50 hover:bg-[#9E0B22] hover:text-white dark:text-zinc-200 dark:hover:bg-zinc-900/70'
            }`}
          >
            <span>Cardápio completo</span>
          </button>
        </nav>
      )}
    </header>
  );
};
