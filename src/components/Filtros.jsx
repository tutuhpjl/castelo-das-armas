import React from 'react';
import { Filter, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIAS_CATALOGO } from '../data/dadosLoja.js';

export default function Filtros({
  busca,
  onAlterarBusca,
  categoriaSelecionada,
  onAlterarCategoria,
  calibreSelecionado,
  onAlterarCalibre,
  fabricanteSelecionado,
  onAlterarFabricante,
  classificacaoSelecionada,
  onAlterarClassificacao,
  ordenacao,
  onAlterarOrdenacao,
  opcoesCalibres,
  opcoesFabricantes,
  opcoesClassificacoes,
  totalResultados,
  onLimparFiltros,
  mostrarFiltroCategoria = true,
}) {
  const temFiltroAtivo =
    Boolean(busca.trim()) ||
    (mostrarFiltroCategoria && categoriaSelecionada !== 'todas') ||
    calibreSelecionado !== 'todos' ||
    fabricanteSelecionado !== 'todos' ||
    classificacaoSelecionada !== 'todas';

  return (
    <section
      aria-label="Filtros e ordenação do catálogo"
      className="bg-pergaminho-claro border border-madeira/25 rounded-sm p-4 sm:p-5 space-y-4 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-madeira/15">
        <div className="flex items-center gap-2 text-carvao">
          <SlidersHorizontal className="w-4 h-4 text-couro" strokeWidth={1.8} aria-hidden="true" />
          <h2 className="font-titulo text-sm uppercase tracking-widest">
            Refinar consulta
          </h2>
          <span className="ml-2 px-2 py-0.5 text-xs font-semibold bg-carvao text-latao rounded-sm">
            {totalResultados} {totalResultados === 1 ? 'item' : 'itens'}
          </span>
        </div>

        {temFiltroAtivo && (
          <button
            type="button"
            onClick={onLimparFiltros}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-madeira hover:text-carvao underline underline-offset-4"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
            Limpar filtros
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        {/* Busca por nome */}
        <div className={mostrarFiltroCategoria ? 'lg:col-span-2' : 'lg:col-span-2'}>
          <label
            htmlFor="filtro-busca"
            className="block text-[11px] font-semibold uppercase tracking-wider text-madeira mb-1"
          >
            Buscar por nome
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 text-couro absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            <input
              id="filtro-busca"
              type="search"
              value={busca}
              onChange={(e) => onAlterarBusca(e.target.value)}
              placeholder="Ex.: Glock, Taurus, CBC, Gerber..."
              className="w-full bg-white border border-madeira/25 text-carvao text-sm pl-9 pr-3 py-2 rounded-sm focus:border-latao focus:outline-none"
            />
          </div>
        </div>

        {/* Categoria (quando aplicável) */}
        {mostrarFiltroCategoria && (
          <div>
            <label
              htmlFor="filtro-categoria"
              className="block text-[11px] font-semibold uppercase tracking-wider text-madeira mb-1"
            >
              Categoria
            </label>
            <select
              id="filtro-categoria"
              value={categoriaSelecionada}
              onChange={(e) => onAlterarCategoria(e.target.value)}
              className="w-full bg-white border border-madeira/25 text-carvao text-sm px-3 py-2 rounded-sm focus:border-latao focus:outline-none"
            >
              <option value="todas">Todas as categorias</option>
              {CATEGORIAS_CATALOGO.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.nome}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Calibre */}
        <div>
          <label
            htmlFor="filtro-calibre"
            className="block text-[11px] font-semibold uppercase tracking-wider text-madeira mb-1"
          >
            Calibre
          </label>
          <select
            id="filtro-calibre"
            value={calibreSelecionado}
            onChange={(e) => onAlterarCalibre(e.target.value)}
            className="w-full bg-white border border-madeira/25 text-carvao text-sm px-3 py-2 rounded-sm focus:border-latao focus:outline-none"
          >
            <option value="todos">Todos os calibres</option>
            {opcoesCalibres.map((cal) => (
              <option key={cal} value={cal}>
                {cal}
              </option>
            ))}
          </select>
        </div>

        {/* Fabricante */}
        <div>
          <label
            htmlFor="filtro-fabricante"
            className="block text-[11px] font-semibold uppercase tracking-wider text-madeira mb-1"
          >
            Fabricante
          </label>
          <select
            id="filtro-fabricante"
            value={fabricanteSelecionado}
            onChange={(e) => onAlterarFabricante(e.target.value)}
            className="w-full bg-white border border-madeira/25 text-carvao text-sm px-3 py-2 rounded-sm focus:border-latao focus:outline-none"
          >
            <option value="todos">Todos os fabricantes</option>
            {opcoesFabricantes.map((fab) => (
              <option key={fab} value={fab}>
                {fab}
              </option>
            ))}
          </select>
        </div>

        {/* Classificação */}
        <div>
          <label
            htmlFor="filtro-classificacao"
            className="block text-[11px] font-semibold uppercase tracking-wider text-madeira mb-1"
          >
            Classificação
          </label>
          <select
            id="filtro-classificacao"
            value={classificacaoSelecionada}
            onChange={(e) => onAlterarClassificacao(e.target.value)}
            className="w-full bg-white border border-madeira/25 text-carvao text-sm px-3 py-2 rounded-sm focus:border-latao focus:outline-none"
          >
            <option value="todas">Todas</option>
            {opcoesClassificacoes.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        {/* Ordenação */}
        <div className={mostrarFiltroCategoria ? 'sm:col-span-2 lg:col-span-6 lg:flex lg:items-center lg:justify-end lg:gap-3 lg:pt-1' : ''}>
          <label
            htmlFor="filtro-ordenacao"
            className={`block text-[11px] font-semibold uppercase tracking-wider text-madeira ${
              mostrarFiltroCategoria ? 'mb-1 lg:mb-0' : 'mb-1'
            }`}
          >
            <span className="inline-flex items-center gap-1">
              <Filter className="w-3 h-3 text-couro" strokeWidth={1.8} aria-hidden="true" />
              Ordenar por
            </span>
          </label>
          <select
            id="filtro-ordenacao"
            value={ordenacao}
            onChange={(e) => onAlterarOrdenacao(e.target.value)}
            className={`${
              mostrarFiltroCategoria ? 'w-full lg:w-64' : 'w-full'
            } bg-white border border-madeira/25 text-carvao text-sm px-3 py-2 rounded-sm focus:border-latao focus:outline-none`}
          >
            <option value="nome-asc">Nome (A–Z)</option>
            <option value="nome-desc">Nome (Z–A)</option>
            <option value="preco-asc">Preço ilustrativo (menor para maior)</option>
            <option value="preco-desc">Preço ilustrativo (maior para menor)</option>
          </select>
        </div>
      </div>
    </section>
  );
}
