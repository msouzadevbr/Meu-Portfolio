import { useRef } from 'react';
import { Link } from 'react-router';
import { useMotionTemplate, useScroll, useTransform, type MotionValue } from 'motion/react';
import * as m from 'motion/react-m';
import { ArrowRight } from 'lucide-react';
import { BrandIcon } from '@/components/Icons';
import { Reveal } from '@/components/Reveal';
import { nextStep } from '@/data/timeline';
import { site } from '@/data/site';

/** Cada linha acende da esquerda para a direita conforme a página rola. */
function Line({ text, progress, range }: { text: string; progress: MotionValue<number>; range: [number, number] }) {
  const fill = useTransform(progress, range, [0, 112]);
  const image = useMotionTemplate`linear-gradient(90deg, #ffffff 0%, #ff63f1 calc(${fill}% - 12%), #44284f ${fill}%)`;
  return <m.span className="fill-text block" style={{ backgroundImage: image }}>{text} </m.span>;
}

/** Fim da linha do tempo: o trecho tracejado leva ao marco que ainda vai acontecer. */
export function NextStep() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 78%', 'start 18%'] });
  return (
    <div className="relative isolate pb-[clamp(6rem,11vw,10rem)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_62%,#5a1278b3,transparent)]" />
      <div className="wrap-wide">
        <div aria-hidden="true" className="flex w-[15px] flex-col items-center lg:mx-auto">
          <span className="h-[clamp(6rem,11vw,10rem)] w-[3px] bg-[repeating-linear-gradient(#ee4fe6_0_10px,transparent_10px_20px)]" />
          <span className="next-dot size-[15px] flex-none border-[3px] border-magenta" />
        </div>
        <div ref={ref} className="mt-10 lg:text-center">
          <h3>
            <span className="block text-[clamp(1.5rem,3vw,2.75rem)] leading-tight font-medium tracking-tight">{nextStep.label} </span>
            <span className="mt-3 block pb-[.12em] text-[clamp(3.05rem,12.2vw,14.5rem)] leading-[.94] font-extrabold tracking-[-.055em]">
              <Line text={nextStep.lines[0]} progress={scrollYProgress} range={[0, 0.55]} />
              <Line text={nextStep.lines[1]} progress={scrollYProgress} range={[0.45, 1]} />
            </span>
          </h3>
          <Reveal>
            <p className="mt-8 max-w-[46ch] text-[clamp(1.2rem,1.6vw,1.5rem)] leading-snug text-[#dcd5e3] lg:mx-auto">{nextStep.text}</p>
            <div className="mt-9 flex flex-wrap gap-3 lg:justify-center">
              <Link to="/#contato" className="btn btn-primary">Falar comigo<ArrowRight className="size-5" aria-hidden="true" /></Link>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="btn"><BrandIcon id="linkedin" />LinkedIn<span className="sr-only"> (abre em nova aba)</span></a>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
