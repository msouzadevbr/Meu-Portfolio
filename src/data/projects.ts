import type { Project, Repo } from './types';

export const projects: Project[] = [
  {
    slug: 'ecotech-solutions',
    name: 'EcoTech Solutions',
    kind: 'Projeto de equipe',
    status: 'Iniciativa coletiva',
    summary: 'Irrigação inteligente para hortas domésticas, com sensores no solo e um painel online para acompanhar e controlar tudo.',
    purpose: [
      'A EcoTech Solutions é uma iniciativa voltada a soluções tecnológicas sustentáveis. Um dos seus projetos é o ECOTECH, um sistema inteligente de irrigação para hortas domésticas.',
      'A ideia é regar só quando o solo precisa. Sensores medem a umidade, um ESP32 lê esses dados e uma plataforma online permite monitorar e controlar a irrigação. O objetivo é reduzir o desperdício de água e facilitar o cuidado com a horta.',
    ],
    participation: [
      'Participei da concepção: sugeri melhorias e contribuí com propostas, repassadas à equipe responsável pelo desenvolvimento.',
      'Também representei e apresentei a EcoTech Solutions em eventos e apresentações.',
    ],
    highlight: 'A equipe conquistou o 1º lugar no Hackathon da EEEP Comendador Miguel Gurgel. É um resultado coletivo, e fiz parte dele representando o projeto.',
    features: [
      { title: 'Três níveis de painel', text: 'Básico, intermediário e avançado, escolhidos no cadastro conforme a familiaridade de cada pessoa com tecnologia.' },
      { title: 'Irrigação automática ou manual', text: 'O usuário define os limites de umidade de cada planta e pode assumir o controle quando quiser.' },
      { title: 'Alertas que dizem o que fazer', text: 'O painel mostra o que aconteceu, o motivo e a ação recomendada.' },
      { title: 'Relatórios', text: 'Consumo de água, irrigações e umidade por período, com exportação em CSV.' },
    ],
    flow: [
      { title: 'Sensores', text: 'Medem a umidade do solo' },
      { title: 'ESP32', text: 'Lê os sensores e aciona a bomba' },
      { title: 'Plataforma', text: 'Recebe leituras e envia comandos' },
      { title: 'Painel', text: 'Mostra a situação da horta e permite agir' },
    ],
    shots: [
      { id: 'eco-visao', label: 'Visão geral', device: 'desktop', alt: 'Visão geral do painel EcoTech, com índice de saúde da horta, umidade, temperatura e sensores' },
      { id: 'eco-visao-m', label: 'No celular', device: 'mobile', alt: 'Visão geral do painel EcoTech no celular' },
      { id: 'eco-dashboard', label: 'Dashboard', device: 'desktop', alt: 'Dashboard EcoTech com métricas e gráfico de umidade ao longo do tempo' },
      { id: 'eco-relatorios', label: 'Relatórios', device: 'desktop', alt: 'Tela de relatórios EcoTech com gráfico de consumo de água' },
      { id: 'eco-monitor-m', label: 'Controle por planta', device: 'mobile', alt: 'Monitor de uma planta no celular, com controles de irrigação' },
    ],
    shotsNote: 'Telas do painel web da equipe, com dados simulados.',
    techNote: 'Tecnologias do painel web, desenvolvido pela equipe. O sistema também usa ESP32 e sensores de umidade do solo.',
    libraries: ['React Router', 'Recharts', 'Vitest'],
    links: [
      { label: 'Site', url: 'https://ecotech-template-urim.vercel.app/', kind: 'site' },
      { label: 'Repositório Front-End', url: 'https://github.com/Marcos023-Mv/ecotech-sistema-front', kind: 'code' },
      { label: 'Instagram', url: 'https://www.instagram.com/ecotech_solutions_br', kind: 'instagram' },
    ],
  },
  {
    slug: 'telaplay',
    name: 'TelaPlay+',
    kind: 'Projeto individual',
    status: 'Em desenvolvimento',
    period: 'dez. 2026',
    summary: 'Plataforma de streaming que idealizei e desenvolvo sozinho, da interface ao banco de dados.',
    purpose: [
      'O TelaPlay+ é uma plataforma de streaming pensada para quem quer entrar, encontrar e assistir sem se perder. Canais, filmes e séries ficam em um catálogo só, com busca, perfis e continuação de onde a pessoa parou.',
      'O projeto ainda não está concluído. Hoje trabalho na finalização do Back-End e do banco de dados.',
    ],
    participation: ['A ideia e o desenvolvimento são individuais: interface, API e modelagem do banco de dados.'],
    features: [
      { title: 'Perfis com classificação indicativa', text: 'Cada conta tem vários perfis. O infantil só mostra o que é adequado à idade.' },
      { title: 'Busca e Minha Lista', text: 'Busca com sugestões e uma lista de títulos salvos para cada perfil.' },
      { title: 'Continuar assistindo', text: 'O progresso é guardado, e o vídeo volta do ponto em que parou.' },
      { title: 'Player próprio', text: 'Atalhos de teclado, velocidade, tela cheia e nova tentativa automática quando a transmissão cai.' },
      { title: 'Administração', text: 'Área separada para configurar o catálogo, acompanhar importações e gerenciar contas.' },
      { title: 'Duas experiências', text: 'Menu lateral na TV e no desktop; barra inferior e gestos no celular.' },
    ],
    flow: [
      { title: 'React', text: 'Páginas e estado da conta, do perfil e da lista' },
      { title: 'API Express', text: 'Rotas, validação, regras e permissões' },
      { title: 'Repositórios', text: 'Único lugar do código que escreve SQL' },
      { title: 'SQLite', text: 'Contas, perfis, catálogo e progresso' },
    ],
    challenges: [
      { title: 'Atualizar o catálogo sem apagar o que é do usuário', text: 'Só o que mudou é regravado. Se um título sai do catálogo e depois volta, a Minha Lista e o progresso voltam com ele.' },
      { title: 'Transformar arquivos soltos em séries', text: 'Os episódios são agrupados pelo nome, reconhecendo formatos como “S01E02” e “Temporada 1 Episódio 2”. O que a lista não informa fica vazio, em vez de ser adivinhado.' },
      { title: 'Buscar endereços externos com segurança', text: 'O servidor recusa endereços internos e privados, limita tempo e tamanho e nunca mostra o link completo da fonte na tela.' },
      { title: 'Tocar formatos diferentes no navegador', text: 'O player identifica se o vídeo é HLS, MPEG-TS ou arquivo comum e carrega apenas a biblioteca necessária.' },
    ],
    evolution: [
      { title: 'Interface primeiro', text: 'A primeira fase foi só Front-End, com os dados guardados no navegador e a camada de serviços pronta para ser trocada.' },
      { title: 'API e banco de dados', text: 'Depois vieram a API em Express, o SQLite e a autenticação no servidor.' },
      { title: 'Agora', text: 'Conclusão do Back-End e do banco. O código do servidor já tem testes automatizados.' },
    ],
    shots: [
      { id: 'tela-home', label: 'Início', device: 'desktop', alt: 'Página inicial do TelaPlay+ com destaque e fileira de filmes' },
      { id: 'tela-home-m', label: 'Início no celular', device: 'mobile', alt: 'Página inicial do TelaPlay+ no celular, com barra de navegação inferior' },
      { id: 'tela-titulo-m', label: 'Detalhes', device: 'mobile', alt: 'Tela de detalhes de um filme no TelaPlay+' },
      { id: 'tela-categorias-m', label: 'Categorias', device: 'mobile', alt: 'Grade de categorias do TelaPlay+ no celular' },
      { id: 'tela-perfis', label: 'Perfis', device: 'desktop', alt: 'Escolha de perfil do TelaPlay+, com um perfil infantil' },
    ],
    shotsNote: 'Telas com o catálogo de demonstração, formado por filmes abertos. As capas não carregam nesse catálogo.',
    libraries: ['React Router', 'better-sqlite3', 'Zod', 'Helmet', 'hls.js', 'mpegts.js'],
    links: [
      { label: 'Aplicação', url: 'https://tela-play.vercel.app/', kind: 'site' },
      { label: 'Repositório', url: 'https://github.com/msouzadevbr/Tela-Play', kind: 'code' },
    ],
  },
  {
    slug: 'revigorar',
    name: 'Revigorar',
    partner: 'Magistral Pharma',
    kind: 'Sistema interno',
    status: 'Front-End',
    period: 'set. 2026',
    summary: 'Sistema interno para profissionais de saúde organizarem pacientes, avaliações, prescrições e agenda.',
    purpose: [
      'O Revigorar é um sistema de uso interno para equipes que acompanham pacientes com feridas e estomias. Ele reúne em um só lugar o que a equipe precisa consultar e registrar durante o dia.',
      'O paciente não acessa o sistema. Toda a interface foi pensada para o profissional, que precisa achar a informação rápido e registrar sem perder o contexto.',
    ],
    participation: [
      'Foi uma experiência prática com desenvolvimento de sistemas e interfaces administrativas: muitas telas, formulários longos e dados que precisam continuar fáceis de ler.',
    ],
    features: [
      { title: 'Dashboard', text: 'Indicadores do dia, evolução dos atendimentos e distribuição por tipo.' },
      { title: 'Pacientes', text: 'Listagem com busca e filtros, cadastro e um perfil com histórico, avaliações e documentos.' },
      { title: 'Avaliações', text: 'Formulário clínico dividido em cinco etapas, para não virar uma página interminável.' },
      { title: 'Prescrições', text: 'Por paciente ou em um quadro geral, organizado por situação.' },
      { title: 'Agenda', text: 'Agendamentos separados por dia da semana.' },
      { title: 'Relatórios', text: 'Gráficos de acompanhamento e exportação dos dados em arquivo.' },
    ],
    flow: [
      { title: 'Páginas', text: 'Uma pasta por tela do sistema' },
      { title: 'Componentes', text: 'Tabelas, gráficos, abas e avisos reutilizados' },
      { title: 'Serviços', text: 'Uma função por operação, separadas por área' },
      { title: 'API ou dados de exemplo', text: 'A origem muda por configuração, sem mexer nas telas' },
    ],
    related: {
      title: 'Magistral Pharma',
      text: 'O Revigorar está relacionado à Magistral Pharma. Nessa experiência, trabalhei com dashboards e interfaces administrativas em módulos como estes.',
    },
    challenges: [
      { title: 'Interface pronta antes do servidor', text: 'Sem uma API configurada, os serviços devolvem dados de exemplo. Assim todas as telas podem ser usadas e revisadas antes da integração.' },
      { title: 'Gráficos sem biblioteca', text: 'Os gráficos de linha e de rosca foram feitos com SVG e CSS, sem adicionar uma dependência só para isso.' },
    ],
    shots: [
      { id: 'revigorar-dashboard', label: 'Dashboard', device: 'desktop', alt: 'Dashboard do Revigorar com indicadores, gráfico de atendimentos e próximos atendimentos' },
      { id: 'revigorar-pacientes', label: 'Pacientes', device: 'desktop', alt: 'Lista de pacientes do Revigorar com busca e filtros' },
      { id: 'revigorar-avaliacao', label: 'Avaliação', device: 'desktop', alt: 'Formulário de avaliação do Revigorar dividido em etapas' },
      { id: 'revigorar-prescricoes', label: 'Prescrições', device: 'desktop', alt: 'Quadro de prescrições do Revigorar organizado em colunas' },
      { id: 'revigorar-relatorios', label: 'Relatórios', device: 'desktop', alt: 'Relatórios do Revigorar com gráficos de linha e de rosca' },
      { id: 'revigorar-dashboard-m', label: 'No celular', device: 'mobile', alt: 'Dashboard do Revigorar no celular' },
    ],
    shotsNote: 'Pacientes, profissionais e números são fictícios, vindos dos dados de exemplo do projeto.',
    libraries: ['React Router', 'Lucide', 'jsPDF'],
    links: [{ label: 'Repositório', url: 'https://github.com/msouzadevbr/revigorar-sistema-front', kind: 'code' }],
  },
];

export const repos: Repo[] = [
  { id: 'sistema-farmacia', name: 'Sistema Farmácia', description: 'Gestão de farmácia de manipulação, com vendas, estoque, financeiro e acesso por cargo.', period: 'set. 2026', url: 'https://github.com/msouzadevbr/Sistema-Farmacia' },
  { id: 'redes-computadores', name: 'Diagnóstico de Rede', description: 'Testa a conexão, troca mensagens por TCP e UDP e gera relatório em PDF.', period: 'set. 2026', url: 'https://github.com/msouzadevbr/redes_computadores' },
  { id: 'java-programming-list', name: 'Lista de exercícios em Java', description: '40 exercícios de lógica: condicionais, repetição e controle de fluxo.', period: 'set. 2026', url: 'https://github.com/msouzadevbr/java-programming-list' },
  { id: 'calculadora-web', name: 'Calculadora Web', description: 'Calculadora com interface em JavaScript e cálculo em um servidor Python.', period: 'mai. 2026', url: 'https://github.com/msouzadevbr/Calculadora-Web' },
  { id: 'javascript', name: 'Fundamentos de JavaScript', description: 'Atividades sobre funções, condicionais, repetição e eventos.', period: 'mai. 2026', url: 'https://github.com/msouzadevbr/JavaScript' },
  { id: 'listas-python', name: 'Listas em Python', description: 'Quatro listas de exercícios feitas em sala de aula.', period: 'mai. 2026', url: 'https://github.com/msouzadevbr/Listas-Python' },
  { id: 'clinica-veterinaria', name: 'Clínica Veterinária', description: 'Atividade de modelagem de banco de dados em MySQL.', period: 'abr. 2026', url: 'https://github.com/msouzadevbr/Clinica-Veterin-ria-MySQL' },
  { id: 'festa-pronta', name: 'Festa Pronta e Logística', description: 'Atividade de banco de dados em MySQL.', period: 'abr. 2026', url: 'https://github.com/msouzadevbr/-Sistema-Festa-pronta-e-Logistica.MySQL' },
  { id: 'login-almoxarifado', name: 'Login de Almoxarifado', description: 'Telas de acesso e de criação de conta em HTML, CSS e JavaScript.', period: 'abr. 2026', url: 'https://github.com/msouzadevbr/Login_Almoxarifado' },
];

export const projectBySlug = (slug?: string) => projects.find((p) => p.slug === slug);
