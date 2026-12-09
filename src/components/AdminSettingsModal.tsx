import React, { useEffect, useState } from 'react';
import { RestaurantConfig } from '../types';
import { X, Settings, Save, CheckCircle } from 'lucide-react';

interface AdminSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: RestaurantConfig;
  onSaveConfig: (newConfig: RestaurantConfig) => void;
}

export const AdminSettingsModal: React.FC<AdminSettingsModalProps> = ({
  isOpen,
  onClose,
  config,
  onSaveConfig,
}) => {
  const [whatsapp, setWhatsapp] = useState(config.whatsappNumber);
  const [displayPhone, setDisplayPhone] = useState(config.displayPhone);
  const [address, setAddress] = useState(config.address);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setWhatsapp(config.whatsappNumber);
      setDisplayPhone(config.displayPhone);
      setAddress(config.address);
      setSavedSuccess(false);
    }
  }, [isOpen, config]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig({
      ...config,
      whatsappNumber: whatsapp.replace(/\D/g, ''),
      displayPhone,
      address,
    });
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
    >
      <div className="bg-[#FAF5EB] dark:bg-zinc-900 border border-[#D4C7B2] dark:border-zinc-800 text-zinc-950 dark:text-white rounded-[20px] max-w-md w-full p-5 sm:p-6 space-y-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E5DAC7] dark:border-zinc-800 pb-3.5">
          <div className="flex items-center gap-2.5">
            <Settings className="w-5 h-5 text-[#C8102E] dark:text-amber-400 shrink-0" />
            <h3 id="admin-modal-title" className="font-brand text-2xl uppercase tracking-wider">
              Configurações do WhatsApp
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-11 h-11 rounded-[10px] bg-[#FFFDF9] hover:bg-[#F3ECE0] border border-[#D4C7B2] text-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300 dark:hover:text-white flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
            aria-label="Fechar configurações"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {savedSuccess ? (
          <div className="bg-emerald-50 border border-emerald-500 text-emerald-900 dark:bg-emerald-950/70 dark:border-emerald-500/60 dark:text-emerald-200 p-5 rounded-[16px] text-center space-y-2">
            <CheckCircle className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto" />
            <p className="font-bold text-sm">Configurações salvas com sucesso.</p>
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <p className="text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed">
              Altere o número de WhatsApp para onde os pedidos serão enviados ao finalizar o carrinho.
            </p>

            <div>
              <label htmlFor="admin-whatsapp" className="text-[#B91C1C] dark:text-amber-400 font-bold block mb-1">
                Número do WhatsApp (com código do país e DDD)
              </label>
              <input
                id="admin-whatsapp"
                type="text"
                placeholder="558112345678"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="w-full min-h-[44px] bg-white dark:bg-zinc-950 border border-[#D4C7B2] dark:border-zinc-700 rounded-[10px] px-3 py-2 text-sm text-zinc-950 dark:text-white font-mono focus:border-[#C8102E] dark:focus:border-amber-400 focus:outline-none"
              />
              <span className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-1 block">Exemplo: 5581987654321</span>
            </div>

            <div>
              <label htmlFor="admin-phone" className="text-[#B91C1C] dark:text-amber-400 font-bold block mb-1">
                Telefone de Exibição no Site
              </label>
              <input
                id="admin-phone"
                type="text"
                placeholder="(81) 1234-5678"
                value={displayPhone}
                onChange={(e) => setDisplayPhone(e.target.value)}
                className="w-full min-h-[44px] bg-white dark:bg-zinc-950 border border-[#D4C7B2] dark:border-zinc-700 rounded-[10px] px-3 py-2 text-sm text-zinc-950 dark:text-white focus:border-[#C8102E] dark:focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="admin-address" className="text-[#B91C1C] dark:text-amber-400 font-bold block mb-1">
                Endereço da Hamburgueria
              </label>
              <input
                id="admin-address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full min-h-[44px] bg-white dark:bg-zinc-950 border border-[#D4C7B2] dark:border-zinc-700 rounded-[10px] px-3 py-2 text-sm text-zinc-950 dark:text-white focus:border-[#C8102E] dark:focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="pt-2 flex gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="w-1/2 min-h-[44px] bg-[#FFFDF9] hover:bg-[#F3ECE0] text-zinc-900 border border-[#D4C7B2] dark:border-transparent dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-zinc-200 font-bold rounded-[10px] uppercase text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="w-1/2 min-h-[44px] bg-[#C8102E] hover:bg-[#A60D26] text-white dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-zinc-950 font-extrabold rounded-[10px] uppercase text-xs flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
              >
                <Save className="w-4 h-4" />
                <span>Salvar</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
