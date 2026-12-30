/** Trechos copiados sem alteração dos repositórios públicos. A chave é o id em projects.ts. */
export interface Snippet { tech: string; file: string; code: string }

export const snippets: Record<string, Snippet> = {
  'sistema-farmacia': {
    tech: 'javascript',
    file: "roles.js",
    code: "// '*' = acesso a todos os recursos.\nexport const PERMISSOES = {\n  Administrador: \"*\",\n  // Gerente vê e mexe em tudo do operacional, mas não gerencia usuários\n  // (isso fica restrito ao Administrador — ver rota /api/usuarios).\n  Gerente: \"*\",\n  \"Farmacêutico(a)\": [\n    \"clientes\",\n    \"prescritores\",\n    \"orcamentos\",\n    \"formulas\",\n    \"biblioteca\",\n    \"producoes\",\n    \"produtos-prontos\",",
  },
  'redes-computadores': {
    tech: 'python',
    file: "diagnostico_rede.py",
    code: "    def jitter(self) -> float:\n        if len(self.samples) < 2:\n            return 0.0\n\n        differences = [\n            abs(current - previous)\n            for previous, current in zip(\n                self.samples,\n                self.samples[1:]\n            )\n        ]\n\n        return statistics.mean(differences)",
  },
  'java-programming-list': {
    tech: 'java',
    file: "Ex020.java",
    code: "while (n != 1) {\n    if (n % 2 == 0) {\n        n = n / 2;\n    } else {\n        n = n * 3 + 1;\n    }\n    System.out.print(\" -> \" + n);\n    p++;\n}\n\nSystem.out.println();\nSystem.out.println(\"passos: \" + p);",
  },
  'calculadora-web': {
    tech: 'javascript',
    file: "calculadora.js",
    code: "function digito(d) {\n  const atual = visor.textContent;\n\n  if (!digitando) {\n    mostrar(d === \".\" ? \"0.\" : d);\n    digitando = true;\n    return;\n  }\n\n  if (d === \".\" && atual.includes(\".\")) return;\n  mostrar(atual === \"0\" && d !== \".\" ? d : atual + d);\n}",
  },
  'javascript': {
    tech: 'javascript',
    file: "eventoMouse.js",
    code: "// EVENTO 2: mousemove (Dispara continuamente ao mover o ponteiro interno)\nzona.addEventListener(\"mousemove\", (e) => {\n    // e.offsetX e e.offsetY capturam as coordenadas internas do elemento\n    coordenadas.innerText = `X: ${e.offsetX}px | Y: ${e.offsetY}px`;\n    piscarIndicador(\"ind-mousemove\", \"ativa-verde\");\n});",
  },
  'listas-python': {
    tech: 'python',
    file: "atividade.py",
    code: "def ler_int(mensagem: str) -> int:\n    while True:\n        try:\n            return int(input(mensagem))\n        except ValueError:\n            print(\"  Entrada invalida. Digite um numero inteiro.\")",
  },
  'clinica-veterinaria': {
    tech: 'sql',
    file: "Clinica Veterinaria.sql",
    code: "CREATE TABLE `consulta` (\n  `id` uuid PRIMARY KEY,\n  `id_vet` uuid NOT NULL,\n  `id_animal` uuid NOT NULL,\n  `data` date NOT NULL,\n  `hora` time UNIQUE NOT NULL,\n  `sintomas_obs` varchar(255) NOT NULL,\n  `diagnosticos` varchar(255) NOT NULL\n);",
  },
  'festa-pronta': {
    tech: 'sql',
    file: "Sistema Festa pronta e Logistica.sql",
    code: "CREATE TABLE `combo_itens` (\n  `id` uuid PRIMARY KEY,\n  `nome` varchar(255) NOT NULL,\n  `combo_id` uuid NOT NULL,\n  `item_id` uuid NOT NULL,\n  `quantidade` int NOT NULL\n);\n\nCREATE TABLE `estoque_mov` (\n  `id` uuid PRIMARY KEY,\n  `item_id` uuid NOT NULL,\n  `tipo` varchar(255) NOT NULL,\n  `quantidade` int NOT NULL,\n  `data` datetime UNIQUE NOT NULL\n);",
  },
  'login-almoxarifado': {
    tech: 'javascript',
    file: "script.js",
    code: "toggleBtn.addEventListener('click', () => {\n  senhaVisivel       = !senhaVisivel;\n  senhaInput.type    = senhaVisivel ? 'text' : 'password';\n  eyeIcon.innerHTML  = senhaVisivel ? OLHO_FECHADO : OLHO_ABERTO;\n  toggleBtn.title    = senhaVisivel ? 'Ocultar senha' : 'Mostrar senha';\n});",
  },
};
