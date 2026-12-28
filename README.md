# Castelo das Armas — Protótipo de Site Catálogo (São Luís - MA)

Protótipo navegável de **site catálogo institucional** (sem e-commerce, carrinho, pagamento ou login) desenvolvido em **React + Tailwind CSS** para apresentação ao proprietário da **Castelo das Armas**, loja de armas autorizada em São Luís - MA.

---

## Como visualizar o protótipo imediatamente (sem instalar Node.js)

Abra diretamente o arquivo **`apresentacao.html`** em qualquer navegador moderno (Chrome, Edge ou Firefox). Ele carrega a mesma aplicação React + Tailwind com todas as abas, filtros, fichas técnicas e avisos legais funcionando.

---

## Como rodar em ambiente de desenvolvimento (Vite + React + Tailwind)

Com Node.js (v18+) instalado:

```bash
npm install
npm run dev
```

Para gerar o pacote de produção:

```bash
npm run build
```

---

## Onde editar produtos, preços e dados da loja

Todos os produtos, especificações técnicas, contatos fictícios, CNPJ/registro reservados e textos legais ficam centralizados em um único arquivo:

- [`src/data/dadosLoja.js`](./src/data/dadosLoja.js)

### Chave para ocultar preços de armas e munições

No topo de `src/data/dadosLoja.js`, altere:

```js
export const CONFIG_CATALOGO = {
  ocultarPrecosArmasEMunicoes: true, // mude para false para voltar a exibir preços ilustrativos
  ...
};
```

> **Observação:** itens da categoria **Uso Restrito** permanecem sempre sem preço e com o selo **"Venda somente a público autorizado"**, independentemente dessa chave.

Se você editar `src/data/dadosLoja.js` e quiser atualizar o arquivo autônomo `apresentacao.html` sem usar Node.js, execute:

```powershell
powershell -ExecutionPolicy Bypass -File .\gerar-apresentacao.ps1
```

---

## Estrutura de Componentes Reutilizáveis

- `src/components/Header.jsx` — Cabeçalho fixo com faixa de informações, logo, busca, abas desktop e menu lateral no celular
- `src/components/Footer.jsx` — Rodapé institucional com Lei nº 10.826/2003, Decreto nº 11.615/2023, CNPJ/registro reservados e Política de Privacidade (LGPD)
- `src/components/CardProduto.jsx` — Card de produto com selo de classificação, ilustração/espaço reservado, preço ilustrativo ou selo restrito e botão "Ver ficha"
- `src/components/FichaTecnica.jsx` — Modal de ficha técnica completa por tipo (armas/fuzis, munições, facas e itens táticos) com consulta direta no WhatsApp
- `src/components/Filtros.jsx` — Busca por nome, filtros por categoria, calibre, fabricante, classificação e ordenação
- `src/components/Logo.jsx` — Logo SVG original em versões `clara`, `escura` e `icone` (além de `public/favicon.svg`)
