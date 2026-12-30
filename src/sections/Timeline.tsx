import { useRef } from 'react';
import { Link } from 'react-router';
import { useScroll, useSpring } from 'motion/react';
import * as m from 'motion/react-m';
import { ArrowRight } from 'lucide-react';
import { BrandIcon } from '@/components/Icons';
import { MilestoneArt } from '@/components/MilestoneArt';
import { Reveal } from '@/components/Reveal';
import { projectBySlug } from '@/data/projects';
import { techById } from '@/data/technologies';
import { timeline } from '@/data/timeline';
import type { Milestone } from '@/data/types';
import { NextStep } from './NextStep';
import { asset } from '@/lib/hooks';

/** A conquista interrompe a linha: bloco chapado, sem moldura, com o número ocupando a tela. */
function Achievement({ item }: { item: Milestone }) {
  return (
    <li className="relative z-10 overflow-clip bg-[#ee4fe6] text-[#14031a]">
      <Reveal className="wrap-wide grid items-center gap-2 py-12 md:grid-cols-[auto_minmax(0,1fr)] md:gap-[5vw] lg:py-16">
        <h3 className="contents">
          <span className="font-display text-[clamp(11rem,34vw,33rem)] leading-[.74] font-extrabold tracking-[-.08em]">1º</span>
          <span className="block self-end font-display text-[clamp(2rem,4.9vw,5rem)] leading-[.98] font-extrabold tracking-[-.04em] uppercase md:pt-6">{item.title}</span>
        </h3>
        <div className="mt-6 grid gap-5 border-t-4 border-[#14031a] pt-5 text-lg font-medium md:col-span-2 md:mt-10 md:grid-cols-[1fr_1.4fr_auto] md:items-start md:gap-10">
          <p className="font-bold">{item.label}</p>
          <p className="max-w-[52ch]">{item.description} {item.participation}</p>
          <Link to={`/projetos/${item.project}`} className="inline-flex min-h-11 items-center gap-2 font-bold underline decoration-2 underline-offset-4 hover:no-underline focus-visible:outline-[#14031a]">Ver o projeto<ArrowRight className="size-5" aria-hidden="true" /></Link>
        </div>
      </Reveal>
    </li>
  );
}

function Step({ item, flip }: { item: Milestone; flip: boolean }) {
  const project = projectBySlug(item.project);
  return (
    <li className="wrap-wide relative grid gap-9 pl-9 lg:grid-cols-2 lg:items-center lg:gap-32 lg:pl-0">
      <span aria-hidden="true" className="absolute top-2 left-0 z-10 size-[15px] bg-magenta lg:top-1/2 lg:left-1/2 lg:-translate-1/2" />
      <Reveal className={flip ? 'lg:order-last' : ''}>
        <p className="text-lg font-semibold text-magenta">{item.period ?? item.label}{item.period && <span className="font-normal text-soft">, {item.label.toLowerCase().replace('github', 'GitHub')}</span>}</p>
        <h3 className="mt-3 text-[clamp(1.8rem,3.6vw,3.4rem)] leading-[1.02] font-bold">{item.title}</h3>
        <p className="mt-5 max-w-[50ch] text-lg text-soft">{item.description}</p>
        {item.participation && <p className="mt-4 max-w-[50ch] text-lg"><strong className="font-semibold">Minha participação:</strong> {item.participation}</p>}
        {item.learned && <p className="mt-2 max-w-[50ch] text-lg"><strong className="font-semibold">O que levo daqui:</strong> {item.learned}</p>}
        <div className="mt-6 flex flex-wrap items-center gap-2 empty:hidden">
          {item.techs?.map((id) => <Link key={id} to={`/?tech=${id}#tecnologias`} className="chip"><BrandIcon id={id} className="size-4 text-magenta" />{techById(id)!.name}</Link>)}
          {project && <Link to={`/projetos/${project.slug}`} className="link inline-flex min-h-10 items-center gap-1.5 pr-1">Ver {project.name}<ArrowRight className="size-4" aria-hidden="true" /></Link>}
        </div>
      </Reveal>
      <Reveal delay={0.08} className="max-w-xl lg:max-w-none">
        {item.photo ? <img src={asset(`trajetoria/${item.photo.src}`)} alt={item.photo.alt} loading="lazy" className="w-full" /> : <MilestoneArt id={item.id} />}
      </Reveal>
    </li>
  );
}

export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 55%', 'end 55%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="trajetoria" className="overflow-clip pt-[clamp(5rem,10vw,9rem)]">
      <div className="wrap-wide"><Reveal><h2 className="-ml-[.04em] text-[clamp(2.8rem,13.2vw,15.5rem)] leading-[.85] font-extrabold tracking-[-.03em] uppercase">Trajetória</h2></Reveal></div>
      <ol ref={ref} className="relative mt-[clamp(4rem,8vw,8rem)] grid gap-[clamp(5rem,10vw,10rem)]">
        <li aria-hidden="true" className="pointer-events-none absolute inset-0"><div className="wrap-wide relative h-full"><div className="absolute inset-y-0 left-[6px] w-[3px] bg-line lg:left-1/2 lg:-translate-x-1/2"><m.span className="block size-full origin-top bg-magenta" style={{ scaleY }} /></div></div></li>
        {timeline.map((t, i) => t.highlight ? <Achievement key={t.id} item={t} /> : <Step key={t.id} item={t} flip={i % 2 === 1} />)}
      </ol>
      <NextStep />
    </section>
  );
}
