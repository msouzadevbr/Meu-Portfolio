import { Link } from 'react-router';
import { usePageMeta } from '@/lib/hooks';

export function NotFound() {
  usePageMeta('Página não encontrada | Marcos Souza', 'Este endereço não existe no portfólio.');
  return (
    <div className="wrap grid min-h-[80svh] content-center justify-items-start gap-5 pt-20">
      <h1 className="h-section">Esta página não existe.</h1>
      <p className="text-lg text-soft">O endereço pode ter mudado. Os projetos continuam na página inicial.</p>
      <Link to="/" className="btn btn-primary">Ir para o início</Link>
    </div>
  );
}
