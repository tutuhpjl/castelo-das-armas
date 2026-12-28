import React from 'react';
import { ArrowRight, Lock, ShieldCheck } from 'lucide-react';
import IlustracaoProduto from './IlustracaoProduto.jsx';
import {
  CONFIG_CATALOGO,
  deveOcultarPreco,
  formatarMoeda,
} from '../data/dadosLoja.js';

export default function CardProduto({ produto, onVerFicha }) {
  const ocultarPreco = deveOcultarPreco(produto);

  const badgeEstilo = () => {
    if (produto.usoRestrito) {
      return 'bg-madeira text-pergaminho border border-latao/70';
    }
    if (produto.classificacao === 'Uso Permitido') {
      return 'bg-verde-militar text-pergaminho border border-verde-militar';
    }
    return 'bg-carvao/90 text-pergaminho border border-latao/40';
  };

  return (
    <article className="group bg-pergaminho-claro border border-madeira/20 hover:border-latao transition-all duration-200 rounded-sm flex flex-col justify-between overflow-hidden shadow-[0_2px_10px_rgba(23,22,20,0.06)] hover:shadow-[0_10px_24px_rgba(23,22,20,0.14)]">
      <div>
        {/* Topo com selo de classificação e imagem ilustrativa */}
        <div className="relative bg-pergaminho border-b border-madeira/15">
          <div className="absolute top-2.5 left-2.5 z-10 flex flex-wrap gap-1.5">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider rounded-sm ${badgeEstilo()}`}
            >
              {produto.usoRestrito ? (
                <Lock className="w-3 h-3 text-latao" strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <ShieldCheck className="w-3 h-3 text-latao" strokeWidth={1.8} aria-hidden="true" />
              )}
              {produto.classificacao}
            </span>
          </div>

          <IlustracaoProduto
            tipo={produto.ilustracao}
            imagem={produto.imagem}
            legendaImagem={produto.imagemLegenda}
            nomeProduto={produto.nome}
            tema="claro"
            mostrarLegendaFoto={true}
            className="pt-7"
          />
        </div>

        {/* Informações principais */}
        <div className="p-4 space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs text-madeira/85">
            <span className="font-semibold uppercase tracking-wider">{produto.fabricante}</span>
            {produto.calibre && produto.calibre !== 'Não se aplica' && (
              <span className="px-2 py-0.5 bg-pergaminho border border-couro/35 text-carvao font-semibold rounded-sm">
                {produto.calibre}
              </span>
            )}
          </div>

          <h3 className="font-titulo text-lg font-semibold text-carvao leading-snug group-hover:text-madeira transition-colors">
            {produto.nome}
          </h3>

          <p className="text-xs text-carvao/75 leading-relaxed line-clamp-2">{produto.resumo}</p>
        </div>
      </div>

      {/* Bloco de preço / restrição e botão "Ver ficha" */}
      <div className="px-4 pb-4 pt-3 mt-1 border-t border-madeira/15 space-y-3">
        {produto.usoRestrito ? (
          <div className="bg-madeira/10 border border-couro/40 px-3 py-2 rounded-sm">
            <p className="text-xs font-semibold text-madeira uppercase tracking-wide flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-couro shrink-0" strokeWidth={1.8} aria-hidden="true" />
              {CONFIG_CATALOGO.seloUsoRestrito}
            </p>
          </div>
        ) : ocultarPreco ? (
          <div className="py-1">
            <p className="text-sm font-semibold text-madeira">
              {CONFIG_CATALOGO.textoPrecoOculto}
            </p>
            <p className="text-[11px] text-carvao/65">
              Valores sujeitos à conferência documental presencial
            </p>
          </div>
        ) : (
          <div>
            <p className="font-titulo text-xl font-semibold text-carvao tracking-tight">
              {formatarMoeda(produto.precoIlustrativo)}
            </p>
            <p className="text-[11px] text-madeira/80 italic">
              {CONFIG_CATALOGO.avisoPrecoIlustrativo}
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={() => onVerFicha(produto)}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-carvao text-pergaminho hover:bg-madeira border border-latao/60 font-titulo text-xs uppercase tracking-widest rounded-sm transition-colors"
        >
          <span>Ver ficha</span>
          <ArrowRight className="w-3.5 h-3.5 text-latao" strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
