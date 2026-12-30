import { Link } from 'react-router';
import { site } from '@/data/site';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap-wide flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-7 text-soft">
        <p>© 2027 {site.name}. Feito com React, TypeScript e Tailwind CSS.</p>
        <Link to="/#inicio" className="link py-2">Voltar ao início</Link>
      </div>
    </footer>
  );
}
