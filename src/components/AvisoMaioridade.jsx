import React, { useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import Logo from './Logo.jsx';

export default function AvisoMaioridade({ onConfirmar }) {
  const [acessoNegado, setAcessoNegado] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-carvao/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-maioridade"
    >
      <div className="w-full max-w-lg textura-pedra border-2 border-latao rounded-sm p-6 sm:p-8 shadow-2xl text-center space-y-6 animar-entrada">
        <div className="flex justify-center">
          <Logo versao="clara" tamanho="lg" />
        </div>

        <div className="h-[1px] w-24 mx-auto bg-latao/50" aria-hidden="true" />

        {!acessoNegado ? (
          <>
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-madeira/70 border border-latao/50 text-latao text-xs font-titulo uppercase tracking-widest rounded-sm">
                <ShieldAlert className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
                Verificação de Idade
              </div>

              <h1
                id="titulo-maioridade"
                className="font-titulo text-2xl sm:text-3xl uppercase text-pergaminho tracking-wide"
              >
                Conteúdo destinado a maiores de 18 anos
              </h1>

              <p className="text-sm text-pergaminho/80 leading-relaxed">
                Este site é o catálogo institucional da <strong>Castelo das Armas</strong> (São
                Luís - MA), voltado exclusivamente à consulta técnica e orientação legal sobre
                produtos controlados, cutelaria e equipamentos táticos. Não realizamos vendas pela
                internet.
              </p>

              <p className="text-xs text-pergaminho/65 leading-relaxed">
                A aquisição de armas de fogo e munições no Brasil obedece à Lei nº 10.826/2003, ao
                Decreto nº 11.615/2023 e depende de autorização prévia dos órgãos competentes.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={onConfirmar}
                className="flex-1 px-5 py-3 bg-latao hover:bg-latao-claro text-carvao font-titulo text-sm font-semibold uppercase tracking-widest rounded-sm transition-colors"
              >
                Tenho 18 anos ou mais
              </button>
              <button
                type="button"
                onClick={() => setAcessoNegado(true)}
                className="px-5 py-3 bg-transparent hover:bg-white/5 text-pergaminho/80 border border-pergaminho/25 font-titulo text-sm uppercase tracking-widest rounded-sm transition-colors"
              >
                Sou menor de 18 anos
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <h1
              id="titulo-maioridade"
              className="font-titulo text-2xl uppercase text-pergaminho"
            >
              Acesso restrito a maiores de idade
            </h1>
            <p className="text-sm text-pergaminho/80 leading-relaxed">
              Conforme as diretrizes de responsabilidade e conformidade legal, o catálogo
              institucional da Castelo das Armas é exibido apenas para pessoas com 18 anos ou mais.
            </p>
            <button
              type="button"
              onClick={() => setAcessoNegado(false)}
              className="px-5 py-2.5 border border-latao/60 text-latao hover:bg-latao hover:text-carvao font-titulo text-xs uppercase tracking-widest rounded-sm transition-colors"
            >
              Voltar à verificação
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
