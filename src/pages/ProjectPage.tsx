import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, Trophy } from 'lucide-react';
import { ModuleMap } from '@/components/ModuleMap';
import { ProjectLinks, TechChips } from '@/components/Links';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { projectBySlug, projects } from '@/data/projects';
import { techsOf } from '@/data/technologies';
import type { Shot } from '@/data/types';
import { usePageMeta } from '@/lib/hooks';
import { NotFound } from './NotFound';

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal className="grid gap-6 border-t border-line py-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14 lg:py-16">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <div>{children}</div>
    </Reveal>
  );
}

const Pairs = ({ items }: { items: { title: string; text: string }[] }) => (
  <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
    {items.map((i) => <div key={i.title}><dt className="text-lg leading-snug font-semibold">{i.title}</dt><dd className="mt-1.5 text-soft">{i.text}</dd></div>)}
  </dl>
);

const Gallery = ({ shots, className }: { shots: Shot[]; className: string }) =>
  shots.length > 0 && (
    <div className={`mt-8 grid items-start gap-x-5 gap-y-8 sm:gap-x-8 ${className}`}>
      {shots.map((s) => <figure key={s.id}><Screen shot={s} /><figcaption className="mt-3 text-soft">{s.label}</figcaption></figure>)}
    </div>
  );

export function ProjectPage() {
  const project = projectBySlug(useParams().slug);
  usePageMeta(project ? `${project.name} | Marcos Souza` : 'Projeto não encontrado | Marcos Souza', project?.summary ?? '');
  if (!project) return <NotFound />;

  const [cover, ...rest] = project.shots;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const hasTechs = techsOf(project.slug).length > 0;
  const facts = [['Tipo', project.kind], ['Situação', project.status], ['No GitHub', project.period]].filter((f) => f[1]);

  return (
    <article className="pt-24">
      <div className="wrap">
        <Link to="/#projetos" className="inline-flex min-h-11 items-center gap-2 font-medium text-soft transition-colors hover:text-text"><ArrowLeft className="size-5" aria-hidden="true" />Projetos</Link>
        <header className="mt-5 grid gap-8 pb-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <h1 className="text-[clamp(2.4rem,7.4vw,5rem)] font-extrabold">{project.name}</h1>
            {project.partner && <p className="mt-2 font-display text-[clamp(1.2rem,3vw,2rem)] font-medium text-magenta">{project.partner}</p>}
            <p className="mt-5 max-w-[44ch] text-xl leading-snug sm:text-2xl">{project.summary}</p>
          </div>
          <dl className="grid gap-2">
            {facts.map(([k, v]) => <div key={k} className="flex justify-between gap-6 border-b border-line pb-2"><dt className="text-soft">{k}</dt><dd className="text-right font-medium">{v}</dd></div>)}
          </dl>
        </header>
        {project.links.length > 0 && <div className="flex flex-wrap gap-3 pb-12"><ProjectLinks project={project} /></div>}
          <figure className="pb-16">
            <Screen shot={cover} mode="drag" start={62} eager />
            <figcaption className="mt-4 text-soft">Arraste sobre a tela para comparar o wireframe com a interface.</figcaption>
          </figure>

        <Block title="Propósito"><div className="grid max-w-[64ch] gap-4 text-lg">{project.purpose.map((p) => <p key={p}>{p}</p>)}</div></Block>

        <Reveal className="mb-12 rounded-2xl bg-plum p-7 sm:p-10 lg:mb-16 lg:p-14">
          <h2 className="text-2xl font-semibold">Minha participação</h2>
          <div className="mt-4 grid max-w-[60ch] gap-4 text-xl leading-relaxed">{project.participation.map((p) => <p key={p}>{p}</p>)}</div>
          {project.highlight && <p className="mt-7 flex max-w-[60ch] gap-4 border-t border-[#6c2a86] pt-7 text-lg font-medium"><Trophy className="size-7 flex-none text-magenta" strokeWidth={1.6} aria-hidden="true" />{project.highlight}</p>}
        </Reveal>

        <Block title="O que foi construído"><Pairs items={project.features} /></Block>

        {project.flow && (
          <Block title="Como as partes se conectam">
            <ol className="grid gap-3 md:grid-cols-4">
              {project.flow.map((f, i) => (
                <li key={f.title} className="relative rounded-xl border border-[#5a2466] bg-graphite p-5">
                  <h3 className="text-lg font-semibold">{f.title}</h3><p className="mt-1.5 text-soft">{f.text}</p>
                  {i > 0 && <span aria-hidden="true" className="absolute -top-3 left-8 h-3 w-px bg-magenta md:top-1/2 md:-left-3 md:h-px md:w-3" />}
                </li>
              ))}
            </ol>
          </Block>
        )}
        {project.challenges && <Block title={project.slug === 'telaplay' ? 'Desafios técnicos' : 'Decisões técnicas'}><Pairs items={project.challenges} /></Block>}
        {project.related && (
          <Block title={project.related.title}>
            <p className="mb-8 max-w-[60ch] text-lg">{project.related.text}</p>
            <ModuleMap />
          </Block>
        )}
        {project.evolution && (
          <Block title="Evolução">
            <ol className="grid gap-7 border-l border-magenta pl-7">{project.evolution.map((e) => <li key={e.title}><h3 className="text-lg font-semibold">{e.title}</h3><p className="mt-1 max-w-[60ch] text-soft">{e.text}</p></li>)}</ol>
          </Block>
        )}
        {rest.length > 0 && (
          <Reveal className="border-t border-line py-12 lg:py-16">
            <h2 className="text-2xl font-semibold">Telas</h2>
            {project.shotsNote && <p className="mt-2 text-soft">{project.shotsNote}</p>}
            <Gallery shots={rest.filter((s) => s.device === 'desktop')} className="sm:grid-cols-2" />
            <Gallery shots={rest.filter((s) => s.device === 'mobile')} className="grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" />
          </Reveal>
        )}
        {(hasTechs || project.libraries) && (
          <Block title="Tecnologias">
            {project.techNote && <p className="mb-5 max-w-[60ch] text-lg">{project.techNote}</p>}
            <TechChips refId={project.slug} />
            {project.libraries && <p className="mt-5 text-soft">Também fazem parte do código: {project.libraries.join(', ')}.</p>}
          </Block>
        )}
      </div>
      <Link to={`/projetos/${next.slug}`} className="group mt-8 block bg-graphite transition-colors hover:bg-plum">
        <span className="wrap flex items-center justify-between gap-6 py-14">
          <span><span className="block text-soft group-hover:text-text">Próximo projeto</span><span className="font-display text-[clamp(1.8rem,5vw,3.2rem)] leading-tight font-bold">{next.name}</span></span>
          <ArrowRight className="size-10 flex-none text-magenta transition-transform group-hover:translate-x-2" aria-hidden="true" />
        </span>
      </Link>
    </article>
  );
}
