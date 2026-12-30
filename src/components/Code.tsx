const token = /(\/\/.*|#.*|"""[\s\S]*?"""|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)|\b(const|let|function|return|if|else|while|for|def|try|except|in|int|float|long|str|True|False|true|false|null|export|abs|len|sum|CREATE|TABLE|PRIMARY|KEY|NOT|NULL|UNIQUE|uuid|varchar|date|time|datetime)\b|\b(\d+(?:\.\d+)?)\b/g;

/** Realce de sintaxe mínimo, suficiente para os trechos de snippets.ts. */
function paint(line: string) {
  const out = [];
  let last = 0;
  for (const m of line.matchAll(token)) {
    out.push(line.slice(last, m.index));
    const cls = m[1] ? (/^(\/\/|#)/.test(m[1]) ? 'c' : 's') : m[2] ? 'k' : 'n';
    out.push(<i key={m.index} className={`not-italic ${cls}`}>{m[0]}</i>);
    last = m.index + m[0].length;
  }
  return [...out, line.slice(last)];
}

export const Code = ({ code }: { code: string }) => (
  <pre className="overflow-x-auto py-5 pr-5" tabIndex={0} aria-label="Trecho de código"><code className="code relative block w-max min-w-full">{code.split('\n').map((l, i) => <span key={i}>{paint(l)}</span>)}</code></pre>
);
