import { useState, type CSSProperties } from 'react';
import { Bell, Calendar, ChartColumn, ChartSpline, House, Search, Settings, Users } from 'lucide-react';

const accents = [
  { name: 'magenta', value: '#ee4fe6' },
  { name: 'violeta', value: '#9d5cff' },
  { name: 'rosa', value: '#ff7eb6' },
  { name: 'azul', value: '#5b8cff' },
];
const days = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
const values = [52, 74, 61, 96, 80, 128, 104];
const x = (i: number) => 30 + i * 60;
const base = 150;
const line = values.map((v, i) => (i ? `C${x(i) - 30} ${base - values[i - 1]} ${x(i) - 30} ${base - v} ${x(i)} ${base - v}` : `M${x(0)} ${base - v}`)).join('');

type Kind = 'barras' | 'linha';

/** Só formas e rótulos genéricos: é uma demonstração de interface, sem dados reais. */
function Dashboard({ kind, radius }: { kind: Kind; radius: number }) {
  return (
    <div className="ui-window" aria-hidden="true">
      <div className="ui-side">{[House, ChartColumn, Users, Calendar, Settings].map((Icon, i) => <span key={i} className={i === 1 ? 'on' : ''}><Icon /></span>)}</div>
      <div className="ui-main">
        <div className="ui-top"><strong>Painel</strong><span className="ui-search"><Search /><i style={{ width: '4.5em' }} /></span><Bell /><b /></div>
        <div className="ui-stats">
          {[[70, 'M0 20L16 13 32 16 48 6 64 9 80 2'], [52, 'M0 8L16 14 32 7 48 12 64 4 80 7'], [62, 'M0 18L16 17 32 10 48 13 64 6 80 3']].map(([w, d]) => (
            <div key={d} className="ui-card"><i style={{ width: `${w}%` }} /><svg viewBox="-2 -2 84 26"><path d={d as string} fill="none" stroke="var(--acc)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
          ))}
        </div>
        <div className="ui-charts">
          <div className="ui-card">
            <i style={{ width: '32%' }} />
            <svg viewBox="0 0 420 176" className="ui-plot">
              <path d="M0 20h420M0 64h420M0 107h420M0 150h420" stroke="var(--ui-line)" />
              <g className={kind === 'barras' ? 'show' : ''}>{values.map((v, i) => <rect key={i} className="ui-bar" x={x(i) - 17} y={base - v} width="34" height={v} rx={Math.min(17, radius * 0.7)} fill="var(--acc)" fillOpacity={i === 5 ? 1 : 0.42} style={{ transitionDelay: `${i * 35}ms` }} />)}</g>
              <g className={kind === 'linha' ? 'show' : ''}><path d={`${line}V${base}H${x(0)}z`} fill="var(--acc)" fillOpacity=".16" /><path d={line} fill="none" stroke="var(--acc)" strokeWidth="4" strokeLinecap="round" /><circle cx={x(5)} cy={base - values[5]} r="7" fill="var(--ui-card)" stroke="var(--acc)" strokeWidth="4" /></g>
              {days.map((d, i) => <text key={d} x={x(i)} y="172" textAnchor="middle">{d}</text>)}
            </svg>
          </div>
          <div className="ui-card ui-donut">
            <svg viewBox="0 0 100 100" fill="none" strokeWidth="13"><circle cx="50" cy="50" r="38" stroke="var(--ui-line)" /><circle cx="50" cy="50" r="38" stroke="var(--acc)" pathLength="100" strokeDasharray="68 100" strokeLinecap="round" transform="rotate(-90 50 50)" /></svg>
            <i style={{ width: '78%' }} /><i style={{ width: '52%' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Uma interface viva: os controles mudam o painel e o código ao mesmo tempo. */
export function LiveInterface() {
  const [kind, setKind] = useState<Kind>('barras');
  const [radius, setRadius] = useState(14);
  const [accent, setAccent] = useState(accents[0]);
  const [light, setLight] = useState(false);
  const change = `Agora: ${kind}, cantos ${radius}, cor ${accent.name}, tema ${light ? 'claro' : 'escuro'}`;

  return (
    <div className={`ui ${light ? 'ui-light' : ''}`} style={{ '--acc': accent.value, '--rad': `${radius}px` } as CSSProperties}>
      <Dashboard kind={kind} radius={radius} />

      <pre className="ui-code" aria-label={`Código do componente. ${change}`}><code aria-hidden="true">
        {'<'}<b>Painel</b>{'\n'}
        {'  grafico='}<em>"{kind}"</em>{'\n'}
        {'  cantos={'}<em>{radius}</em>{'}\n'}
        {'  cor='}<em>"{accent.name}"</em>{'\n'}
        {'  tema='}<em>"{light ? 'claro' : 'escuro'}"</em>{'\n/>'}
      </code></pre>

      <div className="ui-controls" role="group" aria-label="Controles da interface">
        <div className="flex rounded-lg bg-black/35 p-1">
          {([['barras', 'Barras', ChartColumn], ['linha', 'Linha', ChartSpline]] as const).map(([k, label, Icon]) => (
            <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className="flex min-h-9 flex-1 items-center justify-center gap-2 rounded-md px-3 font-medium text-soft transition-colors hover:text-text aria-pressed:bg-white/15 aria-pressed:text-text"><Icon className="size-4" aria-hidden="true" />{label}</button>
          ))}
        </div>
        <label className="flex min-h-9 items-center gap-3">Cantos<input type="range" min={0} max={24} value={radius} onChange={(e) => setRadius(+e.target.value)} className="ui-range min-w-0 flex-1" /></label>
        <div className="flex min-h-9 items-center justify-between gap-3">Cor
          <span className="flex">{accents.map((a) => <button key={a.name} type="button" aria-label={`Cor ${a.name}`} aria-pressed={a === accent} onClick={() => setAccent(a)} className="group grid size-9 place-items-center"><span className="size-5 rounded-full ring-offset-3 ring-offset-[#1b1422] transition-shadow group-aria-pressed:ring-2 group-aria-pressed:ring-white" style={{ background: a.value }} /></button>)}</span>
        </div>
        <button type="button" role="switch" aria-checked={light} onClick={() => setLight(!light)} className="group flex min-h-9 items-center justify-between gap-3 text-left">Tema claro
          <span className="h-6 w-11 rounded-full bg-white/20 p-0.5 transition-colors group-aria-checked:bg-(--acc)"><span className="block size-5 rounded-full bg-white transition-transform duration-300 group-aria-checked:translate-x-5" /></span>
        </button>
      </div>
    </div>
  );
}
