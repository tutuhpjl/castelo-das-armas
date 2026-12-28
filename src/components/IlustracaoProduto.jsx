import React, { useId, useState } from 'react';

/**
 * Exibe fotografia real/ilustrativa do produto ou categoria quando informada,
 * com fallback automático para a ilustração técnica vetorial (SVG) em caso de falha.
 */
export default function IlustracaoProduto({
  tipo = 'pistola',
  imagem = '',
  legendaImagem = '',
  nomeProduto = '',
  tema = 'claro',
  mostrarLegendaFoto = true,
  modoCategoria = false,
  className = '',
}) {
  const idUnico = useId();
  const idPadrao = `grade-${tipo}-${tema}-${idUnico.replace(/:/g, '')}`;
  const [erroImagem, setErroImagem] = useState(false);
  const escuro = tema === 'escuro';
  const mostrarFoto = Boolean(imagem) && !erroImagem;
  const traco = escuro ? '#EFE8DA' : '#171614';
  const detalhe = '#C58B39';
  const preenchimento = escuro ? 'rgba(239, 232, 218, 0.08)' : 'rgba(23, 22, 20, 0.06)';
  const grade = escuro ? 'rgba(197, 139, 57, 0.12)' : 'rgba(74, 51, 36, 0.10)';

  const renderDesenho = () => {
    switch (tipo) {
      case 'pistola':
        return (
          <g stroke={traco} strokeWidth="2.2" strokeLinecap="square" strokeLinejoin="miter" fill={preenchimento}>
            {/* Ferrolho */}
            <path d="M56 64h148v24h-22v10h-28l-8 10h-20l-9 44H86l13-54H66V88H56V64z" />
            {/* Ranhuras do ferrolho */}
            <line x1="74" y1="68" x2="74" y2="83" stroke={detalhe} strokeWidth="1.8" />
            <line x1="81" y1="68" x2="81" y2="83" stroke={detalhe} strokeWidth="1.8" />
            <line x1="88" y1="68" x2="88" y2="83" stroke={detalhe} strokeWidth="1.8" />
            {/* Miras */}
            <rect x="64" y="59" width="7" height="5" fill={detalhe} stroke="none" />
            <rect x="192" y="59" width="6" height="5" fill={detalhe} stroke="none" />
            {/* Guarda-mato e gatilho */}
            <path d="M122 88h32v17c0 6-4 10-10 10h-16" fill="none" />
            <path d="M137 91c-2 7-1 13 3 16" fill="none" stroke={detalhe} strokeWidth="2" />
            {/* Empunhadura detalhe */}
            <path d="M97 104h18l-8 38H91l6-38z" fill="none" stroke={detalhe} strokeOpacity="0.65" strokeWidth="1.4" />
          </g>
        );

      case 'revolver':
        return (
          <g stroke={traco} strokeWidth="2.2" strokeLinecap="square" strokeLinejoin="miter" fill={preenchimento}>
            {/* Cano e vareta */}
            <path d="M144 64h78v16h-78z" />
            <rect x="150" y="80" width="52" height="7" fill="none" />
            <polygon points="215,57 222,64 210,64" fill={detalhe} stroke="none" />
            {/* Tambor */}
            <rect x="108" y="64" width="34" height="32" rx="2" />
            <line x1="112" y1="73" x2="138" y2="73" stroke={detalhe} strokeWidth="1.6" />
            <line x1="112" y1="86" x2="138" y2="86" stroke={detalhe} strokeWidth="1.6" />
            {/* Armação, cão e empunhadura */}
            <path d="M92 68h16v30h26v14c0 6-5 11-11 11h-16l-10 30H70c2-20 8-42 15-56l-5-11 12-18z" />
            <path d="M88 64l8-8 6 6-7 6" fill={detalhe} stroke="none" />
            <path d="M115 99c-2 6 0 11 3 14" fill="none" stroke={detalhe} strokeWidth="1.8" />
          </g>
        );

      case 'espingarda':
        return (
          <g stroke={traco} strokeWidth="2.2" strokeLinecap="square" strokeLinejoin="miter" fill={preenchimento}>
            {/* Cano longo + tubo carregador */}
            <rect x="112" y="76" width="136" height="9" />
            <rect x="112" y="87" width="112" height="8" fill="none" />
            {/* Telha pump */}
            <rect x="150" y="85" width="44" height="14" fill={detalhe} fillOpacity="0.25" stroke={detalhe} />
            <line x1="158" y1="87" x2="158" y2="97" stroke={detalhe} strokeWidth="1.5" />
            <line x1="166" y1="87" x2="166" y2="97" stroke={detalhe} strokeWidth="1.5" />
            <line x1="174" y1="87" x2="174" y2="97" stroke={detalhe} strokeWidth="1.5" />
            <line x1="182" y1="87" x2="182" y2="97" stroke={detalhe} strokeWidth="1.5" />
            {/* Receptáculo e coronha */}
            <path d="M68 78h46v22H86l-52 24-4-22 38-24z" />
            <path d="M85 100h16v11H85z" fill="none" />
            <circle cx="244" cy="74" r="2.2" fill={detalhe} stroke="none" />
          </g>
        );

      case 'carabina':
        return (
          <g stroke={traco} strokeWidth="2.1" strokeLinecap="square" strokeLinejoin="miter" fill={preenchimento}>
            {/* Cano fino .22 */}
            <rect x="128" y="80" width="122" height="6" />
            {/* Trilho superior e mira fibra óptica */}
            <rect x="92" y="74" width="38" height="4" fill={detalhe} stroke="none" />
            <circle cx="244" cy="77" r="2.2" fill={detalhe} stroke="none" />
            {/* Coronha Monte Carlo e receptáculo */}
            <path d="M26 98l44-16h64v16h-26l-10 10H82l-52 14-4-24z" />
            {/* Carregador .22 */}
            <path d="M116 98h11l-3 22h-10l2-22z" stroke={detalhe} />
            {/* Guarda-mato */}
            <path d="M90 98h18v10H90z" fill="none" />
          </g>
        );

      case 'fuzil':
        return (
          <g stroke={traco} strokeWidth="2.1" strokeLinecap="square" strokeLinejoin="miter" fill={preenchimento}>
            {/* Coronha retrátil */}
            <path d="M24 76h34v28H24l4-14-4-14z" />
            <rect x="58" y="81" width="22" height="10" />
            {/* Receptáculo e trilho Picatinny */}
            <rect x="80" y="76" width="60" height="24" />
            <line x1="82" y1="73" x2="210" y2="73" stroke={detalhe} strokeWidth="2" strokeDasharray="4 3" />
            {/* Guarda-mão e cano */}
            <rect x="140" y="77" width="66" height="15" />
            <rect x="206" y="81" width="38" height="6" />
            <rect x="244" y="79" width="10" height="10" fill={detalhe} stroke="none" />
            {/* Carregador curvo STANAG */}
            <path d="M122 100h16l5 34h-17l-4-34z" stroke={detalhe} />
            {/* Empunhadura pistol grip */}
            <path d="M84 100h15l-9 28H76l8-28z" />
          </g>
        );

      case 'municao':
        return (
          <g stroke={traco} strokeWidth="2" strokeLinejoin="miter" fill={preenchimento}>
            {[90, 128, 166].map((x, idx) => (
              <g key={x} transform={`translate(${x}, ${idx === 1 ? 42 : 48})`}>
                {/* Projétil ogival */}
                <path
                  d="M7 34C7 16 12 6 17 6s10 10 10 28H7z"
                  fill={detalhe}
                  fillOpacity="0.32"
                  stroke={detalhe}
                />
                {/* Estojo */}
                <rect x="6" y="34" width="22" height="64" />
                {/* Culote */}
                <rect x="4" y="98" width="26" height="7" fill={detalhe} fillOpacity="0.45" />
                <line x1="6" y1="42" x2="28" y2="42" stroke={detalhe} strokeOpacity="0.6" strokeWidth="1.2" />
              </g>
            ))}
          </g>
        );

      case 'municao-12':
        return (
          <g stroke={traco} strokeWidth="2" strokeLinejoin="miter" fill={preenchimento}>
            {[102, 148].map((x) => (
              <g key={x} transform={`translate(${x}, 42)`}>
                {/* Tubo plástico */}
                <rect x="4" y="8" width="28" height="66" />
                <line x1="4" y1="16" x2="32" y2="16" stroke={detalhe} strokeWidth="1.4" />
                {/* Base metálica latão */}
                <rect x="4" y="74" width="28" height="28" fill={detalhe} fillOpacity="0.35" stroke={detalhe} />
                <rect x="1" y="102" width="34" height="6" fill={detalhe} stroke="none" />
              </g>
            ))}
          </g>
        );

      case 'faca':
        return (
          <g stroke={traco} strokeWidth="2.2" strokeLinecap="square" strokeLinejoin="miter" fill={preenchimento}>
            {/* Lâmina drop point */}
            <path d="M126 78h94c14 0 24 8 30 16-14 8-34 12-56 12h-68V78z" />
            <line x1="130" y1="90" x2="234" y2="90" stroke={detalhe} strokeWidth="1.4" strokeOpacity="0.8" />
            {/* Guarda */}
            <rect x="118" y="70" width="8" height="44" fill={detalhe} stroke="none" />
            {/* Cabo texturizado */}
            <path d="M40 80h78v24H40l-8-12 8-12z" />
            <line x1="56" y1="84" x2="56" y2="100" stroke={detalhe} strokeWidth="1.5" />
            <line x1="72" y1="84" x2="72" y2="100" stroke={detalhe} strokeWidth="1.5" />
            <line x1="88" y1="84" x2="88" y2="100" stroke={detalhe} strokeWidth="1.5" />
            <line x1="104" y1="84" x2="104" y2="100" stroke={detalhe} strokeWidth="1.5" />
          </g>
        );

      case 'canivete':
        return (
          <g stroke={traco} strokeWidth="2.2" strokeLinecap="square" strokeLinejoin="miter" fill={preenchimento}>
            {/* Cabo dobrável */}
            <rect x="46" y="82" width="96" height="24" rx="4" />
            <circle cx="132" cy="94" r="4" fill={detalhe} stroke="none" />
            <circle cx="62" cy="94" r="2.5" fill={detalhe} stroke="none" />
            {/* Lâmina aberta com furo de abertura */}
            <path d="M142 84h84c11 0 18 6 22 14-12 6-26 9-46 9h-60V84z" />
            <ellipse cx="166" cy="91" rx="7" ry="3.5" fill="none" stroke={detalhe} strokeWidth="1.8" />
          </g>
        );

      case 'coldre':
        return (
          <g stroke={traco} strokeWidth="2.2" strokeLinejoin="miter" fill={preenchimento}>
            <path d="M96 42h64l24 38-20 74h-46L96 42z" />
            <rect x="134" y="54" width="16" height="58" stroke={detalhe} fill={detalhe} fillOpacity="0.2" />
            <circle cx="114" cy="64" r="3" fill={detalhe} stroke="none" />
            <circle cx="118" cy="134" r="3" fill={detalhe} stroke="none" />
            <circle cx="154" cy="134" r="3" fill={detalhe} stroke="none" />
          </g>
        );

      case 'lanterna':
        return (
          <g stroke={traco} strokeWidth="2.2" strokeLinejoin="miter" fill={preenchimento}>
            <rect x="48" y="80" width="118" height="24" />
            <path d="M166 74h34v36h-34l-6-6V80l6-6z" />
            <rect x="38" y="85" width="10" height="14" fill={detalhe} stroke="none" />
            {/* Feixe de luz técnico */}
            <line x1="210" y1="92" x2="244" y2="92" stroke={detalhe} strokeWidth="2" />
            <line x1="208" y1="80" x2="238" y2="68" stroke={detalhe} strokeWidth="1.6" strokeOpacity="0.7" />
            <line x1="208" y1="104" x2="238" y2="116" stroke={detalhe} strokeWidth="1.6" strokeOpacity="0.7" />
          </g>
        );

      case 'mochila':
        return (
          <g stroke={traco} strokeWidth="2.2" strokeLinejoin="miter" fill={preenchimento}>
            <path d="M92 44h96v112H92z" />
            <path d="M114 44V34h52v10" fill="none" stroke={detalhe} />
            <rect x="104" y="60" width="72" height="32" />
            <rect x="104" y="102" width="72" height="42" />
            {/* Fitas MOLLE */}
            <line x1="112" y1="112" x2="168" y2="112" stroke={detalhe} strokeWidth="2" />
            <line x1="112" y1="124" x2="168" y2="124" stroke={detalhe} strokeWidth="2" />
            <line x1="112" y1="136" x2="168" y2="136" stroke={detalhe} strokeWidth="2" />
          </g>
        );

      case 'cinto':
        return (
          <g stroke={traco} strokeWidth="2.2" strokeLinejoin="miter" fill={preenchimento}>
            <rect x="42" y="78" width="196" height="28" />
            <rect x="114" y="72" width="52" height="40" fill={detalhe} fillOpacity="0.28" stroke={detalhe} />
            <line x1="140" y1="72" x2="140" y2="112" stroke={detalhe} strokeWidth="2" />
            <line x1="56" y1="92" x2="104" y2="92" stroke={detalhe} strokeDasharray="6 4" strokeWidth="1.6" />
            <line x1="176" y1="92" x2="224" y2="92" stroke={detalhe} strokeDasharray="6 4" strokeWidth="1.6" />
          </g>
        );

      case 'luva':
        return (
          <g stroke={traco} strokeWidth="2.2" strokeLinejoin="miter" fill={preenchimento}>
            <path d="M104 148V94l-14-18 10-8 12 16V46h12v34h6V40h12v40h6V44h12v38h6V56h12v56l-10 36h-64z" />
            <rect x="108" y="128" width="58" height="12" fill={detalhe} fillOpacity="0.3" stroke={detalhe} />
          </g>
        );

      case 'oculos':
        return (
          <g stroke={traco} strokeWidth="2.2" strokeLinejoin="miter" fill={preenchimento}>
            <path d="M46 78h188v12c0 22-18 32-44 32-18 0-34-8-42-22h-16c-8 14-24 22-42 22-26 0-44-10-44-32V78z" />
            <line x1="46" y1="78" x2="234" y2="78" stroke={detalhe} strokeWidth="3" />
            <line x1="66" y1="88" x2="96" y2="108" stroke={detalhe} strokeOpacity="0.6" strokeWidth="1.5" />
            <line x1="184" y1="88" x2="214" y2="108" stroke={detalhe} strokeOpacity="0.6" strokeWidth="1.5" />
          </g>
        );

      case 'abafador':
        return (
          <g stroke={traco} strokeWidth="2.2" strokeLinejoin="miter" fill={preenchimento}>
            <path d="M84 96C84 54 110 38 140 38s56 16 56 58" fill="none" strokeWidth="5" />
            <path d="M84 96C84 54 110 38 140 38s56 16 56 58" fill="none" stroke={detalhe} strokeWidth="1.5" />
            <rect x="70" y="94" width="28" height="52" rx="6" />
            <rect x="182" y="94" width="28" height="52" rx="6" />
            <line x1="84" y1="106" x2="84" y2="134" stroke={detalhe} strokeWidth="2" />
            <line x1="196" y1="106" x2="196" y2="134" stroke={detalhe} strokeWidth="2" />
          </g>
        );

      default:
        return (
          <g stroke={traco} strokeWidth="2.2" fill={preenchimento}>
            <path d="M104 42h72v68c0 24-16 38-36 46-20-8-36-22-36-46V42z" />
            <circle cx="140" cy="96" r="18" stroke={detalhe} fill="none" />
          </g>
        );
    }
  };

  if (mostrarFoto) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden select-none ${className}`}
      >
        <div
          className={`w-full flex items-center justify-center overflow-hidden ${
            modoCategoria
              ? 'h-full rounded-sm bg-[#F7F2E7]/95 p-2.5 border border-latao/25'
              : 'h-48 sm:h-52 bg-white/90 p-3'
          }`}
        >
          <img
            src={imagem}
            alt={
              nomeProduto
                ? `${nomeProduto} — ${legendaImagem || 'imagem do catálogo Castelo das Armas'}`
                : `Imagem representativa da categoria ${tipo}`
            }
            loading="lazy"
            decoding="async"
            onError={() => setErroImagem(true)}
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </div>

        {mostrarLegendaFoto && nomeProduto && (
          <div
            className={`w-full px-3 py-1.5 text-center border-t text-[11px] tracking-wide ${
              escuro
                ? 'border-latao/20 text-pergaminho/70 bg-carvao/60'
                : 'border-madeira/15 text-madeira/80 bg-pergaminho/80'
            }`}
          >
            <span className="font-semibold">{nomeProduto}</span>
            <span className="mx-1.5 opacity-50">·</span>
            <span className="italic opacity-80">
              {legendaImagem || 'Imagem ilustrativa de referência'}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden select-none ${className}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 280 185"
        className="w-full h-full max-h-48"
        role="img"
        aria-label={
          nomeProduto
            ? `Ilustração técnica ilustrativa de ${nomeProduto} — espaço reservado para foto oficial`
            : `Ilustração técnica de ${tipo}`
        }
      >
        <title>{nomeProduto || `Ilustração de ${tipo}`}</title>
        {/* Grade discreta de projeto técnico */}
        <defs>
          <pattern id={idPadrao} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke={grade} strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="280" height="185" fill={`url(#${idPadrao})`} />
        {/* Cantoneiras técnicas em latão */}
        <path d="M12 24V12h12M256 12h12v12M12 161v12h12M256 173h12v-12" fill="none" stroke={detalhe} strokeOpacity="0.55" strokeWidth="1.2" />
        {renderDesenho()}
      </svg>

      {mostrarLegendaFoto && nomeProduto && (
        <div
          className={`w-full px-3 py-1.5 text-center border-t text-[11px] tracking-wide ${
            escuro
              ? 'border-latao/20 text-pergaminho/70 bg-carvao/60'
              : 'border-madeira/15 text-madeira/80 bg-pergaminho/80'
          }`}
        >
          <span className="font-semibold">{nomeProduto}</span>
          <span className="mx-1.5 opacity-50">·</span>
          <span className="italic opacity-80">Espaço reservado para foto oficial</span>
        </div>
      )}
    </div>
  );
}
