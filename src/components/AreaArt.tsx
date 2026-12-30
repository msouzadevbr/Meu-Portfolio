import type { ReactNode } from 'react';

const ink = '#0d0813';
const accent = 'var(--accent)';
const mono = { fontFamily: "ui-monospace, 'Cascadia Code', Menlo, Consolas, monospace", fontWeight: 600 };
const bar = (x: number, y: number, w: number, fill: string, o = 1) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height="7" rx="3.5" fill={fill} fillOpacity={o} />;

/** Um fragmento do que cada área produz. */
const art: Record<string, { size: [number, number]; draw: ReactNode }> = {
  // Página e componente
  front: {
    size: [330, 128],
    draw: (
      <>
        <rect width="206" height="122" rx="12" fill={ink} /><path d="M0 24h206" stroke="#fff" strokeOpacity=".18" />{[0, 1, 2].map((i) => <circle key={i} cx={15 + i * 12} cy="12.5" r="3.5" fill="#fff" fillOpacity={0.9 - i * 0.3} />)}
        <rect x="14" y="38" width="76" height="68" rx="7" fill="#fff" fillOpacity=".14" /><path d="M14 92l24-24 18 15 13-11 21 21v6q0 7-7 7H21q-7 0-7-7z" fill={accent} /><circle cx="70" cy="54" r="6" fill={accent} />
        {bar(104, 42, 82, '#fff')}{bar(104, 57, 62, '#fff', 0.45)}
        <g transform="translate(150 50)"><rect width="162" height="76" rx="12" fill="#f4f0f7" />{bar(16, 17, 62, ink)}<rect x="112" y="12" width="34" height="18" rx="9" fill="#b01fb0" /><circle cx="137" cy="21" r="6.5" fill="#fff" /><rect x="16" y="42" width="130" height="22" rx="7" fill={ink} />{bar(56, 49.5, 50, '#fff')}</g>
        <path d="M288 96v28l7-6.500 5 11 6.500-3-5-10.500 9.500-.5z" fill="#fff" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
      </>
    ),
  },
  // Pedido e resposta
  back: {
    size: [372, 50],
    draw: (
      <>
        <rect width="246" height="50" rx="12" fill={ink} /><rect x="10" y="11" width="50" height="28" rx="7" fill={accent} /><text x="35" y="30.500" fontSize="15" textAnchor="middle" fill={ink} style={mono}>GET</text><text x="72" y="30.500" fontSize="15.500" fill="#fff" style={mono}>/catalog/version</text>
        <path d="M256 25h24m-8-7 8 7-8 7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="292" width="80" height="50" rx="12" fill="#fff" /><text x="332" y="31.500" fontSize="19" textAnchor="middle" fill="#12804f" style={mono}>200</text>
      </>
    ),
  },
  // Tabelas ligadas
  data: {
    size: [176, 96],
    draw: (
      <>
        <path d="M78 34h12q8 0 8 8v22" fill="none" stroke={accent} strokeWidth="2.5" />
        {[[0, 0], [98, 24]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><rect width="78" height="70" rx="9" fill={ink} /><path d="M0 20V9q0-9 9-9h60q9 0 9 9v11z" fill={accent} />{bar(10, 30, 38, '#fff')}{bar(10, 43, 54, '#fff', 0.5)}{bar(10, 56, 30, '#fff', 0.5)}</g>)}
      </>
    ),
  },
  // Ramificação, união e publicação
  tools: {
    size: [330, 104],
    draw: (
      <>
        <path d="M6 78h236M52 78c26 0 22-56 50-56h52c28 0 24 56 50 56" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
        {[[22, 78], [52, 78], [204, 78]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="9" fill="#29213a" stroke={accent} strokeWidth="4" />)}{[[106, 22], [150, 22]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="9" fill="#ee4fe6" stroke="#29213a" strokeWidth="4" />)}
        <circle cx="282" cy="62" r="40" fill={ink} /><path d="M282 40l22 38h-44z" fill="#fff" />
      </>
    ),
  },
};

export function AreaArt({ id }: { id: string }) {
  const { size, draw } = art[id];
  return <svg viewBox={`0 0 ${size[0]} ${size[1]}`} aria-hidden="true">{draw}</svg>;
}
