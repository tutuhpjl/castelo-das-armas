import React from 'react';
import { ArrowRight } from 'lucide-react';
import IlustracaoProduto from './IlustracaoProduto.jsx';
import { CATEGORIAS_CATALOGO } from '../data/dadosLoja.js';

function CardCategoriaBento({ categoria, contagem, onSelecionar, className = '', destaqueVertical = false }) {
  const estilosTema = {
    escuro: {
      box: 'textura-pedra text-pergaminho border-latao/35 hover:border-latao',
      sub: 'text-pergaminho/70',
      link: 'text-pergaminho group-hover:text-latao',
      ilustracaoTema: 'escuro',
    },
    madeira: {
      box: 'textura-madeira text-pergaminho border-latao/40 hover:border-latao',
      sub: 'text-pergaminho/80',
      link: 'text-pergaminho group-hover:text-latao',
      ilustracaoTema: 'escuro',
    },
    couro: {
      box: 'textura-couro text-pergaminho border-latao/40 hover:border-latao',
      sub: 'text-pergaminho/80',
      link: 'text-pergaminho group-hover:text-latao',
      ilustracaoTema: 'escuro',
    },
    verde: {
      box: 'bg-verde-militar text-pergaminho border-latao/55 hover:border-latao',
      sub: 'text-pergaminho/85',
      link: 'text-pergaminho group-hover:text-latao',
      ilustracaoTema: 'escuro',
    },
    claro: {
      box: 'bg-pergaminho-claro text-carvao border-madeira/20 hover:border-latao',
      sub: 'text-madeira/80',
      link: 'text-carvao group-hover:text-madeira',
      ilustracaoTema: 'claro',
    },
  }[categoria.tema] || {
    box: 'bg-pergaminho-claro text-carvao border-madeira/20 hover:border-latao',
    sub: 'text-madeira/80',
    link: 'text-carvao',
    ilustracaoTema: 'claro',
  };

  return (
    <button
      type="button"
      onClick={() => onSelecionar(categoria.id)}
      className={`group relative text-left border rounded-sm overflow-hidden transition-all duration-200 shadow-sm hover:shadow-lg flex ${
        destaqueVertical ? 'flex-col justify-between' : 'flex-col justify-between'
      } p-5 sm:p-6 ${estilosTema.box} ${className}`}
    >
      <div className="relative z-10 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-titulo text-xl sm:text-2xl font-semibold uppercase tracking-wide">
            {categoria.nome}
          </h3>
          <p className={`text-xs sm:text-sm mt-1 ${estilosTema.sub}`}>
            {categoria.subtitulo}
          </p>
        </div>

        {/* Badge de contagem em latão (inspirado na referência) */}
        <span
          className="shrink-0 min-w-[2.25rem] h-9 px-2.5 inline-flex items-center justify-center rounded-sm bg-latao text-carvao font-titulo text-sm font-bold shadow-sm"
          title={`${contagem} ${contagem === 1 ? 'item' : 'itens'} nesta categoria`}
        >
          {contagem}
        </span>
      </div>

      {/* Imagem real / ilustração técnica da categoria */}
      <div
        className={`my-4 transition-transform duration-300 group-hover:scale-[1.02] ${
          destaqueVertical ? 'flex-1 flex items-center justify-center py-2' : ''
        }`}
      >
        <IlustracaoProduto
          tipo={categoria.ilustracao}
          imagem={categoria.imagem}
          tema={estilosTema.ilustracaoTema}
          mostrarLegendaFoto={false}
          modoCategoria={true}
          className={destaqueVertical ? 'w-full h-64' : 'w-full h-32 sm:h-36'}
        />
      </div>

      <div
        className={`relative z-10 inline-flex items-center gap-2 font-titulo text-xs uppercase tracking-widest transition-colors ${estilosTema.link}`}
      >
        <span>Ver itens da categoria</span>
        <ArrowRight
          className="w-4 h-4 text-latao transition-transform group-hover:translate-x-1"
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </div>
    </button>
  );
}

export default function GradeCategorias({ produtos, onSelecionarCategoria }) {
  const contar = (id) => produtos.filter((p) => p.categoria === id).length;
  const porId = (id) => CATEGORIAS_CATALOGO.find((c) => c.id === id);

  return (
    <section
      aria-labelledby="titulo-categorias"
      className="textura-pergaminho py-14 sm:py-16 border-b border-madeira/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-couro">
              Organização do Acervo
            </span>
            <h2
              id="titulo-categorias"
              className="font-titulo text-3xl sm:text-4xl font-semibold uppercase text-carvao mt-1"
            >
              Categorias do Catálogo
            </h2>
          </div>
          <p className="text-sm text-madeira max-w-md">
            Selecione uma categoria para consultar especificações técnicas, calibres e requisitos
            legais de cada linha.
          </p>
        </div>

        {/* BLOCO ASSIMÉTRICO PRINCIPAL (seguindo a geometria da referência: 2/3 à esquerda + 1/3 vertical à direita) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Esquerda (8 colunas): card largo no topo + dois cards na base */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <CardCategoriaBento
              categoria={porId('pistolas')}
              contagem={contar('pistolas')}
              onSelecionar={onSelecionarCategoria}
              className="sm:col-span-2"
            />
            <CardCategoriaBento
              categoria={porId('revolveres')}
              contagem={contar('revolveres')}
              onSelecionar={onSelecionarCategoria}
            />
            <CardCategoriaBento
              categoria={porId('espingardas')}
              contagem={contar('espingardas')}
              onSelecionar={onSelecionarCategoria}
            />
          </div>

          {/* Direita (4 colunas): card vertical alto ocupando as duas linhas */}
          <div className="lg:col-span-4 flex">
            <CardCategoriaBento
              categoria={porId('carabinas-rifles')}
              contagem={contar('carabinas-rifles')}
              onSelecionar={onSelecionarCategoria}
              destaqueVertical={true}
              className="w-full"
            />
          </div>
        </div>

        {/* SEGUNDA LINHA ASSIMÉTRICA: Uso Restrito, Munições, Facas e Itens Táticos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          <CardCategoriaBento
            categoria={porId('uso-restrito')}
            contagem={contar('uso-restrito')}
            onSelecionar={onSelecionarCategoria}
            className="lg:col-span-3"
          />
          <CardCategoriaBento
            categoria={porId('municoes')}
            contagem={contar('municoes')}
            onSelecionar={onSelecionarCategoria}
            className="lg:col-span-3"
          />
          <CardCategoriaBento
            categoria={porId('facas')}
            contagem={contar('facas')}
            onSelecionar={onSelecionarCategoria}
            className="lg:col-span-3"
          />
          <CardCategoriaBento
            categoria={porId('itens-taticos')}
            contagem={contar('itens-taticos')}
            onSelecionar={onSelecionarCategoria}
            className="lg:col-span-3"
          />
        </div>
      </div>
    </section>
  );
}
