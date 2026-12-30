import { About } from '@/sections/About';
import { Certificates } from '@/sections/Certificates';
import { Contact } from '@/sections/Contact';
import { Hero } from '@/sections/Hero';
import { Projects } from '@/sections/Projects';
import { Technologies } from '@/sections/Technologies';
import { Timeline } from '@/sections/Timeline';
import { site } from '@/data/site';
import { usePageMeta } from '@/lib/hooks';

export function Home() {
  usePageMeta(site.title, site.description);
  return <><Hero /><About /><Timeline /><Projects /><Technologies /><Certificates /><Contact /></>;
}
