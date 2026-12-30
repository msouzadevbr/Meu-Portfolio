import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigationType } from 'react-router';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Home } from '@/pages/Home';
import { NotFound } from '@/pages/NotFound';
import { ProjectPage } from '@/pages/ProjectPage';

/** Rola até a seção do endereço ou, ao trocar de página, para o topo. */
function ScrollManager() {
  const { pathname, hash, key, state } = useLocation();
  const type = useNavigationType();
  useEffect(() => {
    if (state?.keep) return;
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView();
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    } else if (type !== 'POP') scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key, state, type]);
  return null;
}

export function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <ScrollManager />
        <a href="#conteudo" className="skip btn btn-primary" onClick={(e) => { e.preventDefault(); document.getElementById('conteudo')?.focus(); }}>Pular para o conteúdo</a>
        <Header />
        <main id="conteudo" tabIndex={-1} className="outline-none">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projetos/:slug" element={<ProjectPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  );
}
