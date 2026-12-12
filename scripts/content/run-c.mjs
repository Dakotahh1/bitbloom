// Compiles and runs C in Node with the same toolchain the browser uses.
import { runClang } from '@yowasp/clang';
import { clangArgs, clangFiles, OUTPUT_NAME } from '../../src/lib/runtimes/c/flags.js';
import { runWasi, decodeResult } from '../../src/lib/runtimes/c/wasi-run.js';

const cache = new Map();

export async function compileC(code) {
  if (cache.has(code)) return cache.get(code);
  let diag = '';
  const dec = new TextDecoder();
  let result;
  try {
    const out = await runClang(clangArgs(), clangFiles(code), {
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
  return { ...decodeResult(runWasi(c.module, { input, files })), diagnostics: c.diagnostics };
}
