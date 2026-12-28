import React, { useState } from 'react';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { DADOS_LOJA, criarLinkWhatsApp } from '../data/dadosLoja.js';

export function MapaIlustrativoSaoLuis() {
  const [modoMapa, setModoMapa] = useState('satelite'); // 'satelite' (foto real aérea + ruas) | 'mapa'
  const queryCodificada = encodeURIComponent(DADOS_LOJA.mapaQuery || DADOS_LOJA.endereco);
  const tipoGoogle = modoMapa === 'satelite' ? 'h' : 'm';
  const embedUrl = `https://maps.google.com/maps?q=${queryCodificada}&t=${tipoGoogle}&z=17&hl=pt-BR&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="relative bg-carvao border border-latao/45 rounded-sm overflow-hidden shadow-md flex flex-col h-full">
      {/* Barra superior de controle do mapa */}
      <div className="bg-[#12110E] px-4 py-2.5 border-b border-latao/25 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs text-pergaminho/85">
          <MapPin className="w-3.5 h-3.5 text-latao shrink-0" strokeWidth={1.8} aria-hidden="true" />
          <span className="font-semibold">Google Maps · Monte Castelo</span>
        </div>

        <div className="flex items-center gap-1.5" role="group" aria-label="Alternar visualização do mapa">
          <button
            type="button"
            onClick={() => setModoMapa('satelite')}
            aria-pressed={modoMapa === 'satelite'}
            className={`px-2.5 py-1 text-[11px] font-titulo uppercase tracking-wider rounded-sm border transition-colors ${
              modoMapa === 'satelite'
                ? 'bg-latao text-carvao border-latao font-semibold'
                : 'bg-carvao text-pergaminho/75 border-latao/30 hover:border-latao hover:text-pergaminho'
            }`}
          >
            Foto Satélite
          </button>
          <button
            type="button"
            onClick={() => setModoMapa('mapa')}
            aria-pressed={modoMapa === 'mapa'}
            className={`px-2.5 py-1 text-[11px] font-titulo uppercase tracking-wider rounded-sm border transition-colors ${
              modoMapa === 'mapa'
                ? 'bg-latao text-carvao border-latao font-semibold'
                : 'bg-carvao text-pergaminho/75 border-latao/30 hover:border-latao hover:text-pergaminho'
            }`}
          >
            Mapa de Ruas
          </button>
        </div>
      </div>

      {/* Mapa real incorporado do Google Maps */}
      <div className="relative flex-1 min-h-[320px] sm:min-h-[360px] bg-[#1C1A17]">
        <iframe
          key={modoMapa}
          title={`Localização no Google Maps — ${DADOS_LOJA.nome}, ${DADOS_LOJA.endereco}`}
          src={embedUrl}
          className="w-full h-full min-h-[320px] sm:min-h-[360px] border-0 block"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      {/* Rodapé do mapa com link direto para rotas */}
      <div className="bg-[#12110E] px-4 py-2.5 border-t border-latao/25 flex flex-wrap items-center justify-between gap-2 text-xs text-pergaminho/75">
        <span>Av. Getúlio Vargas, 2703 — Monte Castelo, São Luís - MA</span>
        <a
          href={DADOS_LOJA.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-latao hover:text-pergaminho font-semibold transition-colors"
        >
          <span>Abrir rotas no Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export default function MapaContato({ onIrContato }) {
  const linkWhatsApp = criarLinkWhatsApp(
    `Olá, gostaria de agendar atendimento presencial ou tirar dúvidas na ${DADOS_LOJA.nome}.`
  );

  return (
    <section
      aria-labelledby="titulo-mapa-contato"
      className="bg-pergaminho py-14 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-couro">
            Localização &amp; Atendimento
          </span>
          <h2
            id="titulo-mapa-contato"
            className="font-titulo text-3xl sm:text-4xl font-semibold uppercase text-carvao mt-1"
          >
            Visite a Castelo das Armas em São Luís
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7">
            <MapaIlustrativoSaoLuis />
          </div>

          <div className="lg:col-span-5 bg-pergaminho-claro border border-madeira/25 rounded-sm p-6 sm:p-7 flex flex-col justify-between space-y-6 shadow-sm">
            <div className="space-y-4">
              <h3 className="font-titulo text-xl uppercase text-carvao border-b border-madeira/15 pb-3">
                Endereço e Canais Oficiais
              </h3>

              <ul className="space-y-4 text-sm text-carvao/85">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-couro shrink-0 mt-0.5" strokeWidth={1.7} aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-carvao">{DADOS_LOJA.endereco}</p>
                    <p className="text-xs text-madeira/80">{DADOS_LOJA.cep} · {DADOS_LOJA.referenciaMapa}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-couro shrink-0 mt-0.5" strokeWidth={1.7} aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-carvao">Horário de atendimento</p>
                    <p className="text-xs text-madeira/85">{DADOS_LOJA.horario}</p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-couro shrink-0" strokeWidth={1.7} aria-hidden="true" />
                  <span>
                    <strong className="text-carvao">Telefone / WhatsApp:</strong>{' '}
                    {DADOS_LOJA.whatsappDisplay}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-couro shrink-0" strokeWidth={1.7} aria-hidden="true" />
                  <span>
                    <strong className="text-carvao">Telefone fixo:</strong> {DADOS_LOJA.telefone}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-couro shrink-0" strokeWidth={1.7} aria-hidden="true" />
                  <span>
                    <strong className="text-carvao">E-mail:</strong> {DADOS_LOJA.email}
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5 pt-2">
              <a
                href={linkWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-verde-militar hover:bg-carvao text-pergaminho border border-latao/60 font-titulo text-xs uppercase tracking-widest rounded-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-latao" strokeWidth={1.8} aria-hidden="true" />
                Consultar na loja via WhatsApp
              </a>
              {onIrContato && (
                <button
                  type="button"
                  onClick={onIrContato}
                  className="w-full px-5 py-2.5 border border-madeira/35 hover:border-carvao text-carvao font-titulo text-xs uppercase tracking-widest rounded-sm transition-colors"
                >
                  Abrir página de contato
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
