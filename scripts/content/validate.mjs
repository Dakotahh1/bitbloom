#!/usr/bin/env node
// Runs every reference solution against its tests.
//   node scripts/content/validate.mjs            check everything
//   node scripts/content/validate.mjs --fill     write missing expected outputs (tests without `out`)
//   node scripts/content/validate.mjs --only=c   one language (or --only=python, --only=<topic>)
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as yaml from 'js-yaml';
import { loadCourse, LANGS, splitFrontmatter } from './lib.mjs';
import { compareOutput, normalize } from '../../src/lib/runtimes/judge-core.js';
import { runC, compileC } from './run-c.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const argv = process.argv.slice(2);
const FILL = argv.includes('--fill');
const only = argv.find((a) => a.startsWith('--only='))?.slice(7);

function runPython(code, input, files) {
  const dir = mkdtempSync(join(tmpdir(), 'bitbloom-py-'));
  try {
    for (const [name, text] of Object.entries(files ?? {})) writeFileSync(join(dir, name), text);
    const r = spawnSync('python', ['-I', '-X', 'utf8', '-c', code], {
      input,
      cwd: dir,
      encoding: 'utf8',
      timeout: 10000,
    });
    const outFiles = {};
    for (const name of readdirSync(dir)) outFiles[name] = readFileSync(join(dir, name), 'utf8');
    return {
      stdout: r.stdout ?? '',
      stderr: r.stderr ?? '',
      failed: r.status !== 0 || !!r.error,
      error: r.error?.code === 'ETIMEDOUT' ? 'timeout' : r.stderr,
      files: outFiles,
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

async function runOne(lang, code, test) {
  if (lang === 'c') {
    const r = await runC(code, test.input, test.files);
    if (r.compileError) return { failed: true, error: r.compileError, stdout: '', files: {} };
    const failed = r.trap !== null || (r.exitCode ?? 0) !== 0;
    return { stdout: r.stdout, failed, error: r.trap?.message ?? r.stderr, files: r.files };
  }
  return runPython(code, test.input, test.files);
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
let filled = 0;
const t0 = Date.now();

for (const lang of LANGS) {
  if (only && LANGS.includes(only) && only !== lang) continue;
  const { allExercises } = loadCourse(root, lang);
  for (const ex of allExercises) {
    if (only && !LANGS.includes(only) && ex.topicId !== only) continue;
    const where = `${lang}/${ex.id}`;

    if (lang === 'c') {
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
  }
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
const fail = (where, msg) => {
  failures++;
  console.error(`  FALLA  ${where}: ${msg}`);
};

for (const lang of LANGS) {
  if (only && only !== lang && only !== 'juegos') continue;
  const { games } = loadCourse(root, lang);

  for (const g of games.outputRush) {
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
    if (!differs && lang === 'c') {
      const [cb, cg] = [await compileC(g.code), await compileC(fixed)];
      differs = countWarnings(cb.diagnostics) > countWarnings(cg.diagnostics);
    }
    if (!differs) fail(where, 'el bug no cambia nada: la versión original se comporta igual que la corregida');
  }

  for (const g of games.parsons) {
    const where = `${lang}/juegos/${g.id}`;
    checked++;
    const n = g.code.split('\n').length;
    if ((g.swap ?? []).some((grp) => !Array.isArray(grp) || grp.some((x) => !(x >= 1 && x <= n)))) fail(where, 'swap inválido');
    const r = await runOne(lang, g.code, { input: g.input ?? '' });
    if (r.failed) fail(where, `el programa ordenado no funciona\n${String(r.error).slice(0, 400)}`);
  }

  for (const g of games.typing) {
    const where = `${lang}/juegos/${g.id}`;
    checked++;
    if (/\t/.test(g.code)) fail(where, 'usa tabulaciones; usa espacios');
    if (lang === 'python') {
      const err = syntaxPython(g.code);
      if (err) fail(where, `error de sintaxis\n${err.slice(0, 400)}`);
    } else if (/int main/.test(g.code)) {
      const c = await compileC(g.code);
      if (!c.ok) fail(where, `no compila\n${c.diagnostics.slice(0, 400)}`);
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

  for (const lang of LANGS) {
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

const secs = ((Date.now() - t0) / 1000).toFixed(1);
console.log(
  `[content] ${checked} tests revisados en ${secs}s, ${failures} fallas, ${warnings} avisos${FILL ? `, ${filled} salidas escritas` : ''}`,
);
process.exit(failures ? 1 : 0);
