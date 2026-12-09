import React from 'react';
import { RestaurantConfig } from '../types';
import { MapPin, Clock, ExternalLink, ArrowRight } from 'lucide-react';

interface LocationViewProps {
  config: RestaurantConfig;
  onGoToMenu: () => void;
}

export const LocationView: React.FC<LocationViewProps> = ({
  config,
  onGoToMenu,
}) => {
  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.address)}`;
  const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(config.address)}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-8">
      {/* Header Banner */}
      <section className="rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-950 border border-[#C8102E]/45 dark:border-amber-500/40 p-2 sm:p-3">
        <div className="rounded-[12px] border-2 border-dotted border-[#C8102E]/80 dark:border-amber-400/75 px-5 py-8 sm:px-8 sm:py-10 space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B91C1C] dark:text-amber-400">
            Endereço Oficial · Recife, PE
          </p>
          <h1 className="font-brand text-3xl sm:text-5xl uppercase tracking-wide text-zinc-950 dark:text-white text-balance">
            Ache a Barbos Burguer
          </h1>
          <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 max-w-2xl">
            Confira nosso endereço na Boa Vista e os horários de funcionamento para atendimento no local ou pedidos pelo cardápio.
          </p>
        </div>
      </section>

      {/* Main Grid: Address Card + Hours Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-900 border border-[#E5DAC7] dark:border-zinc-800 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-[#B91C1C] dark:text-amber-400">
              <MapPin className="w-5 h-5 shrink-0" />
              <span className="text-xs font-bold uppercase tracking-[0.16em]">
                Localização
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="font-brand text-2xl sm:text-3xl uppercase text-zinc-950 dark:text-white">
                Boa Vista, Recife - PE
              </h2>
              <p className="text-base sm:text-lg text-zinc-900 dark:text-zinc-100 font-semibold">
                {config.address}
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Referência: {config.addressFull}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E5DAC7] dark:border-zinc-800">
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 py-2.5 rounded-[10px] bg-[#C8102E] hover:bg-[#A60D26] text-white dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-zinc-950 font-bold text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
            >
              <span>Como chegar</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href={mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 py-2.5 rounded-[10px] bg-[#FAF5EB] hover:bg-[#F3ECE0] text-zinc-950 border border-[#D4C7B2] hover:border-[#C8102E] dark:bg-zinc-950 dark:hover:bg-zinc-800 dark:text-white dark:border-zinc-700 dark:hover:border-amber-400 font-semibold text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
            >
              <span>Abrir no Google Maps</span>
              <ExternalLink className="w-4 h-4 text-[#B91C1C] dark:text-amber-400" />
            </a>
          </div>
        </section>

        <section className="lg:col-span-5 rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-900 border border-[#E5DAC7] dark:border-zinc-800 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-[#B91C1C] dark:text-amber-400">
              <Clock className="w-5 h-5 shrink-0" />
              <span className="text-xs font-bold uppercase tracking-[0.16em]">
                Horário de Funcionamento
              </span>
            </div>

            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#E5DAC7] dark:border-zinc-800">
                <dt className="text-zinc-600 dark:text-zinc-300">Segunda a sexta</dt>
                <dd className="font-bold text-zinc-950 dark:text-white tabular-nums">{config.hours.weekdays}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#E5DAC7] dark:border-zinc-800">
                <dt className="text-zinc-600 dark:text-zinc-300">Sábados e feriados</dt>
                <dd className="font-bold text-zinc-950 dark:text-white tabular-nums">{config.hours.saturdays}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-zinc-600 dark:text-zinc-300">Domingos</dt>
                <dd className="font-bold text-zinc-950 dark:text-white tabular-nums">{config.hours.sundays}</dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            onClick={onGoToMenu}
            className="w-full min-h-[44px] px-5 py-2.5 rounded-[10px] bg-zinc-950 hover:bg-[#C8102E] text-white dark:bg-zinc-950 dark:hover:bg-zinc-800 dark:border dark:border-zinc-700 dark:hover:border-amber-400 dark:text-amber-400 font-bold text-xs sm:text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
          >
            <span>Ir para o cardápio</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      </div>
    </div>
  );
};
