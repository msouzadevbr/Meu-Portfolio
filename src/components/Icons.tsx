import { Database, Globe, Mail } from 'lucide-react';
import { brandPaths } from '@/data/brandPaths';

export function BrandIcon({ id, className = 'size-5' }: { id: string; className?: string }) {
  if (id === 'sql') return <Database className={className} aria-hidden="true" />;
  if (id === 'email') return <Mail className={className} aria-hidden="true" />;
  if (id === 'site') return <Globe className={className} aria-hidden="true" />;
  return <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d={brandPaths[id]} /></svg>;
}
