import type { ReactNode } from 'react';
import * as m from 'motion/react-m';

/** Entrada suave ao rolar. Com movimento reduzido, o MotionConfig remove o deslocamento. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <m.div className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </m.div>
  );
}
