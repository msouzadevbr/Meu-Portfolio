import { Reveal } from '@/components/Reveal';
import { about } from '@/data/site';
import { useSeen } from '@/lib/hooks';

const plane = 'M0 0h240v240H0z';
const bar = (x: number, y: number, w: number, h = 10, o = 0.75) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="3" fill="#c44be8" fillOpacity={o} stroke="none" />;
const drawings = [
  <>{bar(16, 14, 60)}{bar(196, 14, 28, 10, 1)}<path d="M0 38h240" /><rect x="16" y="54" width="126" height="86" rx="6" fill="#8a2be2" fillOpacity=".35" /><path d="M16 128l38-36 28 24 24-20 36 32" />{bar(158, 58, 66)}{bar(158, 78, 48, 10, 0.4)}<rect x="158" y="112" width="62" height="26" rx="6" fill="#ee4fe6" stroke="none" />{[16, 90, 164].map((x) => <rect key={x} x={x} y="160" width="60" height="60" rx="6" />)}</>,
  <>{[22, 92, 162].map((y, i) => <g key={y}><rect x="16" y={y} width="60" height="46" rx="8" fill="#8a2be2" fillOpacity=".35" />{bar(28, y + 18, 36)}<path d={`M76 ${y + 23}h36M160 ${y + 23}h64`} /><rect x="112" y={y + 5} width="48" height="36" rx="18" fill={i === 1 ? '#ee4fe6' : 'none'} /></g>)}</>,
  <>{[0, 1, 2, 3, 4].map((r) => <g key={r}><path d={`M16 ${56 + r * 34}h208`} />{[24, 96, 168].map((x, i) => bar(x, 32 + r * 34, [44, 52, 36][i], 10, r ? 0.45 : 1))}</g>)}<rect x="16" y="16" width="208" height="208" rx="8" /><path d="M84 16v208M156 16v208" /></>,
];

/** As três camadas de uma aplicação, que se separam quando a seção aparece. */
function Layers() {
  const [ref, seen] = useSeen<SVGSVGElement>();
  return (
    <svg ref={ref} viewBox="0 0 700 548" role="img" aria-label="Camadas de uma aplicação: interface, API e banco de dados" className={`stack w-full ${seen ? 'open' : ''}`} fill="none" stroke="#ee4fe6" strokeWidth="1.8" strokeLinejoin="round">
      <path className="flow" d="M22 116v300M440 116v300" strokeOpacity=".7" />
      {[2, 1, 0].map((i) => (
        <g key={i} className={`layer layer-${i}`}>
          <g transform={`matrix(.87 .42 -.87 .42 231 ${15 + i * 150})`}><path d={plane} fill={['#1b0a26', '#150820', '#10061a'][i]} fillOpacity=".95" />{drawings[i]}</g>
          <g className="tag" stroke="none" fill="#f4f0f7">
            <path d={`M446 ${116 + i * 150}h20`} stroke="#ee4fe6" />
            <text x="476" y={125 + i * 150} fontSize="26" fontWeight="700" fontFamily="var(--font-display)">{about.layers[i].name}</text>
          </g>
        </g>
      ))}
    </svg>
  );
}

export function About() {
  return (
    <section id="sobre" className="relative isolate overflow-clip border-t border-line py-[clamp(5rem,10vw,9rem)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(45%_55%_at_82%_30%,#4b0f6385,transparent)]" />
      <div className="wrap-wide">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
          <Reveal>
            <h2 className="text-[clamp(2.6rem,6vw,6.4rem)] leading-[1] font-light tracking-[-.045em]">{about.heading[0]} <span className="name-accent font-extrabold">{about.heading[1]}</span></h2>
            <p className="mt-9 max-w-[40ch] text-[clamp(1.2rem,1.7vw,1.5rem)] leading-normal">{about.lead}</p>
          </Reveal>
          <Reveal delay={0.1} className="max-w-xl lg:max-w-none"><Layers /></Reveal>
        </div>
        <Reveal className="mt-14 grid gap-7 text-lg text-soft md:grid-cols-2 md:gap-14 lg:mt-20">{about.paragraphs.map((p) => <p key={p} className="max-w-[58ch]">{p}</p>)}</Reveal>
        <Reveal className="mt-14">
          <dl className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {about.facts.map((f) => <div key={f.term} className="border-t border-[#6b2a7a] py-5"><dt className="text-magenta">{f.term}</dt><dd className="mt-1 max-w-[24ch] text-lg leading-snug font-semibold">{f.text}</dd></div>)}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
