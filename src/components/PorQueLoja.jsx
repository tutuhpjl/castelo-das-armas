import React from 'react';
import { Compass, FileCheck2, ShieldCheck } from 'lucide-react';
import { PILARES_LOJA } from '../data/dadosLoja.js';

const ICONES = {
  escudo: ShieldCheck,
  bussola: Compass,
  documento: FileCheck2,
};

export default function PorQueLoja() {
  return (
    <section
      aria-labelledby="titulo-porque"
      className="textura-madeira text-pergaminho py-14 sm:py-16 border-b-2 border-latao/45"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-latao">
            Compromisso Institucional
          </span>
          <h2
            id="titulo-porque"
            className="font-titulo text-3xl sm:text-4xl font-semibold uppercase text-pergaminho mt-1"
          >
            Por que a Castelo das Armas
          </h2>
          <p className="text-sm sm:text-base text-pergaminho/80 mt-2 leading-relaxed">
            Atuação pautada pela legalidade, discrição e rigor técnico no atendimento em São Luís -
            MA.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILARES_LOJA.map((pilar) => {
            const Icone = ICONES[pilar.icone] || ShieldCheck;
            return (
              <div
                key={pilar.id}
                className="bg-carvao/85 border border-latao/35 p-6 rounded-sm space-y-4 shadow-md"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-madeira/60 border border-latao/60 rounded-sm text-latao">
                  <Icone className="w-6 h-6" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <h3 className="font-titulo text-xl uppercase tracking-wide text-pergaminho">
                  {pilar.titulo}
                </h3>
                <p className="text-sm text-pergaminho/80 leading-relaxed">{pilar.descricao}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
