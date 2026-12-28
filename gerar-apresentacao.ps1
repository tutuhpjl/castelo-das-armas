$ErrorActionPreference = 'Stop'

$raiz = Split-Path -Parent $MyInvocation.MyCommand.Path
$saida = Join-Path $raiz 'apresentacao.html'

$arquivos = @(
  'src\data\dadosLoja.js',
  'src\components\Logo.jsx',
  'src\components\IlustracaoProduto.jsx',
  'src\components\CardProduto.jsx',
  'src\components\FichaTecnica.jsx',
  'src\components\Filtros.jsx',
  'src\components\AvisoMaioridade.jsx',
  'src\components\HeroBanner.jsx',
  'src\components\GradeCategorias.jsx',
  'src\components\DestaquesCatalogo.jsx',
  'src\components\PorQueLoja.jsx',
  'src\components\ResumoComoAdquirir.jsx',
  'src\components\MapaContato.jsx',
  'src\components\Header.jsx',
  'src\components\Footer.jsx',
  'src\components\PaginaCatalogo.jsx',
  'src\components\PaginaComoAdquirir.jsx',
  'src\components\PaginaContato.jsx',
  'src\components\ModalPrivacidade.jsx',
  'src\App.jsx'
)

$sb = New-Object System.Text.StringBuilder

foreach ($rel in $arquivos) {
  $caminho = Join-Path $raiz $rel
  $conteudo = [System.IO.File]::ReadAllText($caminho, [System.Text.Encoding]::UTF8)

  # Remove blocos de import (simples ou multilinha)
  $conteudo = [regex]::Replace($conteudo, '(?ms)^\s*import\s+.*?from\s+[''"][^''"]+[''"];?\s*$', '')
  $conteudo = [regex]::Replace($conteudo, '(?m)^\s*import\s+[''"][^''"]+[''"];?\s*$', '')

  # Remove palavras-chave export default / export
  $conteudo = [regex]::Replace($conteudo, '(?m)^export\s+default\s+', '')
  $conteudo = [regex]::Replace($conteudo, '(?m)^export\s+(?=(const|let|var|function)\b)', '')

  [void]$sb.AppendLine("// ===== $rel =====")
  [void]$sb.AppendLine($conteudo.Trim())
  [void]$sb.AppendLine("")
}

$codigoJsx = $sb.ToString().Replace("'/imagens/", "'./public/imagens/")
$faviconSvg = [System.IO.File]::ReadAllText((Join-Path $raiz 'public\favicon.svg'), [System.Text.Encoding]::UTF8)
$faviconBase64 = [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes($faviconSvg))

$html = @"
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <meta
      name="description"
      content="Catálogo institucional da Castelo das Armas — Loja de armas autorizada em São Luís - MA. Consulte especificações técnicas e orientações legais."
    />
    <title>Castelo das Armas — São Luís - MA | Catálogo Institucional</title>
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,$faviconBase64" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Source+Sans+3:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap"
      rel="stylesheet"
    />
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
      tailwind.config = {
        theme: {
          extend: {
            colors: {
              carvao: '#171614',
              'carvao-claro': '#211F1C',
              madeira: '#4A3324',
              couro: '#8A5A35',
              'verde-militar': '#46503A',
              latao: '#C58B39',
              'latao-claro': '#D9A55A',
              pergaminho: '#EFE8DA',
              'pergaminho-claro': '#F7F2E7',
            },
            fontFamily: {
              titulo: ['"Oswald"', 'sans-serif'],
              texto: ['"Source Sans 3"', 'sans-serif'],
            },
            borderRadius: {
              sm: '2px',
              DEFAULT: '2px',
            },
          },
        },
      };
    </script>
    <style>
      html {
        scroll-behavior: smooth;
        font-family: 'Source Sans 3', system-ui, -apple-system, sans-serif;
      }
      h1, h2, h3, h4, h5, h6 {
        font-family: 'Oswald', system-ui, sans-serif;
        letter-spacing: 0.02em;
      }
      *:focus-visible {
        outline: 2px solid #C58B39;
        outline-offset: 2px;
      }
      .textura-pedra {
        background-color: #171614;
        background-image:
          radial-gradient(rgba(197, 139, 57, 0.06) 1px, transparent 0),
          radial-gradient(rgba(239, 232, 218, 0.03) 1px, transparent 0),
          linear-gradient(135deg, rgba(255, 255, 255, 0.025) 0%, transparent 45%, rgba(0, 0, 0, 0.35) 100%),
          repeating-linear-gradient(
            90deg,
            rgba(255, 255, 255, 0.012) 0px,
            rgba(255, 255, 255, 0.012) 1px,
            transparent 1px,
            transparent 64px
          );
        background-size: 24px 24px, 36px 36px, 100% 100%, 64px 64px;
        background-position: 0 0, 12px 12px, 0 0, 0 0;
      }
      .textura-madeira {
        background-color: #4A3324;
        background-image:
          repeating-linear-gradient(
            4deg,
            rgba(23, 22, 20, 0.14) 0px,
            rgba(23, 22, 20, 0.14) 2px,
            transparent 2px,
            transparent 10px
          ),
          repeating-linear-gradient(
            -2deg,
            rgba(197, 139, 57, 0.05) 0px,
            rgba(197, 139, 57, 0.05) 1px,
            transparent 1px,
            transparent 18px
          ),
          linear-gradient(180deg, rgba(23, 22, 20, 0.35) 0%, rgba(74, 51, 36, 0.05) 50%, rgba(23, 22, 20, 0.45) 100%);
      }
      .textura-couro {
        background-color: #3A2618;
        background-image:
          radial-gradient(circle at 2px 2px, rgba(138, 90, 53, 0.22) 1px, transparent 0),
          radial-gradient(circle at 6px 6px, rgba(23, 22, 20, 0.28) 1px, transparent 0),
          linear-gradient(145deg, rgba(138, 90, 53, 0.22) 0%, rgba(23, 22, 20, 0.45) 100%);
        background-size: 8px 8px, 8px 8px, 100% 100%;
      }
      .textura-pergaminho {
        background-color: #EFE8DA;
        background-image:
          radial-gradient(rgba(74, 51, 36, 0.04) 1px, transparent 0),
          linear-gradient(180deg, rgba(255, 255, 255, 0.28) 0%, rgba(239, 232, 218, 0) 20%, rgba(138, 90, 53, 0.06) 100%);
        background-size: 20px 20px, 100% 100%;
      }
      @keyframes fadeSlideUp {
        from { opacity: 0; transform: translateY(8px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes progressoSlide {
        from { width: 0%; }
        to { width: 100%; }
      }
      .animar-entrada { animation: fadeSlideUp 0.28s ease-out both; }
      .animar-progresso-slide { animation: progressoSlide 4.5s linear forwards; }
      @media (prefers-reduced-motion: reduce) {
        .animar-entrada { animation: none; }
        .animar-progresso-slide { animation: none; width: 100%; }
        html { scroll-behavior: auto; }
      }
    </style>
  </head>
  <body class="bg-carvao text-pergaminho font-texto antialiased selection:bg-latao/30 selection:text-pergaminho">
    <div id="root"></div>

    <script crossorigin src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
    <script src="https://unpkg.com/@babel/standalone@7.26.10/babel.min.js"></script>

    <script type="text/babel" data-presets="react">
      const { useState, useEffect, useMemo, useId, useRef } = React;

      // Biblioteca leve de ícones de linha (equivalente ao lucide-react usado nos componentes)
      const IconBase = ({ children, className = 'w-4 h-4', strokeWidth = 1.7, ...props }) => (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          {...props}
        >
          {children}
        </svg>
      );

      const AlertTriangle = (p) => (
        <IconBase {...p}><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><path d="M12 9v4" /><path d="M12 17h.01" /></IconBase>
      );
      const ArrowLeft = (p) => (
        <IconBase {...p}><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></IconBase>
      );
      const ArrowRight = (p) => (
        <IconBase {...p}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></IconBase>
      );
      const CheckCircle2 = (p) => (
        <IconBase {...p}><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></IconBase>
      );
      const ChevronDown = (p) => (
        <IconBase {...p}><path d="m6 9 6 6 6-6" /></IconBase>
      );
      const Clock = (p) => (
        <IconBase {...p}><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></IconBase>
      );
      const Compass = (p) => (
        <IconBase {...p}><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></IconBase>
      );
      const ExternalLink = (p) => (
        <IconBase {...p}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></IconBase>
      );
      const FileCheck2 = (p) => (
        <IconBase {...p}><path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="m3 15 2 2 4-4" /></IconBase>
      );
      const FileText = (p) => (
        <IconBase {...p}><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" /></IconBase>
      );
      const Filter = (p) => (
        <IconBase {...p}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" /></IconBase>
      );
      const Lock = (p) => (
        <IconBase {...p}><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></IconBase>
      );
      const Mail = (p) => (
        <IconBase {...p}><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></IconBase>
      );
      const MapPin = (p) => (
        <IconBase {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></IconBase>
      );
      const Menu = (p) => (
        <IconBase {...p}><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></IconBase>
      );
      const MessageCircle = (p) => (
        <IconBase {...p}><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></IconBase>
      );
      const Pause = (p) => (
        <IconBase {...p}><rect x="14" y="4" width="4" height="16" rx="1" /><rect x="6" y="4" width="4" height="16" rx="1" /></IconBase>
      );
      const Phone = (p) => (
        <IconBase {...p}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></IconBase>
      );
      const Play = (p) => (
        <IconBase {...p}><polygon points="6 3 20 12 6 21 6 3" /></IconBase>
      );
      const RotateCcw = (p) => (
        <IconBase {...p}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></IconBase>
      );
      const Scale = (p) => (
        <IconBase {...p}><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /><path d="M7 21h10" /><path d="M12 3v18" /><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" /></IconBase>
      );
      const Search = (p) => (
        <IconBase {...p}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></IconBase>
      );
      const SearchX = (p) => (
        <IconBase {...p}><path d="m13.5 8.5-5 5" /><path d="m8.5 8.5 5 5" /><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></IconBase>
      );
      const Send = (p) => (
        <IconBase {...p}><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></IconBase>
      );
      const ShieldAlert = (p) => (
        <IconBase {...p}><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="M12 8v4" /><path d="M12 16h.01" /></IconBase>
      );
      const ShieldCheck = (p) => (
        <IconBase {...p}><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></IconBase>
      );
      const SlidersHorizontal = (p) => (
        <IconBase {...p}><line x1="21" x2="14" y1="4" y2="4" /><line x1="10" x2="3" y1="4" y2="4" /><line x1="21" x2="12" y1="12" y2="12" /><line x1="8" x2="3" y1="12" y2="12" /><line x1="21" x2="16" y1="20" y2="20" /><line x1="12" x2="3" y1="20" y2="20" /><line x1="14" x2="14" y1="2" y2="6" /><line x1="8" x2="8" y1="10" y2="14" /><line x1="16" x2="16" y1="18" y2="22" /></IconBase>
      );
      const X = (p) => (
        <IconBase {...p}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></IconBase>
      );

$codigoJsx

      const root = ReactDOM.createRoot(document.getElementById('root'));
      root.render(<App />);
    </script>
  </body>
</html>
"@

[System.IO.File]::WriteAllText($saida, $html, [System.Text.Encoding]::UTF8)
Write-Host "Arquivo gerado com sucesso: $saida ($([Math]::Round((Get-Item $saida).Length / 1KB, 1)) KB)"
