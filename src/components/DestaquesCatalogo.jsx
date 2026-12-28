import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import CardProduto from './CardProduto.jsx';
import { CATEGORIAS_CATALOGO } from '../data/dadosLoja.js';

export default function DestaquesCatalogo({ produtos, onVerFicha, onVerCategoriaCompleta }) {
  const [abaCategoria, setAbaCategoria] = useState('todos');

  const abas = [
    { id: 'todos', nome: 'Todos os destaques' },
    ...CATEGORIAS_CATALOGO.map((c) => ({ id: c.id, nome: c.nome })),
  ];

  const itensExibidos =
    abaCategoria === 'todos'
      ? produtos.filter((p) => p.destaque).slice(0, 8)
      : produtos.filter((p) => p.categoria === abaCategoria).slice(0, 8);

  return (
    <section
      aria-labelledby="titulo-destaques"
      className="bg-pergaminho py-14 sm:py-16 border-b border-madeira/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Cabeçalho centralizado com abas sublinhadas (fiel à referência) */}
        <div className="text-center space-y-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-couro">
              Consulta Rápida
            </span>
            <h2
              id="titulo-destaques"
              className="font-titulo text-3xl sm:text-4xl font-semibold uppercase text-carvao mt-1"
            >
              Destaques do catálogo
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar destaques por categoria"
            className="flex items-center justify-start sm:justify-center gap-2 sm:gap-5 overflow-x-auto pb-2 border-b border-madeira/15"
          >
            {abas.map((aba) => {
              const ativa = abaCategoria === aba.id;
              return (
                <button
                  key={aba.id}
                  type="button"
                  role="tab"
                  aria-selected={ativa}
                  onClick={() => setAbaCategoria(aba.id)}
                  className={`relative px-2 py-2.5 text-sm font-titulo uppercase tracking-wider whitespace-nowrap transition-colors ${
                    ativa
                      ? 'text-carvao font-semibold'
                      : 'text-madeira/70 hover:text-carvao'
                  }`}
                >
                  {aba.nome}
                  {ativa && (
                    <span
                      className="absolute left-0 right-0 -bottom-[1px] h-[2.5px] bg-latao"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grade de cards (4 colunas no desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 animar-entrada" key={abaCategoria}>
          {itensExibidos.map((produto) => (
            <CardProduto key={produto.id} produto={produto} onVerFicha={onVerFicha} />
          ))}
        </div>

        {/* Botão inferior para explorar a categoria completa */}
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() =>
              onVerCategoriaCompleta(abaCategoria === 'todos' ? 'busca' : abaCategoria)
            }
            className="inline-flex items-center gap-2 px-6 py-3 border border-latao text-carvao hover:bg-carvao hover:text-pergaminho font-titulo text-xs uppercase tracking-widest rounded-sm transition-colors"
          >
            <span>
              {abaCategoria === 'todos'
                ? 'Explorar catálogo completo'
                : `Ver todos em ${abas.find((a) => a.id === abaCategoria)?.nome}`}
            </span>
            <ArrowRight className="w-4 h-4 text-latao" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
