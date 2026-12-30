import { Link } from 'react-router';
import * as m from 'motion/react-m';
import { ArrowRight } from 'lucide-react';
import { BrandIcon } from '@/components/Icons';
import { LiveInterface } from '@/components/LiveInterface';
import { site } from '@/data/site';

const enter = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const } });

export function Hero() {
  return (
    <section id="inicio" className="relative isolate flex min-h-svh flex-col overflow-clip pt-16">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(46%_58%_at_74%_46%,#4e0f6880,transparent)]" />
      <div className="wrap-wide my-auto grid items-center gap-14 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-[5vw]">
        <m.div {...enter(0)}>
          <h1>
            <span className="-ml-[.05em] block text-[clamp(3.9rem,8.4vw,10rem)] leading-[.92] font-bold tracking-[-.05em]">{site.name.split(' ').map((w) => <span key={w} className="block">{w} </span>)}</span>
            <span className="mt-6 block font-display text-[clamp(1.2rem,1.8vw,1.8rem)] font-medium text-[#ff9cf6]">{site.role}</span>
          </h1>
          <p className="mt-4 max-w-[34ch] text-[clamp(1.15rem,1.45vw,1.35rem)] leading-snug text-[#cfc7d7]">{site.tagline}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/#projetos" className="btn btn-primary">Conhecer meus projetos<ArrowRight className="size-5" aria-hidden="true" /></Link>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="btn"><BrandIcon id="linkedin" />LinkedIn<span className="sr-only"> (abre em nova aba)</span></a>
          </div>
        </m.div>
        <m.div {...enter(0.15)} className="min-w-0"><LiveInterface /></m.div>
      </div>
      <div className="wrap-wide">
        <p className="flex flex-wrap gap-x-3 border-t border-white/15 py-5 text-[#cfc7d7]"><span className="font-semibold text-text">{site.course}</span><span>{site.school}</span></p>
      </div>
    </section>
  );
}
