import React, { useEffect, useState } from 'react';
import AvisoMaioridade from './components/AvisoMaioridade.jsx';
import Header from './components/Header.jsx';
import HeroBanner from './components/HeroBanner.jsx';
import GradeCategorias from './components/GradeCategorias.jsx';
import DestaquesCatalogo from './components/DestaquesCatalogo.jsx';
import PorQueLoja from './components/PorQueLoja.jsx';
import ResumoComoAdquirir from './components/ResumoComoAdquirir.jsx';
import MapaContato from './components/MapaContato.jsx';
import PaginaCatalogo from './components/PaginaCatalogo.jsx';
import PaginaComoAdquirir from './components/PaginaComoAdquirir.jsx';
import PaginaContato from './components/PaginaContato.jsx';
import FichaTecnica from './components/FichaTecnica.jsx';
import ModalPrivacidade from './components/ModalPrivacidade.jsx';
import Footer from './components/Footer.jsx';
import { PRODUTOS } from './data/dadosLoja.js';

const CHAVE_MAIORIDADE = 'castelo_das_armas_maior_18';

export default function App() {
  const [maioridadeConfirmada, setMaioridadeConfirmada] = useState(() => {
    try {
      return sessionStorage.getItem(CHAVE_MAIORIDADE) === 'sim';
    } catch {
      return false;
    }
  });

  const [abaAtiva, setAbaAtiva] = useState('inicio');
  const [buscaGlobal, setBuscaGlobal] = useState('');
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [modalPrivacidadeAberto, setModalPrivacidadeAberto] = useState(false);

  const confirmarMaioridade = () => {
    setMaioridadeConfirmada(true);
    try {
      sessionStorage.setItem(CHAVE_MAIORIDADE, 'sim');
    } catch {
      // ignora caso storage esteja indisponível
    }
  };

  const selecionarAba = (novaAba) => {
    setAbaAtiva(novaAba);
    if (novaAba !== 'busca') {
      setBuscaGlobal('');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAlterarBusca = (valor) => {
    setBuscaGlobal(valor);
  };

  const handleSubmeterBusca = () => {
    if (buscaGlobal.trim()) {
      setAbaAtiva('busca');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const titulos = {
      inicio: 'Castelo das Armas — São Luís - MA | Catálogo Institucional',
      pistolas: 'Pistolas | Castelo das Armas — São Luís - MA',
      revolveres: 'Revólveres | Castelo das Armas — São Luís - MA',
      espingardas: 'Espingardas | Castelo das Armas — São Luís - MA',
      'carabinas-rifles': 'Carabinas e Rifles | Castelo das Armas — São Luís - MA',
      'uso-restrito': 'Uso Restrito | Castelo das Armas — São Luís - MA',
      municoes: 'Munições | Castelo das Armas — São Luís - MA',
      facas: 'Facas | Castelo das Armas — São Luís - MA',
      'itens-taticos': 'Itens Táticos | Castelo das Armas — São Luís - MA',
      'como-adquirir': 'Como Adquirir | Castelo das Armas — São Luís - MA',
      contato: 'Contato | Castelo das Armas — São Luís - MA',
      busca: 'Busca no Catálogo | Castelo das Armas — São Luís - MA',
    };
    document.title = titulos[abaAtiva] || titulos.inicio;
  }, [abaAtiva]);

  const renderConteudo = () => {
    if (abaAtiva === 'inicio') {
      return (
        <>
          {/* 2. Banner com 3 slides */}
          <HeroBanner onNavegarAba={selecionarAba} />

          {/* 3. Grade assimétrica de categorias com contagem de itens */}
          <GradeCategorias produtos={PRODUTOS} onSelecionarCategoria={selecionarAba} />

          {/* 4. "Destaques do catálogo" com abas por categoria */}
          <DestaquesCatalogo
            produtos={PRODUTOS}
            onVerFicha={setProdutoSelecionado}
            onVerCategoriaCompleta={selecionarAba}
          />

          {/* 5. "Por que a Castelo das Armas" */}
          <PorQueLoja />

          {/* 6. Resumo do "Como Adquirir" */}
          <ResumoComoAdquirir onAbrirGuiaCompleto={() => selecionarAba('como-adquirir')} />

          {/* 7. Mapa ilustrativo, endereço e contato */}
          <MapaContato onIrContato={() => selecionarAba('contato')} />
        </>
      );
    }

    if (abaAtiva === 'como-adquirir') {
      return <PaginaComoAdquirir onSelecionarAba={selecionarAba} />;
    }

    if (abaAtiva === 'contato') {
      return <PaginaContato onSelecionarAba={selecionarAba} />;
    }

    return (
      <PaginaCatalogo
        categoriaAba={abaAtiva}
        produtos={PRODUTOS}
        buscaGlobal={buscaGlobal}
        onAlterarBuscaGlobal={handleAlterarBusca}
        onVerFicha={setProdutoSelecionado}
        onSelecionarAba={selecionarAba}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-carvao text-pergaminho">
      {/* 1. Aviso de entrada para maiores de idade */}
      {!maioridadeConfirmada && <AvisoMaioridade onConfirmar={confirmarMaioridade} />}

      <Header
        abaAtiva={abaAtiva}
        onSelecionarAba={selecionarAba}
        buscaGlobal={buscaGlobal}
        onAlterarBusca={handleAlterarBusca}
        onSubmeterBusca={handleSubmeterBusca}
      />

      <main id="conteudo-principal" className="flex-1">
        {renderConteudo()}
      </main>

      <Footer
        onSelecionarAba={selecionarAba}
        onAbrirPrivacidade={() => setModalPrivacidadeAberto(true)}
      />

      {/* Modal de Ficha Técnica */}
      <FichaTecnica
        produto={produtoSelecionado}
        onFechar={() => setProdutoSelecionado(null)}
        onIrComoAdquirir={() => selecionarAba('como-adquirir')}
      />

      {/* Modal de Política de Privacidade (LGPD) */}
      <ModalPrivacidade
        aberto={modalPrivacidadeAberto}
        onFechar={() => setModalPrivacidadeAberto(false)}
      />
    </div>
  );
}
