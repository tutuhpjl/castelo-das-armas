import React, { useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { DADOS_LOJA } from '../data/dadosLoja.js';

export default function ModalPrivacidade({ aberto, onFechar }) {
  useEffect(() => {
    if (!aberto) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onFechar();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [aberto, onFechar]);

  if (!aberto) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-lgpd"
    >
      <div className="fixed inset-0 bg-black/80" onClick={onFechar} aria-hidden="true" />

      <div
        className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#EFE8DA] text-carvao border-2 border-latao rounded-sm shadow-2xl animar-entrada"
        style={{ backgroundColor: '#EFE8DA' }}
      >
        <div className="sticky top-0 textura-pedra text-pergaminho px-6 py-4 border-b border-latao/45 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-latao" strokeWidth={1.7} aria-hidden="true" />
            <h2 id="titulo-lgpd" className="font-titulo text-xl uppercase tracking-wide">
              Política de Privacidade (LGPD)
            </h2>
          </div>
          <button
            type="button"
            onClick={onFechar}
            aria-label="Fechar política de privacidade"
            className="p-1.5 border border-latao/40 text-pergaminho hover:bg-latao hover:text-carvao rounded-sm"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm text-carvao/85 leading-relaxed">
          <p>
            A <strong>{DADOS_LOJA.nome}</strong> ({DADOS_LOJA.razaoSocial}, CNPJ{' '}
            <strong>{DADOS_LOJA.cnpj}</strong>, {DADOS_LOJA.subtitulo}) respeita a privacidade dos
            visitantes deste catálogo institucional e adota práticas compatíveis com a{' '}
            <strong>Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD)</strong>.
          </p>

          <h3 className="font-titulo text-base uppercase text-madeira pt-2">
            1. Natureza do site e coleta mínima
          </h3>
          <p>
            Este site tem finalidade exclusivamente informativa (catálogo). Não possuímos cadastro de
            contas de usuário, área de login, carrinho de compras ou coleta de dados de pagamento.
            A confirmação de maioridade é armazenada apenas temporariamente na sessão do navegador
            (<code>sessionStorage</code>) para evitar repetição do aviso durante a navegação.
          </p>

          <h3 className="font-titulo text-base uppercase text-madeira pt-2">
            2. Atendimento voluntário por canais externos
          </h3>
          <p>
            Ao clicar nos botões de contato via WhatsApp ou enviar e-mail voluntariamente, o
            titular compartilha suas informações diretamente para fins de esclarecimento de dúvidas
            técnicas, agendamento presencial e orientação documental.
          </p>

          <h3 className="font-titulo text-base uppercase text-madeira pt-2">
            3. Direitos do titular e canal do encarregado (DPO)
          </h3>
          <p>
            O titular pode solicitar a qualquer momento informações sobre o tratamento de seus
            dados pessoais, correção ou exclusão, observadas as obrigações legais de guarda
            documental aplicáveis ao comércio de produtos controlados, pelo e-mail{' '}
            <strong>{DADOS_LOJA.email}</strong>.
          </p>

          <div className="pt-4 border-t border-madeira/15 flex justify-end">
            <button
              type="button"
              onClick={onFechar}
              className="px-5 py-2.5 bg-carvao text-pergaminho hover:bg-madeira border border-latao/60 font-titulo text-xs uppercase tracking-widest rounded-sm"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
