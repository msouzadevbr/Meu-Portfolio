import type { Milestone } from './types';

export const nextStep = {
  label: 'Próximo passo:',
  lines: ['meu primeiro', 'estágio.'],
  text: 'Quero crescer dentro de uma equipe, contribuir com o que já sei construir e aprender com projetos reais.',
};

/** Datas só entram quando confirmadas. As atuais vêm do histórico dos repositórios. */
export const timeline: Milestone[] = [
  { id: 'formacao', title: 'Técnico em Desenvolvimento de Sistemas', label: 'Formação',
    description: 'Estudo na EEEP Comendador Miguel Gurgel. O curso é a base de tudo o que vem depois: lógica, redes, banco de dados e desenvolvimento, sempre com prática.',
    techs: ['java', 'python', 'sql'] },
  { id: 'ecotech', title: 'Concepção e evolução da EcoTech Solutions', label: 'Equipe', project: 'ecotech-solutions',
    description: 'Uma iniciativa de tecnologia sustentável, com um sistema que ajuda a cuidar da horta de casa sem desperdiçar água.',
    participation: 'Sugeri melhorias e contribuí com propostas, repassadas à equipe de desenvolvimento.' },
  { id: 'eventos', title: 'Apresentações e eventos de tecnologia', label: 'Eventos', project: 'ecotech-solutions',
    description: 'Além de contribuir com ideias, ajudei a levar a EcoTech Solutions ao público.',
    participation: 'Representei o projeto e apresentei a solução.' },
  { id: 'hackathon', title: 'lugar no Hackathon da EEEP Comendador Miguel Gurgel', label: 'Conquista coletiva', highlight: true, project: 'ecotech-solutions',
    description: 'A equipe da EcoTech Solutions ficou em primeiro lugar.',
    participation: 'Atuei na representação do projeto. O prêmio é de toda a equipe.' },
  { id: 'primeiros-projetos', title: 'Aplicações com diferentes tecnologias', label: 'No GitHub', period: 'abr. a set. 2026',
    description: 'Telas de login, uma calculadora com servidor em Python, modelagem em MySQL, exercícios em Java e uma ferramenta de diagnóstico de rede.',
    techs: ['html', 'css', 'javascript', 'python', 'java', 'sql'] },
  { id: 'dashboards', title: 'Dashboards e sistemas administrativos', label: 'No GitHub', period: 'set. 2026', project: 'revigorar',
    description: 'O Revigorar, relacionado à Magistral Pharma, me colocou diante de sistemas com muitos módulos, cadastros, tabelas e gráficos.',
    learned: 'Organizar muita informação para quem precisa dela o dia inteiro.', techs: ['react', 'javascript', 'css'] },
  { id: 'telaplay', title: 'TelaPlay+', label: 'Em desenvolvimento', period: 'dez. 2026', project: 'telaplay',
    description: 'Minha plataforma de streaming, idealizada e desenvolvida individualmente. A etapa atual é concluir o Back-End e o banco de dados.',
    participation: 'Ideia, interface, API e banco de dados.',
    learned: 'Fazer interface, servidor e banco funcionarem como um sistema só.', techs: ['react', 'nodejs', 'express', 'sqlite'] },
];
