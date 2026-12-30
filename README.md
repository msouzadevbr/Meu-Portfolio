# Portfólio de Marcos Souza

React, TypeScript, Vite e Tailwind CSS. Animações com Motion e ícones com Lucide.

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # versão final em dist/
npm run preview  # confere a versão final
```

Requer Node.js 20.19 ou mais novo.

## O que editar

| Quero mudar | Arquivo |
|---|---|
| Nome, frase, texto "Sobre mim" e contatos | `src/data/site.ts` |
| Projetos e lista do GitHub | `src/data/projects.ts` |
| Tecnologias, cores e onde foram usadas | `src/data/technologies.ts` |
| Áreas e ordem das tecnologias | `areas`, em `src/sections/Technologies.tsx` |
| Trajetória, datas e fotos | `src/data/timeline.ts` |
| Certificados | `src/data/certificates.ts` |
| Cores e fontes | bloco `@theme` em `src/index.css` |

A relação entre tecnologias e projetos fica só em `technologies.ts`. As páginas dos projetos leem dali.

### Canais de contato

Em `src/data/site.ts`, adicione um item em `contacts`. O arquivo tem um exemplo de e-mail. Eles aparecem na ordem da lista.

### Lista do GitHub

Cada repositório de `repos`, em `projects.ts`, mostra um trecho de código de `src/data/snippets.ts`.

### QR code do contato

O crachá usa `public/qr-whatsapp.svg`. Se o número mudar, troque-o em `src/data/site.ts` e gere outro QR: `npx qrcode -t svg -o public/qr-whatsapp.svg "https://wa.me/55DDDNUMERO"`.

### Certificados

1. Cubra dados pessoais, como o CPF. Coloque em `public/certificados` a imagem (`nome.webp`) e uma miniatura de 900 px (`nome-mini.webp`).
2. Adicione um item em `src/data/certificates.ts`, seguindo o exemplo do arquivo.

Os filtros aparecem a partir de cinco certificados, e a pesquisa, a partir de nove.

### Fotos da trajetória

A foto substitui a ilustração do marco. Coloque o arquivo em `public/trajetoria` e adicione `photo: { src: 'arquivo.webp', alt: 'descrição' }` ao marco.

### Telas dos projetos

Cada tela tem dois arquivos com o mesmo nome em `public/telas`: a captura (`.webp`) e o wireframe (`.svg`). Use 1200x760 para desktop e 390x844 para celular, ou a mesma proporção.

## Publicar

- **Vercel:** importe o repositório. O `vercel.json` já cuida das rotas.
- **Netlify:** comando `npm run build`, pasta `dist`. O `public/_redirects` já cuida das rotas.

Defina a variável `SITE_URL` com o endereço final (ex.: `https://meusite.com`). Ela completa o Open Graph, para a imagem aparecer ao compartilhar o link.

## Estrutura

```
src/
  data/        conteúdo
  sections/    seções da página inicial
  pages/       página inicial, projeto e 404
  components/  peças reutilizadas
  lib/         hooks
scripts/       título e Open Graph de cada projeto, no build
```
