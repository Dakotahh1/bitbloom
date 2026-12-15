// Loads javac and TeaVM (WebAssembly) from the CDN and turns Java source into a module that runs
// in the runner worker. Kept apart from the runner so stopping a program keeps the compiler.
import { createJavaCompiler, JAVA_ASSETS, JAVA_CDN } from './engine.js';

type Msg =
  | { type: 'load' }
  | { type: 'compile'; id: number; code: string }
  | { type: 'syntax'; id: number; code: string };

interface JavaCompiler {
  compile(
    code: string,
    opts?: { generate?: boolean },
  ): {
    ok: boolean;
    wasm: Uint8Array | null;
    diagnostics: unknown[];
    missing?: string;
    crash?: string;
    fileName: string;
  };
}

const post = (m: unknown, transfer: Transferable[] = []) =>
  (self as unknown as Worker).postMessage(m, transfer);

// Sizes of the files as served, for the download bar (the CDN compresses them, so the response
// does not say how many bytes are coming).
const SIZES: Record<string, number> = {
  [JAVA_ASSETS.compiler]: 5_459_727,
  [JAVA_ASSETS.classlib]: 2_367_751,
  [JAVA_ASSETS.sdk]: 221_666,
};
const TOTAL = Object.values(SIZES).reduce((a, b) => a + b, 0);
const done: Record<string, number> = {};
let lastProgress = 0;

function progress(name: string, bytes: number) {
  done[name] = bytes;
  const now = performance.now();
  const sum = Object.values(done).reduce((a, b) => a + b, 0);
  if (now - lastProgress < 120 && sum < TOTAL) return;
  lastProgress = now;
  post({ type: 'progress', done: Math.min(sum, TOTAL), total: TOTAL });
}

async function fetchBytes(name: string): Promise<Int8Array> {
  const res = await fetch(JAVA_CDN + name);
  if (!res.ok || !res.body) throw new Error(`No se pudo descargar ${name} (${res.status})`);
  const reader = res.body.getReader();
  const parts: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done: end, value } = await reader.read();
    if (end) break;
    parts.push(value);
    size += value.length;
    progress(name, size);
  }
  const out = new Int8Array(size);
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

let files: Promise<{
  load: (input: Int8Array | string, opts?: object) => Promise<unknown>;
  compiler: Int8Array;
  sdk: Int8Array;
  classlib: Int8Array;
}> | null = null;
let compiler: Promise<JavaCompiler> | null = null;

function getFiles() {
  files ??= (async () => {
    const runtime = await import(/* @vite-ignore */ JAVA_CDN + JAVA_ASSETS.runtime);
    const [compilerBytes, sdk, classlib] = await Promise.all([
      fetchBytes(JAVA_ASSETS.compiler),
      fetchBytes(JAVA_ASSETS.sdk),
      fetchBytes(JAVA_ASSETS.classlib),
    ]);
    return { load: runtime.load, compiler: compilerBytes, sdk, classlib };
  })().catch((e) => {
    files = null;
    throw e;
  });
  return files;
}

function getCompiler(): Promise<JavaCompiler> {
  compiler ??= (async () => {
    const f = await getFiles();
    const c = (await createJavaCompiler(f.load as never, {
      compiler: f.compiler,
      sdk: f.sdk,
      classlib: f.classlib,
    })) as JavaCompiler;
    post({ type: 'ready' });
    return c;
  })().catch((e) => {
    compiler = null;
    throw e;
  });
  return compiler;
}

self.onmessage = async (e: MessageEvent<Msg>) => {
  const msg = e.data;
  if (msg.type === 'load') {
    getCompiler().catch((err) => post({ type: 'load-failed', message: String(err?.message ?? err) }));
    return;
  }
  try {
    const c = await getCompiler();
    const r = c.compile(msg.code, { generate: msg.type === 'compile' });
    // javac breaks after some crashes (an integer division by a literal 0): start a fresh one.
    if (r.crash) compiler = null;
    post(
      {
        type: 'result',
        id: msg.id,
        ok: r.ok,
        wasm: r.wasm,
        diagnostics: r.diagnostics,
        missing: r.missing,
        crash: r.crash,
        fileName: r.fileName,
      },
      r.wasm ? [r.wasm.buffer] : [],
    );
  } catch (err) {
    post({ type: 'failed', id: msg.id, message: String((err as Error)?.message ?? err) });
  }
};
