import type { Certificate } from './types';

/**
 * Um item por certificado. Os arquivos ficam em public/certificados:
 * "nome.webp" é a imagem ampliada e "nome-mini.webp", a miniatura (900 px de largura).
 * Antes de adicionar, cubra dados pessoais, como o CPF.
 */
export const certificates: Certificate[] = [
  {
    id: 'monitoria-suporte',
    name: 'Monitoria em Suporte Técnico e Manutenção de Computadores',
    institution: 'EEEP Comendador Miguel Gurgel',
    date: '2026-12-23',
    period: 'agosto a dezembro de 2026',
    hours: 80,
    category: 'Monitoria',
    image: 'monitoria-suporte-tecnico',
  },
  {
    id: 'hackathon-sts',
    name: 'Hackathon no Siará Tech Summit 2026',
    institution: 'Sebrae/CE',
    date: '2026-10-09',
    period: '7 a 9 de outubro de 2026',
    category: 'Hackathon',
    image: 'hackathon-siara-tech-summit',
  },
  {
    id: 'siara-tech-summit',
    name: 'Siará Tech Summit 2026',
    institution: 'Sebrae',
    date: '2026-10-09',
    period: '7 a 9 de outubro de 2026',
    hours: 16,
    category: 'Eventos',
    image: 'siara-tech-summit',
  },
  {
    id: 'feira-do-conhecimento',
    name: 'Feira do Conhecimento, 9ª edição',
    institution: 'Secitece, Governo do Ceará',
    date: '2025-11-08',
    period: '6 a 8 de novembro de 2025',
    hours: 21,
    category: 'Eventos',
    image: 'feira-do-conhecimento',
  },
  {
    id: 'oficina-sensores',
    name: 'Oficina da Tecnologia dos Sensores e sua Aplicação no Cotidiano',
    institution: 'Sysinotva, Universidade Ateneu',
    date: '2025-05-18',
    period: '18 de maio de 2025',
    category: 'Oficina',
    image: 'oficina-sensores',
  },
];
