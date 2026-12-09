import React, { useEffect, useState } from 'react';
import { MenuItem, CartItemOption } from '../types';
import { X, Plus, Minus, MessageSquare, ShoppingBag } from 'lucide-react';

interface ItemCustomizeModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number, options: CartItemOption) => void;
}

export const ItemCustomizeModal: React.FC<ItemCustomizeModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState<number>(1);
  const [observation, setObservation] = useState<string>('');
  const [imgFailed, setImgFailed] = useState<boolean>(false);

  useEffect(() => {
    if (item) {
      setQuantity(1);
      setObservation('');
      setImgFailed(false);
    }
  }, [item]);

  if (!item) return null;

  const isNobre = item.category === 'nobres';
  const totalPrice = item.price * quantity;
  const hasPhoto = Boolean(item.image && !imgFailed);

  const handleConfirm = () => {
    onAddToCart(item, quantity, {
      observation: observation.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-item-title"
    >
      <div className="bg-[#FAF5EB] dark:bg-zinc-900 text-zinc-950 dark:text-white rounded-[20px] max-w-lg w-full max-h-[92vh] flex flex-col overflow-hidden border border-[#D4C7B2] dark:border-zinc-800 shadow-2xl my-auto">
        <div className="flex-1 overflow-y-auto">
          {/* Burger Photo Banner (omitted for beverages or if missing) */}
          {hasPhoto && (
            <div className="relative w-full aspect-[16/10] bg-zinc-950 border-b border-[#E5DAC7] dark:border-zinc-800 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover object-[50%_60%] block"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
              />
              <button
                type="button"
                onClick={onClose}
                className="absolute top-3 right-3 w-11 h-11 rounded-[10px] bg-black/70 hover:bg-black/90 border border-white/25 text-white flex items-center justify-center backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white dark:focus-visible:ring-amber-400"
                aria-label="Fechar detalhes do item"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Typographic Brand Header */}
          <div className="p-5 sm:p-6 border-b border-[#E5DAC7] dark:border-zinc-800 bg-[#FFFDF9] dark:bg-zinc-950 flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <span
                  className={
                    isNobre
                      ? 'bg-zinc-950 text-white dark:bg-red-600 px-2 py-0.5 rounded-[4px]'
                      : 'text-[#B91C1C] dark:text-amber-400'
                  }
                >
                  {item.category}
                </span>
                <span className="text-zinc-400 dark:text-zinc-600" aria-hidden="true">·</span>
                <span className="text-zinc-600 dark:text-zinc-300">{item.specLabel}</span>
              </div>
              <h3
                id="modal-item-title"
                className="font-brand text-3xl sm:text-4xl text-zinc-950 dark:text-white uppercase leading-none tracking-wide"
              >
                {item.name}
              </h3>
              <p className="font-numeric font-extrabold text-xl text-[#B91C1C] dark:text-amber-400 pt-1">
                R$ {item.price.toFixed(2).replace('.', ',')}
              </p>
            </div>

            {!hasPhoto && (
              <button
                type="button"
                onClick={onClose}
                className="w-11 h-11 rounded-[10px] bg-[#FAF5EB] hover:bg-[#F3ECE0] border border-[#D4C7B2] text-zinc-800 hover:text-zinc-950 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-200 dark:hover:text-white flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
                aria-label="Fechar detalhes do item"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Content: Full Ingredients + Observation */}
          <div className="p-5 sm:p-6 space-y-5">
            <div className="rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-950 border border-[#E5DAC7] dark:border-zinc-800 p-4 space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 block">
                {item.category === 'bebidas' ? 'Detalhes' : 'Ingredientes'}
              </span>
              <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="item-observation-input"
                className="text-xs font-bold text-[#B91C1C] dark:text-amber-400 uppercase tracking-wider flex items-center gap-1.5"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Observação (opcional)</span>
              </label>
              <input
                id="item-observation-input"
                type="text"
                placeholder={
                  item.category === 'bebidas'
                    ? 'Ex: Consultar sabor disponível no estabelecimento...'
                    : 'Ex: Sem cebola, maionese à parte...'
                }
                value={observation}
                onChange={(e) => setObservation(e.target.value)}
                className="w-full min-h-[44px] bg-white dark:bg-zinc-950 border border-[#D4C7B2] dark:border-zinc-700 rounded-[10px] px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white placeholder-zinc-500 focus:outline-none focus:border-[#C8102E] dark:focus:border-amber-400 focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
              />
            </div>
          </div>
        </div>

        {/* Footer: Quantity + Total + Add */}
        <div className="p-5 sm:p-6 bg-[#FFFDF9] dark:bg-zinc-950 border-t border-[#E5DAC7] dark:border-zinc-800 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <div className="flex items-center justify-between sm:justify-center bg-[#FAF5EB] dark:bg-zinc-900 border border-[#D4C7B2] dark:border-zinc-700 rounded-[10px] p-1 gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              className="w-11 h-11 rounded-[8px] bg-white hover:bg-zinc-100 border border-[#E5DAC7] dark:border-transparent dark:bg-zinc-800 dark:hover:bg-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed text-zinc-950 dark:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
              aria-label="Diminuir quantidade"
            >
              <Minus className="w-4 h-4" />
            </button>

            <span className="font-numeric font-extrabold text-xl text-[#B91C1C] dark:text-amber-400 min-w-[32px] text-center">
              {quantity}
            </span>

            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="w-11 h-11 rounded-[8px] bg-white hover:bg-zinc-100 border border-[#E5DAC7] dark:border-transparent dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-950 dark:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
              aria-label="Aumentar quantidade"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            className="flex-1 min-h-[52px] px-5 py-3 rounded-[10px] bg-[#C8102E] hover:bg-[#A60D26] text-white dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-zinc-950 font-extrabold text-sm uppercase tracking-wider flex items-center justify-between gap-3 transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>Adicionar</span>
            </span>
            <span className="font-numeric font-extrabold text-lg">
              R$ {totalPrice.toFixed(2).replace('.', ',')}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
