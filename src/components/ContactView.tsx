import React from 'react';
import { RestaurantConfig } from '../types';
import { Phone, Mail, Clock, Instagram, Facebook, ArrowRight, MessageCircle } from 'lucide-react';

interface ContactViewProps {
  config: RestaurantConfig;
  onGoToMenu: () => void;
}

export const ContactView: React.FC<ContactViewProps> = ({
  config,
  onGoToMenu,
}) => {
  const whatsappUrl = `https://wa.me/${config.whatsappNumber}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-8">
      {/* Page Hero */}
      <section className="rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-950 border border-[#C8102E]/45 dark:border-amber-500/40 p-2 sm:p-3">
        <div className="rounded-[12px] border-2 border-dotted border-[#C8102E]/80 dark:border-amber-400/75 px-5 py-8 sm:px-8 sm:py-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B91C1C] dark:text-amber-400">
              Atendimento Barbos Burguer
            </p>
            <h1 className="font-brand text-3xl sm:text-5xl uppercase tracking-wide text-zinc-950 dark:text-white text-balance">
              Fale com a Barbos
            </h1>
            <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300">
              Entre em contato pelo telefone, WhatsApp, e-mail ou redes sociais oficiais.
            </p>
          </div>

          <button
            type="button"
            onClick={onGoToMenu}
            className="min-h-[44px] px-5 py-2.5 rounded-[10px] bg-[#C8102E] hover:bg-[#A60D26] text-white dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-zinc-950 font-bold text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start md:self-auto transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
          >
            <span>Fazer pedido no cardápio</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Contact Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Direct Channels */}
        <section className="rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-900 border border-[#E5DAC7] dark:border-zinc-800 p-6 sm:p-8 space-y-6">
          <h2 className="font-brand text-2xl sm:text-3xl uppercase text-zinc-950 dark:text-white border-b border-[#E5DAC7] dark:border-zinc-800 pb-3">
            Canais Diretos
          </h2>

          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#B91C1C] dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block">
                  Telefone / WhatsApp
                </span>
                <p className="text-base sm:text-lg font-bold text-zinc-950 dark:text-white tabular-nums">
                  {config.displayPhone}
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 py-2 mt-2 rounded-[10px] bg-[#C8102E] hover:bg-[#A60D26] text-white dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-zinc-950 font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Conversar no WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-4 border-t border-[#E5DAC7] dark:border-zinc-800">
              <Mail className="w-5 h-5 text-[#B91C1C] dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block">
                  E-mail
                </span>
                <a
                  href={`mailto:${config.email}`}
                  className="text-base font-semibold text-zinc-900 dark:text-zinc-100 hover:text-[#B91C1C] dark:hover:text-amber-400 underline underline-offset-4 transition-colors"
                >
                  {config.email}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Social & Hours */}
        <section className="rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-900 border border-[#E5DAC7] dark:border-zinc-800 p-6 sm:p-8 space-y-6">
          <h2 className="font-brand text-2xl sm:text-3xl uppercase text-zinc-950 dark:text-white border-b border-[#E5DAC7] dark:border-zinc-800 pb-3">
            Redes Sociais &amp; Horários
          </h2>

          <div className="space-y-5">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Instagram className="w-5 h-5 text-[#B91C1C] dark:text-amber-400 shrink-0" />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block">
                    Instagram
                  </span>
                  <a
                    href={`https://instagram.com/${config.instagram.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base font-semibold text-zinc-950 dark:text-white hover:text-[#B91C1C] dark:hover:text-amber-400 underline underline-offset-4 transition-colors"
                  >
                    {config.instagram}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Facebook className="w-5 h-5 text-[#B91C1C] dark:text-amber-400 shrink-0" />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block">
                    Facebook
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-zinc-950 dark:text-white">
                    {config.facebook}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E5DAC7] dark:border-zinc-800 space-y-2">
              <div className="flex items-center gap-2 text-[#B91C1C] dark:text-amber-400">
                <Clock className="w-4 h-4 shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Horário de Funcionamento
                </span>
              </div>
              <ul className="space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
                <li className="flex justify-between gap-4">
                  <span>Segunda a sexta</span>
                  <strong className="text-zinc-950 dark:text-white tabular-nums">{config.hours.weekdays}</strong>
                </li>
                <li className="flex justify-between gap-4">
                  <span>Sábados e feriados</span>
                  <strong className="text-zinc-950 dark:text-white tabular-nums">{config.hours.saturdays}</strong>
                </li>
                <li className="flex justify-between gap-4">
                  <span>Domingos</span>
                  <strong className="text-zinc-950 dark:text-white tabular-nums">{config.hours.sundays}</strong>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
