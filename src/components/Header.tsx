import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { ArrowUp, Menu, X } from 'lucide-react';
import { sections } from '@/data/site';
import { useActiveSection } from '@/lib/hooks';

const ids = sections.map((s) => s.id);

export function Header() {
  const { pathname } = useLocation();
  const active = useActiveSection(ids, pathname === '/');
  const current = pathname.startsWith('/projetos') ? 'projetos' : active;
  const [open, setOpen] = useState(false);
  const [far, setFar] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setFar(scrollY > innerHeight * 0.8);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    const onOutside = (e: Event) => { if (!header.current?.contains(e.target as Node)) setOpen(false); };
    const wide = matchMedia('(min-width: 64rem)');
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    wide.addEventListener('change', onWide);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <>
      <header ref={header} className="fixed inset-x-0 top-0 z-40">
        <div className="navbar">
          <div className="wrap-wide flex h-16 items-center justify-between gap-6">
            <Link to="/#inicio" className="font-display text-lg font-bold tracking-tight whitespace-nowrap">Marcos <span className="text-magenta">Souza</span></Link>
            <nav aria-label="Seções" className="hidden gap-6 lg:flex xl:gap-9">
              {sections.map((s) => <Link key={s.id} to={`/#${s.id}`} className="nav-link" aria-current={current === s.id ? 'location' : undefined}>{s.label}</Link>)}
            </nav>
            <button ref={toggle} type="button" className="-mr-2.5 grid size-11 place-items-center lg:hidden" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
        <nav id="menu" aria-label="Seções" hidden={!open}
          className="glass absolute top-[4.5rem] right-5 max-h-[calc(100dvh-6rem)] w-60 overflow-y-auto rounded-2xl p-2 shadow-2xl shadow-black lg:hidden" style={{ backgroundColor: '#17101f' }}>
          {sections.map((s) => (
            <Link key={s.id} to={`/#${s.id}`} onClick={() => setOpen(false)} aria-current={current === s.id ? 'location' : undefined}
              className="flex min-h-11 items-center rounded-xl px-4 font-medium transition-colors hover:bg-white/10 aria-[current]:bg-magenta aria-[current]:text-[#16021a]">{s.label}</Link>
          ))}
        </nav>
      </header>
      <Link to="/#inicio" aria-label="Voltar ao início" tabIndex={far ? 0 : -1} aria-hidden={!far}
        className={`glass fixed right-5 bottom-5 z-30 grid size-11 place-items-center rounded-full text-white transition-[opacity,transform,border-color] duration-300 hover:border-magenta ${far ? '' : 'pointer-events-none translate-y-3 opacity-0'}`}>
        <ArrowUp className="size-5" aria-hidden="true" />
      </Link>
    </>
  );
}
