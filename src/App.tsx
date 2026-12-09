import React, { useEffect, useState } from 'react';
import { ActiveTab, CartItem, CartItemOption, Category, MenuItem, RestaurantConfig } from './types';
import { INITIAL_RESTAURANT_CONFIG } from './data/menuData';
import { Navbar } from './components/Navbar';
import { BarbosLogo } from './components/BarbosLogo';
import { HomeView } from './components/HomeView';
import { HighlightsView } from './components/HighlightsView';
import { MenuSection } from './components/MenuSection';
import { AboutView } from './components/AboutView';
import { LocationView } from './components/LocationView';
import { ContactView } from './components/ContactView';
import { ItemCustomizeModal } from './components/ItemCustomizeModal';
import { CartDrawer } from './components/CartDrawer';
import { AdminSettingsModal } from './components/AdminSettingsModal';
import { Settings, ShoppingBag } from 'lucide-react';

const VALID_CATEGORIES = new Set<string>(['simples', 'duplos', 'nobres', 'bebidas']);

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('barbos_burguer_theme');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('barbos_burguer_theme', theme);
    } catch (e) {
      console.error('Error saving theme:', e);
    }
  }, [theme]);

  const [activeTab, setActiveTab] = useState<ActiveTab>('inicio');
  const [selectedMenuCategory, setSelectedMenuCategory] = useState<Category | null>(null);
  const [config, setConfig] = useState<RestaurantConfig>(INITIAL_RESTAURANT_CONFIG);

  // Cart state persisted in localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('barbos_burguer_cart');
      if (!saved) return [];
      const parsed = JSON.parse(saved) as CartItem[];
      return Array.isArray(parsed)
        ? parsed.filter((item) => item?.menuItem && VALID_CATEGORIES.has(item.menuItem.category))
        : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [selectedItemToCustomize, setSelectedItemToCustomize] = useState<MenuItem | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem('barbos_burguer_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Error saving cart to localStorage:', e);
    }
  }, [cart]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.totalPrice, 0);

  const handleGoToMenu = (category?: Category) => {
    setSelectedMenuCategory(category ?? null);
    setActiveTab('cardapio');
    if (!category) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddToCart = (item: MenuItem, quantity: number, options: CartItemOption) => {
    const itemUnitPrice = item.price;
    const itemTotalPrice = itemUnitPrice * quantity;
    const obsKey = (options.observation || '').trim();
    const cartItemId = `${item.id}-${obsKey}`;

    const existingIndex = cart.findIndex((c) => c.cartItemId === cartItemId);

    if (existingIndex > -1) {
      const updated = [...cart];
      const newQty = updated[existingIndex].quantity + quantity;
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: newQty,
        totalPrice: itemUnitPrice * newQty,
      };
      setCart(updated);
    } else {
      const newCartItem: CartItem = {
        cartItemId,
        menuItem: item,
        quantity,
        options,
        totalPrice: itemTotalPrice,
      };
      setCart([...cart, newCartItem]);
    }

    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(cartItemId);
      return;
    }
    setCart(
      cart.map((item) => {
        if (item.cartItemId === cartItemId) {
          const unitPrice = item.totalPrice / item.quantity;
          return {
            ...item,
            quantity: newQty,
            totalPrice: unitPrice * newQty,
          };
        }
        return item;
      })
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCart(cart.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-[#FAF5EB] dark:bg-zinc-950 text-zinc-950 dark:text-white flex flex-col relative selection:bg-[#C8102E] selection:text-white dark:selection:bg-amber-400 dark:selection:text-zinc-950 transition-colors">
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setSelectedMenuCategory(null);
          setActiveTab(tab);
        }}
        cartCount={cartCount}
        openCart={() => setIsCartOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      />

      <main className="flex-1 bg-[#FAF5EB] dark:bg-zinc-950">
        {activeTab === 'inicio' && (
          <HomeView
            config={config}
            onGoToMenu={handleGoToMenu}
            onSelectItem={(item) => setSelectedItemToCustomize(item)}
          />
        )}

        {activeTab === 'destaques' && (
          <HighlightsView
            onSelectItem={(item) => setSelectedItemToCustomize(item)}
            onGoToMenu={() => handleGoToMenu()}
          />
        )}

        {activeTab === 'cardapio' && (
          <MenuSection
            onSelectItem={(item) => setSelectedItemToCustomize(item)}
            initialCategory={selectedMenuCategory}
            onClearInitialCategory={() => setSelectedMenuCategory(null)}
          />
        )}

        {activeTab === 'sobre' && (
          <AboutView onGoToMenu={() => handleGoToMenu()} />
        )}

        {activeTab === 'localizacoes' && (
          <LocationView
            config={config}
            onGoToMenu={() => handleGoToMenu()}
          />
        )}

        {activeTab === 'contato' && (
          <ContactView
            config={config}
            onGoToMenu={() => handleGoToMenu()}
          />
        )}
      </main>

      {/* Sticky Quick Cart Bar (compact, <= 15% mobile height) */}
      {cartCount > 0 && !isCartOpen && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-auto z-40">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="w-full sm:w-auto min-h-[48px] bg-[#C8102E] hover:bg-[#A60D26] text-white border-[#9E0B22] dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-zinc-950 dark:border-amber-300 px-4 py-2.5 rounded-[10px] font-bold text-xs sm:text-sm uppercase tracking-wider shadow-2xl flex items-center justify-between gap-4 border transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>
                Ver carrinho ({cartCount} {cartCount === 1 ? 'item' : 'itens'})
              </span>
            </span>
            <span className="font-numeric font-extrabold text-base bg-zinc-950 text-white dark:text-amber-400 px-2.5 py-0.5 rounded-[6px]">
              R$ {cartTotal.toFixed(2).replace('.', ',')}
            </span>
          </button>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#F3ECE0] dark:bg-zinc-950 border-t border-[#E5DAC7] dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 text-xs py-8 px-4 sm:px-6 mt-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
            <BarbosLogo size="sm" tone="on-surface" />
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              {config.address} · Tel: {config.displayPhone}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs">
            <button
              type="button"
              onClick={() => {
                setActiveTab('inicio');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[44px] px-1 hover:text-[#B91C1C] dark:hover:text-amber-400 font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400 rounded-[6px]"
            >
              Início
            </button>
            <button
              type="button"
              onClick={() => handleGoToMenu()}
              className="min-h-[44px] px-1 text-[#B91C1C] hover:text-[#9E0B22] dark:text-amber-400 dark:hover:text-amber-300 font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400 rounded-[6px]"
            >
              Cardápio
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('destaques');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[44px] px-1 hover:text-[#B91C1C] dark:hover:text-amber-400 font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400 rounded-[6px]"
            >
              Destaques
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('sobre');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[44px] px-1 hover:text-[#B91C1C] dark:hover:text-amber-400 font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400 rounded-[6px]"
            >
              Sobre nós
            </button>
            <button
              type="button"
              onClick={() => setIsAdminOpen(true)}
              className="min-h-[44px] px-2 hover:text-[#B91C1C] dark:hover:text-amber-400 font-semibold text-zinc-600 dark:text-zinc-400 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400 rounded-[6px]"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Config Whats</span>
            </button>
          </div>

          <p className="text-[11px] text-zinc-500 text-center md:text-right">
            © {new Date().getFullYear()} {config.name}. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      <ItemCustomizeModal
        item={selectedItemToCustomize}
        onClose={() => setSelectedItemToCustomize(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        config={config}
      />

      <AdminSettingsModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        config={config}
        onSaveConfig={(newConfig) => setConfig(newConfig)}
      />
    </div>
  );
}
