import React, { useEffect } from 'react';
import {
  FileText,
  Lock,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import IlustracaoProduto from './IlustracaoProduto.jsx';
import {
  CONFIG_CATALOGO,
  criarLinkConsultaProduto,
  deveOcultarPreco,
  formatarMoeda,
} from '../data/dadosLoja.js';

const CAMPOS_POR_TIPO = {
  arma: [
    ['calibre', 'Calibre'],
    ['capacidade', 'Capacidade'],
    ['funcionamento', 'Funcionamento'],
    ['comprimentoCano', 'Comprimento do cano'],
    ['comprimentoTotal', 'Comprimento total'],
    ['altura', 'Altura'],
    ['peso', 'Peso'],
    ['miras', 'Miras'],
    ['material', 'Material'],
    ['acabamento', 'Acabamento'],
    ['travasSeguranca', 'Travas de segurança'],
  ],
  municao: [
    ['calibre', 'Calibre'],
    ['tipoProjetil', 'Tipo de projétil'],
    ['peso', 'Peso do projétil'],
    ['velocidade', 'Velocidade'],
    ['quantidadeCaixa', 'Quantidade por caixa'],
  ],
  faca: [
    ['comprimentoLamina', 'Comprimento da lâmina'],
    ['comprimentoTotal', 'Comprimento total'],
    ['aco', 'Aço'],
    ['materialCabo', 'Material do cabo'],
    ['peso', 'Peso'],
    ['bainha', 'Bainha'],
  ],
  tatico: [
    ['aplicacao', 'Aplicação'],
    ['material', 'Material'],
    ['dimensoes', 'Dimensões / Tamanhos'],
    ['peso', 'Peso'],
    ['acabamento', 'Acabamento / Cores'],
    ['observacoes', 'Observações técnicas'],
  ],
};

export default function FichaTecnica({ produto, onFechar, onIrComoAdquirir }) {
  useEffect(() => {
    if (!produto) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onFechar();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [produto, onFechar]);

  if (!produto) return null;

  const campos = CAMPOS_POR_TIPO[produto.tipoFicha] || CAMPOS_POR_TIPO.tatico;
  const ocultarPreco = deveOcultarPreco(produto);
  const linkWhatsApp = criarLinkConsultaProduto(produto);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-ficha-tecnica"
    >
      {/* Fundo escurecido */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-[2px]"
        onClick={onFechar}
        aria-hidden="true"
      />

      {/* Painel principal da Ficha Técnica */}
      <div
        className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#EFE8DA] text-carvao border-2 border-latao rounded-sm shadow-2xl animar-entrada"
        style={{ backgroundColor: '#EFE8DA' }}
      >
        {/* Cabeçalho escuro da ficha */}
        <div className="sticky top-0 z-20 textura-pedra text-pergaminho px-5 py-4 border-b border-latao/50 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-xs font-semibold uppercase tracking-widest text-latao">
                {produto.categoriaLabel} · {produto.fabricante}
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider rounded-sm ${
                  produto.usoRestrito
                    ? 'bg-madeira text-pergaminho border border-latao'
                    : 'bg-verde-militar text-pergaminho'
                }`}
              >
                {produto.usoRestrito ? (
                  <Lock className="w-3 h-3 text-latao" strokeWidth={1.7} aria-hidden="true" />
                ) : (
                  <ShieldCheck className="w-3 h-3 text-latao" strokeWidth={1.7} aria-hidden="true" />
                )}
                {produto.classificacao}
              </span>
            </div>
            <h2
              id="titulo-ficha-tecnica"
              className="font-titulo text-2xl sm:text-3xl font-semibold tracking-wide uppercase"
            >
              {produto.nome}
            </h2>
          </div>

          <button
            type="button"
            onClick={onFechar}
            aria-label="Fechar ficha técnica"
            className="p-2 border border-latao/45 text-pergaminho hover:bg-latao hover:text-carvao rounded-sm transition-colors shrink-0"
          >
            <X className="w-5 h-5" strokeWidth={1.8} />
          </button>
        </div>

        {/* Corpo da ficha */}
        <div className="p-5 sm:p-7 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Ilustração / espaço para foto */}
            <div className="md:col-span-5 bg-pergaminho-claro border border-madeira/25 rounded-sm overflow-hidden">
              <IlustracaoProduto
                tipo={produto.ilustracao}
                imagem={produto.imagem}
                legendaImagem={produto.imagemLegenda}
                nomeProduto={produto.nome}
                tema="claro"
                mostrarLegendaFoto={true}
                className="p-2"
              />
            </div>

            {/* Resumo, enquadramento e contato via WhatsApp */}
            <div className="md:col-span-7 space-y-4">
              <p className="text-base text-carvao/90 leading-relaxed">{produto.resumo}</p>

              {/* Preço ou restrição */}
              {produto.usoRestrito ? (
                <div className="bg-madeira text-pergaminho p-4 border-l-4 border-latao rounded-sm space-y-1">
                  <p className="font-titulo uppercase tracking-wider text-sm text-latao flex items-center gap-2">
                    <Lock className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                    {CONFIG_CATALOGO.seloUsoRestrito}
                  </p>
                  <p className="text-xs text-pergaminho/85 leading-relaxed">
                    Produto controlado de uso restrito conforme Decreto nº 11.615/2023. Consulte
                    nossa equipe presencialmente para verificação de enquadramento legal e
                    documentação exigida.
                  </p>
                </div>
              ) : ocultarPreco ? (
                <div className="bg-pergaminho-claro border border-couro/35 p-4 rounded-sm">
                  <p className="font-titulo text-lg uppercase text-madeira">
                    {CONFIG_CATALOGO.textoPrecoOculto}
                  </p>
                  <p className="text-xs text-carvao/70 mt-1">
                    Informações comerciais prestadas mediante atendimento presencial ou contato
                    direto com a loja.
                  </p>
                </div>
              ) : (
                <div className="bg-pergaminho-claro border border-couro/35 p-4 rounded-sm flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-madeira font-semibold block">
                      Valor de referência
                    </span>
                    <span className="font-titulo text-3xl font-semibold text-carvao">
                      {formatarMoeda(produto.precoIlustrativo)}
                    </span>
                  </div>
                  <span className="text-xs text-madeira italic">
                    {CONFIG_CATALOGO.avisoPrecoIlustrativo}
                  </span>
                </div>
              )}

              {/* Botões de ação (sem carrinho ou compra online) */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={linkWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-verde-militar hover:bg-carvao text-pergaminho border border-latao/60 font-titulo text-sm uppercase tracking-wider rounded-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-latao" strokeWidth={1.8} aria-hidden="true" />
                  Consultar na loja (WhatsApp)
                </a>

                {produto.ehArmaOuMunicao && (
                  <button
                    type="button"
                    onClick={() => {
                      onFechar();
                      onIrComoAdquirir();
                    }}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-pergaminho-claro hover:bg-carvao hover:text-pergaminho text-carvao border border-madeira/35 font-titulo text-xs uppercase tracking-wider rounded-sm transition-colors"
                  >
                    <FileText className="w-4 h-4 text-couro" strokeWidth={1.7} aria-hidden="true" />
                    Requisitos legais
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Tabela de especificações técnicas */}
          <div className="border border-madeira/25 bg-pergaminho-claro rounded-sm overflow-hidden">
            <div className="bg-carvao text-pergaminho px-4 py-2.5 border-b border-latao/40 flex items-center justify-between">
              <h3 className="font-titulo text-sm uppercase tracking-widest text-latao">
                Especificações Técnicas
              </h3>
              <span className="text-[11px] text-pergaminho/70">
                Dados não confirmados no fabricante aparecem como &ldquo;a confirmar&rdquo;
              </span>
            </div>

            <dl className="divide-y divide-madeira/15">
              {campos.map(([chave, rotulo]) => {
                const valor = produto.ficha?.[chave] || 'a confirmar';
                const pendente = valor.toLowerCase().includes('a confirmar');
                return (
                  <div
                    key={chave}
                    className="px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-sm"
                  >
                    <dt className="sm:col-span-4 font-semibold text-madeira">{rotulo}</dt>
                    <dd
                      className={`sm:col-span-8 ${
                        pendente ? 'text-couro italic' : 'text-carvao'
                      }`}
                    >
                      {valor}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>

          {/* Nota legal específica para armas e munições */}
          {produto.ehArmaOuMunicao && (
            <div className="flex items-start gap-3 p-4 bg-carvao/5 border border-madeira/25 rounded-sm text-xs text-carvao/85 leading-relaxed">
              <ShieldAlert className="w-4 h-4 text-madeira shrink-0 mt-0.5" strokeWidth={1.8} aria-hidden="true" />
              <p>
                <strong>Nota institucional:</strong> especificações, versões de acabamento e
                disponibilidade de lote devem ser confirmadas presencialmente na loja. A aquisição
                de armas de fogo e munições depende de autorização prévia dos órgãos competentes, e
                o registro (CRAF) não confere direito a porte.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
