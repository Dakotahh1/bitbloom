// Compiles and runs C in Node with the same toolchain the browser uses.
import { readdirSync, readFileSync } from 'node:fs';
import { runClang } from '@yowasp/clang';
import { clangJob, OUTPUT_NAME } from '../../src/lib/runtimes/c/flags.js';
import { runWasi, decodeResult } from '../../src/lib/runtimes/c/wasi-run.js';

// The data-structure library students include (list.h, stack.h...), as the app bundles it.
const libraryDir = new URL('../../src/lib/runtimes/c/tdas/', import.meta.url);
export const LIBRARY = Object.fromEntries(
  readdirSync(libraryDir)
    .filter((name) => /\.[ch]$/.test(name))
    .map((name) => [name, readFileSync(new URL(name, libraryDir), 'utf8')]),
);

const cache = new Map();

export async function compileC(code) {
  if (cache.has(code)) return cache.get(code);
  let diag = '';
  const dec = new TextDecoder();
  let result;
  try {
    const job = clangJob(code, LIBRARY);
    const out = await runClang(job.args, job.files, {
      stderr: (b) => {
        if (b) diag += dec.decode(b, { stream: true });
      },
    });
    result = { ok: true, module: await WebAssembly.compile(out[OUTPUT_NAME]), diagnostics: diag };
  } catch (e) {
    if (e && typeof e.code === 'number') result = { ok: false, diagnostics: diag };
    else throw e;
  }
  cache.set(code, result);
  return result;
}

export async function runC(code, input, files) {
  const c = await compileC(code);
  if (!c.ok) return { compileError: c.diagnostics };
  const t0 = performance.now();
  const result = decodeResult(runWasi(c.module, { input, files }));
  return { ...result, diagnostics: c.diagnostics, ms: performance.now() - t0 };
}
