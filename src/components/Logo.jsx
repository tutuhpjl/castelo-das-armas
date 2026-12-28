import React from 'react';

/**
 * Logo original SVG da Castelo das Armas — São Luís - MA.
 * Silhueta simples e original de pistola dentro de um brasão com ameias de castelo.
 * Versões disponíveis: "clara" (para fundos escuros), "escura" (para fundos claros/pergaminho) e "icone".
 */
export default function Logo({ versao = 'clara', tamanho = 'md', className = '' }) {
  const ehEscura = versao === 'escura';
  const somenteIcone = versao === 'icone';

  const cores = ehEscura
    ? {
        escudoFundo: '#171614',
        escudoBorda: '#8A5A35',
        escudoInterno: '#C58B39',
        silhueta: '#EFE8DA',
        detalhe: '#C58B39',
        titulo: 'text-carvao',
        subtitulo: 'text-madeira',
        regra: 'bg-couro/50',
      }
    : {
        escudoFundo: '#1F1D1A',
        escudoBorda: '#C58B39',
        escudoInterno: '#C58B39',
        silhueta: '#EFE8DA',
        detalhe: '#C58B39',
        titulo: 'text-pergaminho',
        subtitulo: 'text-latao',
        regra: 'bg-latao/45',
      };

  const dimensoes = {
    sm: { svg: 'w-9 h-9', titulo: 'text-lg leading-none', sub: 'text-[10px]' },
    md: { svg: 'w-11 h-11', titulo: 'text-xl leading-none', sub: 'text-[11px]' },
    lg: { svg: 'w-14 h-14', titulo: 'text-2xl leading-none', sub: 'text-xs' },
  }[tamanho] || { svg: 'w-11 h-11', titulo: 'text-xl leading-none', sub: 'text-[11px]' };

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        className={`${dimensoes.svg} shrink-0`}
        role="img"
        aria-label="Brasão Castelo das Armas com ameias de castelo e silhueta de pistola"
      >
        <title>Brasão Castelo das Armas</title>
        {/* Brasão heráldico com 3 ameias no topo */}
        <path
          d="M9 7h11v6h6V7h12v6h6V7h11v25c0 15-10.2 23.6-23 28C19.2 55.6 9 47 9 32V7z"
          fill={cores.escudoFundo}
          stroke={cores.escudoBorda}
          strokeWidth="2.4"
          strokeLinejoin="miter"
        />
        {/* Moldura interna fina em latão */}
        <path
          d="M14.5 16.5h35V32c0 11.7-7.4 18.6-17.5 22.3C21.9 50.6 14.5 43.7 14.5 32V16.5z"
          fill="none"
          stroke={cores.escudoInterno}
          strokeOpacity="0.45"
          strokeWidth="1.15"
        />
        {/* Rebites decorativos discretos de oficina */}
        <circle cx="18.5" cy="20.5" r="1.1" fill={cores.detalhe} fillOpacity="0.7" />
        <circle cx="45.5" cy="20.5" r="1.1" fill={cores.detalhe} fillOpacity="0.7" />
        {/* Silhueta geométrica original de pistola clássica */}
        <path
          d="M20.5 27.5h23v4.4h-4.6v2.2h-4.7c-.7 0-1.3.5-1.5 1.2l-1.3 5h-5.6l2.1-8.4h-7.4v-4.4zm7.9 4.4-.6 2.5h3.1l.6-2.5h-3.1z"
          fill={cores.silhueta}
        />
        {/* Linha de mira / ferrolho em latão */}
        <rect x="20.5" y="25.6" width="19.5" height="1.35" fill={cores.detalhe} />
      </svg>

      {!somenteIcone && (
        <span className="flex flex-col text-left">
          <span
            className={`font-titulo font-semibold tracking-wider uppercase ${dimensoes.titulo} ${cores.titulo}`}
          >
            Castelo das Armas
          </span>
          <span className="mt-1 flex items-center gap-2">
            <span className={`h-[1px] w-4 ${cores.regra}`} aria-hidden="true" />
            <span
              className={`font-texto font-semibold uppercase tracking-[0.2em] ${dimensoes.sub} ${cores.subtitulo}`}
            >
              São Luís · MA
            </span>
          </span>
        </span>
      )}
    </span>
  );
}
