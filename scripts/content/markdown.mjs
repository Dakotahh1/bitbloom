// Markdown -> HTML for lessons and statements, rendered at build time.
// - Code blocks are highlighted with the same Lezer parsers the editor uses.
// - ```c run / ```python run / ```java run blocks become runnable snippets (hydrated in the app).
// - ```quiz blocks become quick check questions.
// - ```pip blocks become the ideas Pip stops at while you read.
// - ```uml blocks become class and object diagrams (see uml.mjs).
// - GitHub style alerts (> [!TIP]) become callouts.
import { Marked } from 'marked';
import * as yaml from 'js-yaml';
import { highlightCode, classHighlighter } from '@lezer/highlight';
import { parser as cppParser } from '@lezer/cpp';
import { parser as javaParser } from '@lezer/java';
import { parser as pythonParser } from '@lezer/python';
import { renderUml } from './uml.mjs';

const PARSERS = { c: cppParser, cpp: cppParser, python: pythonParser, py: pythonParser, java: javaParser };

export function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function highlight(code, lang) {
  const parser = PARSERS[lang];
  if (!parser) return escapeHtml(code);
  let out = '';
  highlightCode(
    code,
    parser.parse(code),
    classHighlighter,
    (text, classes) => {
      out += classes ? `<span class="${classes}">${escapeHtml(text)}</span>` : escapeHtml(text);
    },
    () => {
      out += '\n';
    },
  );
  return out;
}

const ALERTS = {
  NOTE: { cls: 'note', title: 'Nota' },
  TIP: { cls: 'tip', title: 'Consejo' },
  IMPORTANT: { cls: 'important', title: 'Importante' },
  WARNING: { cls: 'warning', title: 'Cuidado' },
  CAUTION: { cls: 'caution', title: 'Error común' },
};

/** Turns GitHub style alerts (> [!TIP]) into <aside> blocks whose body is still Markdown. */
function preprocessAlerts(md) {
  const lines = md.split('\n');
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/);
    if (!m) {
      out.push(lines[i]);
      continue;
    }
    const alert = ALERTS[m[1]];
    const body = m[2] ? [m[2]] : [];
    while (i + 1 < lines.length && /^>/.test(lines[i + 1])) body.push(lines[++i].replace(/^>\s?/, ''));
    out.push(`<aside class="callout ${alert.cls}">`, `<p class="callout-title">${alert.title}</p>`, '', ...body, '', '</aside>', '');
  }
  return out.join('\n');
}

function slug(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/<[^>]+>|&(?:[a-z]+|#\d+);/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function createRenderer() {
  const marked = new Marked({ gfm: true, breaks: false });

  marked.use({
    renderer: {
      // The content has no HTML of its own. A tag in the text is code without backticks, like the
      // type in ArrayList<Object>, and a browser would swallow it. Only the callouts pass.
      html({ text, block }) {
        return block && /^<\/?aside\b/.test(text) ? text : escapeHtml(text);
      },

      code({ text, lang }) {
        const info = (lang || '').trim().split(/\s+/);
        // Without a language it is not code: the input of a case, a file or a formula.
        const language = info[0] || 'text';
        const flags = new Set(info.slice(1));

        if (language === 'quiz') {
          let data;
          try {
            data = yaml.load(text);
          } catch (e) {
            throw new Error(`quiz YAML inválido: ${e.message}`, { cause: e });
          }
          return `<div class="quiz" data-quiz="${escapeHtml(JSON.stringify(data))}"></div>\n`;
        }

        if (language === 'pip') {
          let data;
          try {
            data = yaml.load(text);
          } catch (e) {
            throw new Error(`pip YAML inválido: ${e.message}`, { cause: e });
          }
          const moment = { ...data, idea: marked.parseInline(String(data?.idea ?? '')) };
          return `<div class="pip-moment" data-moment="${escapeHtml(JSON.stringify(moment))}"></div>\n`;
        }

        if (language === 'uml') return renderUml(text);

        if (language === 'output' || language === 'text' || language === 'console') {
          const label = language === 'output' ? 'Salida' : language === 'console' ? 'Consola' : '';
          return `<div class="code-block plain ${language}">${label ? `<span class="code-lang">${label}</span>` : ''}<pre><code>${escapeHtml(text)}</code></pre></div>\n`;
        }

        // A data file of the lesson (```csv file=ventas.csv): shown as is, and every runnable
        // snippet of the lesson finds it in its folder.
        const file = [...flags].find((f) => f.startsWith('file='))?.slice(5);
        if (file) {
          if (!/^[\w.-]+$/.test(file)) throw new Error(`nombre de archivo inválido: ${file}`);
          return `<div class="code-block data-file" data-file="${escapeHtml(file)}" data-content="${escapeHtml(text)}"><span class="code-lang">${escapeHtml(file)}</span><pre><code>${escapeHtml(text)}</code></pre></div>\n`;
        }

        if (flags.has('run')) {
          return `<div class="runnable" data-lang="${escapeHtml(language)}" data-code="${escapeHtml(text)}"><pre><code>${highlight(text, language)}</code></pre></div>\n`;
        }

        const name =
          language === 'c'
            ? 'C'
            : language === 'python' || language === 'py'
              ? 'Python'
              : language === 'java'
                ? 'Java'
                : language;
        return `<div class="code-block"><span class="code-lang">${escapeHtml(name)}</span><pre><code>${highlight(text, language)}</code></pre></div>\n`;
      },

      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        const id = slug(text);
        return `<h${depth} id="${id}">${text}</h${depth}>\n`;
      },

      table(token) {
        let header = '';
        for (const cell of token.header) header += `<th>${this.parser.parseInline(cell.tokens)}</th>`;
        let body = '';
        for (const row of token.rows) {
          body += '<tr>';
          for (const cell of row) body += `<td>${this.parser.parseInline(cell.tokens)}</td>`;
          body += '</tr>';
        }
        return `<div class="table-wrap"><table><thead><tr>${header}</tr></thead><tbody>${body}</tbody></table></div>\n`;
      },
    },
  });

  return {
    render(md) {
      return marked.parse(preprocessAlerts(md));
    },
    /** One sentence, without the paragraph around it. */
    inline(md) {
      return marked.parseInline(md);
    },
  };
}

/** Very small HTML to text conversion for search indexes. */
export function toText(html) {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}
