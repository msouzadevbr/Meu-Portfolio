import type { ReactNode } from 'react';
import { projectBySlug } from '@/data/projects';
import { BrandIcon } from './Icons';
import { Screen } from './Screen';

const Art = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 480 320" className="w-full" fill="none" stroke="#ee4fe6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const violet = { fill: '#8a2be2', fillOpacity: 0.28 };

const art: Record<string, ReactNode> = {
  // Código, rede e banco de dados
  formacao: (
    <Art>
      <path d="M120 96q0-16 16-15l196 14q14 1 14 15v132q0 14-15 13l-196-14q-15-1-15-15z" {...violet} />
      <path d="M190 136l-34 30 34 34M276 142l34 30-34 34M246 126l-26 84" strokeWidth="5" />
      <path d="M346 170h40v-60M120 200H74v44" strokeOpacity=".6" /><circle cx="386" cy="98" r="12" /><circle cx="440" cy="150" r="12" /><circle cx="424" cy="60" r="12" /><path d="M396 106l34 36M395 90l19-20" strokeOpacity=".6" />
      <g fill="#0b0710"><path d="M34 262v36c0 20 80 20 80 0v-36" /><ellipse cx="74" cy="260" rx="40" ry="13" /></g><path d="M34 280c0 18 80 18 80 0" />
    </Art>
  ),
  // Broto, sensor no solo e placa
  ecotech: (
    <Art>
      <path d="M40 232q90-16 200 0t200 0v60H40z" {...violet} />
      <path d="M150 232v-92M150 168c-52 4-74-24-76-62 46-4 76 18 76 62zM150 146c2-46 30-72 78-70 2 44-28 72-78 70z" fill="#8a2be2" fillOpacity=".2" />
      <path d="M262 206v70l8 14 8-14v-70z" fill="#0b0710" /><rect x="250" y="176" width="40" height="32" rx="6" fill="#0b0710" /><path d="M270 176v-50q0-14 14-14h40" strokeDasharray="7 8" />
      <rect x="326" y="76" width="82" height="72" rx="9" fill="#0b0710" /><rect x="348" y="96" width="38" height="32" rx="4" {...violet} />
      <path d="M342 76V62M358 76V62M374 76V62M390 76V62M342 148v14M358 148v14M374 148v14M390 148v14" />
      <path d="M210 262c-10 14-14 20-14 27a14 14 0 0 0 28 0c0-7-4-13-14-27z" fill="#ee4fe6" stroke="none" />
    </Art>
  ),
  // Palco, tela e público
  eventos: (
    <Art>
      <path d="M130 34h220q12 0 12 12v124q0 12-12 12H130q-12 0-12-12V46q0-12 12-12z" {...violet} />
      <path d="M240 150V98M240 116c-24 2-34-12-35-28 22-2 35 8 35 28zM240 106c1-22 14-34 36-32 1 20-14 33-36 32z" />
      <path d="M148 58h50M148 72h28" strokeOpacity=".6" /><path d="M60 220h360" />
      <circle cx="404" cy="112" r="15" /><path d="M380 178c0-52 48-52 48 0v42M380 178v42M382 158l-34-26" />
      <g fill="#0b0710">{[70, 138, 206, 274, 342, 410].map((x, i) => <path key={x} d={`M${x - 30} 316c0-42 60-42 60 0M${x - 14} ${268 - (i % 2) * 8}a14 14 0 1 0 28 0 14 14 0 1 0-28 0`} />)}</g>
    </Art>
  ),
  'primeiros-projetos': (
    <div className="grid grid-cols-3" aria-hidden="true">
      {['html', 'css', 'javascript', 'python', 'java', 'sql'].map((id, i) => <span key={id} className={`grid aspect-square place-items-center border border-[#6b2a7a] ${i % 2 ? 'bg-plum text-text' : 'text-magenta'} -mr-px -mb-px`}><BrandIcon id={id} className="size-[42%]" /></span>)}
    </div>
  ),
  dashboards: <Screen shot={projectBySlug('revigorar')!.shots[0]} />,
  telaplay: <Screen shot={projectBySlug('telaplay')!.shots[0]} />,
};

export const MilestoneArt = ({ id }: { id: string }) => art[id] ?? null;
