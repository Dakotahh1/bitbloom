// Reads and checks what Pip uses to help: the plan of each exercise, the case it asks to solve by
// hand, the doubts of each topic and the ideas it stops at in a lesson (docs/CONTENT_GUIDE.md).
import * as yaml from 'js-yaml';
import { normalize } from '../../src/lib/runtimes/judge-core.js';
import { buildIndex, search } from '../../src/lib/companion/help/search.js';

/** A case has to fit in Pip's card and be quick to solve on paper. */
const MAX_CASE_LINES = 8;
const MAX_CASE_INPUT = 160;

/** The items of a numbered list. A line that is not numbered continues the one before. */
export function listItems(md, file) {
  const items = [];
  for (const line of md.split('\n')) {
    const m = line.match(/^\d+\.\s+(.*)$/);
    if (m) items.push(m[1].trim());
    else if (line.trim() && items.length) items[items.length - 1] += ` ${line.trim()}`;
    else if (line.trim()) throw new Error(`${file}: <!-- pasos --> debe ser una lista numerada`);
  }
  return items;
}

/** The ```quiz block of an exercise that asks about its statement instead of a case. */
export function quizBlock(md, file) {
  const m = md.match(/```quiz\n([\s\S]*?)```/);
  if (!m) throw new Error(`${file}: <!-- pregunta --> debe tener un bloque quiz`);
  try {
    return yaml.load(m[1]);
  } catch (e) {
    throw new Error(`${file}: quiz YAML inválido: ${e.message}`, { cause: e });
  }
}

/**
 * The visible test Pip asks to solve by hand: a short one, and not the one the statement already
 * solves. `chosen` is the position the exercise asks for, counting from 1.
 */
export function pickCase(statement, tests, chosen) {
  if (chosen !== undefined) return chosen - 1;
  const shown = [...statement.matchAll(/^```(\w*).*\n([\s\S]*?)^```/gm)]
    .filter((m) => ['', 'output', 'text', 'console'].includes(m[1]))
    .map((m) => normalize(m[2]));
  return tests.findIndex((t) => {
    const out = normalize(t.expected ?? '');
    return (
      !t.hidden &&
      !t.files &&
      !t.expectedFiles &&
      !t.figures &&
      out.trim() !== '' &&
      out.split('\n').length <= MAX_CASE_LINES &&
      t.input.length <= MAX_CASE_INPUT &&
      !shown.includes(out)
    );
  });
}

/** What Pip knows about an exercise, or undefined when nothing is written yet. */
export function exerciseHelp(parts, meta, tests, { inline, file }) {
  if (!parts.pasos && !parts.ojo && !parts.pregunta) return undefined;
  const quiz = parts.pregunta ? quizBlock(parts.pregunta, file) : undefined;
  const at = quiz ? -1 : pickCase(parts.statement, tests, meta.case);
  return {
    steps: listItems(parts.pasos, file).map(inline),
    watch: inline(parts.ojo),
    ...(at >= 0 ? { case: at } : {}),
    ...(quiz ? { quiz } : {}),
  };
}

/** The doubts of a topic (dudas.yaml), ready for the app. */
export function topicDoubts(list, { topicId, file, render }) {
  if (!Array.isArray(list)) throw new Error(`${file}: debe ser una lista de dudas`);
  return list.map((d, i) => {
    if (!d?.question || !d.answer || !d.lesson) throw new Error(`${file}: la duda ${i + 1} necesita question, answer y lesson`);
    const [lesson, section] = String(d.lesson).split('#');
    return {
      id: `${topicId}/${i + 1}`,
      topicId,
      question: String(d.question),
      also: (d.also ?? []).map(String),
      html: render(String(d.answer)),
      lessonId: lesson.includes('/') ? lesson : `${topicId}/${lesson}`,
      ...(section ? { section } : {}),
    };
  });
}

// ---------- checks ----------

/** Steps say what to do, not how it is written. */
const CODE = /[;{}]|\b[a-z_]\w*\(|\+\+|--|[=!<>]=|[+\-*/%]=|&&|\|\||\breturn\b|\bint\b|\bfor\b|\bwhile\b|#include/;
const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

export function quizProblems(q, what = 'la pregunta') {
  const out = [];
  if (typeof q?.question !== 'string' || !q.question.trim()) return [`${what} no tiene question`];
  if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 4) return [`${what} necesita entre 2 y 4 opciones`];
  if (new Set(q.options.map(String)).size !== q.options.length) out.push(`${what} repite una opción`);
  if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length)) out.push(`${what} tiene un answer inválido`);
  if (typeof q.explain !== 'string' || !q.explain.trim()) out.push(`${what} no tiene explain`);
  return out;
}

export function exerciseProblems(ex) {
  const h = ex.help;
  if (!h) return ['no tiene ayudas (<!-- pasos --> y <!-- ojo -->)'];
  const out = [];
  if (h.steps.length < 2 || h.steps.length > 6) out.push(`tiene ${h.steps.length} pasos; se esperan entre 2 y 6`);
  h.steps.forEach((s, i) => {
    const text = plain(s);
    if (text.length > 190) out.push(`el paso ${i + 1} es muy largo (${text.length} caracteres)`);
    if (CODE.test(text)) out.push(`el paso ${i + 1} tiene código: ${text}`);
  });
  const watch = plain(h.watch);
  if (!watch) out.push('le falta <!-- ojo -->');
  if (watch.length > 200) out.push(`<!-- ojo --> es muy largo (${watch.length} caracteres)`);
  if (h.quiz) out.push(...quizProblems(h.quiz));
  else if (h.case === undefined) out.push('ninguna prueba visible sirve de caso; elige una con case o escribe <!-- pregunta -->');
  else {
    const t = ex.tests[h.case];
    if (!t || t.hidden) out.push('case no es una prueba visible');
    else if (t.files || t.expectedFiles || t.figures) out.push('el caso usa archivos o gráficos');
    else if (!normalize(t.expected ?? '').trim()) out.push('el caso no muestra nada');
  }
  return out;
}

/** Checks the doubts of a world and that each one finds itself when it is typed. */
export function doubtProblems(doubts, { lessonHtml }) {
  const out = [];
  const index = buildIndex(doubts);
  const seen = new Set();
  for (const d of doubts) {
    const bad = (msg) => out.push(`${d.id} «${d.question}»: ${msg}`);
    if (!/^[^?]*¿.+\?$/.test(d.question)) bad('la duda debe ser una pregunta');
    const key = d.question.toLowerCase();
    if (seen.has(key)) bad('la duda está repetida');
    seen.add(key);
    if (d.also.length < 2) bad('faltan otras formas de preguntarla (also)');
    const html = lessonHtml.get(d.lessonId);
    if (html === undefined) bad(`la lección ${d.lessonId} no existe`);
    else if (d.section && !html.includes(` id="${d.section}"`)) bad(`la lección no tiene la sección ${d.section}`);
    const length = plain(d.html.replace(/<div class="code-block[\s\S]*?<\/div>/g, '')).length;
    if (length > 620) bad(`la respuesta es muy larga (${length} caracteres)`);
    const own = search(index, d.question, { topicId: d.topicId });
    if (own[0]?.doubt.id !== d.id) bad(`al escribirla sale primero «${own[0]?.doubt.question ?? 'nada'}»`);
    for (const a of d.also) {
      const found = search(index, a, { topicId: d.topicId }).slice(0, 3);
      if (!found.some((r) => r.doubt.id === d.id)) bad(`no sale al escribir «${a}»`);
    }
  }
  return out;
}

/** The ideas of a lesson: one or two, short, with a well formed question if it has one. */
export function momentProblems(moments, html = '') {
  const out = [];
  if (/:(?:<\/\w+>)*<\/p>\s*<div class="pip-moment"/.test(html))
    out.push('un bloque pip separa una frase que termina en «:» de lo que presenta');
  if (moments.length < 1 || moments.length > 3) out.push(`tiene ${moments.length} bloques pip; se esperan entre 1 y 3`);
  moments.forEach((m, i) => {
    const text = plain(String(m.idea ?? ''));
    if (!text) out.push(`el bloque pip ${i + 1} no tiene idea`);
    if (text.length > 240) out.push(`la idea del bloque pip ${i + 1} es muy larga (${text.length} caracteres)`);
    if (m.question !== undefined) out.push(...quizProblems(m, `el bloque pip ${i + 1}`));
  });
  return out;
}
