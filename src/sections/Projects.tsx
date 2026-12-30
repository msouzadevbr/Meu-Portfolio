import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Trophy } from 'lucide-react';
import { ProjectLinks, TechChips } from '@/components/Links';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { projectBySlug } from '@/data/projects';
import type { Project } from '@/data/types';
import { Repositories } from './Repositories';

const eco = projectBySlug('ecotech-solutions')!;
const tela = projectBySlug('telaplay')!;
const rev = projectBySlug('revigorar')!;
const shot = (p: Project, id: string) => p.shots.find((s) => s.id === id)!;
const title = 'text-[clamp(3rem,8.4vw,9rem)] leading-[.9] font-extrabold tracking-[-.04em]';

const Actions = ({ project, className = '' }: { project: Project; className?: string }) => (
  <div className={`flex flex-wrap gap-3 ${className}`}>
    <Link to={`/projetos/${project.slug}`} className="btn btn-primary" aria-label={`Ver o projeto ${project.name}`}>Ver o projeto<ArrowRight className="size-5" aria-hidden="true" /></Link>
    <ProjectLinks project={project} />
  </div>
);

/** Assimétrico: a tela sangra para fora da borda direita. */
function EcoTech() {
  return (
    <article className="relative isolate overflow-clip bg-[#04130f] py-[clamp(5rem,10vw,9rem)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(50%_70%_at_85%_45%,#0d5a3f8c,transparent)]" />
      <div className="wrap-wide grid gap-14 lg:grid-cols-[minmax(0,27rem)_minmax(0,1fr)] lg:items-center lg:gap-20">
        <Reveal>
          <p className="text-lg text-[#7fe0b4]">{eco.kind}</p>
          <h3 className={`mt-3 ${title} lg:relative lg:z-10 lg:whitespace-nowrap`}>EcoTech<span className="block text-[.52em] font-medium tracking-[-.03em]">Solutions</span></h3>
          <p className="mt-7 text-xl leading-snug">{eco.summary}</p>
          <p className="mt-5 text-[#a9bfb6]">{eco.participation[0]}</p>
          <p className="mt-6 flex gap-3 font-semibold"><Trophy className="mt-0.5 size-6 flex-none text-[#7fe0b4]" strokeWidth={1.7} aria-hidden="true" />1º lugar da equipe no Hackathon da EEEP Comendador Miguel Gurgel</p>
          <div className="mt-7"><TechChips refId={eco.slug} /></div>
          <Actions project={eco} className="mt-7" />
        </Reveal>
        <Reveal delay={0.1} className="relative pb-[10%] lg:mr-[-16vw]">
          <Screen shot={shot(eco, 'eco-dashboard')} />
          <Screen shot={shot(eco, 'eco-monitor-m')} className="absolute bottom-0 left-[5%] w-[23%] lg:-left-[6%] lg:w-[20%]" />
        </Reveal>
      </div>
    </article>
  );
}

/** Palco central: título como letreiro e telas em leque. */
function TelaPlay() {
  return (
    <article className="relative isolate overflow-clip bg-[#0a0203] py-[clamp(5rem,10vw,9rem)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_50%_42%,#8c0a12a6,transparent)]" />
      <div className="wrap-wide">
        <Reveal className="pointer-events-none relative z-20 text-center">
          <p className="text-lg text-[#ff8a8f]">{tela.kind}, em desenvolvimento</p>
          <h3 className={`mt-3 text-[clamp(3.6rem,14vw,16rem)] leading-[.86] font-extrabold tracking-[-.045em]`}>{tela.name}</h3>
        </Reveal>
        <Reveal delay={0.08} className="relative mx-auto mt-[-1.2vw] flex max-w-[86rem] items-end justify-center">
          <Screen shot={shot(tela, 'tela-categorias-m')} className="absolute bottom-[-7%] left-0 z-10 w-[21%] -rotate-6 max-md:hidden" />
          <Screen shot={shot(tela, 'tela-home')} className="w-full md:w-[74%]" />
          <Screen shot={shot(tela, 'tela-titulo-m')} className="absolute right-0 bottom-[-7%] z-10 w-[21%] rotate-6 max-md:hidden" />
        </Reveal>
        <div className="mx-auto mt-4 grid w-[88%] grid-cols-3 gap-3 md:hidden">
          {['tela-home-m', 'tela-titulo-m', 'tela-categorias-m'].map((id) => <Screen key={id} shot={shot(tela, id)} />)}
        </div>
        <Reveal className="mx-auto mt-14 grid max-w-[72rem] gap-x-16 gap-y-7 md:mt-28 lg:grid-cols-2">
          <p className="text-[clamp(1.35rem,2.2vw,1.9rem)] leading-snug font-medium">{tela.summary}</p>
          <div className="grid content-start gap-7">
            <p className="text-lg text-[#cdb6b8]">{tela.participation[0]} Hoje trabalho na conclusão do Back-End e do banco de dados.</p>
            <TechChips refId={tela.slug} />
            <Actions project={tela} />
          </div>
        </Reveal>
      </div>
    </article>
  );
}

const views = [
  { id: 'revigorar-dashboard', name: 'Dashboard' },
  { id: 'revigorar-pacientes', name: 'Pacientes' },
  { id: 'revigorar-avaliacao', name: 'Avaliações' },
  { id: 'revigorar-prescricoes', name: 'Prescrições' },
  { id: 'revigorar-relatorios', name: 'Relatórios' },
].map((v) => ({ ...v, text: rev.features.find((f) => f.title === v.name)!.text }));

/** Explorador: fundo claro, e a lista de módulos controla a tela. */
function Revigorar() {
  const [id, setId] = useState(views[0].id);
  return (
    <article className="light bg-[#dfece6] py-[clamp(5rem,10vw,9rem)]" style={{ '--color-line': '#a9c4b9', '--color-soft': '#40574f' } as CSSProperties}>
      <div className="wrap-wide">
        <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <p className="text-lg text-[#12534b]">{rev.kind}, {rev.partner}</p>
            <h3 className={`mt-3 ${title}`}>{rev.name}</h3>
          </div>
          <p className="text-xl leading-snug">{rev.summary}</p>
        </Reveal>
        <Reveal className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:gap-14">
          <div role="group" aria-label="Módulos do Revigorar" className="flex flex-wrap gap-2 lg:block lg:border-b lg:border-line">
            {views.map((v) => (
              <button key={v.id} type="button" aria-pressed={v.id === id} onClick={() => setId(v.id)}
                className="group rounded-xl border border-line px-4 py-2.5 text-left transition-colors hover:bg-white/60 aria-pressed:bg-[#12534b] aria-pressed:text-white lg:block lg:w-full lg:rounded-none lg:border-0 lg:border-t lg:px-5 lg:py-4">
                <span className="font-semibold lg:font-display lg:text-xl">{v.name}</span>
                <span className="mt-1.5 hidden text-[.95rem] leading-snug lg:group-aria-pressed:block">{v.text}</span>
              </button>
            ))}
          </div>
          <div>
            <Screen key={id} shot={shot(rev, id)} />
            <p className="mt-3 text-soft lg:hidden">{views.find((v) => v.id === id)!.text}</p>
          </div>
        </Reveal>
        <Reveal className="mt-12 grid gap-7 lg:grid-cols-2 lg:items-end lg:gap-16">
          <p className="max-w-[56ch] text-lg text-soft">{rev.participation[0]}</p>
          <div className="grid gap-6"><TechChips refId={rev.slug} /><Actions project={rev} /></div>
        </Reveal>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projetos" aria-label="Projetos">
      <h2 className="sr-only">Projetos</h2>
      <EcoTech />
      <TelaPlay />
      <Revigorar />
      <Repositories />
    </section>
  );
}
