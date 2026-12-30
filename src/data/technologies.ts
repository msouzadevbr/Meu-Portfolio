import type { Tech } from './types';

/**
 * Fonte única da relação entre tecnologias e projetos.
 * `uses` traz o slug de um projeto ou o id de um repositório, ambos em projects.ts.
 */
export const technologies: Tech[] = [
  { id: 'html', name: 'HTML', color: '#ff6a3d', uses: ['login-almoxarifado', 'calculadora-web'] },
  { id: 'css', name: 'CSS', color: '#3ea6ff', uses: ['telaplay', 'revigorar', 'ecotech-solutions', 'sistema-farmacia', 'login-almoxarifado'] },
  { id: 'javascript', name: 'JavaScript', color: '#f7df1e', uses: ['telaplay', 'revigorar', 'sistema-farmacia', 'calculadora-web', 'javascript'] },
  { id: 'typescript', name: 'TypeScript', color: '#5aa5f5', uses: ['ecotech-solutions'] },
  { id: 'python', name: 'Python', color: '#ffd445', uses: ['redes-computadores', 'calculadora-web', 'listas-python'] },
  { id: 'java', name: 'Java', color: '#ff8a2b', uses: ['java-programming-list'] },
  { id: 'react', name: 'React', color: '#61dafb', uses: ['telaplay', 'revigorar', 'ecotech-solutions', 'sistema-farmacia'] },
  { id: 'nodejs', name: 'Node.js', color: '#7bd062', uses: ['telaplay', 'sistema-farmacia'] },
  { id: 'express', name: 'Express', color: '#ffffff', uses: ['telaplay', 'sistema-farmacia'] },
  { id: 'sqlite', name: 'SQLite', color: '#58b4f5', uses: ['telaplay', 'sistema-farmacia'] },
  { id: 'sql', name: 'SQL', color: '#3fd0d6', uses: ['telaplay', 'clinica-veterinaria', 'festa-pronta'] },
  { id: 'git', name: 'Git', color: '#ff6b4a', uses: ['telaplay', 'revigorar', 'ecotech-solutions'] },
  { id: 'github', name: 'GitHub', color: '#ffffff', uses: ['telaplay', 'revigorar', 'ecotech-solutions'] },
  { id: 'vscode', name: 'VS Code', color: '#35a7f2', uses: ['javascript'] },
  { id: 'vite', name: 'Vite', color: '#a58bff', uses: ['telaplay', 'revigorar', 'ecotech-solutions', 'sistema-farmacia'] },
  { id: 'vercel', name: 'Vercel', color: '#ffffff', uses: ['telaplay', 'ecotech-solutions'] },
];

export const techsOf = (ref: string) => technologies.filter((t) => t.uses.includes(ref));
export const techById = (id?: string | null) => technologies.find((t) => t.id === id);
