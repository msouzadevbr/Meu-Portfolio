import type { Project } from '@/data/types';
import { techsOf } from '@/data/technologies';
import { Link } from 'react-router';
import { BrandIcon } from './Icons';

const icon = { code: 'github', site: 'site', instagram: 'instagram' } as const;

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.links.map((l) => (
        <a key={l.url} className="btn" href={l.url} target="_blank" rel="noreferrer">
          <BrandIcon id={icon[l.kind]} />{l.label}<span className="sr-only"> (abre em nova aba)</span>
        </a>
      ))}
    </>
  );
}

export function TechChips({ refId }: { refId: string }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {techsOf(refId).map((t) => (
        <li key={t.id}>
          <Link className="chip" to={`/?tech=${t.id}#tecnologias`} title={`Ver onde usei ${t.name}`}><BrandIcon id={t.id} className="size-4 text-magenta" />{t.name}</Link>
        </li>
      ))}
    </ul>
  );
}
