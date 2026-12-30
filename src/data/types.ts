export type ProjectSlug = 'ecotech-solutions' | 'telaplay' | 'revigorar';

/** Uma captura real e o wireframe extraído da mesma tela, ambos em public/telas. */
export interface Shot {
  id: string;
  alt: string;
  label: string;
  /** Capturas de celular usam 390x844; as de desktop, 1200x760. */
  device: 'desktop' | 'mobile';
}

export interface Project {
  slug: ProjectSlug;
  name: string;
  /** Empresa relacionada ao projeto, mostrada junto do nome. */
  partner?: string;
  kind: string;
  status: string;
  period?: string;
  /** Uma frase, usada na página inicial e na descrição para buscadores. */
  summary: string;
  purpose: string[];
  participation: string[];
  highlight?: string;
  features: { title: string; text: string }[];
  flow?: { title: string; text: string }[];
  challenges?: { title: string; text: string }[];
  evolution?: { title: string; text: string }[];
  related?: { title: string; text: string };
  shots: Shot[];
  shotsNote?: string;
  /** Contexto exibido junto das tecnologias, ex.: projeto feito em equipe. */
  techNote?: string;
  /** Bibliotecas presentes no código do projeto. Não são apresentadas como domínio técnico. */
  libraries?: string[];
  links: { label: string; url: string; kind: 'code' | 'site' | 'instagram' }[];
}

export interface Repo {
  id: string;
  name: string;
  description: string;
  period: string;
  url: string;
}

export interface Tech {
  id: string;
  name: string;
  /** Cor da marca, clareada quando preciso para o fundo escuro. */
  color: string;
  /** Onde foi usada: slug de um projeto ou id de um repositório. */
  uses: string[];
}

export interface Milestone {
  id: string;
  title: string;
  label: string;
  period?: string;
  description: string;
  participation?: string;
  learned?: string;
  techs?: string[];
  project?: ProjectSlug;
  highlight?: boolean;
  /** Foto real em public/trajetoria, ex.: { src: 'hackathon.webp', alt: '...' } */
  photo?: { src: string; alt: string };
}

export interface Certificate {
  id: string;
  name: string;
  institution: string;
  /** AAAA-MM-DD, usada para ordenar do mais recente ao mais antigo. */
  date: string;
  /** Como a data aparece no site. */
  period: string;
  hours?: number;
  category: string;
  /** Nome do arquivo em public/certificados, sem extensão. */
  image: string;
  /** PDF opcional na mesma pasta, com extensão. */
  pdf?: string;
}
