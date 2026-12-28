#!/usr/bin/env node
// Runs every reference solution against its tests.
//   node scripts/content/validate.mjs            check everything
//   node scripts/content/validate.mjs --fill     write missing expected outputs (tests without `out`)
//   node scripts/content/validate.mjs --only=c   one language (or --only=python, --only=<topic>)
//   node scripts/content/validate.mjs --only=ayudas   what Pip helps with, without running code
//   node scripts/content/validate.mjs --jobs=4   the same checks, split among 4 processes
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as yaml from 'js-yaml';
import { doubtProblems, exerciseProblems, momentProblems } from './help.mjs';
import { codeLang, loadCourse, LANGS, runnerOf, splitFrontmatter } from './lib.mjs';
import { compareOutput, normalize, sameOutput } from '../../src/lib/runtimes/judge-core.js';
import { breaches, describeBreaches, RULES, topicOrder } from '../../src/lib/content/restrictions.js';
import { runC, compileC } from './run-c.mjs';
import { cleanJdk, compileJava, compileJavaChecked, jdk, runJavaChecked } from './run-java.mjs';
import { runPyodide } from './run-pyodide.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const argv = process.argv.slice(2);
const FILL = argv.includes('--fill');
const option = (name) => argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const only = option('only');

const jobs = Math.max(1, Math.trunc(Number(option('jobs') ?? 1)) || 1);
if (jobs > 1) process.exit(await runShards(jobs));

// With --shard=k/n this process takes one of every n exercises, snippets and game items.
const [shard, shards] = (option('shard') ?? '1/1').split('/').map(Number);
let unit = 0;
const mine = () => unit++ % shards === shard - 1;
/** Checks of a whole list, which only one process has to do. */
const first = shard === 1;

/** Parts of the content that --only can name instead of a world or a topic. */
const SECTIONS = ['lecciones', 'juegos', 'tour', 'ayudas'];

/** With --only=<topic> or --only=desafio-<id>, just the worlds that have it. */
const WORLDS = LANGS.filter((lang) => {
  if (!only || LANGS.includes(only) || SECTIONS.includes(only)) return true;
  const base = join(root, 'content', lang);
  const names = (dir) => readdirSync(join(base, dir), { withFileTypes: true }).filter((d) => d.isDirectory());
  return names('.').some((mod) =>
    names(mod.name).some((d) => (mod.name === 'desafios' ? 'desafio-' : '') + d.name.replace(/^\d+-/, '') === only),
  );
});
const courses = new Map();
/** Rendering a course takes a while, and every section below needs it. */
const course = (lang) => {
  if (!courses.has(lang)) courses.set(lang, loadCourse(root, lang));
  return courses.get(lang);
};

/** Runs the same command in n processes, each with its share, and adds up what they found. */
async function runShards(n) {
  const start = Date.now();
  const args = argv.filter((a) => !a.startsWith('--jobs='));
  const total = [0, 0, 0, 0];
  const SUMMARY = /^\[content\] (\d+) tests revisados en [\d.]+s, (\d+) fallas, (\d+) avisos(?:, (\d+) salidas escritas)?$/;
  const codes = await Promise.all(
    Array.from({ length: n }, (_, k) => {
      const child = spawn(process.execPath, [fileURLToPath(import.meta.url), ...args, `--shard=${k + 1}/${n}`], {
        stdio: ['ignore', 'pipe', 'inherit'],
      });
      let out = '';
      child.stdout.setEncoding('utf8').on('data', (s) => (out += s));
      return new Promise((resolve) => {
        child.on('close', (code) => {
          for (const line of out.split('\n').filter(Boolean)) {
            const m = line.match(SUMMARY);
            if (m) m.slice(1).forEach((v, i) => (total[i] += Number(v ?? 0)));
            else console.log(line);
          }
          resolve(code ?? 1);
        });
      });
    }),
  );
  const secs = ((Date.now() - start) / 1000).toFixed(1);
  const [checkedAll, failuresAll, warningsAll, filledAll] = total;
  console.log(
    `[content] ${checkedAll} tests revisados en ${secs}s con ${n} procesos, ${failuresAll} fallas, ${warningsAll} avisos${FILL ? `, ${filledAll} salidas escritas` : ''}`,
  );
  return codes.some(Boolean) ? 1 : 0;
}

function runPython(code, input, files) {
  const dir = mkdtempSync(join(tmpdir(), 'bitbloom-py-'));
  try {
    for (const [name, text] of Object.entries(files ?? {})) writeFileSync(join(dir, name), text);
    const start = performance.now();
    const r = spawnSync('python', ['-I', '-X', 'utf8', '-c', code], {
      input,
      cwd: dir,
      encoding: 'utf8',
      timeout: 10000,
    });
    // CPython here runs about three times faster than Pyodide in a browser.
    const ms = (performance.now() - start) * 3;
    const outFiles = {};
    for (const name of readdirSync(dir)) outFiles[name] = readFileSync(join(dir, name), 'utf8');
    return {
      stdout: r.stdout ?? '',
      stderr: r.stderr ?? '',
      failed: r.status !== 0 || !!r.error,
      error: r.error?.code === 'ETIMEDOUT' ? 'timeout' : r.stderr,
      files: outFiles,
      ms,
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

async function runOne(lang, code, test) {
  if (runnerOf(lang) === 'java') return runJavaChecked(code, test.input, test.files);
  if (codeLang(lang) === 'c') {
    const r = await runC(code, test.input, test.files);
    if (r.compileError) return { failed: true, error: r.compileError, stdout: '', files: {} };
    const failed = r.trap !== null || (r.exitCode ?? 0) !== 0;
    return { stdout: r.stdout, failed, error: r.trap?.message ?? r.stderr, files: r.files, ms: r.ms };
  }
  if (runnerOf(lang) === 'pyodide') return runPyodide(code, test.input, test.files);
  return runPython(code, test.input, test.files);
}

/** A fixed program and the milliseconds it takes on the computer where the time limits were chosen. */
const PACE_MS = 100;
const PACE = `import time
start = time.perf_counter()
x, xs, seen = 12345, [], {}
for i in range(150000):
    x = (x * 1103515245 + 12345) & 0x7FFFFFFF
    xs.append(x)
    seen[x % 5003] = seen.get(x % 5003, 0) + 1
xs.sort()
print((time.perf_counter() - start) * 1000)`;

/**
 * The time of a program that takes more than `most`, or 0 if it does not. This computer may be
 * slower than that one, or busy with the other processes, so what goes over is run again next to
 * the fixed program, and its best time counts.
 */
async function timeOver(ms, most, run) {
  for (let i = 0; i < 3 && ms > most; i++) {
    const pace = Math.max(1, Number(runPython(PACE, '').stdout) / PACE_MS);
    ms = Math.min(ms, (await run()).ms / pace);
  }
  return ms > most ? Math.round(ms) : 0;
}

function fillFile(file, outputs, fileOutputs) {
  const src = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const { meta, body } = splitFrontmatter(src, file);
  meta.tests.forEach((t, i) => {
    if (outputs[i] !== undefined) t.out = outputs[i];
    if (fileOutputs[i]) t.expectedFiles = { ...t.expectedFiles, ...fileOutputs[i] };
  });
  const front = yaml.dump(meta, { lineWidth: -1, noRefs: true, quotingType: '"' });
  writeFileSync(file, `---\n${front}---\n${body.startsWith('\n') ? body : `\n${body}`}`);
}

let failures = 0;
let warnings = 0;
let checked = 0;
const fail = (where, msg) => {
  failures++;
  console.error(`  FALLA  ${where}: ${msg}`);
};
let filled = 0;
const t0 = Date.now();

// Java content runs in the browser's engine and on a real JDK, and both must agree. CI installs
// one; on a machine without it, only the engine is checked.
const checksJava = !only || only === 'java' || !LANGS.includes(only);
if (checksJava && !jdk) {
  if (process.env.CI) {
    console.error('  FALLA  java: no hay un JDK para comparar (instala uno o define JAVA_HOME)');
    process.exit(1);
  }
  if (first) console.warn('  aviso  java: no hay un JDK, así que Java se revisa solo con el motor del navegador');
}

for (const lang of WORLDS) {
  if (only && LANGS.includes(only) && only !== lang) continue;
  const { allExercises, index } = course(lang);
  const order = topicOrder(index.modules);
  const ruleIds = new Set((RULES[lang] ?? []).map((r) => r.id));
  for (const ex of allExercises) {
    if (only && !LANGS.includes(only) && ex.topicId !== only) continue;
    if (!mine()) continue;
    const where = `${lang}/${ex.id}`;
    // The reference solution only uses what the course has taught by then (see restrictions.js).
    for (const id of ex.allow ?? []) if (!ruleIds.has(id)) fail(where, `allow nombra una regla que no existe: ${id}`);
    for (const id of ex.forbid ?? []) if (!ruleIds.has(id)) fail(where, `forbid nombra una regla que no existe: ${id}`);
    const broken = breaches(lang, ex.solution, ex, order);
    if (broken.length) fail(where, `la solución usa materia que todavía no se ve. ${describeBreaches(broken)}`);

    if (codeLang(lang) === 'c') {
      const c = await compileC(ex.solution);
      if (c.ok && /warning:/.test(c.diagnostics)) {
        warnings++;
        console.warn(`  aviso  ${where}: la solución tiene advertencias\n${c.diagnostics.replace(/^/gm, '         ')}`);
      }
    }

    const fills = {};
    const fileFills = {};
    for (const [i, test] of ex.tests.entries()) {
      checked++;
      const r = await runOne(lang, ex.solution, test);
      if (r.failed) {
        failures++;
        console.error(`  FALLA  ${where} test ${test.name}: la solución terminó con error\n${String(r.error).slice(0, 600)}`);
        continue;
      }
      // Charts: the solution shows exactly the ones the test asks for, and runs well within
      // the time limit (the browser may be slower than this machine).
      if (r.charts !== undefined && r.charts !== (test.figures ?? 0)) {
        failures++;
        console.error(`  FALLA  ${where} test ${test.name}: la solución muestra ${r.charts} gráficos y el test pide ${test.figures ?? 0}`);
      }
      const over = await timeOver(r.ms ?? 0, ex.timeoutMs / 2, () => runOne(lang, ex.solution, test));
      if (over) {
        failures++;
        console.error(`  FALLA  ${where} test ${test.name}: la solución tarda ${over} ms; el límite es ${ex.timeoutMs} ms`);
      }
      // Expected files listed without content (`name: null`) are written by --fill, like `out`.
      for (const [name, want] of Object.entries(test.expectedFiles ?? {})) {
        if (r.files[name] === undefined) {
          failures++;
          console.error(`  FALLA  ${where} test ${test.name}: la solución no creó el archivo ${name}`);
        } else if (want === null) {
          (fileFills[i] ??= {})[name] = normalize(r.files[name]) + '\n';
        } else if (normalize(r.files[name]) !== normalize(want)) {
          failures++;
          console.error(`  FALLA  ${where} test ${test.name}: el archivo ${name} no coincide`);
        }
      }
      if (test.expected === null) {
        fills[i] = normalize(r.stdout) + (r.stdout ? '\n' : '');
        continue;
      }
      const cmp = compareOutput(r.stdout, test.expected, { mode: ex.check });
      if (!cmp.pass) {
        failures++;
        console.error(
          `  FALLA  ${where} test ${test.name}: salida distinta\n    esperado: ${JSON.stringify(test.expected)}\n    obtenido: ${JSON.stringify(r.stdout)}`,
        );
      }
    }

    if (Object.keys(fills).length || Object.keys(fileFills).length) {
      if (FILL) {
        fillFile(ex._file, fills, fileFills);
        filled += Object.keys(fills).length + Object.keys(fileFills).length;
      } else {
        failures++;
        console.error(`  FALLA  ${where}: hay tests sin salida esperada (usa --fill)`);
      }
    }

    // Every sample output shown in the statement must be the real output of one of the tests,
    // so a typo in an example can't send a student after the wrong answer.
    const expected = ex.tests.map((t, i) => normalize(t.expected ?? fills[i] ?? ''));
    for (const sample of statementSamples(ex._file)) {
      if (!expected.includes(normalize(sample))) {
        failures++;
        console.error(`  FALLA  ${where}: un ejemplo del enunciado no coincide con ningún test\n${sample.replace(/^/gm, '         ')}`);
      }
    }
    // A data file shown in the statement is the one the program gets when it runs.
    for (const { name, text } of statementFiles(ex._file)) {
      if (!ex.tests.some((t) => t.files?.[name] !== undefined && normalize(t.files[name]) === normalize(text))) {
        failures++;
        console.error(`  FALLA  ${where}: el archivo ${name} del enunciado no coincide con el de ningún test`);
      }
    }
  }
}

function statementFiles(file) {
  const { body } = splitFrontmatter(readFileSync(file, 'utf8').replace(/\r\n/g, '\n'), file);
  const statement = body.split('<!-- plantilla -->')[0];
  return [...statement.matchAll(/```\S+[^\n]*\bfile=([\w.-]+)[^\n]*\n([\s\S]*?)```/g)].map((m) => ({ name: m[1], text: m[2] }));
}

function statementSamples(file) {
  const { body } = splitFrontmatter(readFileSync(file, 'utf8').replace(/\r\n/g, '\n'), file);
  const statement = body.split('<!-- plantilla -->')[0];
  return [...statement.matchAll(/```output\n([\s\S]*?)```/g)].map((m) => m[1]);
}

// Minigames: every snippet must behave the way the game claims.
function syntaxPython(code) {
  const r = spawnSync('python', ['-I', '-c', 'import sys; compile(sys.stdin.read(), "<juego>", "exec")'], {
    input: code,
    encoding: 'utf8',
    timeout: 10000,
  });
  return r.status === 0 ? null : r.stderr;
}

const countWarnings = (d) => (String(d ?? '').match(/warning:/g) ?? []).length;
const cut = (t) => String(t ?? '').slice(0, 400);

/** Runs a game program and, in C, counts the compiler warnings. */
async function runGame(lang, code, input = '') {
  if (codeLang(lang) === 'c') {
    const r = await runC(code, input);
    if (r.compileError) return { failed: true, error: r.compileError, stdout: '', warnings: 0 };
    const failed = r.trap !== null || (r.exitCode ?? 0) !== 0;
    return { stdout: r.stdout, failed, error: r.trap?.message ?? r.stderr, warnings: countWarnings(r.diagnostics), diagnostics: r.diagnostics };
  }
  if (runnerOf(lang) === 'pyodide') return { ...(await runPyodide(code, input)), warnings: 0 };
  if (runnerOf(lang) === 'java') return { ...(await runJavaChecked(code, input)), warnings: 0 };
  return { ...runPython(code, input), warnings: 0 };
}

// The value of each pair is what printing its expression shows. In C every expression goes into
// one program, a printf per line, so one compile covers a whole language.
const C_INCLUDES = ['#include <stdio.h>', '#include <string.h>', '#include <ctype.h>', '#include <stdlib.h>', ''];
const cPairsProgram = (pairs, ctx) =>
  [
    ...C_INCLUDES,
    ...(ctx ? [ctx, ''] : []),
    'int main(void) {',
    ...pairs.map((p) => `    printf("${p.fmt ?? '%d'}\\n", ${p.expr});`),
    '    return 0;',
    '}',
  ].join('\n');
const pyPairsProgram = (pairs, ctx) => [...(ctx ? [ctx] : []), ...pairs.map((p) => `print(${p.expr})`)].join('\n');
// In Java the context is statements of main (declarations the expressions use).
const javaPairsProgram = (pairs, ctx) =>
  [
    'import java.util.*;',
    '',
    'public class Main {',
    '    public static void main(String[] args) {',
    ...(ctx ? ctx.split('\n').map((l) => `        ${l}`) : []),
    ...pairs.map((p) => `        System.out.println(${p.expr});`),
    '    }',
    '}',
  ].join('\n');
const PAIRS_PROGRAM = { c: cPairsProgram, python: pyPairsProgram, java: javaPairsProgram };

async function checkPairs(lang, pairs, where, ctx) {
  const program = PAIRS_PROGRAM[codeLang(lang)];
  const run = (list) => runGame(lang, program(list, ctx));
  const all = await run(pairs);
  if (!all.failed && !all.warnings) {
    const lines = normalize(all.stdout).split('\n');
    pairs.forEach((p, i) => {
      if (lines[i] !== p.value)
        fail(where(p), `el valor no coincide\n    valor:  ${JSON.stringify(p.value)}\n    salida: ${JSON.stringify(lines[i])}`);
    });
    return;
  }
  // Something failed: run the pairs one by one to say which.
  for (const p of pairs) {
    const r = await run([p]);
    if (r.failed) fail(where(p), `la expresión falla\n${cut(r.error)}`);
    else if (r.warnings) fail(where(p), `compila con advertencias\n${cut(r.diagnostics)}`);
    else if (normalize(r.stdout) !== p.value)
      fail(where(p), `el valor no coincide\n    valor:  ${JSON.stringify(p.value)}\n    salida: ${JSON.stringify(r.stdout)}`);
  }
}

// Lessons: every runnable snippet runs without errors (unless marked `error`), and an `output`
// block right after one shows exactly what it prints.
const lessonRunners = {
  c: (code, files) => runOne('c', code, { input: '', files }),
  pyodide: (code, files) => runPyodide(code, '', files),
  python: (code, files) => runPython(code, '', files),
  java: (code, files) => runJavaChecked(code, '', files),
};
// A snippet that reads from the keyboard waits for the student in the app.
const READS_INPUT = {
  c: /\b(?:scanf|getchar|fgets|getline)\s*\(/,
  java: /System\s*\.\s*in\b/,
  python: /\binput\s*\(|\bsys\.stdin\b/,
};
// --only=<tema> checks that topic's lessons too.
const onlyTopic = only && !LANGS.includes(only) && !SECTIONS.includes(only) ? only : null;
for (const lang of WORLDS) {
  const runSnippet = lessonRunners[runnerOf(lang)];
  if (!runSnippet || (only && only !== lang && only !== 'lecciones' && !onlyTopic)) continue;
  for (const { id, file } of course(lang).lessonFiles) {
    if (onlyTopic && !id.startsWith(`${onlyTopic}/`)) continue;
    const { body } = splitFrontmatter(readFileSync(file, 'utf8').replace(/\r\n/g, '\n'), file);
    const blocks = [...body.matchAll(/```(\S+)([^\n]*)\n([\s\S]*?)```(?:\n\s*```output\n([\s\S]*?)```)?/g)];
    // The lesson's data files (```csv file=ventas.csv) are in the folder of every snippet.
    const files = {};
    for (const [, , rest, text] of blocks) {
      const name = rest.trim().split(/\s+/).find((f) => f.startsWith('file='))?.slice(5);
      if (name) files[name] = text;
    }
    for (const [n, [, language, rest, code, shown]] of blocks.entries()) {
      const flags = rest.trim().split(/\s+/);
      if (!flags.includes('run') || !mine()) continue;
      const where = `${lang}/${id} (bloque ${n + 1}, ${language})`;
      checked++;
      // An example that reads from the keyboard only has to compile, unless an output block
      // shows what it prints.
      if (shown === undefined && READS_INPUT[runnerOf(lang)]?.test(code)) {
        if (runnerOf(lang) === 'java') {
          const c = await compileJavaChecked(code);
          if (!c.ok) fail(where, `el ejemplo no compila\n${cut(c.error)}`);
        } else if (runnerOf(lang) === 'python') {
          const c = runPython(`compile(${JSON.stringify(code)}, 'main.py', 'exec')`, '', {});
          if (c.failed) fail(where, `el ejemplo no compila\n${cut(c.error)}`);
        } else {
          const c = await compileC(code);
          if (!c.ok) fail(where, `el ejemplo no compila\n${cut(c.diagnostics)}`);
        }
        continue;
      }
      const r = await runSnippet(code, files);
      if (flags.includes('error')) {
        if (!r.failed) fail(where, 'debía terminar con error y terminó bien');
      } else if (r.failed) fail(where, `el ejemplo terminó con error\n${cut(r.error)}`);
      else {
        const over = await timeOver(r.ms ?? 0, 4000, () => runSnippet(code, files));
        if (over) fail(where, `el ejemplo tarda ${over} ms`);
      }
      if (shown !== undefined && !r.failed && normalize(r.stdout) !== normalize(shown))
        fail(where, `la salida mostrada no coincide\n    mostrada: ${JSON.stringify(shown)}\n    salida:   ${JSON.stringify(r.stdout)}`);
    }
  }
}

// Pip's help: every exercise has its plan and a case or a question, every topic its doubts, and
// every lesson the idea Pip stops at. It only reads text, so one process does it all.
for (const lang of first ? WORLDS : []) {
  if (only && only !== lang && only !== 'ayudas' && !onlyTopic) continue;
  const { allExercises, bundles, doubts, index } = course(lang);
  const here = (topicId) => !onlyTopic || topicId === onlyTopic;

  for (const ex of allExercises) {
    if (!here(ex.topicId)) continue;
    const where = `${lang}/${ex.id}`;
    if (ex.topicId.startsWith('desafio-')) {
      if (ex.help) fail(where, 'un desafío no lleva ayudas');
    } else {
      checked++;
      for (const p of exerciseProblems(ex)) fail(where, p);
    }
  }

  const lessons = Object.values(bundles).flatMap((b) => b.lessons);
  for (const l of lessons) {
    if (!here(l.topicId)) continue;
    const moments = [...l.html.matchAll(/data-moment="([^"]*)"/g)].map((m) => JSON.parse(unescapeHtml(m[1])));
    checked++;
    for (const p of momentProblems(moments, l.html)) fail(`${lang}/${l.id}`, p);
  }

  const lessonHtml = new Map(lessons.map((l) => [l.id, l.html]));
  checked += doubts.length;
  for (const p of doubtProblems(doubts, { lessonHtml })) fail(`${lang}/dudas`, p);
  for (const t of index.modules.flatMap((m) => m.topics)) {
    const n = doubts.filter((d) => d.topicId === t.id).length;
    if (n < 6) fail(`${lang}/${t.id}`, `tiene ${n} dudas; se esperan al menos 6`);
  }
}

function unescapeHtml(s) {
  return s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

/** Fewest items a level needs so a full round never runs short. */
const GAME_MIN = { outputRush: 10, bugHunt: 8, parsons: 5, typing: 3, trace: 8, fill: 10, pairs: 18 };

for (const lang of WORLDS) {
  if (only && only !== lang && only !== 'juegos') continue;
  const { games } = course(lang);

  for (const g of games.outputRush) {
    if (!mine()) continue;
    const where = `${lang}/juegos/${g.id}`;
    checked++;
    if (!Array.isArray(g.options) || g.options.length < 2 || !(g.answer >= 0 && g.answer < g.options.length)) {
      fail(where, 'opciones o respuesta inválidas');
      continue;
    }
    if (new Set(g.options).size !== g.options.length) fail(where, 'hay opciones repetidas');
    const r = await runOne(lang, g.code, { input: g.input ?? '' });
    if (r.failed) fail(where, `el programa terminó con error\n${String(r.error).slice(0, 400)}`);
    else if (normalize(r.stdout) !== normalize(g.options[g.answer]))
      fail(where, `la respuesta no coincide\n    opción: ${JSON.stringify(g.options[g.answer])}\n    salida: ${JSON.stringify(r.stdout)}`);
  }

  for (const g of games.bugHunt) {
    if (!mine()) continue;
    const where = `${lang}/juegos/${g.id}`;
    checked++;
    const lines = g.code.split('\n');
    if (!(g.bugLine >= 1 && g.bugLine <= lines.length) || typeof g.fix !== 'string') {
      fail(where, 'bugLine o fix inválidos');
      continue;
    }
    const fixed = lines.map((l, i) => (i === g.bugLine - 1 ? g.fix : l)).join('\n');
    const good = await runOne(lang, fixed, { input: g.input ?? '' });
    if (good.failed) {
      fail(where, `la versión corregida no funciona\n${String(good.error).slice(0, 400)}`);
      continue;
    }
    if (g.skipDiff) continue;
    const bad = await runOne(lang, g.code, { input: g.input ?? '' });
    let differs = bad.failed || normalize(bad.stdout) !== normalize(good.stdout);
    if (!differs && codeLang(lang) === 'c') {
      const [cb, cg] = [await compileC(g.code), await compileC(fixed)];
      differs = countWarnings(cb.diagnostics) > countWarnings(cg.diagnostics);
    }
    if (!differs) fail(where, 'el bug no cambia nada: la versión original se comporta igual que la corregida');
  }

  for (const g of games.parsons) {
    if (!mine()) continue;
    const where = `${lang}/juegos/${g.id}`;
    checked++;
    const n = g.code.split('\n').length;
    if ((g.swap ?? []).some((grp) => !Array.isArray(grp) || grp.some((x) => !(x >= 1 && x <= n)))) fail(where, 'swap inválido');
    const r = await runOne(lang, g.code, { input: g.input ?? '' });
    if (r.failed) fail(where, `el programa ordenado no funciona\n${String(r.error).slice(0, 400)}`);
  }

  for (const g of games.typing) {
    if (!mine()) continue;
    const where = `${lang}/juegos/${g.id}`;
    checked++;
    if (/\t/.test(g.code)) fail(where, 'usa tabulaciones; usa espacios');
    if (codeLang(lang) === 'python') {
      const err = syntaxPython(g.code);
      if (err) fail(where, `error de sintaxis\n${err.slice(0, 400)}`);
    } else if (codeLang(lang) === 'java') {
      if (/static\s+void\s+main/.test(g.code)) {
        const c = await compileJava(g.code);
        if (!c.ok) fail(where, `no compila\n${cut(c.missing ?? c.crash ?? c.diagnostics.map((d) => d.message).join('\n'))}`);
      }
    } else if (/int main/.test(g.code)) {
      const c = await compileC(g.code);
      if (!c.ok) fail(where, `no compila\n${c.diagnostics.slice(0, 400)}`);
    }
  }

  // Traza: the answer is the real output, on one line so it fits the answer field.
  for (const g of games.trace) {
    if (!mine()) continue;
    const where = `${lang}/juegos/${g.id}`;
    checked++;
    if (typeof g.output !== 'string' || !g.output.trim()) {
      fail(where, 'falta output');
      continue;
    }
    if (g.output.trim().includes('\n')) fail(where, 'output debe caber en una línea');
    const r = await runGame(lang, g.code, g.input);
    if (r.failed) fail(where, `el programa terminó con error\n${cut(r.error)}`);
    else if (!sameOutput(r.stdout, g.output))
      fail(where, `output no coincide\n    output: ${JSON.stringify(g.output)}\n    salida: ${JSON.stringify(r.stdout)}`);
    else if (r.warnings) fail(where, `compila con advertencias\n${cut(r.diagnostics)}`);
  }

  // Completa: only the right piece makes the program print the output; every other piece
  // prints something else or fails.
  for (const g of games.fill) {
    if (!mine()) continue;
    const where = `${lang}/juegos/${g.id}`;
    checked++;
    if (g.code.split('{{?}}').length !== 2) {
      fail(where, 'el código debe tener un solo {{?}}');
      continue;
    }
    if (!Array.isArray(g.options) || g.options.length !== 4 || !(g.answer >= 0 && g.answer < 4)) {
      fail(where, 'se esperan 4 opciones y una respuesta válida');
      continue;
    }
    if (new Set(g.options).size !== 4) fail(where, 'hay opciones repetidas');
    if (typeof g.output !== 'string' || !g.output.trim()) {
      fail(where, 'falta output');
      continue;
    }
    for (const [i, opt] of g.options.entries()) {
      const r = await runGame(lang, g.code.replace('{{?}}', () => opt), g.input);
      const prints = !r.failed && normalize(r.stdout) === normalize(g.output);
      if (i !== g.answer) {
        if (prints) fail(where, `la opción ${JSON.stringify(opt)} también imprime lo pedido`);
      } else if (r.failed) fail(where, `con la respuesta, el programa falla\n${cut(r.error)}`);
      else if (!prints)
        fail(where, `con la respuesta no imprime output\n    output: ${JSON.stringify(g.output)}\n    salida: ${JSON.stringify(r.stdout)}`);
      else if (r.warnings) fail(where, `con la respuesta compila con advertencias\n${cut(r.diagnostics)}`);
    }
  }

  // Parejas: no value or expression repeats within a level, so every board has one answer.
  for (const level of [1, 2, 3]) {
    if (!mine()) continue;
    const pairs = games.pairs.filter((p) => (p.level ?? 1) === level);
    checked += pairs.length;
    const seen = { expr: new Set(), value: new Set() };
    for (const p of pairs) {
      const where = `${lang}/juegos/${p.id}`;
      if (!p.expr || !p.value || p.value.includes('\n')) fail(where, 'expr o value vacíos, o value con saltos de línea');
      for (const k of ['expr', 'value']) {
        if (seen[k].has(p[k])) fail(where, `${k} repetido en el nivel ${level}: ${JSON.stringify(p[k])}`);
        seen[k].add(p[k]);
      }
      if (p.fmt && codeLang(lang) !== 'c') fail(where, 'fmt solo existe en C');
    }
    const ctx = games.pairsContext?.[level];
    if (pairs.length) await checkPairs(lang, pairs, (p) => `${lang}/juegos/${p.id} (${p.expr})`, ctx);
  }

  for (const [k, min] of first ? Object.entries(GAME_MIN) : []) {
    for (const g of games[k]) if (g.level !== undefined && ![1, 2, 3].includes(g.level)) fail(`${lang}/juegos/${g.id}`, 'level debe ser 1, 2 o 3');
    for (const level of [1, 2, 3]) {
      const n = games[k].filter((g) => (g.level ?? 1) === level).length;
      if (n < min) fail(`${lang}/juegos/${k}`, `el nivel ${level} tiene ${n}; se esperan al menos ${min}`);
    }
  }
}

// Tour: every example prints exactly what the app shows, and an empty blank fails with the
// error the app shows.
if (!only || only === 'tour') {
  const tour = JSON.parse(readFileSync(join(root, 'src/sections/tour/examples.json'), 'utf8'));
  const fill = (code, key, value) => code.replaceAll(`{{${key}}}`, value);
  const same = (where, got, want) => {
    if (normalize(got) !== normalize(want))
      fail(where, `la salida no coincide\n    esperada: ${JSON.stringify(want)}\n    salida:   ${JSON.stringify(got)}`);
  };
  const failsWith = async (where, lang, code, message) => {
    const r = await runOne(lang, code, { input: '1\n' });
    if (!r.failed) fail(where, 'debía fallar y terminó bien');
    else if (!String(r.error ?? r.stderr).includes(message))
      fail(where, `el error no coincide\n    esperado: ${message}\n    error:    ${String(r.error).slice(0, 300)}`);
  };

  // The tour has examples for some worlds; the others reuse those of their language.
  for (const lang of Object.keys(tour.intro)) {
    if (!mine()) continue;
    const intro = tour.intro[lang];
    checked++;
    const r0 = await runOne(lang, intro.code, { input: '' });
    if (r0.failed) fail(`tour/intro/${lang}`, String(r0.error).slice(0, 300));
    else same(`tour/intro/${lang}`, r0.stdout, intro.output);

    const learn = tour.learn[lang];
    for (const v of [learn.sample, '0', '7', '150']) {
      checked++;
      const r = await runOne(lang, fill(learn.code, 'v', v), { input: '' });
      if (r.failed) fail(`tour/learn/${lang} (${v})`, String(r.error).slice(0, 300));
      else same(`tour/learn/${lang} (${v})`, r.stdout, fill(learn.output, 'v', v));
    }
    checked++;
    await failsWith(`tour/learn/${lang} (vacío)`, lang, fill(learn.code, 'v', ''), learn.error);

    const practice = tour.practice[lang];
    // The tour shows n * k for whatever k you type, so check a wrong k too.
    for (const k of [practice.answer, '3']) {
      for (const [n, expected] of practice.tests) {
        checked++;
        const r = await runOne(lang, fill(practice.code, 'k', k), { input: `${n}\n` });
        const want = k === practice.answer ? expected : n * Number(k);
        if (r.failed) fail(`tour/practice/${lang} (k=${k}, n=${n})`, String(r.error).slice(0, 300));
        else same(`tour/practice/${lang} (k=${k}, n=${n})`, r.stdout, String(want));
      }
    }
    checked++;
    await failsWith(`tour/practice/${lang} (vacío)`, lang, fill(practice.code, 'k', ''), practice.error);

    const game = tour.game[lang];
    checked++;
    if (new Set(game.options).size !== game.options.length) fail(`tour/game/${lang}`, 'hay opciones repetidas');
    const rg = await runOne(lang, game.code, { input: '' });
    if (rg.failed) fail(`tour/game/${lang}`, String(rg.error).slice(0, 300));
    else same(`tour/game/${lang}`, rg.stdout, game.options[game.answer]);
  }
}

await cleanJdk();
const secs = ((Date.now() - t0) / 1000).toFixed(1);
console.log(
  `[content] ${checked} tests revisados en ${secs}s, ${failures} fallas, ${warnings} avisos${FILL ? `, ${filled} salidas escritas` : ''}`,
);
process.exit(failures ? 1 : 0);
