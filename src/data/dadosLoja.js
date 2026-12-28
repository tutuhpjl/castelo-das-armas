/**
 * ============================================================================
 * DADOS DA LOJA E CATÁLOGO — CASTELO DAS ARMAS (SÃO LUÍS - MA)
 * ============================================================================
 * Arquivo centralizado para facilitar a manutenção e atualização pelo
 * proprietário ou equipe técnica.
 *
 * IMPORTANTE:
 * - Este projeto é um CATÁLOGO INSTITUCIONAL (sem venda online).
 * - Para ocultar preços de todas as armas e munições de uma só vez,
 *   altere `ocultarPrecosArmasEMunicoes` abaixo para `true`.
 * - Itens de "Uso Restrito" nunca exibem preço e apresentam sempre o selo
 *   "Venda somente a público autorizado".
 * - Especificações não confirmadas no fabricante permanecem como "a confirmar".
 */

export const CONFIG_CATALOGO = {
  /** CHAVE DE CONTROLE: mude para `true` para ocultar preços de armas e munições */
  ocultarPrecosArmasEMunicoes: false,
  avisoPrecoIlustrativo: 'Preço ilustrativo, consulte a loja',
  textoPrecoOculto: 'Consulte a loja para informações',
  seloUsoRestrito: 'Venda somente a público autorizado',
};

export const DADOS_LOJA = {
  nome: 'Castelo das Armas',
  subtitulo: 'São Luís - MA',
  descricaoInstitucional:
    'Loja de armas autorizada em São Luís - MA, dedicada à consulta técnica de equipamentos regulamentados, cutelaria, acessórios táticos e orientação documental conforme a legislação brasileira.',
  horario: 'Segunda a Sexta, 09h às 18h · Sábado, 09h às 13h',
  horarioCurto: 'Seg–Sex 09h–18h · Sáb 09h–13h',
  telefone: '(98) 3231-7527',
  whatsappDisplay: '(98) 98896-5034',
  whatsappNumero: '5598988965034',
  email: 'contato@castelodasarmas.com.br',
  endereco: 'Av. Getúlio Vargas, 2703 — Monte Castelo, São Luís - MA',
  cep: 'CEP 65030-005',
  referenciaMapa: 'Bairro Monte Castelo — São Luís - MA',
  mapaQuery: 'Av. Getúlio Vargas, 2703, Monte Castelo, São Luís - MA, 65030-005',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Get%C3%BAlio+Vargas,+2703,+Monte+Castelo,+S%C3%A3o+Lu%C3%ADs+-+MA,+65030-005',
  razaoSocial: 'E A R L Dias LTDA',
  cnpj: '27.429.384/0001-19',
  registroLoja: 'CR / Registro de Comércio nº [a confirmar com a loja]',
  alvara: 'Alvará e autorização nº [a confirmar com a loja]',
};

export const LINKS_LEGAIS = {
  lei10826: {
    titulo: 'Lei nº 10.826/2003 (Estatuto do Desarmamento)',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/2003/l10.826.htm',
  },
  decreto11615: {
    titulo: 'Decreto nº 11.615/2023 (e alterações posteriores)',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/decreto/d11615.htm',
  },
  policiaFederalSinarm: {
    titulo: 'Polícia Federal — SINARM',
    url: 'https://www.gov.br/pf/pt-br/assuntos/armas',
  },
};

export const ABAS_NAVEGACAO = [
  { id: 'inicio', label: 'Início', tipo: 'pagina' },
  { id: 'pistolas', label: 'Pistolas', tipo: 'categoria' },
  { id: 'revolveres', label: 'Revólveres', tipo: 'categoria' },
  { id: 'espingardas', label: 'Espingardas', tipo: 'categoria' },
  { id: 'carabinas-rifles', label: 'Carabinas e Rifles', tipo: 'categoria' },
  { id: 'uso-restrito', label: 'Uso Restrito', tipo: 'categoria', restrito: true },
  { id: 'municoes', label: 'Munições', tipo: 'categoria' },
  { id: 'facas', label: 'Facas', tipo: 'categoria' },
  { id: 'itens-taticos', label: 'Itens Táticos', tipo: 'categoria' },
  { id: 'como-adquirir', label: 'Como Adquirir', tipo: 'pagina' },
  { id: 'contato', label: 'Contato', tipo: 'pagina' },
];

export const CATEGORIAS_CATALOGO = [
  {
    id: 'pistolas',
    nome: 'Pistolas',
    subtitulo: 'Calibre .380 ACP de uso permitido',
    tema: 'escuro',
    ilustracao: 'pistola',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/3/32/Glock25SDN.jpg',
  },
  {
    id: 'revolveres',
    nome: 'Revólveres',
    subtitulo: 'Calibre .38 SPL — ação dupla e simples',
    tema: 'claro',
    ilustracao: 'revolver',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/0/0c/Taurus_revolver_869_.357_magnum.JPG',
  },
  {
    id: 'espingardas',
    nome: 'Espingardas',
    subtitulo: 'Calibre 12 — ação por repetição',
    tema: 'madeira',
    ilustracao: 'espingarda',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Mossberg_500a_2.jpg',
  },
  {
    id: 'carabinas-rifles',
    nome: 'Carabinas e Rifles',
    subtitulo: 'Calibre .22 LR — tiro esportivo e instrução',
    tema: 'claro',
    ilustracao: 'carabina',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/4/49/Ruger_10-22.jpg',
  },
  {
    id: 'uso-restrito',
    nome: 'Uso Restrito',
    subtitulo: 'Exclusivo para público autorizado em lei',
    tema: 'verde',
    ilustracao: 'fuzil',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/6/68/PEO_M4_Carbine_RAS_M68_CCO.png',
  },
  {
    id: 'municoes',
    nome: 'Munições',
    subtitulo: 'Linha CBC — calibres permitidos',
    tema: 'claro',
    ilustracao: 'municao',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/f/f5/Cartridge_.380_ACP_CC_BY-SA_4.0_by_Grasyl.jpg',
  },
  {
    id: 'facas',
    nome: 'Facas',
    subtitulo: 'Cutelaria de campo, esporte e utilidade',
    tema: 'escuro',
    ilustracao: 'faca',
    imagem: 'https://gerbergear.com/cdn/shop/files/resource_gerberamericas_30-001038.jpg',
  },
  {
    id: 'itens-taticos',
    nome: 'Itens Táticos',
    subtitulo: 'Coldres, óculos, abafadores e acessórios',
    tema: 'couro',
    ilustracao: 'tatico',
    imagem: '/imagens/mochila-tatica.jpg',
  },
];

export const SLIDES_HERO = [
  {
    id: 'a-loja',
    etiqueta: 'Loja Autorizada · São Luís - MA',
    titulo: 'CASTELO DAS ARMAS',
    subtitulo:
      'Catálogo institucional com especificações técnicas verificadas, atendimento presencial especializado e rigoroso cumprimento da legislação brasileira.',
    textoBotao: 'Explorar o catálogo',
    destinoAba: 'pistolas',
    ilustracao: 'hero-loja',
    imagem: '/imagens/hero-loja.jpg',
    alt: 'Mesa rústica de madeira antiga com caderno de couro, bússola de latão e lampião sobre parede de pedra — Castelo das Armas',
  },
  {
    id: 'facas-e-taticos',
    etiqueta: 'Cutelaria & Equipamentos',
    titulo: 'FACAS E ITENS TÁTICOS',
    subtitulo:
      'Lâminas de campo e utilidade de fabricantes consagrados, além de coldres, proteção ocular, abafadores auditivos, lanternas e equipamentos modulares.',
    textoBotao: 'Consultar cutelaria e táticos',
    destinoAba: 'facas',
    ilustracao: 'hero-facas',
    imagem: '/imagens/hero-facas-taticos.jpg',
    alt: 'Composição de estúdio com faca de campo, canivete dobrável, lanterna tática e óculos de proteção sobre madeira escura e pedra',
  },
  {
    id: 'atendimento-documentacao',
    etiqueta: 'Conformidade Legal · SINARM & CAC',
    titulo: 'ATENDIMENTO E DOCUMENTAÇÃO',
    subtitulo:
      'Esclarecimento passo a passo sobre requisitos legais, laudos credenciados, registro junto à Polícia Federal e regras específicas para CACs.',
    textoBotao: 'Ver guia Como Adquirir',
    destinoAba: 'como-adquirir',
    ilustracao: 'hero-documentacao',
    imagem: '/imagens/hero-documentacao.jpg',
    alt: 'Mesa de madeira nobre com pasta de couro, documentos em pergaminho, caneta e luminária de latão — orientação documental',
  },
];

export const PILARES_LOJA = [
  {
    id: 'autorizada',
    icone: 'escudo',
    titulo: 'Loja Autorizada',
    descricao:
      'Estabelecimento estruturado para atuar em conformidade com a Lei nº 10.826/2003, o Decreto nº 11.615/2023 e as normas vigentes dos órgãos fiscalizadores.',
  },
  {
    id: 'atendimento',
    icone: 'bussola',
    titulo: 'Atendimento Especializado',
    descricao:
      'Consultoria técnica presencial em São Luís - MA sobre calibres, funcionamento, ergonomia, conservação e equipamentos de proteção individual.',
  },
  {
    id: 'documentacao',
    icone: 'documento',
    titulo: 'Orientação sobre Documentação',
    descricao:
      'Informações claras sobre certidões, avaliações psicológica e técnica credenciadas, autorização prévia da Polícia Federal e rotinas para CACs.',
  },
];

/**
 * LISTA COMPLETA DE PRODUTOS DO CATÁLOGO
 * Campos de `ficha`:
 * - tipoFicha: 'arma'    -> calibre, capacidade, funcionamento, comprimentoCano, comprimentoTotal, altura, peso, miras, material, acabamento, travasSeguranca
 * - tipoFicha: 'municao' -> calibre, tipoProjetil, peso, velocidade, quantidadeCaixa
 * - tipoFicha: 'faca'    -> comprimentoLamina, comprimentoTotal, aco, materialCabo, peso, bainha
 * - tipoFicha: 'tatico'  -> aplicacao, material, dimensoes, peso, acabamento, observacoes
 */
export const PRODUTOS = [
  // ===================== PISTOLAS (.380 ACP) =====================
  {
    id: 'glock-g25',
    nome: 'Glock G25',
    categoria: 'pistolas',
    categoriaLabel: 'Pistolas',
    fabricante: 'Glock',
    calibre: '.380 ACP',
    classificacao: 'Uso Permitido',
    usoRestrito: false,
    ehArmaOuMunicao: true,
    tipoFicha: 'arma',
    ilustracao: 'pistola',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/3/32/Glock25SDN.jpg',
    imagemLegenda: 'Foto de referência · confirmar lote na loja',
    precoIlustrativo: 7890,
    destaque: true,
    resumo:
      'Pistola semiautomática compacta em calibre .380 ACP, reconhecida pela construção em polímero e sistema Safe Action®.',
    ficha: {
      calibre: '.380 ACP (9x17mm)',
      capacidade: '15 + 1 disparos (carregador padrão)',
      funcionamento: 'Semiautomática — sistema Safe Action® (percussor pré-engatilhado)',
      comprimentoCano: '102 mm (4,02")',
      comprimentoTotal: '187 mm',
      altura: '128 mm (com carregador)',
      peso: '645 g (com carregador vazio) / 575 g (sem carregador)',
      miras: 'Fixas em polímero (ponto branco frontal e alça em U)',
      material: 'Armação em polímero de alta resistência e ferrolho em aço',
      acabamento: 'Tratamento superficial Tenifer / oxidado fosco',
      travasSeguranca: '3 travas automáticas internas (gatilho, percussor e queda)',
    },
  },
  {
    id: 'taurus-th380',
    nome: 'Taurus TH380',
    categoria: 'pistolas',
    categoriaLabel: 'Pistolas',
    fabricante: 'Taurus',
    calibre: '.380 ACP',
    classificacao: 'Uso Permitido',
    usoRestrito: false,
    ehArmaOuMunicao: true,
    tipoFicha: 'arma',
    ilustracao: 'pistola',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/Taurus_PT145B.jpg',
    imagemLegenda: 'Imagem ilustrativa da linha · confirmar versão na loja',
    precoIlustrativo: 4650,
    destaque: true,
    resumo:
      'Pistola semiautomática em calibre .380 ACP com cão externo, ação dupla e simples e controles ambidestros.',
    ficha: {
      calibre: '.380 ACP',
      capacidade: '18 + 1 disparos (versão padrão)',
      funcionamento: 'Semiautomática — ação dupla e simples (DA/SA) com cão externo',
      comprimentoCano: '102 mm (4" aprox.)',
      comprimentoTotal: '196 mm (aprox.)',
      altura: 'a confirmar',
      peso: '800 g (descarregada, aprox.)',
      miras: 'Sistema de 3 pontos (confirmar versão do lote)',
      material: 'Armação em polímero de alta resistência e ferrolho em aço',
      acabamento: 'Oxidado fosco ou Cerakote (conforme versão)',
      travasSeguranca:
        'Trava manual externa ambidestra com desarmador de cão (decocker) e trava de percussor',
    },
  },

  // ===================== REVÓLVERES (.38 SPL) =====================
  {
    id: 'taurus-rt-82',
    nome: 'Taurus RT 82',
    categoria: 'revolveres',
    categoriaLabel: 'Revólveres',
    fabricante: 'Taurus',
    calibre: '.38 SPL',
    classificacao: 'Uso Permitido',
    usoRestrito: false,
    ehArmaOuMunicao: true,
    tipoFicha: 'arma',
    ilustracao: 'revolver',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/0/0c/Taurus_revolver_869_.357_magnum.JPG',
    imagemLegenda: 'Imagem ilustrativa de referência · confirmar versão na loja',
    precoIlustrativo: 4490,
    destaque: true,
    resumo:
      'Revólver tradicional de armação média em calibre .38 Special, tambor de 6 tiros e construção robusta em aço.',
    ficha: {
      calibre: '.38 SPL (.38 Special)',
      capacidade: '6 disparos',
      funcionamento: 'Repetição — ação dupla e simples (DA/SA)',
      comprimentoCano: '101,6 mm (4")',
      comprimentoTotal: '235 mm (aprox.)',
      altura: 'a confirmar',
      peso: '1.030 g (aprox.)',
      miras: 'Fixas',
      material: 'Aço carbono com empunhadura em borracha',
      acabamento: 'Oxidado ou aço inox (conforme versão)',
      travasSeguranca: 'Barra de percussão (transfer bar)',
    },
  },
  {
    id: 'taurus-856',
    nome: 'Taurus 856',
    categoria: 'revolveres',
    categoriaLabel: 'Revólveres',
    fabricante: 'Taurus',
    calibre: '.38 SPL',
    classificacao: 'Uso Permitido',
    usoRestrito: false,
    ehArmaOuMunicao: true,
    tipoFicha: 'arma',
    ilustracao: 'revolver',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Taurus_605_Blue.jpg',
    imagemLegenda: 'Imagem ilustrativa de referência · confirmar acabamento na loja',
    precoIlustrativo: 4790,
    destaque: true,
    resumo:
      'Revólver de armação compacta em calibre .38 SPL +P com tambor de 6 tiros, disponível em diferentes acabamentos.',
    ficha: {
      calibre: '.38 SPL +P',
      capacidade: '6 disparos',
      funcionamento: 'Repetição — ação dupla e simples (DA/SA)',
      comprimentoCano: '76 mm (3" — versão Defender; opções de 2" a confirmar)',
      comprimentoTotal: 'a confirmar',
      altura: 'a confirmar',
      peso: '650 g a 750 g (conforme versão e acabamento)',
      miras: 'Fixas (confirmar variação de massa de mira)',
      material: 'Aço carbono ou aço inoxidável (conforme versão)',
      acabamento: 'Preto fosco ou inox acetinado (conforme versão)',
      travasSeguranca: 'Barra de percussão (transfer bar)',
    },
  },

  // ===================== ESPINGARDAS (CAL. 12) =====================
  {
    id: 'cbc-pump-military-3-0',
    nome: 'CBC Pump Military 3.0',
    categoria: 'espingardas',
    categoriaLabel: 'Espingardas',
    fabricante: 'CBC',
    calibre: 'Calibre 12',
    classificacao: 'Uso Permitido',
    usoRestrito: false,
    ehArmaOuMunicao: true,
    tipoFicha: 'arma',
    ilustracao: 'espingarda',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Mossberg_500a_2.jpg',
    imagemLegenda: 'Imagem ilustrativa da categoria · confirmar versão na loja',
    precoIlustrativo: 5890,
    destaque: true,
    resumo:
      'Espingarda de repetição por ação deslizante (pump action) em calibre 12, com câmara de 3 polegadas e receptáculo em alumínio.',
    ficha: {
      calibre: '12 (câmara de 3" / 76,2 mm)',
      capacidade: '7 + 1 (cartucho 2¾") ou 6 + 1 (cartucho 3") — varia conforme o cano',
      funcionamento: 'Repetição por ação deslizante (pump action)',
      comprimentoCano: '19" ou 24" (confirmar versão disponível em loja)',
      comprimentoTotal: 'a confirmar',
      altura: 'a confirmar',
      peso: 'a confirmar',
      miras: 'Massa de mira frontal (configuração a confirmar conforme versão)',
      material: 'Receptáculo em alumínio de alta resistência e coronha em polímero com fibra de vidro',
      acabamento: 'Oxidação negra',
      travasSeguranca: 'Trava de segurança manual do gatilho tipo botão',
    },
  },

  // ===================== CARABINAS E RIFLES (.22 LR) =====================
  {
    id: 'cbc-7022',
    nome: 'CBC 7022',
    categoria: 'carabinas-rifles',
    categoriaLabel: 'Carabinas e Rifles',
    fabricante: 'CBC',
    calibre: '.22 LR',
    classificacao: 'Uso Permitido',
    usoRestrito: false,
    ehArmaOuMunicao: true,
    tipoFicha: 'arma',
    ilustracao: 'carabina',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/4/49/Ruger_10-22.jpg',
    imagemLegenda: 'Imagem ilustrativa da categoria · confirmar versão na loja',
    precoIlustrativo: 2390,
    destaque: true,
    resumo:
      'Rifle semiautomático de fogo circular em calibre .22 LR, amplamente empregado em instrução básica e tiro esportivo.',
    ficha: {
      calibre: '.22 LR (Long Rifle)',
      capacidade: '10 + 1 disparos (acompanha 2 carregadores)',
      funcionamento: 'Semiautomático (fogo circular)',
      comprimentoCano: '21" (aprox. 533 mm)',
      comprimentoTotal: '1.000 mm (polímero) / 1.020 mm (madeira)',
      altura: 'a confirmar',
      peso: '2,0 kg (polímero) / 2,7 kg (madeira)',
      miras: 'Fibra óptica com alça regulável micrométrica e trilho Picatinny',
      material: 'Receptáculo em alumínio e coronha em polímero ou madeira de lei',
      acabamento: 'Oxidação negra',
      travasSeguranca: 'Trava manual do gatilho (confirmar detalhes da versão)',
    },
  },

  // ===================== USO RESTRITO =====================
  {
    id: 'glock-g19',
    nome: 'Glock G19 Gen5',
    categoria: 'uso-restrito',
    categoriaLabel: 'Uso Restrito',
    fabricante: 'Glock',
    calibre: '9mm',
    classificacao: 'Uso Restrito',
    usoRestrito: true,
    ehArmaOuMunicao: true,
    tipoFicha: 'arma',
    ilustracao: 'pistola',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Glock_19_Generation_4-removebg.png',
    imagemLegenda: 'Foto de referência · confirmar geração/lote na loja',
    precoIlustrativo: null,
    destaque: true,
    resumo:
      'Pistola semiautomática em calibre 9x19mm. Enquadrada como produto de uso restrito nos termos do Decreto nº 11.615/2023.',
    ficha: {
      calibre: '9x19mm (9mm Luger)',
      capacidade: '15 + 1 disparos (padrão)',
      funcionamento: 'Semiautomática — sistema Safe Action®',
      comprimentoCano: '102 mm (4,02") — Glock Marksman Barrel',
      comprimentoTotal: '185 mm',
      altura: '128 mm (com carregador)',
      peso: '670 g (com carregador vazio) / 610 g (sem carregador)',
      miras: 'Fixas em polímero (opções metálicas/trítio a confirmar)',
      material: 'Armação em polímero de alta resistência e ferrolho em aço',
      acabamento: 'Revestimento nDLC preto fosco',
      travasSeguranca: '3 travas automáticas internas (gatilho, percussor e queda)',
    },
  },
  {
    id: 'taurus-t4',
    nome: 'Fuzil Taurus T4',
    categoria: 'uso-restrito',
    categoriaLabel: 'Uso Restrito',
    fabricante: 'Taurus',
    calibre: '5.56x45mm',
    classificacao: 'Uso Restrito',
    usoRestrito: true,
    ehArmaOuMunicao: true,
    tipoFicha: 'arma',
    ilustracao: 'fuzil',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/6/68/PEO_M4_Carbine_RAS_M68_CCO.png',
    imagemLegenda: 'Imagem ilustrativa da plataforma · confirmar configuração na loja',
    precoIlustrativo: null,
    destaque: true,
    resumo:
      'Fuzil semiautomático plataforma AR em calibre 5,56x45mm NATO. Aquisição condicionada estritamente a público legalmente autorizado.',
    ficha: {
      calibre: '5,56x45mm NATO',
      capacidade: '30 + 1 disparos (carregador padrão STANAG)',
      funcionamento: 'Semiautomático, operado a gás com ferrolho rotativo',
      comprimentoCano: '14,5" ou 11,5" (conforme versão homologada)',
      comprimentoTotal: 'a confirmar (coronha retrátil de 6 posições)',
      altura: 'a confirmar',
      peso: '3,05 kg (sem carregador, aprox.)',
      miras: 'Trilho Picatinny superior para miras rebatíveis ou ópticas (a confirmar kit incluso)',
      material: 'Receptáculos em liga de alumínio forjado, aço e polímero',
      acabamento: 'Anodizado duro preto fosco',
      travasSeguranca: 'Seletor / trava manual de segurança',
    },
  },

  // ===================== MUNIÇÕES CBC =====================
  {
    id: 'municao-cbc-380-acp',
    nome: 'Munição CBC .380 ACP ETOG 95gr',
    categoria: 'municoes',
    categoriaLabel: 'Munições',
    fabricante: 'CBC',
    calibre: '.380 ACP',
    classificacao: 'Uso Permitido',
    usoRestrito: false,
    ehArmaOuMunicao: true,
    tipoFicha: 'municao',
    ilustracao: 'municao',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/f/f5/Cartridge_.380_ACP_CC_BY-SA_4.0_by_Grasyl.jpg',
    imagemLegenda: 'Foto ilustrativa do calibre · caixa CBC na loja',
    precoIlustrativo: 345,
    destaque: true,
    resumo:
      'Cartucho CBC em calibre .380 Auto com projétil encamisado total ogival (ETOG), indicado para instrução e treinamento regulamentado.',
    ficha: {
      calibre: '.380 ACP (.380 Auto)',
      tipoProjetil: 'ETOG (Encamisado Total Ogival)',
      peso: '95 grains (aprox. 6,2 g)',
      velocidade: '290 m/s na boca do cano (aprox.)',
      quantidadeCaixa: '50 unidades',
    },
  },
  {
    id: 'municao-cbc-38-spl',
    nome: 'Munição CBC .38 SPL CHOG 158gr',
    categoria: 'municoes',
    categoriaLabel: 'Munições',
    fabricante: 'CBC',
    calibre: '.38 SPL',
    classificacao: 'Uso Permitido',
    usoRestrito: false,
    ehArmaOuMunicao: true,
    tipoFicha: 'municao',
    ilustracao: 'municao',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/2/2c/38SP_cartridge_0623.png',
    imagemLegenda: 'Foto ilustrativa do calibre · caixa CBC na loja',
    precoIlustrativo: 360,
    destaque: false,
    resumo:
      'Cartucho CBC em calibre .38 Special com projétil de chumbo ogival (CHOG) de 158 grains, tradicional para revólveres.',
    ficha: {
      calibre: '.38 SPL (.38 Special)',
      tipoProjetil: 'CHOG (Chumbo Ogival)',
      peso: '158 grains (aprox. 10,2 g)',
      velocidade: '280 m/s na boca do cano (aprox.)',
      quantidadeCaixa: '50 unidades',
    },
  },
  {
    id: 'municao-cbc-22-lr',
    nome: 'Munição CBC .22 LR Target 40gr',
    categoria: 'municoes',
    categoriaLabel: 'Munições',
    fabricante: 'CBC',
    calibre: '.22 LR',
    classificacao: 'Uso Permitido',
    usoRestrito: false,
    ehArmaOuMunicao: true,
    tipoFicha: 'municao',
    ilustracao: 'municao',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Cartridge_22_LR.jpg',
    imagemLegenda: 'Foto ilustrativa do calibre · caixa CBC na loja',
    precoIlustrativo: 85,
    destaque: false,
    resumo:
      'Munição de fogo circular CBC em calibre .22 Long Rifle voltada para tiro esportivo e treinamento em carabinas e rifles.',
    ficha: {
      calibre: '.22 LR (Long Rifle)',
      tipoProjetil: 'CHOG (Chumbo Ogival — fogo circular)',
      peso: '40 grains (aprox. 2,6 g)',
      velocidade: '350 m/s na boca do cano (aprox.)',
      quantidadeCaixa: '50 unidades',
    },
  },
  {
    id: 'municao-cbc-calibre-12',
    nome: 'Munição CBC Calibre 12',
    categoria: 'municoes',
    categoriaLabel: 'Munições',
    fabricante: 'CBC',
    calibre: 'Calibre 12',
    classificacao: 'Uso Permitido',
    usoRestrito: false,
    ehArmaOuMunicao: true,
    tipoFicha: 'municao',
    ilustracao: 'municao-12',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/5/5a/12gaugeshotgunshells-12x70and12x76magnum.jpg',
    imagemLegenda: 'Foto ilustrativa do calibre 12 · caixa CBC na loja',
    precoIlustrativo: 215,
    destaque: false,
    resumo:
      'Cartucho CBC Calibre 12 (câmara 70 mm) disponível nas linhas de chumbo múltiplo e balote singular conforme estoque e finalidade.',
    ficha: {
      calibre: '12 (câmara 70 mm / 2¾")',
      tipoProjetil: 'Chumbo múltiplo ou balote singular (conforme linha em loja)',
      peso: '28 g a 32 g (conforme configuração)',
      velocidade: 'a confirmar (varia conforme linha: aprox. 335 a 415 m/s)',
      quantidadeCaixa: '25 unidades',
    },
  },

  // ===================== FACAS =====================
  {
    id: 'faca-tramontina-commander-6',
    nome: 'Tramontina Sport Commander 6"',
    categoria: 'facas',
    categoriaLabel: 'Facas',
    fabricante: 'Tramontina',
    calibre: 'Não se aplica',
    classificacao: 'Cutelaria',
    usoRestrito: false,
    ehArmaOuMunicao: false,
    tipoFicha: 'faca',
    ilustracao: 'faca',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Morakniv_Craftline_Allround.jpg',
    imagemLegenda: 'Imagem ilustrativa da linha esportiva · confirmar em loja',
    precoIlustrativo: 189,
    destaque: true,
    resumo:
      'Faca esportiva nacional com lâmina em aço inox T-Inox de 6 polegadas, cabo emborrachado ergonômico e bainha em nylon.',
    ficha: {
      comprimentoLamina: '153 mm (6")',
      comprimentoTotal: '280 mm (aprox.)',
      aco: 'Aço inox com tratamento térmico T-Inox',
      materialCabo: 'Borracha ergonômica injetada',
      peso: 'a confirmar (aprox. 270 g sem bainha)',
      bainha: 'Nylon resistente inclusa',
    },
  },
  {
    id: 'faca-gerber-strongarm',
    nome: 'Gerber StrongArm',
    categoria: 'facas',
    categoriaLabel: 'Facas',
    fabricante: 'Gerber',
    calibre: 'Não se aplica',
    classificacao: 'Cutelaria',
    usoRestrito: false,
    ehArmaOuMunicao: false,
    tipoFicha: 'faca',
    ilustracao: 'faca',
    imagem: 'https://gerbergear.com/cdn/shop/files/resource_gerberamericas_30-001038.jpg',
    imagemLegenda: 'Foto oficial do fabricante (Gerber)',
    precoIlustrativo: 940,
    destaque: true,
    resumo:
      'Faca de campo de lâmina fixa full tang em aço 420HC com revestimento cerâmico fosco e bainha modular multi-montagem.',
    ficha: {
      comprimentoLamina: '122 mm (4,8")',
      comprimentoTotal: '248 mm (9,8")',
      aco: 'Aço inoxidável 420HC com revestimento cerâmico fosco',
      materialCabo: 'Nylon reforçado com fibra de vidro (FRN) e revestimento emborrachado',
      peso: '204 g (faca) / 309 g (com bainha)',
      bainha: 'Modular rígida multi-montagem (MOLLE, cinto vertical e horizontal)',
    },
  },
  {
    id: 'canivete-victorinox-hunter-pro',
    nome: 'Victorinox Hunter Pro',
    categoria: 'facas',
    categoriaLabel: 'Facas',
    fabricante: 'Victorinox',
    calibre: 'Não se aplica',
    classificacao: 'Cutelaria',
    usoRestrito: false,
    ehArmaOuMunicao: false,
    tipoFicha: 'faca',
    ilustracao: 'canivete',
    imagem: 'https://imageengine.victorinox.com/transform/0b867499-0152-4c80-a732-3782e8531422/SAK_0_9411_M3__S1?io=transform%3Abackground%2Ccolor%3AF0F0F0&io=transform%3Afit%2Cwidth%3A900%2Cheight%3A650&quality=100',
    imagemLegenda: 'Foto oficial do fabricante (Victorinox)',
    precoIlustrativo: 690,
    destaque: true,
    resumo:
      'Canivete suíço de lâmina única robusta com abertura com uma mão e trava de segurança, desenvolvido para atividades ao ar livre.',
    ficha: {
      comprimentoLamina: '96 mm (aprox. 9,5 a 10 cm)',
      comprimentoTotal: '225 mm (aberto, aprox.)',
      aco: 'Aço inoxidável Victorinox',
      materialCabo: 'Poliamida texturizada (ou alumínio Alox, conforme versão)',
      peso: '162 g (versão poliamida, aprox.)',
      bainha: 'Bainha de cinto (confirmar inclusão conforme edição)',
    },
  },

  // ===================== ITENS TÁTICOS =====================
  {
    id: 'tatico-coldre-kydex',
    nome: 'Coldre Kydex Velado (IWB)',
    categoria: 'itens-taticos',
    categoriaLabel: 'Itens Táticos',
    fabricante: 'Linha Tática Nacional',
    calibre: 'Não se aplica',
    classificacao: 'Equipamento Tático',
    usoRestrito: false,
    ehArmaOuMunicao: false,
    tipoFicha: 'tatico',
    ilustracao: 'coldre',
    precoIlustrativo: 240,
    destaque: true,
    resumo:
      'Coldre moldado em termoplástico Kydex com retenção ajustável e clipe metálico ou em polímero, sob medida para diferentes modelos.',
    ficha: {
      aplicacao: 'Acondicionamento e retenção (consultar compatibilidade por modelo de arma)',
      material: 'Termoplástico Kydex',
      dimensoes: 'a confirmar (varia conforme o modelo compatível)',
      peso: 'a confirmar',
      acabamento: 'Preto fosco texturizado',
      observacoes: 'Ajuste de retenção por parafusos; consultar disponibilidade para destros e canhotos.',
    },
  },
  {
    id: 'tatico-lanterna-led',
    nome: 'Lanterna Tática LED Recarregável',
    categoria: 'itens-taticos',
    categoriaLabel: 'Itens Táticos',
    fabricante: 'Linha Tática',
    calibre: 'Não se aplica',
    classificacao: 'Equipamento Tático',
    usoRestrito: false,
    ehArmaOuMunicao: false,
    tipoFicha: 'tatico',
    ilustracao: 'lanterna',
    imagem: '/imagens/lanterna-tatica.jpg',
    imagemLegenda: 'Foto ilustrativa de estúdio · confirmar modelo em loja',
    precoIlustrativo: 320,
    destaque: false,
    resumo:
      'Lanterna de corpo em alumínio anodizado com acionamento traseiro e recarga via cabo, voltada para uso operacional e de campo.',
    ficha: {
      aplicacao: 'Iluminação tática e inspeção de campo',
      material: 'Liga de alumínio anodizado',
      dimensoes: 'a confirmar (conforme marca/modelo em estoque)',
      peso: 'a confirmar',
      acabamento: 'Anodizado preto fosco',
      observacoes: 'Fluxo luminoso (lúmens), autonomia e grau de proteção IP: a confirmar no modelo escolhido.',
    },
  },
  {
    id: 'tatico-mochila-molle',
    nome: 'Mochila Tática Modular MOLLE 30L',
    categoria: 'itens-taticos',
    categoriaLabel: 'Itens Táticos',
    fabricante: 'Linha Tática',
    calibre: 'Não se aplica',
    classificacao: 'Equipamento Tático',
    usoRestrito: false,
    ehArmaOuMunicao: false,
    tipoFicha: 'tatico',
    ilustracao: 'mochila',
    imagem: '/imagens/mochila-tatica.jpg',
    imagemLegenda: 'Foto ilustrativa de estúdio · confirmar modelo em loja',
    precoIlustrativo: 390,
    destaque: false,
    resumo:
      'Mochila modular com fitas no padrão MOLLE, compartimentos organizadores e alças reforçadas para transporte de equipamentos de estande.',
    ficha: {
      aplicacao: 'Transporte de equipamentos de estande, campo e utilidades',
      material: 'Tecido poliéster / cordura de alta resistência (a confirmar gramatura)',
      dimensoes: 'Capacidade aproximada de 30 litros (medidas exatas: a confirmar)',
      peso: 'a confirmar',
      acabamento: 'Preto, verde militar ou coyote (conforme disponibilidade)',
      observacoes: 'Compatível com bolsos modulares MOLLE.',
    },
  },
  {
    id: 'tatico-cinto-rigido',
    nome: 'Cinto Tático Rígido com Fivela Metálica',
    categoria: 'itens-taticos',
    categoriaLabel: 'Itens Táticos',
    fabricante: 'Linha Tática',
    calibre: 'Não se aplica',
    classificacao: 'Equipamento Tático',
    usoRestrito: false,
    ehArmaOuMunicao: false,
    tipoFicha: 'tatico',
    ilustracao: 'cinto',
    imagem: '/imagens/cinto-tatico.jpg',
    imagemLegenda: 'Foto ilustrativa de estúdio · confirmar modelo em loja',
    precoIlustrativo: 175,
    destaque: false,
    resumo:
      'Cinto de fita estruturada de alta rigidez com fivela de engate rápido em metal, projetado para sustentação estável de equipamentos.',
    ficha: {
      aplicacao: 'Sustentação de coldres, porta-carregadores e acessórios de cinto',
      material: 'Fita de nylon reforçado e fivela metálica',
      dimensoes: 'Largura padrão 38 mm a 45 mm (a confirmar)',
      peso: 'a confirmar',
      acabamento: 'Preto fosco ou verde militar',
      observacoes: 'Consultar tamanhos disponíveis na loja.',
    },
  },
  {
    id: 'tatico-luva-protecao',
    nome: 'Luva Tática de Proteção',
    categoria: 'itens-taticos',
    categoriaLabel: 'Itens Táticos',
    fabricante: 'Linha Tática',
    calibre: 'Não se aplica',
    classificacao: 'Equipamento Tático',
    usoRestrito: false,
    ehArmaOuMunicao: false,
    tipoFicha: 'tatico',
    ilustracao: 'luva',
    precoIlustrativo: 145,
    destaque: false,
    resumo:
      'Luva ergonômica com reforço na palma e ajuste no punho, voltada para proteção das mãos em manuseio de campo e estande.',
    ficha: {
      aplicacao: 'Proteção tátil e aderência em atividades de tiro e campo',
      material: 'Tecido sintético respirável com reforço na palma',
      dimensoes: 'Tamanhos P, M, G e GG (confirmar grade em loja)',
      peso: 'a confirmar',
      acabamento: 'Preto ou verde militar',
      observacoes: 'Disponível em versão dedo completo ou meio dedo (a confirmar).',
    },
  },
  {
    id: 'tatico-oculos-protecao',
    nome: 'Óculos de Proteção Balística para Tiro',
    categoria: 'itens-taticos',
    categoriaLabel: 'Itens Táticos',
    fabricante: 'Linha Tática',
    calibre: 'Não se aplica',
    classificacao: 'Equipamento Tático',
    usoRestrito: false,
    ehArmaOuMunicao: false,
    tipoFicha: 'tatico',
    ilustracao: 'oculos',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/0/0a/Safety_Goggles.jpg',
    imagemLegenda: 'Foto ilustrativa de referência · confirmar modelo em loja',
    precoIlustrativo: 195,
    destaque: true,
    resumo:
      'Equipamento de proteção individual com lentes em policarbonato de alta resistência a impactos, indispensável em estandes de tiro.',
    ficha: {
      aplicacao: 'Proteção ocular obrigatória em instrução e prática de tiro',
      material: 'Lentes em policarbonato e armação leve de alta resistência',
      dimensoes: 'Ajuste universal (detalhes do fabricante: a confirmar)',
      peso: 'a confirmar',
      acabamento: 'Lentes incolor, fumê ou âmbar (conforme kit)',
      observacoes: 'Certificações ANSI / balísticas específicas: a confirmar no modelo em estoque.',
    },
  },
  {
    id: 'tatico-abafador-eletronico',
    nome: 'Abafador Auditivo Eletrônico para Tiro',
    categoria: 'itens-taticos',
    categoriaLabel: 'Itens Táticos',
    fabricante: 'Linha Tática',
    calibre: 'Não se aplica',
    classificacao: 'Equipamento Tático',
    usoRestrito: false,
    ehArmaOuMunicao: false,
    tipoFicha: 'tatico',
    ilustracao: 'abafador',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/e/e4/Peltor_earmuffs.jpg',
    imagemLegenda: 'Foto ilustrativa de referência · confirmar modelo em loja',
    precoIlustrativo: 480,
    destaque: true,
    resumo:
      'Protetor auditivo circum-auricular com atenuação automática de estampidos e captação de comandos de voz no estande.',
    ficha: {
      aplicacao: 'Proteção auditiva em estandes de tiro e treinamentos',
      material: 'Conchas em polímero acústico e arco acolchoado dobrável',
      dimensoes: 'Perfil fino dobrável (medidas exatas: a confirmar)',
      peso: 'a confirmar',
      acabamento: 'Verde militar ou preto fosco',
      observacoes: 'Nível de atenuação (NRR/dB) e alimentação por pilhas: a confirmar no fabricante.',
    },
  },
];

export const ETAPAS_COMO_ADQUIRIR = [
  {
    numero: '01',
    titulo: 'Idade mínima de 25 anos',
    resumo:
      'Pela regra geral da Lei nº 10.826/2003, o interessado deve ter no mínimo 25 anos completos para aquisição via SINARM (ressalvadas exceções previstas em lei).',
  },
  {
    numero: '02',
    titulo: 'Documentos pessoais',
    resumo:
      'Apresentação de documento oficial de identidade, CPF, fotografia recente, requerimento preenchido no sistema da Polícia Federal e demais formulários exigidos.',
  },
  {
    numero: '03',
    titulo: 'Comprovação de efetiva necessidade',
    resumo:
      'Declaração formal demonstrando os fatos e circunstâncias que justificam a necessidade de aquisição, sujeita à análise discricionária da autoridade competente.',
  },
  {
    numero: '04',
    titulo: 'Certidões negativas',
    resumo:
      'Comprovação de idoneidade mediante certidões negativas de antecedentes criminais das Justiças Federal, Estadual, Militar e Eleitoral, e de não estar respondendo a inquérito policial ou processo criminal.',
  },
  {
    numero: '05',
    titulo: 'Ocupação lícita e residência fixa',
    resumo:
      'Apresentação de comprovantes atualizados de atividade profissional lícita (como carteira de trabalho, contrato social, contracheque ou declaração fiscal) e comprovante de residência certa.',
  },
  {
    numero: '06',
    titulo: 'Aptidão psicológica',
    resumo:
      'Realização de avaliação psicológica para o manuseio de arma de fogo com psicólogo devidamente credenciado pela Polícia Federal.',
  },
  {
    numero: '07',
    titulo: 'Capacidade técnica',
    resumo:
      'Comprovação de capacidade técnica em prova teórica e prática aplicada por instrutor de armamento e tiro (IAT) credenciado pela Polícia Federal.',
  },
  {
    numero: '08',
    titulo: 'Autorização da Polícia Federal',
    resumo:
      'Protocolo do processo no SINARM e análise documental pela Polícia Federal. Somente após o deferimento e emissão da autorização formal é permitida a etapa seguinte.',
  },
  {
    numero: '09',
    titulo: 'Compra presencial e registro (CRAF)',
    resumo:
      'Com a autorização emitida, o interessado comparece à loja autorizada para faturamento, emissão de nota fiscal e conclusão do registro (Certificado de Registro de Arma de Fogo — CRAF), que antecede a entrega.',
  },
];

export const FAQ_COMO_ADQUIRIR = [
  {
    pergunta: 'O registro da arma (posse) dá direito ao porte?',
    resposta:
      'Não. O registro de arma de fogo (CRAF) autoriza exclusivamente a posse — ou seja, manter a arma no interior da residência ou domicílio, ou no local de trabalho desde que o titular seja o responsável legal do estabelecimento. O porte de arma de fogo é uma autorização distinta, excepcional e regulamentada separadamente na Lei nº 10.826/2003.',
  },
  {
    pergunta: 'É possível comprar armas ou munições diretamente pelo site?',
    resposta:
      'Não. Este site funciona exclusivamente como catálogo institucional e informativo. Todo procedimento de conferência documental, faturamento, registro e retirada ocorre presencialmente e somente após autorização formal dos órgãos competentes.',
  },
  {
    pergunta: 'Colecionadores, Atiradores Desportivos e Caçadores (CACs) seguem o mesmo processo?',
    resposta:
      'Não. CACs possuem regras próprias quanto a Certificado de Registro (CR), níveis de atirador, habitualidade em clube de tiro, limites de quantidade e calibres permitidos ou restritos, conforme o Decreto nº 11.615/2023 e suas atualizações normativas. Nossa equipe presta orientação presencial sobre a documentação aplicável a cada categoria.',
  },
  {
    pergunta: 'Posso adquirir munições sem possuir registro de arma no mesmo calibre?',
    resposta:
      'Não. A aquisição de munições é controlada e vinculada à apresentação do Certificado de Registro de Arma de Fogo (CRAF) válido no calibre correspondente, respeitando os limites anuais definidos na legislação vigente.',
  },
  {
    pergunta: 'Facas e itens táticos exigem autorização da Polícia Federal?',
    resposta:
      'Facas de cutelaria, coldres, óculos de proteção, abafadores auditivos, lanternas e mochilas não exigem registro no SINARM, observadas as normas gerais de comercialização para maiores de 18 anos e o transporte responsável.',
  },
];

// ===================== FUNÇÕES AUXILIARES =====================

export function formatarMoeda(valor) {
  if (valor === null || valor === undefined || Number.isNaN(valor)) return '';
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor);
}

export function criarLinkWhatsApp(mensagem) {
  const texto = encodeURIComponent(mensagem);
  return `https://wa.me/${DADOS_LOJA.whatsappNumero}?text=${texto}`;
}

export function criarLinkConsultaProduto(produto) {
  const msg = `Olá, gostaria de consultar informações técnicas, disponibilidade e requisitos legais sobre o item "${produto.nome}" (${produto.fabricante}) na ${DADOS_LOJA.nome}.`;
  return criarLinkWhatsApp(msg);
}

export function deveOcultarPreco(produto) {
  if (produto.usoRestrito) return true;
  if (CONFIG_CATALOGO.ocultarPrecosArmasEMunicoes && produto.ehArmaOuMunicao) return true;
  return false;
}
