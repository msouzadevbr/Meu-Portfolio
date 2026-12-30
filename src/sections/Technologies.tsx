import type { CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router';
import { AreaArt } from '@/components/AreaArt';
import { BrandIcon } from '@/components/Icons';
import { Reveal } from '@/components/Reveal';
import { projectBySlug } from '@/data/projects';
import { techById } from '@/data/technologies';
import type { ProjectSlug } from '@/data/types';

interface Area {
  id: string;
  name: string;
  text: string;
  techs: string[];
  projects: ProjectSlug[];
  /** Quando só parte das tecnologias aparece nos projetos citados. */
  only?: string;
  /** Largura da ilustração, em rem. */
  art: number;
}

const areas: Area[] = [
  { id: 'front', name: 'Front-End', text: 'Páginas, componentes e interação.', techs: ['html', 'css', 'javascript', 'typescript', 'react'], projects: ['telaplay', 'revigorar', 'ecotech-solutions'], art: 19 },
  { id: 'back', name: 'Back-End e lógica', text: 'Servidores, APIs e programação.', techs: ['nodejs', 'express', 'python', 'java'], only: 'Node.js e Express', projects: ['telaplay'], art: 23.5 },
  { id: 'data', name: 'Banco de dados', text: 'Tabelas, relações e consultas.', techs: ['sqlite', 'sql'], projects: ['telaplay'], art: 7.5 },
  { id: 'tools', name: 'Ferramentas', text: 'Do editor à publicação.', techs: ['git', 'github', 'vscode', 'vite', 'vercel'], projects: ['telaplay', 'revigorar', 'ecotech-solutions'], art: 19 },
];

const joiner = (i: number, total: number) => (i === 0 ? '' : i === total - 1 ? ' e ' : ', ');

/** Mosaico único: uma cor por área e todas as tecnologias visíveis, sem interação obrigatória. */
export function Technologies() {
  const asked = useSearchParams()[0].get('tech');

  return (
    <section id="tecnologias" className="pt-[clamp(4rem,3.4vw,5rem)] pb-[clamp(4.5rem,6vw,7rem)] lg:pt-[clamp(2.5rem,3.4vw,5rem)]">
      <div className="wrap-wide">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h2 className="text-[clamp(2.6rem,4.4vw,4.75rem)] leading-[.95] font-bold tracking-[-.045em]">Tecnologias</h2>
          <p className="text-lg text-soft">As linguagens e ferramentas com que trabalho.</p>
        </Reveal>
        <Reveal className="areas mt-9 lg:mt-8">
          {areas.map((a) => (
            <article key={a.id} className={`area area-${a.id}`} data-n={a.techs.length} style={{ '--n': a.techs.length, '--art': `${a.art}rem` } as CSSProperties}>
              <div className="area-head">
                <div>
                  <h3 className="text-[clamp(1.6rem,2.3vw,2.4rem)] leading-none font-extrabold tracking-[-.04em] whitespace-nowrap">{a.name}</h3>
                  <p className="mt-2 leading-snug font-medium">{a.text}</p>
                  <p className="leading-snug font-medium">{a.only ? `${a.only} em ` : 'Em '}{a.projects.map((slug, i) => <span key={slug}>{joiner(i, a.projects.length)}<Link to={`/projetos/${slug}`}>{projectBySlug(slug)!.name}</Link></span>)}.</p>
                </div>
                <AreaArt id={a.id} />
              </div>
              <ul>
                {a.techs.map((id) => {
                  const t = techById(id)!;
                  return <li key={id} className="tool" data-on={id === asked} style={{ '--c': t.color } as CSSProperties}><span><BrandIcon id={id} /></span>{t.name}</li>;
                })}
              </ul>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
