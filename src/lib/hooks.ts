import { useEffect, useRef, useState, type RefObject } from 'react';

/** Fica verdadeiro na primeira vez que o elemento entra na tela. */
export function useSeen<T extends Element>(rootMargin = '0px 0px -20% 0px') {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [seen, rootMargin]);
  return [ref, seen] as const;
}

/** Id da seção que ocupa a faixa central da tela. */
export function useActiveSection(ids: string[], enabled: boolean) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join();
  useEffect(() => {
    if (!enabled) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-35% 0px -60% 0px' });
    key.split(',').forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    // No fim da página, a última seção pode não alcançar a faixa central.
    const onScroll = () => { if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) setActive(key.split(',').at(-1)!); };
    addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); removeEventListener('scroll', onScroll); };
  }, [key, enabled]);
  return enabled ? active : undefined;
}

/** Em telas pequenas, o painel do item anterior fecha acima do atual. Isso mantém o item escolhido à vista. */
export function useKeepVisible(container: RefObject<HTMLElement | null>, id: string) {
  useEffect(() => {
    const button = container.current?.querySelector('[aria-pressed="true"]');
    if (button && !isWide() && button.contains(document.activeElement) && button.getBoundingClientRect().top < 64) button.scrollIntoView({ behavior: 'instant' });
  }, [container, id]);
}

/** Largura em que os painéis ficam ao lado da lista, e não dentro dela. */
export const isWide = () => matchMedia('(min-width: 64rem)').matches;

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
