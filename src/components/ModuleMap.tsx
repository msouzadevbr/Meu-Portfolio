import type { ReactNode } from 'react';

const bar = (x: number, y: number, w: number, o = 0.6) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height="7" rx="3" fill="#c44be8" fillOpacity={o} />;
const field = (x: number, y: number, w: number) => <rect key={`f${x}-${y}`} x={x} y={y} width={w} height="22" rx="5" />;

const drawings: { name: string; art: ReactNode }[] = [
  { name: 'Novo cliente', art: <>{bar(16, 18, 60)}{field(16, 32, 188)}{bar(16, 66, 40)}{field(16, 80, 88)}{field(116, 80, 88)}</> },
  { name: 'Geração de pedidos', art: <>{[18, 44, 70].map((y) => <g key={y}><rect x="16" y={y} width="14" height="14" rx="3" />{bar(40, y + 3, 96)}{bar(172, y + 3, 32, 0.9)}</g>)}<path d="M16 98h188" />{bar(148, 106, 56, 1)}</> },
  { name: 'Prescritores', art: <>{[0, 1].map((i) => <g key={i}><circle cx={36} cy={36 + i * 48} r="15" />{bar(64, 26 + i * 48, 92)}{bar(64, 40 + i * 48, 60, 0.35)}</g>)}</> },
  { name: 'Novos lançamentos', art: <>{field(16, 18, 120)}<rect x="148" y="18" width="56" height="22" rx="5" fill="#ee4fe6" fillOpacity=".5" />{[56, 74, 92].map((y, i) => bar(16, y, [150, 188, 118][i], 0.45))}</> },
  { name: 'Indicadores', art: <>{[0, 1].flatMap((r) => [0, 1].map((c) => <g key={`${r}${c}`}><rect x={16 + c * 98} y={16 + r * 50} width="90" height="42" rx="6" />{bar(26 + c * 98, 26 + r * 50, 34, 0.4)}{bar(26 + c * 98, 40 + r * 50, 54, 1)}</g>))}</> },
  { name: 'Gráficos', art: <>{[34, 58, 44, 76, 62, 88].map((h, i) => <rect key={i} x={20 + i * 32} y={108 - h} width="18" height={h} rx="3" fill="#8a2be2" fillOpacity={0.25 + i * 0.1} />)}<path d="M14 108h194" /></> },
];

/** Representação dos módulos no traço do banner. Não é uma captura do sistema. */
export function ModuleMap() {
  return (
    <figure>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {drawings.map((d) => (
          <li key={d.name} className="group rounded-xl border border-[#4a1f57] bg-[#0f0914] p-3 transition-colors duration-300 hover:border-magenta sm:p-4">
            <svg viewBox="0 0 220 124" className="w-full" fill="none" stroke="#e23bdc" strokeWidth="1.5" strokeOpacity=".7" aria-hidden="true">{d.art}</svg>
            <p className="mt-2 leading-snug font-semibold">{d.name}</p>
          </li>
        ))}
      </ul>
      <figcaption className="mt-4 text-[.95rem] text-soft">Representação dos módulos, não são telas do sistema.</figcaption>
    </figure>
  );
}
