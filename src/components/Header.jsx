import React, { useEffect, useState } from 'react';
import {
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import Logo from './Logo.jsx';
import { ABAS_NAVEGACAO, DADOS_LOJA, criarLinkWhatsApp } from '../data/dadosLoja.js';

export default function Header({
  abaAtiva,
  onSelecionarAba,
  buscaGlobal,
  onAlterarBusca,
  onSubmeterBusca,
}) {
  const [menuMobileAberto, setMenuMobileAberto] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuMobileAberto(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (menuMobileAberto) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuMobileAberto]);

  const navegar = (id) => {
    onSelecionarAba(id);
    setMenuMobileAberto(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmeterBusca();
    setMenuMobileAberto(false);
  };

  const linkWhatsAppGeral = criarLinkWhatsApp(
    `Olá, gostaria de informações sobre o catálogo e atendimento presencial da ${DADOS_LOJA.nome}.`
  );

  return (
    <>
      {/* Link de acessibilidade para navegação por teclado */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-latao focus:text-carvao focus:px-4 focus:py-2 focus:font-semibold"
      >
        Ir para o conteúdo principal
      </a>

      <header className="sticky top-0 z-40 shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
        {/* FAIXA SUPERIOR: horário, telefone, WhatsApp e endereço */}
        <div className="bg-[#11100E] border-b border-latao/25 text-pergaminho/80 text-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-latao shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span>{DADOS_LOJA.horarioCurto}</span>
              </span>
              <span className="hidden md:inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-latao shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span>{DADOS_LOJA.endereco}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <a
                href={`tel:${DADOS_LOJA.telefone.replace(/\D/g, '')}`}
                className="inline-flex items-center gap-1.5 hover:text-latao transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-latao shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span>{DADOS_LOJA.telefone}</span>
              </a>
              <a
                href={linkWhatsAppGeral}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-pergaminho hover:text-latao transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-latao shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span>WhatsApp: {DADOS_LOJA.whatsappDisplay}</span>
              </a>
              <span className="hidden xl:inline-flex items-center gap-1.5 pl-3 border-l border-latao/25 text-latao/90 uppercase tracking-wider text-[11px] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                Catálogo Institucional
              </span>
            </div>
          </div>
        </div>

        {/* FAIXA PRINCIPAL: Logo, busca e acionador do menu mobile */}
        <div className="textura-pedra border-b border-latao/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navegar('inicio')}
              className="text-left focus-visible:outline-latao rounded-sm"
              aria-label="Castelo das Armas — voltar para a página inicial"
            >
              <Logo versao="clara" tamanho="md" />
            </button>

            {/* Campo de busca (desktop) */}
            <form
              onSubmit={handleSubmit}
              role="search"
              aria-label="Buscar no catálogo"
              className="hidden md:flex items-center flex-1 max-w-md mx-4"
            >
              <div className="relative w-full">
                <label htmlFor="busca-cabecalho" className="sr-only">
                  Buscar produto por nome, fabricante ou calibre
                </label>
                <input
                  id="busca-cabecalho"
                  type="search"
                  value={buscaGlobal}
                  onChange={(e) => onAlterarBusca(e.target.value)}
                  placeholder="Buscar por modelo, fabricante ou calibre..."
                  className="w-full bg-[#1F1D1A] border border-latao/35 text-pergaminho placeholder:text-pergaminho/45 text-sm pl-4 pr-11 py-2 rounded-sm focus:border-latao focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  aria-label="Pesquisar no catálogo"
                  className="absolute right-0 top-0 bottom-0 px-3 text-latao hover:text-pergaminho transition-colors"
                >
                  <Search className="w-4 h-4" strokeWidth={1.7} />
                </button>
              </div>
            </form>

            {/* Atalho institucional desktop + botão menu mobile */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => navegar('como-adquirir')}
                className="hidden lg:inline-flex items-center gap-2 px-3.5 py-2 border border-latao/60 text-pergaminho hover:bg-latao hover:text-carvao text-xs font-titulo uppercase tracking-wider transition-colors rounded-sm"
              >
                Como Adquirir
              </button>

              <button
                type="button"
                onClick={() => setMenuMobileAberto(true)}
                aria-label="Abrir menu de navegação"
                aria-expanded={menuMobileAberto}
                className="lg:hidden inline-flex items-center gap-2 px-3 py-2 border border-latao/45 text-pergaminho hover:border-latao rounded-sm transition-colors"
              >
                <Menu className="w-5 h-5 text-latao" strokeWidth={1.7} />
                <span className="font-titulo text-xs uppercase tracking-wider">Menu</span>
              </button>
            </div>
          </div>
        </div>

        {/* FAIXA DE NAVEGAÇÃO DESKTOP (todas as abas) */}
        <nav
          aria-label="Categorias e páginas principais"
          className="hidden lg:block bg-[#1C1A17] border-b border-latao/30"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ul className="flex flex-wrap items-center justify-between gap-x-1">
              {ABAS_NAVEGACAO.map((aba) => {
                const ativa = abaAtiva === aba.id;
                return (
                  <li key={aba.id} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => navegar(aba.id)}
                      aria-current={ativa ? 'page' : undefined}
                      className={`relative px-1.5 xl:px-2.5 py-3 text-[11.5px] xl:text-[13px] font-titulo uppercase tracking-wide xl:tracking-wider transition-colors whitespace-nowrap ${
                        ativa
                          ? 'text-latao'
                          : 'text-pergaminho/85 hover:text-latao'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {aba.restrito && (
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-latao inline-block"
                            aria-hidden="true"
                          />
                        )}
                        {aba.label}
                      </span>
                      {ativa && (
                        <span
                          className="absolute left-0 right-0 bottom-0 h-[2px] bg-latao"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </header>

      {/* MENU LATERAL MOBILE (DRAWER) */}
      {menuMobileAberto && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação lateral"
        >
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-[2px]"
            onClick={() => setMenuMobileAberto(false)}
            aria-hidden="true"
          />

          <aside className="relative z-10 w-[86%] max-w-xs h-full textura-pedra border-r border-latao/40 flex flex-col overflow-y-auto animar-entrada">
            <div className="p-4 border-b border-latao/25 flex items-center justify-between">
              <Logo versao="clara" tamanho="sm" />
              <button
                type="button"
                onClick={() => setMenuMobileAberto(false)}
                aria-label="Fechar menu"
                className="p-2 text-pergaminho/80 hover:text-latao border border-latao/30 rounded-sm"
              >
                <X className="w-5 h-5" strokeWidth={1.7} />
              </button>
            </div>

            {/* Busca no mobile */}
            <form onSubmit={handleSubmit} className="p-4 border-b border-latao/20">
              <label htmlFor="busca-mobile" className="sr-only">
                Buscar no catálogo
              </label>
              <div className="relative">
                <input
                  id="busca-mobile"
                  type="search"
                  value={buscaGlobal}
                  onChange={(e) => onAlterarBusca(e.target.value)}
                  placeholder="Buscar modelo ou calibre..."
                  className="w-full bg-[#1F1D1A] border border-latao/35 text-pergaminho placeholder:text-pergaminho/45 text-sm pl-3.5 pr-10 py-2.5 rounded-sm focus:border-latao focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Buscar"
                  className="absolute right-0 top-0 bottom-0 px-3 text-latao"
                >
                  <Search className="w-4 h-4" strokeWidth={1.7} />
                </button>
              </div>
            </form>

            {/* Lista de abas */}
            <nav aria-label="Menu mobile" className="flex-1 p-3">
              <ul className="space-y-1">
                {ABAS_NAVEGACAO.map((aba) => {
                  const ativa = abaAtiva === aba.id;
                  return (
                    <li key={aba.id}>
                      <button
                        type="button"
                        onClick={() => navegar(aba.id)}
                        aria-current={ativa ? 'page' : undefined}
                        className={`w-full text-left px-3.5 py-2.5 font-titulo uppercase tracking-wider text-sm rounded-sm border transition-colors flex items-center justify-between ${
                          ativa
                            ? 'bg-latao/15 border-latao text-latao'
                            : 'border-transparent text-pergaminho/90 hover:bg-white/5 hover:text-latao'
                        }`}
                      >
                        <span>{aba.label}</span>
                        {aba.restrito && (
                          <span className="text-[10px] font-texto tracking-normal px-1.5 py-0.5 bg-verde-militar text-pergaminho rounded-sm">
                            Restrito
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Rodapé do drawer com contato */}
            <div className="p-4 border-t border-latao/25 bg-[#12110F] text-xs text-pergaminho/75 space-y-2">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-latao shrink-0 mt-0.5" strokeWidth={1.6} />
                <span>{DADOS_LOJA.endereco}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-latao shrink-0" strokeWidth={1.6} />
                <span>{DADOS_LOJA.horarioCurto}</span>
              </p>
              <a
                href={linkWhatsAppGeral}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-latao text-carvao font-titulo uppercase tracking-wider text-xs font-semibold rounded-sm"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.7} />
                Consultar via WhatsApp
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
