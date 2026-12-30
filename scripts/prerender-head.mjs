// Gera dist/projetos/<slug>/index.html com título, descrição e Open Graph de cada projeto.
// Defina SITE_URL (ex.: https://meusite.com) no build para que as redes sociais encontrem a imagem.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const base = (process.env.SITE_URL ?? '').replace(/\/$/, '');
const vite = await createServer({ server: { middlewareMode: true, ws: false }, optimizeDeps: { noDiscovery: true }, appType: 'custom', logLevel: 'error' });
const { projects } = await vite.ssrLoadModule('/src/data/projects.ts');
await vite.close();

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const html = readFileSync('dist/index.html', 'utf8').replace('content="/og.png"', `content="${base}/og.png"`);
const withUrl = (h, path) => (base ? h.replace('</head>', `  <link rel="canonical" href="${base}${path}" />\n    <meta property="og:url" content="${base}${path}" />\n  </head>`) : h);

writeFileSync('dist/index.html', withUrl(html, '/'));
for (const p of projects) {
  const title = esc(`${p.name} | Marcos Souza`);
  const text = esc(p.summary);
  const page = html
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${text}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${text}`);
  mkdirSync(`dist/projetos/${p.slug}`, { recursive: true });
  writeFileSync(`dist/projetos/${p.slug}/index.html`, withUrl(page, `/projetos/${p.slug}`));
}
console.log(`Páginas geradas: ${projects.length + 1}${base ? '' : ' (defina SITE_URL para completar o Open Graph)'}`);
