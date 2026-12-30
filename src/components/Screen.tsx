import { useState, type CSSProperties } from 'react';
import type { Shot } from '@/data/types';
import { asset, useSeen } from '@/lib/hooks';

interface Props {
  shot: Shot;
  /** auto: a interface aparece ao entrar na tela. drag: a pessoa controla o corte. */
  mode?: 'auto' | 'drag';
  start?: number;
  eager?: boolean;
  className?: string;
}

/** Moldura com o wireframe da tela por cima da captura real. */
export function Screen({ shot, mode = 'auto', start = 55, eager = false, className = '' }: Props) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [cut, setCut] = useState(start);
  const [failed, setFailed] = useState(false);
  const drag = mode === 'drag';
  const loading = eager ? 'eager' : 'lazy';

  return (
    <div className={`frame frame-${shot.device} ${className}`}>
      {shot.device === 'desktop' && <div className="bar" aria-hidden="true"><i /><i /><i /></div>}
      <div ref={ref} className={`screen ${drag ? '' : 'auto'} ${!drag && seen && !failed ? 'done' : ''}`} style={drag ? ({ '--cut': `${failed ? 0 : cut}%` } as CSSProperties) : undefined}>
        <img src={asset(`telas/${shot.id}.webp`)} alt={shot.alt} loading={loading} decoding="async" onError={() => setFailed(true)} />
        <img className="wire" src={asset(`telas/${shot.id}.svg`)} alt="" loading={loading} decoding="async" />
        <span className="cut" aria-hidden="true" />
        {drag && !failed && (
          <>
            <input className="cut-range" type="range" min={0} max={100} value={cut} onChange={(e) => setCut(+e.target.value)}
              aria-label={`Comparar wireframe e interface: ${shot.label}`} aria-valuetext={`${cut}% da interface visível`} />
            <svg className="cut-handle" width="34" height="40" viewBox="0 0 34 40" aria-hidden="true">
              <path d="M2 2v29l7.5-6.5L15 37l6-2.7-5.4-12L26 21.500z" fill="#0b0511" stroke="#ff9cf6" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </>
        )}
      </div>
    </div>
  );
}
