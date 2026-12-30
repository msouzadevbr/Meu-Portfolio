import { useMemo, useRef, useState } from 'react';
import { FileText, Maximize2, Search, X } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { certificates } from '@/data/certificates';
import type { Certificate } from '@/data/types';
import { asset } from '@/lib/hooks';

const FILTERS_FROM = 5;
const SEARCH_FROM = 9;
const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const file = (name: string) => asset(`certificados/${name}`);

export function Certificates() {
  const [category, setCategory] = useState('');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<Certificate>();
  const dialog = useRef<HTMLDialogElement>(null);
  const categories = useMemo(() => [...new Set(certificates.map((c) => c.category))], []);
  const list = certificates
    .filter((c) => (!category || c.category === category) && plain(`${c.name} ${c.institution}`).includes(plain(query.trim())))
    .sort((a, b) => b.date.localeCompare(a.date));

  const show = (c: Certificate) => { setOpen(c); dialog.current?.showModal(); };

  return (
    <section id="certificados" className="section bg-graphite">
      <div className="wrap-wide">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
          <h2 className="text-[clamp(2.6rem,5vw,5rem)] leading-[.95] font-bold tracking-[-.045em]">Certificados</h2>
          {certificates.length >= FILTERS_FROM && (
            <div className="flex flex-wrap items-center gap-2.5">
              {certificates.length >= SEARCH_FROM && (
                <label className="flex min-h-11 w-full items-center gap-3 rounded-xl border border-line bg-ink px-4 focus-within:border-magenta sm:w-64">
                  <Search className="size-5 flex-none text-soft" aria-hidden="true" /><span className="sr-only">Pesquisar certificados</span>
                  <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Curso ou instituição" className="w-full bg-transparent outline-none" />
                </label>
              )}
              {['', ...categories].map((c) => <button key={c} type="button" className="chip min-h-11 aria-pressed:border-magenta aria-pressed:bg-plum" aria-pressed={category === c} onClick={() => setCategory(c)}>{c || 'Todos'}</button>)}
            </div>
          )}
        </Reveal>

        <Reveal className="mt-12 lg:mt-16">
          {/* Com cinco itens, dois maiores na primeira fileira e três na segunda fecham a grade. */}
          <ul className={`grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:gap-x-8 lg:gap-y-14 ${list.length === 5 ? 'certs-5 lg:grid-cols-6' : 'lg:grid-cols-3'}`}>
            {list.map((c) => (
              <li key={c.id}>
                <button type="button" onClick={() => show(c)} aria-label={`Ampliar certificado: ${c.name}`} className="group block w-full text-left">
                  <span className="relative block aspect-[1.414] overflow-hidden rounded-xl bg-ink ring-1 ring-line transition-shadow duration-300 group-hover:ring-2 group-hover:ring-magenta">
                    <img src={file(`${c.image}-mini.webp`)} alt="" loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                    <span aria-hidden="true" className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-ink/85 text-text transition-colors group-hover:bg-magenta group-hover:text-[#14031a]"><Maximize2 className="size-4.5" /></span>
                  </span>
                  <span className="mt-5 block text-xl leading-snug font-semibold text-balance transition-colors group-hover:text-magenta">{c.name}</span>
                  <span className="mt-1.5 block text-soft">{c.institution}</span>
                  <span className="block text-soft">{c.period}{c.hours ? `, ${c.hours} horas` : ''}</span>
                </button>
              </li>
            ))}
          </ul>
          {list.length === 0 && <p className="text-lg text-soft">Nenhum certificado encontrado com esse filtro.</p>}
        </Reveal>
      </div>

      <dialog ref={dialog} aria-label={open?.name ?? 'Certificado'} onClick={(e) => e.target === dialog.current && dialog.current?.close()} className="w-[min(100%-2rem,72rem)] rounded-2xl bg-graphite p-4 sm:p-6">
        {open && (
          <>
            <div className="mb-4 flex items-start justify-between gap-4">
              <div><h3 className="text-xl font-semibold">{open.name}</h3><p className="mt-1 text-soft">{open.institution}, {open.period}</p></div>
              <button type="button" className="-mt-1.5 -mr-1.5 grid size-11 flex-none place-items-center" aria-label="Fechar" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
            </div>
            <img key={open.id} src={file(`${open.image}.webp`)} alt={`Certificado: ${open.name}`} className="max-h-[calc(100dvh-10rem)] w-full object-contain" />
            {open.pdf && <a className="btn btn-primary mt-5" href={file(open.pdf)} target="_blank" rel="noreferrer"><FileText className="size-5" aria-hidden="true" />Abrir PDF</a>}
          </>
        )}
      </dialog>
    </section>
  );
}
