import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SLIDES_HERO } from '../data/dadosLoja.js';

function IlustracaoHero({ tipo, alt }) {
  if (tipo === 'hero-facas') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 420 260"
        className="w-full h-auto max-w-md mx-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.6)]"
        role="img"
        aria-label={alt}
      >
        <title>{alt}</title>
        <circle cx="210" cy="130" r="102" fill="rgba(197,139,57,0.06)" stroke="#C58B39" strokeOpacity="0.22" strokeDasharray="4 4" />
        {/* Faca principal diagonal */}
        <g transform="rotate(-14 210 120)">
          <path d="M170 96h168c22 0 38 11 46 22-22 12-52 17-86 17H170V96z" fill="#2A2622" stroke="#EFE8DA" strokeWidth="2.4" />
          <line x1="176" y1="112" x2="358" y2="112" stroke="#C58B39" strokeWidth="1.6" />
          <rect x="160" y="84" width="10" height="62" fill="#C58B39" />
          <path d="M52 100h108v32H52l-10-16 10-16z" fill="#4A3324" stroke="#EFE8DA" strokeWidth="2.2" />
          {[74, 94, 114, 134].map((x) => (
            <line key={x} x1={x} y1="104" x2={x} y2="128" stroke="#C58B39" strokeWidth="1.8" />
          ))}
        </g>
        {/* Canivete dobrado abaixo */}
        <g transform="translate(80 156) rotate(8 120 24)">
          <rect x="28" y="10" width="160" height="30" rx="5" fill="#1F1D1A" stroke="#C58B39" strokeWidth="2" />
          <circle cx="164" cy="25" r="5" fill="#C58B39" />
          <circle cx="52" cy="25" r="3" fill="#EFE8DA" />
          <line x1="72" y1="25" x2="144" y2="25" stroke="#EFE8DA" strokeOpacity="0.4" strokeWidth="1.5" />
        </g>
      </svg>
    );
  }

  if (tipo === 'hero-documentacao') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 420 260"
        className="w-full h-auto max-w-md mx-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.6)]"
        role="img"
        aria-label={alt}
      >
        <title>{alt}</title>
        <rect x="86" y="28" width="196" height="204" fill="#1F1D1A" stroke="#C58B39" strokeWidth="2" />
        <rect x="96" y="38" width="176" height="184" fill="none" stroke="#C58B39" strokeOpacity="0.3" strokeWidth="1" />
        {/* Linhas de documento oficial */}
        <rect x="114" y="58" width="84" height="8" fill="#C58B39" />
        <line x1="114" y1="84" x2="254" y2="84" stroke="#EFE8DA" strokeOpacity="0.55" strokeWidth="2" />
        <line x1="114" y1="102" x2="244" y2="102" stroke="#EFE8DA" strokeOpacity="0.4" strokeWidth="2" />
        <line x1="114" y1="120" x2="250" y2="120" stroke="#EFE8DA" strokeOpacity="0.4" strokeWidth="2" />
        <line x1="114" y1="138" x2="218" y2="138" stroke="#EFE8DA" strokeOpacity="0.4" strokeWidth="2" />
        <line x1="114" y1="168" x2="196" y2="168" stroke="#C58B39" strokeOpacity="0.65" strokeWidth="1.6" />
        <line x1="114" y1="186" x2="176" y2="186" stroke="#EFE8DA" strokeOpacity="0.35" strokeWidth="1.6" />
        {/* Brasão de conformidade */}
        <g transform="translate(230 116)">
          <path
            d="M14 10h16v9h10v-9h18v9h10v-9h16v38c0 22-16 35-35 42-19-7-35-20-35-42V10z"
            fill="#46503A"
            stroke="#C58B39"
            strokeWidth="2.5"
          />
          <path
            d="M36 52l11 11 22-24"
            fill="none"
            stroke="#EFE8DA"
            strokeWidth="3.2"
            strokeLinecap="square"
          />
        </g>
      </svg>
    );
  }

  // Slide 1: A loja — composição técnica de castelo/oficina + silhueta de pistola
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 420 260"
      className="w-full h-auto max-w-md mx-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)]"
      role="img"
      aria-label={alt}
    >
      <title>{alt}</title>
      {/* Grade arquitetônica */}
      <circle cx="210" cy="130" r="108" fill="rgba(197,139,57,0.05)" stroke="#C58B39" strokeOpacity="0.25" />
      <circle cx="210" cy="130" r="82" fill="none" stroke="#EFE8DA" strokeOpacity="0.12" strokeDasharray="3 5" />
      {/* Ameias de castelo ao fundo */}
      <path
        d="M90 198V86h28v18h20V86h32v18h20V86h40v18h20V86h32v18h20V86h28v112"
        fill="none"
        stroke="#C58B39"
        strokeOpacity="0.28"
        strokeWidth="1.6"
      />
      {/* Silhueta técnica em primeiro plano */}
      <g transform="translate(65 50)">
        <path
          d="M42 42h196v34h-30v14h-38l-10 14h-26l-13 58H80l18-72H56V76H42V42z"
          fill="#221F1C"
          stroke="#EFE8DA"
          strokeWidth="2.6"
          strokeLinejoin="miter"
        />
        <rect x="42" y="34" width="184" height="5" fill="#C58B39" />
        <line x1="64" y1="48" x2="64" y2="69" stroke="#C58B39" strokeWidth="2.2" />
        <line x1="74" y1="48" x2="74" y2="69" stroke="#C58B39" strokeWidth="2.2" />
        <line x1="84" y1="48" x2="84" y2="69" stroke="#C58B39" strokeWidth="2.2" />
        <path d="M128 76h42v23c0 8-5 14-14 14h-21" fill="none" stroke="#EFE8DA" strokeWidth="2.4" />
        <path d="M148 81c-3 9-1 17 4 21" fill="none" stroke="#C58B39" strokeWidth="2.2" />
      </g>
    </svg>
  );
}

export default function HeroBanner({ onNavegarAba }) {
  const [indice, setIndice] = useState(0);
  const inicioXRef = useRef(null);

  const total = SLIDES_HERO.length;
  const slideAtual = SLIDES_HERO[indice];

  // Rotação automática contínua (reinicia o tempo após gesto de arrastar)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIndice((prev) => (prev + 1) % total);
    }, 4500);
    return () => clearTimeout(timer);
  }, [indice, total]);

  const irAnterior = () => setIndice((prev) => (prev - 1 + total) % total);
  const irProximo = () => setIndice((prev) => (prev + 1) % total);

  const iniciarArraste = (clientX, target) => {
    if (target && target.closest && target.closest('button, a')) return;
    inicioXRef.current = clientX;
  };

  const finalizarArraste = (clientX) => {
    if (inicioXRef.current === null) return;
    const deltaX = clientX - inicioXRef.current;
    inicioXRef.current = null;
    if (Math.abs(deltaX) < 40) return;
    if (deltaX < 0) {
      irProximo();
    } else {
      irAnterior();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') irProximo();
    if (e.key === 'ArrowLeft') irAnterior();
  };

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Destaques institucionais da Castelo das Armas — arraste para alternar os slides"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={(e) => iniciarArraste(e.touches[0].clientX, e.target)}
      onTouchEnd={(e) => {
        if (e.changedTouches && e.changedTouches[0]) {
          finalizarArraste(e.changedTouches[0].clientX);
        }
      }}
      onMouseDown={(e) => iniciarArraste(e.clientX, e.target)}
      onMouseUp={(e) => finalizarArraste(e.clientX)}
      onMouseLeave={() => {
        inicioXRef.current = null;
      }}
      className="relative textura-pedra border-b-2 border-latao/45 overflow-hidden select-none cursor-grab active:cursor-grabbing touch-pan-y"
    >
      {/* Fotografia de estúdio em fundo total com transição suave */}
      {slideAtual.imagem && (
        <div key={`bg-${slideAtual.id}`} className="absolute inset-0 pointer-events-none animar-entrada">
          <img
            src={slideAtual.imagem}
            alt={slideAtual.alt}
            className="w-full h-full object-cover object-center sm:object-right opacity-85"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(23,22,20,0.96) 0%, rgba(23,22,20,0.88) 42%, rgba(23,22,20,0.45) 72%, rgba(23,22,20,0.22) 100%)',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(23,22,20,0.35) 0%, transparent 25%, transparent 78%, rgba(23,22,20,0.65) 100%)',
            }}
            aria-hidden="true"
          />
        </div>
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-[340px] sm:min-h-[380px]">
          {/* Coluna Esquerda: Título, subtítulo e botão (estrutura da referência) */}
          <div key={slideAtual.id} className="lg:col-span-7 space-y-5 animar-entrada">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-latao border-l-2 border-latao pl-3">
              {slideAtual.etiqueta}
            </span>

            <h1 className="font-titulo text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-pergaminho leading-[1.06] tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
              {slideAtual.titulo}
            </h1>

            <p className="text-base sm:text-lg text-pergaminho/90 leading-relaxed max-w-xl drop-shadow-[0_1px_6px_rgba(0,0,0,0.7)]">
              {slideAtual.subtitulo}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavegarAba(slideAtual.destinoAba)}
                className="cursor-pointer inline-flex items-center gap-2.5 px-7 py-3.5 bg-latao hover:bg-latao-claro text-carvao font-titulo text-sm font-semibold uppercase tracking-widest rounded-sm transition-colors shadow-lg"
              >
                <span>{slideAtual.textoBotao}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavegarAba('contato')}
                className="cursor-pointer inline-flex items-center gap-2 px-5 py-3.5 bg-carvao/70 hover:bg-carvao border border-pergaminho/40 hover:border-latao text-pergaminho hover:text-latao font-titulo text-sm uppercase tracking-widest rounded-sm transition-colors"
              >
                Atendimento presencial
              </button>
            </div>
          </div>

          {/* Espaço aberto à direita para evidenciar a fotografia de estúdio */}
          <div className="hidden lg:block lg:col-span-5 pointer-events-none" aria-hidden="true" />
        </div>
      </div>

      {/* Linha discreta de progresso automático na borda inferior do banner */}
      <div className="relative z-10 h-[2px] w-full bg-pergaminho/15 overflow-hidden" aria-hidden="true">
        <div key={`barra-${indice}`} className="h-full bg-latao animar-progresso-slide" />
      </div>
    </section>
  );
}
