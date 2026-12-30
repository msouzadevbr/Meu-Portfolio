import type { PointerEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BrandIcon } from '@/components/Icons';
import { Reveal } from '@/components/Reveal';
import { contacts, site } from '@/data/site';
import { asset } from '@/lib/hooks';

function tilt(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const b = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - b.left) / b.width - 0.5) * 22}deg`);
  e.currentTarget.style.setProperty('--rx', `${(0.5 - (e.clientY - b.top) / b.height) * 16}deg`);
}
function level(e: PointerEvent<HTMLDivElement>) {
  e.currentTarget.style.setProperty('--ry', '0deg');
  e.currentTarget.style.setProperty('--rx', '0deg');
}

/** Crachá de evento, com um QR code que abre uma conversa no WhatsApp. */
const whatsapp = contacts.find((c) => c.id === 'whatsapp')!;

function Badge() {
  return (
    <div className="badge-drop mx-auto flex w-[min(100%,21rem)] lg:w-full flex-col items-center">
      <div aria-hidden="true" className="h-28 w-10 bg-[repeating-linear-gradient(135deg,#ee4fe6_0_14px,#a01cb0_14px_28px)] lg:h-64" />
      <div aria-hidden="true" className="-mb-3 h-8 w-5 rounded-b-md border-2 border-[#cfc7d7] bg-[#4a4252]" />
      <div className="badge w-full" onPointerMove={tilt} onPointerLeave={level}>
        <div className="overflow-hidden rounded-[1.75rem] border border-[#8f3aa3] bg-[#120a19] shadow-[0_40px_80px_-30px_#000]">
          <div className="relative isolate overflow-hidden bg-[#ee4fe6] px-6 pt-11 pb-7 text-[#14031a]">
            <span aria-hidden="true" className="absolute top-3 left-1/2 h-2.5 w-16 -translate-x-1/2 rounded-full bg-[#14031a]" />
            <svg aria-hidden="true" viewBox="0 0 320 200" className="absolute inset-0 -z-10 size-full" preserveAspectRatio="none"><path d="M320 40v90l-70 70H130z" fill="#a829d6" opacity=".55" /><path d="M320 150v50h-50z" fill="#5b0f86" opacity=".7" /></svg>
            <p className="font-display text-[2.9rem] lg:text-[3.3rem] leading-[.9] font-extrabold tracking-[-.05em] uppercase">{site.name.split(' ').map((w) => <span key={w} className="block">{w}</span>)}</p>
            <p className="mt-4 text-lg font-bold">{site.role}</p>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_7.25rem] items-end gap-4 p-6 max-[22.5rem]:grid-cols-[minmax(0,1fr)_5.75rem] max-[22.5rem]:gap-3 max-[22.5rem]:p-5">
            <div className="text-[.95rem] leading-snug max-[22.5rem]:text-sm"><p className="font-semibold">{site.course}</p><p className="mt-2 text-soft">{site.school}</p></div>
            <a href={whatsapp.url} target="_blank" rel="noreferrer" className="block rounded-lg"><img src={asset('qr-whatsapp.svg')} alt="QR code: conversar comigo no WhatsApp (abre em nova aba)" width="116" height="116" className="w-full rounded-lg" /></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <section id="contato" className="relative isolate overflow-clip pb-[clamp(5rem,9vw,8rem)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(42%_60%_at_18%_45%,#5c127ab0,transparent)]" />
      <div className="wrap-wide grid gap-x-[6vw] gap-y-14 lg:grid-cols-[minmax(0,23rem)_minmax(0,1fr)]">
        <div className="order-last lg:order-first"><Badge /></div>
        <div className="pt-[clamp(5rem,9vw,8rem)]">
          <Reveal>
            <h2 className="text-[clamp(2.7rem,7.4vw,8rem)] leading-[.9] font-extrabold tracking-[-.05em]">Vamos conversar?</h2>
            <p className="mt-7 max-w-[44ch] text-xl text-[#cfc7d7]">Sobre um projeto, uma oportunidade ou o código de algum trabalho daqui. Escolha um canal ou aponte a câmera para o crachá e fale comigo no WhatsApp.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="mt-12 border-t border-[#6b2a7a]">
              {contacts.map((c) => (
                <li key={c.id} className="border-b border-[#6b2a7a]">
                  <a href={c.url} {...(c.url.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} className="channel group flex min-h-24 items-center gap-4 py-4 transition-[color,padding] duration-300 hover:px-5 focus-visible:px-5 sm:gap-6 lg:min-h-30">
                    <BrandIcon id={c.id} className="size-8 flex-none sm:size-10" />
                    <span className="min-w-0 flex-1 sm:flex sm:items-center sm:justify-between sm:gap-6">
                      <span className="block font-display text-[clamp(1.8rem,4.4vw,4.2rem)] leading-none font-bold tracking-[-.04em]">{c.name}</span>
                      <span className="mt-1.5 block text-soft transition-colors group-hover:text-[#14031a] group-focus-visible:text-[#14031a] sm:mt-0">{c.value}</span>
                    </span>
                    <ArrowUpRight className="size-8 flex-none transition-transform duration-300 group-hover:rotate-45 sm:size-10" strokeWidth={1.6} aria-hidden="true" /><span className="sr-only">(abre em nova aba)</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
