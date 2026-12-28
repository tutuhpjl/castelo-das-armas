import React from 'react';
import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';

const RESUMO_ETAPAS = [
  {
    passo: '01',
    titulo: 'Requisitos Pessoais e Certidões',
    texto:
      'Idade mínima de 25 anos (regra geral SINARM), documentos pessoais, comprovação de efetiva necessidade, certidões negativas, ocupação lícita e residência fixa.',
  },
  {
    passo: '02',
    titulo: 'Laudos Credenciados',
    texto:
      'Avaliação de aptidão psicológica e comprovação de capacidade técnica emitidas por profissionais credenciados pela Polícia Federal.',
  },
  {
    passo: '03',
    titulo: 'Autorização da Polícia Federal',
    texto:
      'Análise do requerimento e emissão formal da autorização prévia de aquisição no SINARM (CACs seguem rito e critérios próprios).',
  },
  {
    passo: '04',
    titulo: 'Aquisição Presencial e Registro',
    texto:
      'Faturamento na loja autorizada, emissão de nota fiscal e emissão do Certificado de Registro de Arma de Fogo (CRAF) antes da retirada.',
  },
];

export default function ResumoComoAdquirir({ onAbrirGuiaCompleto }) {
  return (
    <section
      aria-labelledby="titulo-resumo-adquirir"
      className="textura-pergaminho py-14 sm:py-16 border-b border-madeira/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-couro">
              Procedimento Legal
            </span>
            <h2
              id="titulo-resumo-adquirir"
              className="font-titulo text-3xl sm:text-4xl font-semibold uppercase text-carvao mt-1"
            >
              Resumo do &ldquo;Como Adquirir&rdquo;
            </h2>
            <p className="text-sm sm:text-base text-madeira mt-2 leading-relaxed">
              Entenda em linhas gerais o trâmite exigido pela legislação brasileira antes de
              comparecer à loja.
            </p>
          </div>

          <button
            type="button"
            onClick={onAbrirGuiaCompleto}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-5 py-3 bg-carvao hover:bg-madeira text-pergaminho border border-latao/70 font-titulo text-xs uppercase tracking-widest rounded-sm transition-colors"
          >
            <span>Ver linha do tempo completa e FAQ</span>
            <ArrowRight className="w-4 h-4 text-latao" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

        {/* 4 blocos resumidos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RESUMO_ETAPAS.map((etapa) => (
            <div
              key={etapa.passo}
              className="bg-pergaminho-claro border border-madeira/20 p-5 rounded-sm flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-titulo text-2xl font-bold text-latao">{etapa.passo}</span>
                <CheckCircle2 className="w-4 h-4 text-verde-militar" strokeWidth={1.7} aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-titulo text-lg uppercase text-carvao leading-snug">
                  {etapa.titulo}
                </h3>
                <p className="text-sm text-carvao/80 leading-relaxed">{etapa.texto}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Destaque legal obrigatório */}
        <div className="bg-carvao text-pergaminho border-l-4 border-latao p-4 sm:p-5 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-latao shrink-0 mt-0.5" strokeWidth={1.7} aria-hidden="true" />
            <p className="text-sm text-pergaminho/90 leading-relaxed">
              <strong className="text-latao uppercase tracking-wide">Atenção: </strong>o registro de
              arma de fogo (posse) <strong>não dá direito a porte</strong>. Colecionadores,
              Atiradores Desportivos e Caçadores (CACs) possuem regras próprias previstas em
              decreto.
            </p>
          </div>
          <button
            type="button"
            onClick={onAbrirGuiaCompleto}
            className="shrink-0 text-xs font-titulo uppercase tracking-widest text-latao hover:text-pergaminho underline underline-offset-4"
          >
            Consultar detalhes →
          </button>
        </div>
      </div>
    </section>
  );
}
