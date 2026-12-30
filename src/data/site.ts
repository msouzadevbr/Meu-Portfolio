export const site = {
  name: 'Marcos Souza',
  role: 'Front-End Developer',
  title: 'Marcos Souza | Front-End Developer',
  description:
    'Portfólio de Marcos Souza, desenvolvedor Front-End e estudante do técnico em Desenvolvimento de Sistemas na EEEP Comendador Miguel Gurgel.',
  tagline: 'Desenvolvo interfaces web e procuro entender o sistema inteiro que funciona por trás delas.',
  course: 'Técnico em Desenvolvimento de Sistemas',
  school: 'EEEP Comendador Miguel Gurgel',
  linkedin: 'https://www.linkedin.com/in/msouzadevbr/',
};

export interface Contact { id: string; name: string; value: string; url: string }

/** Para incluir outro canal, adicione um item. Ex.: { id: 'email', name: 'E-mail', value: 'voce@exemplo.com', url: 'mailto:voce@exemplo.com' } */
export const contacts: Contact[] = [
  { id: 'linkedin', name: 'LinkedIn', value: 'msouzadevbr', url: site.linkedin },
  { id: 'github', name: 'GitHub', value: 'msouzadevbr', url: 'https://github.com/msouzadevbr' },
  { id: 'whatsapp', name: 'WhatsApp', value: '(85) 98407-8045', url: 'https://wa.me/5585984078045' },
  { id: 'instagram', name: 'Instagram', value: 'msouzadev.br', url: 'https://www.instagram.com/msouzadev.br/' },
];

export const about = {
  heading: ['Eu começo pela tela,', 'mas não paro nela.'],
  layers: [
    { name: 'Interface', text: 'O que a pessoa vê e usa' },
    { name: 'API', text: 'Recebe, valida e responde' },
    { name: 'Banco de dados', text: 'Onde tudo fica guardado' },
  ],
  lead: 'Sou o Marcos, estudante do técnico em Desenvolvimento de Sistemas na EEEP Comendador Miguel Gurgel. Boa parte do que faço é interface: dashboards, sistemas administrativos e projetos que nasceram de ideias minhas.',
  paragraphs: [
    'Com o tempo, a pergunta deixou de ser só “como isso deve aparecer?”. Passei a querer saber para onde o dado vai depois do clique, como a API responde e onde tudo fica guardado. O TelaPlay+ é onde mais exercito isso hoje.',
    'Também aprendi a construir em equipe. Na EcoTech Solutions, contribuí com ideias e melhorias e ajudei a apresentar a solução em eventos. Quero continuar evoluindo no desenvolvimento de software e criar soluções que as pessoas usem de verdade.',
  ],
  facts: [
    { term: 'Formação', text: 'Técnico em Desenvolvimento de Sistemas' },
    { term: 'Escola', text: 'EEEP Comendador Miguel Gurgel' },
    { term: 'Interesses', text: 'Interfaces, desenvolvimento de software e inovação' },
    { term: 'Agora', text: 'Back-End e banco de dados do TelaPlay+' },
  ],
};

export const sections = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre mim' },
  { id: 'trajetoria', label: 'Trajetória' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'tecnologias', label: 'Tecnologias' },
  { id: 'certificados', label: 'Certificados' },
  { id: 'contato', label: 'Contato' },
];
