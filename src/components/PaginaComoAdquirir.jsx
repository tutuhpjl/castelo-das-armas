import React, { useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ExternalLink,
  MessageCircle,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import {
  DADOS_LOJA,
  ETAPAS_COMO_ADQUIRIR,
  FAQ_COMO_ADQUIRIR,
  LINKS_LEGAIS,
  criarLinkWhatsApp,
} from '../data/dadosLoja.js';

export default function PaginaComoAdquirir({ onSelecionarAba }) {
  const [faqAberto, setFaqAberto] = useState(0);

  const linkOrientacao = criarLinkWhatsApp(
    `Olá, gostaria de orientação documental sobre o processo legal de aquisição na ${DADOS_LOJA.nome}.`
  );

  return (
    <div className="animar-entrada">
      {/* Cabeçalho escuro */}
      <section className="textura-pedra border-b-2 border-latao/45 text-pergaminho py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-latao">
            <button
              type="button"
              onClick={() => onSelecionarAba('inicio')}
              className="hover:underline"
            >
              Início
            </button>
            <span aria-hidden="true">/</span>
            <span>Como Adquirir</span>
          </div>

          <h1 className="font-titulo text-3xl sm:text-5xl font-semibold uppercase tracking-wide">
            Como Adquirir Legalmente
          </h1>

          <p className="text-base text-pergaminho/80 max-w-3xl leading-relaxed">
            A aquisição de arma de fogo no Brasil segue procedimentos rigorosos previstos na{' '}
            <strong>Lei nº 10.826/2003</strong> e regulamentados pelo{' '}
            <strong>Decreto nº 11.615/2023</strong> e suas alterações. Confira abaixo a linha do
            tempo geral pelo SINARM (Polícia Federal) e as orientações sobre CACs.
          </p>
        </div>
      </section>

      {/* Conteúdo em pergaminho */}
      <section className="textura-pergaminho py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Aviso prioritário: registro não dá direito a porte */}
          <div className="bg-carvao text-pergaminho border-2 border-latao p-5 sm:p-6 rounded-sm flex items-start gap-4 shadow-md">
            <AlertTriangle className="w-6 h-6 text-latao shrink-0 mt-0.5" strokeWidth={1.8} aria-hidden="true" />
            <div className="space-y-1.5">
              <h2 className="font-titulo text-lg uppercase tracking-wider text-latao">
                Atenção: registro (posse) não dá direito a porte
              </h2>
              <p className="text-sm text-pergaminho/90 leading-relaxed">
                O Certificado de Registro de Arma de Fogo (CRAF) autoriza exclusivamente a{' '}
                <strong>posse</strong> da arma no interior da residência ou domicílio do titular (ou
                em seu local de trabalho, se for o responsável legal do estabelecimento). Ele{' '}
                <strong>não autoriza circular ou portar a arma em via pública</strong>.
              </p>
            </div>
          </div>

          {/* Linha do tempo com as 9 etapas exigidas */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-couro">
                Passo a Passo — SINARM (Polícia Federal)
              </span>
              <h2 className="font-titulo text-2xl sm:text-3xl uppercase text-carvao mt-1">
                Linha do Tempo do Processo de Aquisição
              </h2>
            </div>

            <ol className="relative border-l-2 border-latao/60 ml-3 sm:ml-4 space-y-5">
              {ETAPAS_COMO_ADQUIRIR.map((etapa) => (
                <li key={etapa.numero} className="pl-7 sm:pl-9 relative">
                  <span
                    className="absolute -left-[15px] top-1 w-7 h-7 bg-carvao text-latao border border-latao font-titulo text-xs font-semibold flex items-center justify-center rounded-sm"
                    aria-hidden="true"
                  >
                    {etapa.numero}
                  </span>
                  <div className="bg-pergaminho-claro border border-madeira/20 p-5 rounded-sm shadow-sm">
                    <h3 className="font-titulo text-lg sm:text-xl uppercase text-carvao">
                      {etapa.titulo}
                    </h3>
                    <p className="text-sm text-carvao/85 leading-relaxed mt-1.5">{etapa.resumo}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Bloco dedicado: CACs têm regras próprias */}
          <div className="textura-madeira text-pergaminho border border-latao/55 p-6 sm:p-8 rounded-sm space-y-4 shadow-md">
            <div className="flex items-center gap-2.5 text-latao">
              <ShieldCheck className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
              <span className="font-titulo text-xs uppercase tracking-[0.2em]">
                Colecionadores, Atiradores Desportivos e Caçadores
              </span>
            </div>
            <h2 className="font-titulo text-2xl uppercase tracking-wide">
              CACs possuem regras e requisitos próprios
            </h2>
            <p className="text-sm sm:text-base text-pergaminho/85 leading-relaxed">
              Colecionadores, Atiradores Desportivos e Caçadores Excepcionais (CACs) seguem
              enquadramento normativo específico previsto no{' '}
              <strong>Decreto nº 11.615/2023</strong> e suas atualizações. Isso inclui obtenção e
              manutenção do Certificado de Registro (CR), comprovação de habitualidade em entidade
              de tiro, progressão por níveis (Níveis 1, 2 e 3), limites específicos de armamento e
              munições, além de regras próprias para guias de tráfego.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={linkOrientacao}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-latao hover:bg-latao-claro text-carvao font-titulo text-xs font-semibold uppercase tracking-widest rounded-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                Solicitar orientação documental
              </a>
              <a
                href={LINKS_LEGAIS.decreto11615.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-pergaminho/35 hover:border-latao text-pergaminho hover:text-latao font-titulo text-xs uppercase tracking-widest rounded-sm transition-colors"
              >
                <Scale className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                Ler Decreto nº 11.615/2023
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Perguntas Frequentes (Accordion acessível) */}
          <div className="space-y-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-couro">
                Esclarecimentos
              </span>
              <h2 className="font-titulo text-2xl sm:text-3xl uppercase text-carvao mt-1">
                Perguntas Frequentes
              </h2>
            </div>

            <div className="divide-y divide-madeira/20 border border-madeira/25 bg-pergaminho-claro rounded-sm">
              {FAQ_COMO_ADQUIRIR.map((item, idx) => {
                const aberto = faqAberto === idx;
                return (
                  <div key={item.pergunta}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={aberto}
                        onClick={() => setFaqAberto(aberto ? -1 : idx)}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-pergaminho/70 transition-colors"
                      >
                        <span className="font-titulo text-base sm:text-lg text-carvao uppercase tracking-wide">
                          {item.pergunta}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-couro shrink-0 transition-transform duration-200 ${
                            aberto ? 'rotate-180' : ''
                          }`}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {aberto && (
                      <div className="px-5 pb-5 text-sm text-carvao/85 leading-relaxed animar-entrada">
                        {item.resposta}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Referências oficiais */}
          <div className="bg-pergaminho-claro border border-madeira/25 p-5 rounded-sm space-y-3">
            <h2 className="font-titulo text-sm uppercase tracking-widest text-madeira">
              Fontes Oficiais para Consulta
            </h2>
            <ul className="space-y-2 text-sm">
              {Object.values(LINKS_LEGAIS).map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-carvao hover:text-madeira underline underline-offset-4 decoration-latao"
                  >
                    <span>{link.titulo}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-couro" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
