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

function fillFile(file, outputs) {
  const src = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const { meta, body } = splitFrontmatter(src, file);
  meta.tests.forEach((t, i) => {
    if (outputs[i] !== undefined) t.out = outputs[i];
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
    for (const [i, test] of ex.tests.entries()) {
      checked++;
      const r = await runOne(lang, ex.solution, test);
      if (r.failed) {
        failures++;
        console.error(`  FALLA  ${where} test ${test.name}: la solución terminó con error\n${String(r.error).slice(0, 600)}`);
        continue;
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
      for (const [name, want] of Object.entries(test.expectedFiles ?? {})) {
        if (normalize(r.files[name]) !== normalize(want)) {
          failures++;
          console.error(`  FALLA  ${where} test ${test.name}: el archivo ${name} no coincide`);
        }
      }
    }

    if (Object.keys(fills).length) {
      if (FILL) {
        fillFile(ex._file, fills);
        filled += Object.keys(fills).length;
      } else {
        failures++;
        console.error(`  FALLA  ${where}: hay tests sin salida esperada (usa --fill)`);
      }
    }
  }
}

const secs = ((Date.now() - t0) / 1000).toFixed(1);
console.log(
  `[content] ${checked} tests revisados en ${secs}s, ${failures} fallas, ${warnings} avisos${FILL ? `, ${filled} salidas escritas` : ''}`,
);
process.exit(failures ? 1 : 0);
