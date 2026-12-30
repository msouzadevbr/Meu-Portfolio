import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Code } from '@/components/Code';
import { BrandIcon } from '@/components/Icons';
import { Reveal } from '@/components/Reveal';
import { repos } from '@/data/projects';
import { snippets } from '@/data/snippets';
import { contacts } from '@/data/site';
import { techById } from '@/data/technologies';
import type { Repo } from '@/data/types';
import { isWide, useKeepVisible } from '@/lib/hooks';

const github = contacts.find((c) => c.id === 'github')!;

function Editor({ repo }: { repo: Repo }) {
  const s = snippets[repo.id];
  return (
    <div className="overflow-hidden rounded-2xl border border-[#6b2a7a] bg-[#0c0712] shadow-2xl shadow-black">
      <div className="flex items-center gap-3 border-b border-[#3a1a44] px-5 py-3.5">
        <span aria-hidden="true" className="flex gap-1.5">{[1, 0.7, 0.4].map((o) => <i key={o} className="size-2.5 rounded-full bg-magenta" style={{ opacity: o }} />)}</span>
        <span className="min-w-0 truncate text-[.95rem] text-soft">{s.file}</span>
        <BrandIcon id={s.tech} className="ml-auto size-5 flex-none text-magenta" />
      </div>
      <div className="lg:min-h-[25rem]"><Code code={s.code} /></div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#3a1a44] p-5">
        <p className="max-w-[44ch] flex-1 basis-60">{repo.description}</p>
        <a href={repo.url} target="_blank" rel="noreferrer" className="btn"><BrandIcon id="github" />Ver código<span className="sr-only"> de {repo.name} (abre em nova aba)</span></a>
      </div>
    </div>
  );
}

/** Explorador: a lista escolhe o repositório, e a janela mostra um trecho real dele. */
export function Repositories() {
  const [id, setId] = useState(repos[0].id);
  const list = useRef<HTMLUListElement>(null);
  const selected = repos.find((r) => r.id === id)!;
  useKeepVisible(list, id);

  return (
    <div className="relative isolate overflow-clip bg-graphite py-[clamp(5rem,9vw,8rem)]">
      <BrandIcon id="github" className="absolute -top-24 -right-24 -z-10 size-[34rem] text-[#1c1723]" />
      <div className="wrap-wide">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h3 className="max-w-[12ch] text-[clamp(2.4rem,6vw,5.5rem)] leading-[.95] font-extrabold tracking-[-.04em]">Também no meu GitHub</h3>
          <a href={github.url} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center gap-1.5 text-lg">github.com/{github.value}<ArrowUpRight className="size-5" aria-hidden="true" /><span className="sr-only">(abre em nova aba)</span></a>
        </Reveal>
        <Reveal className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
          <ul ref={list} className="border-t border-line">
            {repos.map((r) => {
              const on = r.id === id;
              const tech = techById(snippets[r.id].tech)!;
              return (
                <li key={r.id} className="border-b border-line">
                  <button type="button" aria-pressed={on} onClick={() => setId(r.id)} onPointerEnter={(e) => e.pointerType === 'mouse' && isWide() && setId(r.id)} onFocus={(e) => e.target.matches(':focus-visible') && setId(r.id)}
                    className="group flex min-h-16 w-full items-center gap-4 py-3 text-left">
                    <BrandIcon id={tech.id} className={`size-6 flex-none transition-colors ${on ? 'text-magenta' : 'text-[#75697f]'}`} />
                    <span className={`flex-1 font-display text-[clamp(1.15rem,1.9vw,1.7rem)] leading-tight font-semibold tracking-tight transition-[color,transform] duration-300 ${on ? 'translate-x-1.5 text-text' : 'text-soft'}`}>{r.name}</span>
                    <span className="flex-none text-[.95rem] text-soft">{tech.name}</span>
                  </button>
                  {on && <div className="pt-1 pb-6 lg:hidden"><Editor repo={r} /></div>}
                </li>
              );
            })}
          </ul>
          <div className="hidden lg:block"><div className="sticky top-24"><Editor repo={selected} /></div></div>
        </Reveal>
      </div>
    </div>
  );
}
