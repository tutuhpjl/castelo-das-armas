import React, { useEffect, useMemo, useState } from 'react';
import { Lock, SearchX, ShieldAlert } from 'lucide-react';
import CardProduto from './CardProduto.jsx';
import Filtros from './Filtros.jsx';
import { CATEGORIAS_CATALOGO, CONFIG_CATALOGO } from '../data/dadosLoja.js';

export default function PaginaCatalogo({
  categoriaAba, // id da categoria ou 'busca' para pesquisa global
  produtos,
  buscaGlobal,
  onAlterarBuscaGlobal,
  onVerFicha,
  onSelecionarAba,
}) {
  const modoBuscaGlobal = categoriaAba === 'busca';

  const [categoriaFiltro, setCategoriaFiltro] = useState(
    modoBuscaGlobal ? 'todas' : categoriaAba
  );
  const [calibre, setCalibre] = useState('todos');
  const [fabricante, setFabricante] = useState('todos');
  const [classificacao, setClassificacao] = useState('todas');
  const [ordenacao, setOrdenacao] = useState('nome-asc');

  useEffect(() => {
    setCategoriaFiltro(modoBuscaGlobal ? 'todas' : categoriaAba);
    setCalibre('todos');
    setFabricante('todos');
    setClassificacao('todas');
  }, [categoriaAba, modoBuscaGlobal]);

  const infoCategoria = CATEGORIAS_CATALOGO.find((c) => c.id === categoriaAba);

  // Base para popular as opções dinâmicas dos selects
  const baseOpcoes = useMemo(() => {
    if (modoBuscaGlobal) return produtos;
    return produtos.filter((p) => p.categoria === categoriaAba);
  }, [produtos, categoriaAba, modoBuscaGlobal]);

  const opcoesCalibres = useMemo(() => {
    const set = new Set(
      baseOpcoes
        .map((p) => p.calibre)
        .filter((c) => c && c !== 'Não se aplica')
    );
    return Array.from(set).sort();
  }, [baseOpcoes]);

  const opcoesFabricantes = useMemo(() => {
    const set = new Set(baseOpcoes.map((p) => p.fabricante).filter(Boolean));
    return Array.from(set).sort();
  }, [baseOpcoes]);

  const opcoesClassificacoes = useMemo(() => {
    const set = new Set(baseOpcoes.map((p) => p.classificacao).filter(Boolean));
    return Array.from(set).sort();
  }, [baseOpcoes]);

  const produtosFiltrados = useMemo(() => {
    const termo = buscaGlobal.trim().toLowerCase();

    const lista = produtos.filter((p) => {
      const catAlvo = modoBuscaGlobal ? categoriaFiltro : categoriaAba;
      if (catAlvo !== 'todas' && p.categoria !== catAlvo) return false;
      if (calibre !== 'todos' && p.calibre !== calibre) return false;
      if (fabricante !== 'todos' && p.fabricante !== fabricante) return false;
      if (classificacao !== 'todas' && p.classificacao !== classificacao) return false;

      if (termo) {
        const alvo = `${p.nome} ${p.fabricante} ${p.calibre} ${p.categoriaLabel} ${p.classificacao} ${p.resumo}`.toLowerCase();
        if (!alvo.includes(termo)) return false;
      }
      return true;
    });

    const copia = [...lista];
    copia.sort((a, b) => {
      if (ordenacao === 'nome-asc') return a.nome.localeCompare(b.nome, 'pt-BR');
      if (ordenacao === 'nome-desc') return b.nome.localeCompare(a.nome, 'pt-BR');

      // Itens de uso restrito (sem preço) vão para o final ao ordenar por preço
      const precoA = a.precoIlustrativo ?? Number.POSITIVE_INFINITY;
      const precoB = b.precoIlustrativo ?? Number.POSITIVE_INFINITY;
      if (ordenacao === 'preco-asc') return precoA - precoB;
      if (ordenacao === 'preco-desc') {
        const pA = a.precoIlustrativo ?? -1;
        const pB = b.precoIlustrativo ?? -1;
        return pB - pA;
      }
      return 0;
    });

    return copia;
  }, [
    produtos,
    buscaGlobal,
    modoBuscaGlobal,
    categoriaFiltro,
    categoriaAba,
    calibre,
    fabricante,
    classificacao,
    ordenacao,
  ]);

  const limparFiltros = () => {
    onAlterarBuscaGlobal('');
    if (modoBuscaGlobal) setCategoriaFiltro('todas');
    setCalibre('todos');
    setFabricante('todos');
    setClassificacao('todas');
    setOrdenacao('nome-asc');
  };

  return (
    <div className="animar-entrada">
      {/* Cabeçalho da categoria */}
      <section className="textura-pedra border-b-2 border-latao/45 text-pergaminho py-10 sm:py-12">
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
            <span>{modoBuscaGlobal ? 'Busca no catálogo' : infoCategoria?.nome}</span>
          </div>

          <h1 className="font-titulo text-3xl sm:text-5xl font-semibold uppercase tracking-wide">
            {modoBuscaGlobal ? 'Consulta Geral do Catálogo' : infoCategoria?.nome}
          </h1>

          <p className="text-sm sm:text-base text-pergaminho/80 max-w-2xl leading-relaxed">
            {modoBuscaGlobal
              ? 'Filtre por categoria, calibre, fabricante ou classificação para localizar rapidamente a ficha técnica desejada.'
              : infoCategoria?.subtitulo}
          </p>

          {/* Aviso específico para Uso Restrito */}
          {categoriaAba === 'uso-restrito' && (
            <div className="mt-4 max-w-3xl bg-madeira/80 border border-latao/70 p-4 rounded-sm flex items-start gap-3">
              <Lock className="w-5 h-5 text-latao shrink-0 mt-0.5" strokeWidth={1.8} aria-hidden="true" />
              <p className="text-xs sm:text-sm text-pergaminho leading-relaxed">
                <strong className="text-latao uppercase tracking-wide">
                  {CONFIG_CATALOGO.seloUsoRestrito}:{' '}
                </strong>
                os equipamentos desta seção são classificados como de uso restrito conforme o
                Decreto nº 11.615/2023. Valores não são divulgados publicamente; a consulta é
                realizada presencialmente mediante comprovação de enquadramento legal.
              </p>
            </div>
          )}

          {/* Aviso específico para Munições */}
          {categoriaAba === 'municoes' && (
            <div className="mt-4 max-w-3xl bg-carvao-claro border border-latao/40 p-4 rounded-sm flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-latao shrink-0 mt-0.5" strokeWidth={1.7} aria-hidden="true" />
              <p className="text-xs sm:text-sm text-pergaminho/85 leading-relaxed">
                A aquisição de munições exige apresentação de Certificado de Registro de Arma de
                Fogo (CRAF) válido no calibre correspondente e documento oficial com foto,
                respeitando os limites regulamentares vigentes.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Filtros e listagem */}
      <section className="textura-pergaminho py-10 sm:py-12 min-h-[55vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Filtros
            busca={buscaGlobal}
            onAlterarBusca={onAlterarBuscaGlobal}
            categoriaSelecionada={categoriaFiltro}
            onAlterarCategoria={setCategoriaFiltro}
            calibreSelecionado={calibre}
            onAlterarCalibre={setCalibre}
            fabricanteSelecionado={fabricante}
            onAlterarFabricante={setFabricante}
            classificacaoSelecionada={classificacao}
            onAlterarClassificacao={setClassificacao}
            ordenacao={ordenacao}
            onAlterarOrdenacao={setOrdenacao}
            opcoesCalibres={opcoesCalibres}
            opcoesFabricantes={opcoesFabricantes}
            opcoesClassificacoes={opcoesClassificacoes}
            totalResultados={produtosFiltrados.length}
            onLimparFiltros={limparFiltros}
            mostrarFiltroCategoria={modoBuscaGlobal}
          />

          {produtosFiltrados.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {produtosFiltrados.map((produto) => (
                <CardProduto key={produto.id} produto={produto} onVerFicha={onVerFicha} />
              ))}
            </div>
          ) : (
            <div className="bg-pergaminho-claro border border-madeira/25 rounded-sm p-10 text-center max-w-xl mx-auto space-y-4">
              <div className="w-12 h-12 mx-auto flex items-center justify-center bg-carvao text-latao rounded-sm">
                <SearchX className="w-6 h-6" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h2 className="font-titulo text-2xl uppercase text-carvao">
                Nenhum item encontrado para esta busca
              </h2>
              <p className="text-sm text-madeira leading-relaxed">
                Não localizamos itens no catálogo com a combinação atual de filtros ou termo
                pesquisado. Tente ajustar os critérios ou consultar nossa equipe diretamente.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={limparFiltros}
                  className="px-5 py-2.5 bg-carvao hover:bg-madeira text-pergaminho border border-latao/60 font-titulo text-xs uppercase tracking-widest rounded-sm transition-colors"
                >
                  Limpar filtros
                </button>
                {!modoBuscaGlobal && (
                  <button
                    type="button"
                    onClick={() => onSelecionarAba('busca')}
                    className="px-5 py-2.5 border border-madeira/35 hover:border-carvao text-carvao font-titulo text-xs uppercase tracking-widest rounded-sm transition-colors"
                  >
                    Buscar em todas as categorias
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
