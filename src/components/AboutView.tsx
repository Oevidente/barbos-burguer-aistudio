import React from 'react';
import { MENU_ITEMS } from '../data/menuData';
import { ArrowRight } from 'lucide-react';

interface AboutViewProps {
  onGoToMenu: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onGoToMenu }) => {
  const simples = MENU_ITEMS.filter((i) => i.category === 'simples');
  const duplos = MENU_ITEMS.filter((i) => i.category === 'duplos');
  const nobres = MENU_ITEMS.filter((i) => i.category === 'nobres');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-12">
      {/* 1. Hero Section */}
      <section className="rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-950 border border-[#C8102E]/45 dark:border-amber-500/40 p-2 sm:p-3">
        <div className="rounded-[12px] border-2 border-dotted border-[#C8102E]/80 dark:border-amber-400/75 px-5 py-8 sm:px-10 sm:py-12 space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B91C1C] dark:text-amber-400">
            Recife · PE · Família Barbosa
          </p>
          <h1 className="font-brand text-3xl sm:text-5xl uppercase tracking-wide text-zinc-950 dark:text-white max-w-3xl text-balance">
            Tradição familiar na arte de preparar hambúrgueres artesanais.
          </h1>
          <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 max-w-2xl leading-relaxed">
            A Barbos Burguer une o sobrenome da família Barbosa ao cuidado diário na chapa, preparando lanches artesanais no pão bola em Recife.
          </p>
        </div>
      </section>

      {/* 2. Section Index */}
      <nav
        aria-label="Índice da página Sobre nós"
        className="flex flex-wrap items-center gap-3 border-b border-[#E5DAC7] dark:border-zinc-800 pb-4"
      >
        <a
          href="#sobre-origem"
          className="min-h-[44px] px-4 rounded-[10px] bg-[#FFFDF9] dark:bg-zinc-900 border border-[#E5DAC7] dark:border-zinc-800 hover:border-[#C8102E] dark:hover:border-amber-400 text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-200 hover:text-[#B91C1C] dark:hover:text-amber-400 inline-flex items-center whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
        >
          01. Origem Familiar
        </a>
        <a
          href="#sobre-identidade"
          className="min-h-[44px] px-4 rounded-[10px] bg-[#FFFDF9] dark:bg-zinc-900 border border-[#E5DAC7] dark:border-zinc-800 hover:border-[#C8102E] dark:hover:border-amber-400 text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-200 hover:text-[#B91C1C] dark:hover:text-amber-400 inline-flex items-center whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
        >
          02. Identidade da Marca
        </a>
        <a
          href="#sobre-linhas"
          className="min-h-[44px] px-4 rounded-[10px] bg-[#FFFDF9] dark:bg-zinc-900 border border-[#E5DAC7] dark:border-zinc-800 hover:border-[#C8102E] dark:hover:border-amber-400 text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-200 hover:text-[#B91C1C] dark:hover:text-amber-400 inline-flex items-center whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
        >
          03. Nossas Linhas no Cardápio
        </a>
      </nav>

      {/* 3. Alternating Narrative Blocks */}
      <div className="space-y-12">
        {/* Block 1: Origem Familiar */}
        <section
          id="sobre-origem"
          className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          <div className="lg:col-span-7 rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-900 border border-[#E5DAC7] dark:border-zinc-800 p-6 sm:p-8 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#B91C1C] dark:text-amber-400 block">
              01. Origem Familiar
            </span>
            <h2 className="font-brand text-2xl sm:text-4xl uppercase text-zinc-950 dark:text-white">
              O Sobrenome Barbosa na Chapa
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
              A Barbos Burguer é uma empresa familiar dedicada a produzir hambúrgueres artesanais em Recife - PE. O nome da hamburgueria vem de <strong>Barbosa</strong>, sobrenome da família proprietária do negócio, que carrega tradição na culinária.
            </p>
            <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
              Cada receita do nosso cardápio parte de combinações diretas e equilibradas: pão bola macio, carne bovina em versões Smash 90g ou Nobre 180g, queijos cheddar ou mussarela, cebola roxa ou caramelizada no shoyu, molho barbecue e maionese caseira.
            </p>
          </div>

          <div className="lg:col-span-5 rounded-[16px] bg-[#F3ECE0] dark:bg-zinc-950 border border-[#E5DAC7] dark:border-zinc-800 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B91C1C] dark:text-amber-400">
                Base do Cardápio
              </p>
              <ul className="space-y-3 text-sm text-zinc-700 dark:text-zinc-200">
                <li className="pb-3 border-b border-[#E5DAC7] dark:border-zinc-800">
                  <strong className="text-zinc-950 dark:text-white block">Pão bola</strong>
                  <span>Base padrão de todos os nossos hambúrgueres.</span>
                </li>
                <li className="pb-3 border-b border-[#E5DAC7] dark:border-zinc-800">
                  <strong className="text-zinc-950 dark:text-white block">Smash Bovino 90g &amp; Carne Bovina 180g</strong>
                  <span>Opções Simples (90g), Duplos (2× 90g) e Nobres (180g).</span>
                </li>
                <li>
                  <strong className="text-zinc-950 dark:text-white block">Preparos da casa</strong>
                  <span>Cebola no shoyu caramelizada, molho barbecue e maionese caseira.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Block 2: Identidade da Marca */}
        <section
          id="sobre-identidade"
          className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          <div className="lg:col-span-6 rounded-[16px] overflow-hidden border border-[#E5DAC7] dark:border-zinc-800 bg-zinc-900">
            <img
              src={`${import.meta.env.BASE_URL}assets/aistudio/590341eb-d9ce-4e78-ae3f-1ca3a3428743-1_all_10999_2_1s6g_644ed1b9.jpg`}
              alt="Logotipo tipográfico da Barbos Burguer estampado na lateral de carro esportivo vermelho"
              className="w-full h-64 sm:h-80 lg:h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="lg:col-span-6 rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-900 border border-[#E5DAC7] dark:border-zinc-800 p-6 sm:p-8 flex flex-col justify-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#B91C1C] dark:text-amber-400 block">
              02. Identidade da Marca
            </span>
            <h2 className="font-brand text-2xl sm:text-4xl uppercase text-zinc-950 dark:text-white">
              Presença Visual Forte e Direta
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
              A identidade da Barbos Burguer combina o vermelho marcante da marca, o creme e o preto em contraste direto, mantendo no modo escuro o visual preto e laranja do cardápio impresso.
            </p>
            <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
              Nosso logotipo é puramente tipográfico: <strong>BARBOS</strong> com <strong>B</strong> e <strong>S</strong> discretamente destacados e <strong>BURGUER</strong> alinhado logo abaixo, sem símbolos extras.
            </p>
          </div>
        </section>

        {/* Block 3: Linhas do Cardápio */}
        <section id="sobre-linhas" className="scroll-mt-24 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5DAC7] dark:border-zinc-800 pb-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#B91C1C] dark:text-amber-400 block">
                03. Nossas Linhas no Cardápio
              </span>
              <h2 className="font-brand text-2xl sm:text-4xl uppercase text-zinc-950 dark:text-white mt-0.5">
                Simples, Duplos e Nobres
              </h2>
            </div>
            <button
              type="button"
              onClick={onGoToMenu}
              className="min-h-[44px] px-5 rounded-[10px] bg-[#C8102E] hover:bg-[#A60D26] text-white dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-zinc-950 font-bold text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2 self-start sm:self-auto transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-amber-400"
            >
              <span>Pedir no cardápio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-900 border border-[#E5DAC7] dark:border-zinc-800 p-6 space-y-4">
              <span className="inline-block font-brand text-sm uppercase tracking-wider bg-[#C8102E] text-white dark:bg-amber-400 dark:text-zinc-950 px-3 py-1 rounded-[6px]">
                Simples · Smash 90g
              </span>
              <div className="space-y-3">
                {simples.map((item) => (
                  <div key={item.id} className="pb-3 border-b border-[#E5DAC7] dark:border-zinc-800 last:border-b-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-brand text-lg uppercase text-zinc-950 dark:text-white">{item.name}</h3>
                      <span className="font-numeric font-extrabold text-sm text-[#B91C1C] dark:text-amber-400 shrink-0">
                        R$ {item.price.toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-900 border border-[#E5DAC7] dark:border-orange-500/40 p-6 space-y-4">
              <span className="inline-block font-brand text-sm uppercase tracking-wider bg-[#C8102E] text-white dark:bg-orange-500 dark:text-zinc-950 px-3 py-1 rounded-[6px]">
                Duplos · 2 Smash 90g
              </span>
              <div className="space-y-3">
                {duplos.map((item) => (
                  <div key={item.id} className="pb-3 border-b border-[#E5DAC7] dark:border-zinc-800 last:border-b-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-brand text-lg uppercase text-zinc-950 dark:text-white">{item.name}</h3>
                      <span className="font-numeric font-extrabold text-sm text-[#B91C1C] dark:text-amber-400 shrink-0">
                        R$ {item.price.toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[16px] bg-[#FFFDF9] dark:bg-zinc-900 border border-[#C8102E]/65 dark:border-red-600/60 p-6 space-y-4">
              <span className="inline-block font-brand text-sm uppercase tracking-wider bg-zinc-950 text-white border border-[#C8102E] dark:bg-red-600 dark:border-red-600 px-3 py-1 rounded-[6px]">
                Nobres · Carne 180g
              </span>
              <div className="space-y-3">
                {nobres.map((item) => (
                  <div key={item.id} className="pb-3 border-b border-[#E5DAC7] dark:border-zinc-800 last:border-b-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-brand text-lg uppercase text-zinc-950 dark:text-white">{item.name}</h3>
                      <span className="font-numeric font-extrabold text-sm text-[#B91C1C] dark:text-amber-400 shrink-0">
                        R$ {item.price.toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
