import React from 'react';
import { ExternalLink, MapPin, Phone, MessageCircle, Mail, Scale, ShieldAlert } from 'lucide-react';
import Logo from './Logo.jsx';
import {
  ABAS_NAVEGACAO,
  DADOS_LOJA,
  LINKS_LEGAIS,
  criarLinkWhatsApp,
} from '../data/dadosLoja.js';

export default function Footer({ onSelecionarAba, onAbrirPrivacidade }) {
  const categoriasMenu = ABAS_NAVEGACAO.filter((a) => a.tipo === 'categoria');

  return (
    <footer className="textura-pedra border-t-2 border-latao/60 text-pergaminho/85">
      {/* Faixa de aviso legal obrigatório */}
      <div className="bg-madeira/60 border-b border-latao/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-start md:items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-latao shrink-0 mt-0.5 md:mt-0" strokeWidth={1.6} aria-hidden="true" />
          <p className="text-xs sm:text-sm text-pergaminho leading-relaxed">
            <strong className="font-semibold text-latao uppercase tracking-wide">
              Aviso legal obrigatório:{' '}
            </strong>
            a aquisição de armas de fogo e munições no Brasil depende de autorização legal prévia
            dos órgãos competentes, cumprimento integral dos requisitos da legislação vigente e
            atendimento presencial. Este site é exclusivamente informativo e não realiza comércio
            eletrônico.
          </p>
        </div>
      </div>

      {/* Corpo do rodapé */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Coluna 1: Marca e dados cadastrais reservados */}
        <div className="space-y-4">
          <Logo versao="clara" tamanho="md" />
          <p className="text-sm text-pergaminho/75 leading-relaxed">
            {DADOS_LOJA.descricaoInstitucional}
          </p>
          <div className="pt-2 border-t border-latao/20 text-xs text-pergaminho/70 space-y-1">
            <p>
              <strong className="text-pergaminho/90">Razão Social:</strong> {DADOS_LOJA.razaoSocial}
            </p>
            <p>
              <strong className="text-pergaminho/90">CNPJ:</strong> {DADOS_LOJA.cnpj}
            </p>
            <p>
              <strong className="text-pergaminho/90">Registro da Loja:</strong>{' '}
              {DADOS_LOJA.registroLoja}
            </p>
            <p>
              <strong className="text-pergaminho/90">Alvará:</strong> {DADOS_LOJA.alvara}
            </p>
          </div>
        </div>

        {/* Coluna 2: Catálogo */}
        <div>
          <h3 className="font-titulo text-sm uppercase tracking-widest text-latao mb-4 pb-2 border-b border-latao/25">
            Catálogo
          </h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {categoriasMenu.map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => onSelecionarAba(cat.id)}
                  className="text-pergaminho/80 hover:text-latao transition-colors text-left"
                >
                  {cat.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Coluna 3: Legislação e Institucional */}
        <div>
          <h3 className="font-titulo text-sm uppercase tracking-widest text-latao mb-4 pb-2 border-b border-latao/25">
            Legislação e Transparência
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a
                href={LINKS_LEGAIS.lei10826.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-1.5 text-pergaminho/80 hover:text-latao transition-colors"
              >
                <Scale className="w-4 h-4 text-latao shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
                <span>{LINKS_LEGAIS.lei10826.titulo}</span>
                <ExternalLink className="w-3 h-3 shrink-0 mt-1 opacity-70" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={LINKS_LEGAIS.decreto11615.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-1.5 text-pergaminho/80 hover:text-latao transition-colors"
              >
                <Scale className="w-4 h-4 text-latao shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
                <span>{LINKS_LEGAIS.decreto11615.titulo}</span>
                <ExternalLink className="w-3 h-3 shrink-0 mt-1 opacity-70" aria-hidden="true" />
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelecionarAba('como-adquirir')}
                className="text-pergaminho/80 hover:text-latao transition-colors"
              >
                Guia: Como Adquirir (SINARM e CAC)
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onAbrirPrivacidade}
                className="text-pergaminho/80 hover:text-latao transition-colors underline underline-offset-4 decoration-latao/40"
              >
                Política de Privacidade (LGPD)
              </button>
            </li>
          </ul>
        </div>

        {/* Coluna 4: Contato */}
        <div>
          <h3 className="font-titulo text-sm uppercase tracking-widest text-latao mb-4 pb-2 border-b border-latao/25">
            Atendimento em São Luís
          </h3>
          <ul className="space-y-3 text-sm text-pergaminho/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-latao shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
              <span>
                {DADOS_LOJA.endereco}
                <br />
                <span className="text-xs text-pergaminho/60">{DADOS_LOJA.cep}</span>
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-latao shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span>{DADOS_LOJA.telefone}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-latao shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <a
                href={criarLinkWhatsApp(
                  `Olá, gostaria de informações sobre o atendimento da ${DADOS_LOJA.nome}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-latao transition-colors"
              >
                {DADOS_LOJA.whatsappDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-latao shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span>{DADOS_LOJA.email}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Sub-rodapé */}
      <div className="bg-[#11100E] border-t border-latao/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-pergaminho/60">
          <p>
            © {new Date().getFullYear()} {DADOS_LOJA.nome} — {DADOS_LOJA.subtitulo}. Protótipo de
            catálogo institucional.
          </p>
          <p>
            Conteúdo destinado exclusivamente a maiores de 18 anos · Registro não confere direito a
            porte.
          </p>
        </div>
      </div>
    </footer>
  );
}
