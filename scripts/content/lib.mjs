// Reads /content/<lang> and produces the course index and the per-topic bundles.
//
// content/<lang>/
//   course.yaml                      { title, course }
//   <NN-module>/module.yaml          { title, summary }
//   <NN-module>/<NN-topic>/topic.yaml { title, summary, icon }
//   <NN-module>/<NN-topic>/<NN-lesson>.md         lesson (frontmatter: title, minutes)
//   <NN-module>/<NN-topic>/ejercicios/<NN-x>.md   exercise (see docs/CONTENT_GUIDE.md)
//   <NN-module>/<NN-topic>/dudas.yaml             questions students ask about the topic
//   desafios/<NN-challenge>/challenge.yaml + ejercicios/*.md
//   juegos/{output-rush,bug-hunt,parsons,typing,traza,completa,parejas}.yaml
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, basename } from 'node:path';
import * as yaml from 'js-yaml';
import { exerciseHelp, topicDoubts } from './help.mjs';
import { createRenderer, toText } from './markdown.mjs';

/** Every world and the language its code is written in (worlds may share one). */
// `timeout` is the default time limit of an exercise, in milliseconds. `runner` is what the
// validator checks solutions with: Pyodide when they use libraries only the app's Python has.
export const WORLDS = {
  c: { code: 'c', timeout: 3000, runner: 'c' },
  python: { code: 'python', timeout: 3000, runner: 'python' },
  java: { code: 'java', timeout: 3000, runner: 'java' },
  datos: { code: 'python', timeout: 10000, runner: 'pyodide' },
  estructuras: { code: 'c', timeout: 3000, runner: 'c' },
  algoritmos: { code: 'python', timeout: 5000, runner: 'python' },
};
export const LANGS = Object.keys(WORLDS);
export const codeLang = (lang) => WORLDS[lang]?.code ?? lang;
export const runnerOf = (lang) => WORLDS[lang]?.runner ?? codeLang(lang);

const TEMPLATES = {
  c: '#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}\n',
  java: 'public class Main {\n    public static void main(String[] args) {\n        \n    }\n}\n',
};
/** In Java, an exercise that reads data starts with its reader already made: the one its solution uses. */
const JAVA_READER_TEMPLATES = {
  BufferedReader:
    'import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));\n        \n    }\n}\n',
  Scanner:
    'import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        \n    }\n}\n',
};

export function defaultTemplate(lang, tests, solution = '') {
  const code = codeLang(lang);
  if (code === 'java' && tests.some((t) => t.input)) {
    return JAVA_READER_TEMPLATES[/\bnew BufferedReader\(new InputStreamReader\(System\.in\)\)/.test(solution) ? 'BufferedReader' : 'Scanner'];
  }
  return TEMPLATES[code] ?? '';
}
const XP = { facil: 10, media: 20, dificil: 35 };
const DIFFS = new Set(['facil', 'media', 'dificil']);

const natural = (a, b) => a.localeCompare(b, undefined, { numeric: true });
const stripNum = (name) => name.replace(/\.[^.]+$/, '').replace(/^\d+[-_.\s]*/, '');

function dirs(path) {
  if (!existsSync(path)) return [];
  return readdirSync(path)
    .filter((n) => !n.startsWith('.') && statSync(join(path, n)).isDirectory())
    .sort(natural);
}

function files(path, ext) {
  if (!existsSync(path)) return [];
  return readdirSync(path)
    .filter((n) => n.endsWith(ext) && !n.startsWith('_'))
    .sort(natural);
}

function readYaml(path, fallback = {}) {
  if (!existsSync(path)) return fallback;
  return yaml.load(readFileSync(path, 'utf8')) ?? fallback;
}

export function splitFrontmatter(src, file) {
  const m = src.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`${file}: falta el bloque de metadatos (---)`);
  let meta;
  try {
    meta = yaml.load(m[1]) ?? {};
  } catch (e) {
    throw new Error(`${file}: YAML inválido: ${e.message}`, { cause: e });
  }
  return { meta, body: m[2] };
}

/** Splits an exercise body into statement, template, solution, explanation and Pip's help. */
export function splitExercise(body, file) {
  const parts = { statement: '', plantilla: '', solucion: '', explicacion: '', pasos: '', ojo: '', pregunta: '' };
  const chunks = body.split(/^<!--\s*(plantilla|solucion|explicacion|pasos|ojo|pregunta)\s*-->\s*$/m);
  parts.statement = chunks[0].trim();
  for (let i = 1; i < chunks.length; i += 2) parts[chunks[i]] = chunks[i + 1].trim();
  const code = (s) => {
    const m = s.match(/```[a-z]*\n([\s\S]*?)```/);
    return m ? m[1] : '';
  };
  if (!parts.solucion) throw new Error(`${file}: falta la sección <!-- solucion -->`);
  return {
    statement: parts.statement,
    template: code(parts.plantilla),
    solution: code(parts.solucion),
    explanation: parts.explicacion,
    pasos: parts.pasos,
    ojo: parts.ojo,
    pregunta: parts.pregunta,
  };
}

const normalizeNewline = (s) => String(s ?? '').replace(/\r\n/g, '\n');

export function parseTests(meta, file) {
  const tests = Array.isArray(meta.tests) ? meta.tests : [];
  if (!tests.length) throw new Error(`${file}: el ejercicio no tiene tests`);
  return tests.map((t, i) => ({
    name: String(t.name ?? i + 1),
    input: normalizeNewline(t.in ?? ''),
    expected: t.out === undefined || t.out === null ? null : normalizeNewline(t.out),
    hidden: !!t.hidden,
    files: t.files ?? undefined,
    expectedFiles: t.expectedFiles ?? undefined,
    figures: Number.isInteger(t.figures) && t.figures > 0 ? t.figures : undefined,
  }));
}

export function loadExerciseFile(path, { lang, id, topicId, moduleId, render, inline }) {
  const src = readFileSync(path, 'utf8');
  const { meta, body } = splitFrontmatter(src, path);
  const parts = splitExercise(body, path);
  const difficulty = String(meta.difficulty ?? 'media');
  if (!DIFFS.has(difficulty)) throw new Error(`${path}: dificultad inválida "${difficulty}"`);
  const statementHtml = render(parts.statement);
  const tests = parseTests(meta, path);
  const help = exerciseHelp(parts, meta, tests, { inline, file: path });
  return {
    id,
    title: String(meta.title ?? stripNum(basename(path))),
    topicId,
    moduleId,
    difficulty,
    minutes: Number(meta.minutes ?? 10),
    xp: XP[difficulty],
    tags: Array.isArray(meta.tags) ? meta.tags.map(String) : [],
    summary: String(meta.summary ?? toText(statementHtml).slice(0, 140)),
    statementHtml,
    template: parts.template || defaultTemplate(lang, tests, parts.solution),
    solution: parts.solution,
    explanationHtml: parts.explanation ? render(parts.explanation) : '',
    hints: (meta.hints ?? []).map((h) =>
      typeof h === 'string' ? { after: 1, html: render(h) } : { after: Number(h.after ?? 1), html: render(String(h.text ?? '')) },
    ),
    tests,
    timeoutMs: Number(meta.timeout ?? WORLDS[lang]?.timeout ?? 3000),
    check: ['exact', 'tokens', 'numbers'].includes(meta.check) ? meta.check : 'exact',
    // Constructs this exercise may use before the course teaches them (see restrictions.js),
    // because the statement asks for them.
    ...(Array.isArray(meta.allow) && meta.allow.length ? { allow: meta.allow.map(String) } : {}),
    // Constructs this exercise rules out even though the course allows them, because the statement
    // asks to write that part by hand (see restrictions.js).
    ...(Array.isArray(meta.forbid) && meta.forbid.length ? { forbid: meta.forbid.map(String) } : {}),
    ...(help ? { help } : {}),
    _file: path,
  };
}

// Icons come from the registry generated by scripts/gen-icons-registry.mjs; an unknown name would
// render as an empty space, so the build rejects it.
let iconNames;
function topicIcon(name, file) {
  const icon = String(name ?? 'book-open-text');
  iconNames ??= new Set(
    [...readFileSync(new URL('../../src/lib/icons.ts', import.meta.url), 'utf8').matchAll(/^\s+'?([a-z0-9-]+)'?: i_/gm)].map(
      (m) => m[1],
    ),
  );
  if (!iconNames.has(icon)) {
    throw new Error(`${file}: el ícono "${icon}" no está registrado; agrégalo en scripts/gen-icons-registry.mjs`);
  }
  return icon;
}

export function loadCourse(root, lang) {
  const base = join(root, 'content', lang);
  const { render, inline } = createRenderer(codeLang(lang));
  const course = readYaml(join(base, 'course.yaml'));
  const modules = [];
  const bundles = {};
  const exercises = {};
  const exerciseTopic = {};
  const allExercises = [];
  const lessonFiles = [];
  const doubts = [];
  let lessonCount = 0;

  for (const modDir of dirs(base).filter((d) => /^\d/.test(d))) {
    const modPath = join(base, modDir);
    const modMeta = readYaml(join(modPath, 'module.yaml'));
    const moduleId = stripNum(modDir);
    const topics = [];

    for (const topicDir of dirs(modPath)) {
      const topicPath = join(modPath, topicDir);
      const topicMeta = readYaml(join(topicPath, 'topic.yaml'));
      const topicId = stripNum(topicDir);
      if (bundles[topicId]) throw new Error(`${topicPath}: el id de tema "${topicId}" está repetido`);

      const lessons = files(topicPath, '.md').map((f) => {
        const path = join(topicPath, f);
        const { meta, body } = splitFrontmatter(readFileSync(path, 'utf8'), path);
        const html = render(body);
        lessonFiles.push({ id: `${topicId}/${stripNum(f)}`, file: path });
        return {
          id: `${topicId}/${stripNum(f)}`,
          title: String(meta.title ?? stripNum(f)),
          topicId,
          minutes: Number(meta.minutes ?? Math.max(3, Math.round(toText(html).split(' ').length / 180))),
          html,
          text: toText(html),
        };
      });
      lessonCount += lessons.length;

      const exDir = join(topicPath, 'ejercicios');
      const exList = files(exDir, '.md').map((f) => {
        const id = `${topicId}/${stripNum(f)}`;
        return loadExerciseFile(join(exDir, f), { lang, id, topicId, moduleId, render, inline });
      });

      for (const ex of exList) {
        exercises[ex.id] = metaOf(ex);
        exerciseTopic[ex.id] = topicId;
        allExercises.push(ex);
      }

      const doubtsFile = join(topicPath, 'dudas.yaml');
      if (existsSync(doubtsFile)) doubts.push(...topicDoubts(readYaml(doubtsFile, []), { topicId, file: doubtsFile, render }));

      bundles[topicId] = { topicId, lessons, exercises: exList.map(stripPrivate) };
      topics.push({
        id: topicId,
        moduleId,
        title: String(topicMeta.title ?? stripNum(topicDir)),
        summary: String(topicMeta.summary ?? ''),
        icon: topicIcon(topicMeta.icon, join(topicPath, 'topic.yaml')),
        lessons: lessons.map(({ id, title, topicId: t, minutes }) => ({ id, title, topicId: t, minutes })),
        exercises: exList.map((e) => e.id),
      });
    }

    modules.push({ id: moduleId, title: String(modMeta.title ?? moduleId), summary: String(modMeta.summary ?? ''), topics });
  }

  // Challenges: timed sets with their own (unseen) exercises.
  const challenges = [];
  const chBase = join(base, 'desafios');
  for (const chDir of dirs(chBase)) {
    const chPath = join(chBase, chDir);
    const meta = readYaml(join(chPath, 'challenge.yaml'));
    const chId = stripNum(chDir);
    const topicId = `desafio-${chId}`;
    const exList = files(join(chPath, 'ejercicios'), '.md').map((f) =>
      loadExerciseFile(join(chPath, 'ejercicios', f), {
        lang,
        id: `${topicId}/${stripNum(f)}`,
        topicId,
        moduleId: String(meta.module ?? ''),
        render,
        inline,
      }),
    );
    for (const ex of exList) {
      exercises[ex.id] = metaOf(ex);
      exerciseTopic[ex.id] = topicId;
      allExercises.push(ex);
    }
    bundles[topicId] = { topicId, lessons: [], exercises: exList.map(stripPrivate) };
    challenges.push({
      id: chId,
      title: String(meta.title ?? chId),
      description: String(meta.description ?? ''),
      moduleId: String(meta.module ?? ''),
      kind: ['control', 'certamen', 'reto'].includes(meta.kind) ? meta.kind : 'reto',
      timeLimitMin: Number(meta.timeLimit ?? 30),
      difficulty: DIFFS.has(meta.difficulty) ? meta.difficulty : 'media',
      exercises: exList.map((e) => e.id),
    });
  }

  const gBase = join(base, 'juegos');
  const games = {
    outputRush: readYaml(join(gBase, 'output-rush.yaml'), []),
    bugHunt: readYaml(join(gBase, 'bug-hunt.yaml'), []),
    parsons: readYaml(join(gBase, 'parsons.yaml'), []),
    typing: readYaml(join(gBase, 'typing.yaml'), []),
    trace: readYaml(join(gBase, 'traza.yaml'), []),
    fill: readYaml(join(gBase, 'completa.yaml'), []),
    pairs: readYaml(join(gBase, 'parejas.yaml'), []),
  };
  // parejas.yaml is a list of pairs, or { contexto, parejas } when some levels share code that
  // every expression of the level uses.
  const pairsFile = Array.isArray(games.pairs) ? { parejas: games.pairs } : (games.pairs ?? {});
  games.pairs = pairsFile.parejas ?? [];
  const trimEnd = (t) => String(t ?? '').replace(/\s+$/, '');
  for (const [k, list] of Object.entries(games)) {
    games[k] = list.map((g, i) =>
      k === 'pairs'
        ? {
            id: `pairs-${i + 1}`,
            level: g.level,
            expr: String(g.expr ?? '').trim(),
            value: String(g.value ?? ''),
            ...(g.fmt ? { fmt: String(g.fmt) } : {}),
          }
        : {
            id: `${k}-${i + 1}`,
            ...g,
            code: trimEnd(g.code),
            ...(g.options ? { options: g.options.map(trimEnd) } : {}),
            ...(g.fix !== undefined ? { fix: trimEnd(g.fix) } : {}),
            ...(g.output !== undefined ? { output: trimEnd(g.output) } : {}),
          },
    );
  }
  games.pairsContext = Object.fromEntries(
    Object.entries(pairsFile.contexto ?? {}).map(([level, code]) => [String(level), trimEnd(code)]),
  );

  const index = {
    lang,
    title: String(course.title ?? lang),
    course: String(course.course ?? ''),
    modules,
    exercises,
    challenges,
    exerciseTopic,
    counts: { lessons: lessonCount, exercises: Object.keys(exercises).length, challenges: challenges.length },
  };

  return { index, bundles, games, doubts, allExercises, lessonFiles };
}

function metaOf(ex) {
  const { id, title, topicId, moduleId, difficulty, minutes, xp, tags, summary } = ex;
  return { id, title, topicId, moduleId, difficulty, minutes, xp, tags, summary };
}

function stripPrivate(ex) {
  const { _file, ...rest } = ex;
  void _file;
  return { ...rest, tests: rest.tests.map((t) => ({ ...t, expected: t.expected ?? '' })) };
}
