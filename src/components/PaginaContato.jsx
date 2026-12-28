import React, { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { MapaIlustrativoSaoLuis } from './MapaContato.jsx';
import { DADOS_LOJA, criarLinkWhatsApp } from '../data/dadosLoja.js';

export default function PaginaContato({ onSelecionarAba }) {
  const [nome, setNome] = useState('');
  const [assunto, setAssunto] = useState('Orientação sobre documentação');
  const [mensagem, setMensagem] = useState('');

  const handleEnviarWhatsApp = (e) => {
    e.preventDefault();
    const texto = `Olá, meu nome é ${nome || 'Visitante'}. Assunto: ${assunto}. ${
      mensagem.trim() || 'Gostaria de informações sobre o atendimento presencial.'
    }`;
    window.open(criarLinkWhatsApp(texto), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="animar-entrada">
      {/* Cabeçalho */}
      <section className="textura-pedra border-b-2 border-latao/45 text-pergaminho py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-latao">
            <button
              type="button"
              onClick={() => onSelecionarAba('inicio')}
              className="hover:underline"
            >
              Início
            </button>
            <span aria-hidden="true">/</span>
            <span>Contato</span>
          </div>

          <h1 className="font-titulo text-3xl sm:text-5xl font-semibold uppercase tracking-wide">
            Contato e Atendimento Presencial
          </h1>
          <p className="text-base text-pergaminho/80 max-w-2xl leading-relaxed">
            Tire dúvidas técnicas sobre o catálogo, confirme disponibilidade em loja ou agende seu
            atendimento presencial em São Luís - MA.
          </p>
        </div>
      </section>

      <section className="textura-pergaminho py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Formulário de mensagem direcionada ao WhatsApp */}
            <div className="lg:col-span-6 bg-pergaminho-claro border border-madeira/25 rounded-sm p-6 sm:p-8 shadow-sm">
              <h2 className="font-titulo text-2xl uppercase text-carvao mb-2">
                Enviar Consulta pelo WhatsApp
              </h2>
              <p className="text-sm text-madeira mb-6">
                Preencha os campos abaixo para iniciar o atendimento direto com nossa equipe em São
                Luís - MA (nenhum dado é armazenado neste protótipo).
              </p>

              <form onSubmit={handleEnviarWhatsApp} className="space-y-4">
                <div>
                  <label
                    htmlFor="contato-nome"
                    className="block text-xs font-semibold uppercase tracking-wider text-madeira mb-1"
                  >
                    Seu nome
                  </label>
                  <input
                    id="contato-nome"
                    type="text"
                    required
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Digite seu nome completo"
                    className="w-full bg-white border border-madeira/25 text-carvao text-sm px-3.5 py-2.5 rounded-sm focus:border-latao focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contato-assunto"
                    className="block text-xs font-semibold uppercase tracking-wider text-madeira mb-1"
                  >
                    Assunto
                  </label>
                  <select
                    id="contato-assunto"
                    value={assunto}
                    onChange={(e) => setAssunto(e.target.value)}
                    className="w-full bg-white border border-madeira/25 text-carvao text-sm px-3.5 py-2.5 rounded-sm focus:border-latao focus:outline-none"
                  >
                    <option value="Orientação sobre documentação">
                      Orientação sobre documentação (SINARM / CAC)
                    </option>
                    <option value="Consulta de disponibilidade no catálogo">
                      Consulta de disponibilidade no catálogo
                    </option>
                    <option value="Cutelaria e equipamentos táticos">
                      Cutelaria e equipamentos táticos
                    </option>
                    <option value="Agendamento de visita presencial">
                      Agendamento de visita presencial
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contato-mensagem"
                    className="block text-xs font-semibold uppercase tracking-wider text-madeira mb-1"
                  >
                    Mensagem
                  </label>
                  <textarea
                    id="contato-mensagem"
                    rows={4}
                    value={mensagem}
                    onChange={(e) => setMensagem(e.target.value)}
                    placeholder="Informe o modelo de interesse ou sua dúvida documental..."
                    className="w-full bg-white border border-madeira/25 text-carvao text-sm px-3.5 py-2.5 rounded-sm focus:border-latao focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-verde-militar hover:bg-carvao text-pergaminho border border-latao/60 font-titulo text-xs uppercase tracking-widest rounded-sm transition-colors"
                >
                  <Send className="w-4 h-4 text-latao" strokeWidth={1.8} aria-hidden="true" />
                  Abrir conversa no WhatsApp
                </button>
              </form>
            </div>

            {/* Canais institucionais */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-pergaminho-claro border border-madeira/25 rounded-sm p-6 sm:p-8 space-y-5 shadow-sm">
                <h2 className="font-titulo text-2xl uppercase text-carvao border-b border-madeira/15 pb-3">
                  Localização e Canais da Loja
                </h2>
                <ul className="space-y-4 text-sm text-carvao/85">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-couro shrink-0 mt-0.5" strokeWidth={1.7} />
                    <div>
                      <p className="font-semibold text-carvao">{DADOS_LOJA.endereco}</p>
                      <p className="text-xs text-madeira/80">{DADOS_LOJA.cep}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-couro shrink-0 mt-0.5" strokeWidth={1.7} />
                    <div>
                      <p className="font-semibold text-carvao">Horário de funcionamento</p>
                      <p className="text-xs text-madeira/85">{DADOS_LOJA.horario}</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <MessageCircle className="w-5 h-5 text-couro shrink-0" strokeWidth={1.7} />
                    <span>
                      <strong>Telefone / WhatsApp:</strong> {DADOS_LOJA.whatsappDisplay}
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-couro shrink-0" strokeWidth={1.7} />
                    <span>
                      <strong>Telefone fixo:</strong> {DADOS_LOJA.telefone}
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-couro shrink-0" strokeWidth={1.7} />
                    <span>
                      <strong>E-mail institucional:</strong> {DADOS_LOJA.email}
                    </span>
                  </li>
                </ul>
              </div>

              <MapaIlustrativoSaoLuis />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
