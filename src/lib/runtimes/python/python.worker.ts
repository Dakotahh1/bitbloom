// Loads Pyodide (CPython compiled to WebAssembly) from the CDN and runs student code.
// Libraries a program imports (NumPy, pandas, matplotlib, plotnine...) are fetched before it runs.
import PRELUDE from './prelude.py?raw';
import { extraPackagesFor, fetchWheel, loadingNames, type ExtraPackage } from './packages.js';

export const PYODIDE_VERSION = '314.0.8';
const PYODIDE_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
const MAX_OUTPUT = 1 << 20;

interface Pyodide {
  runPython(code: string): unknown;
  setStdout(o: { write: (b: Uint8Array) => number }): void;
  setStderr(o: { write: (b: Uint8Array) => number }): void;
  globals: { get(name: string): (...args: unknown[]) => string };
  loadPackage(names: string | string[], opts?: { messageCallback?: (m: string) => void }): Promise<unknown>;
  loadPackagesFromImports(code: string, opts?: { messageCallback?: (m: string) => void }): Promise<unknown>;
  unpackArchive(buffer: Uint8Array, format: string, opts?: { extractDir?: string }): void;
}

type Msg =
  | { type: 'load' }
  | { type: 'prefetch'; packages: string[] }
  | { type: 'run'; id: number; code: string; input: string; files: Record<string, string> }
  | { type: 'syntax'; id: number; code: string };

interface Figure {
  at: number;
  src: string;
  width: number;
  height: number;
  name?: string;
  title?: string;
}

const post = (m: unknown) => (self as unknown as Worker).postMessage(m);

let pyodide: Promise<Pyodide> | null = null;
let out: Uint8Array[] = [];
let err: Uint8Array[] = [];
let outBytes = 0;
let limited = false;
let echoes: { at: number; text: string }[] = [];
let figures: Figure[] = [];
let eofAt = -1;
let liveId = -1;
let pending = '';
let lastPost = 0;
const dec = new TextDecoder();

const g = self as unknown as Record<string, unknown>;
g.bbEcho = (text: string) => echoes.push({ at: outBytes, text });
g.bbEof = () => {
  if (eofAt < 0) eofAt = outBytes;
};
g.bbFigure = (b64: string, width: number, height: number, name: string, scale: number, title = '') =>
  figures.push({
    at: outBytes,
    src: `data:image/png;base64,${b64}`,
    width: Math.round(width * scale),
    height: Math.round(height * scale),
    name: name || undefined,
    title: title || undefined,
  });

const extrasDone = new Set<string>();
/** Libraries being fetched in the background for the current world, if any. */
let prefetching: { names: string[]; done: Promise<unknown> } | null = null;

/**
 * Installs the extra wheels (checked against their hashes) and what they need from Pyodide.
 * They are pure Python, so unpacking them into site-packages is all installing takes.
 */
async function installExtra(py: Pyodide, p: ExtraPackage, onLoading: (m: string) => void) {
  if (extrasDone.has(p.name)) return;
  await py.loadPackage(p.needs, { messageCallback: onLoading });
  onLoading(`Loading ${p.name}`);
  const site = String(py.runPython('import site; site.getsitepackages()[0]'));
  for (const w of p.wheels) py.unpackArchive(await fetchWheel(w), 'wheel', { extractDir: site });
  py.runPython('import importlib; importlib.invalidate_caches()');
  extrasDone.add(p.name);
}

/** Fetches the libraries a program imports. Returns why it failed, or null. */
async function ensurePackages(py: Pyodide, code: string, id: number): Promise<string | null> {
  const announce = (m: string) => {
    const names = loadingNames(m);
    if (names.length) post({ type: 'packages', id, names, step: 'download' });
  };
  try {
    const imports: string[] = JSON.parse(py.globals.get('_bb_imports')(code));
    // The program may need what the background fetch is still downloading.
    if (prefetching && prefetching.names.some((n) => imports.includes(n))) {
      post({ type: 'packages', id, names: prefetching.names, step: 'download' });
      await prefetching.done;
    }
    for (const p of extraPackagesFor(imports)) await installExtra(py, p, announce);
    // From the list and not the code: it also names what pandas imports by itself.
    const lines = imports.map((name) => `import ${name}`).join('\n');
    await py.loadPackagesFromImports(lines, { messageCallback: announce });
    // First import of each big library, before the program's clock starts.
    const cold: string[] = JSON.parse(py.globals.get('_bb_cold')(JSON.stringify(imports), code));
    if (cold.length) {
      post({ type: 'packages', id, names: cold, step: 'import' });
      py.globals.get('_bb_warm')(JSON.stringify(cold));
    }
    return null;
  } catch (e) {
    return String((e as Error)?.message ?? e);
  }
}

function load(): Promise<Pyodide> {
  pyodide ??= (async () => {
    const mod = await import(/* @vite-ignore */ `${PYODIDE_URL}pyodide.mjs`);
    const py: Pyodide = await mod.loadPyodide({ indexURL: PYODIDE_URL });
    py.setStdout({
      write: (b) => {
        if (limited) return b.length;
        outBytes += b.length;
        if (outBytes > MAX_OUTPUT) {
          limited = true;
          throw new Error('output limit');
        }
        out.push(b.slice());
        pending += dec.decode(b, { stream: true });
        const now = performance.now();
        if (now - lastPost > 60) {
          post({ type: 'output', id: liveId, chunk: pending });
          pending = '';
          lastPost = now;
        }
        return b.length;
      },
    });
    py.setStderr({
      write: (b) => {
        err.push(b.slice());
        return b.length;
      },
    });
    py.runPython(PRELUDE);
    return py;
  })().catch((e) => {
    pyodide = null;
    throw e;
  });
  return pyodide;
}

function concat(chunks: Uint8Array[]) {
  const n = chunks.reduce((s, c) => s + c.length, 0);
  const all = new Uint8Array(n);
  let o = 0;
  for (const c of chunks) {
    all.set(c, o);
    o += c.length;
  }
  return all;
}

self.onmessage = async (event: MessageEvent<Msg>) => {
  const msg = event.data;
  try {
    const py = await load();
    if (msg.type === 'load') {
      post({ type: 'ready' });
      return;
    }
    if (msg.type === 'prefetch') {
      // Best effort: a run that needs these fetches them again if this failed.
      const done = py.loadPackage(msg.packages).catch(() => {});
      prefetching = { names: msg.packages, done };
      await done;
      prefetching = null;
      return;
    }
    if (msg.type === 'syntax') {
      const r = py.globals.get('_bb_check')(msg.code);
      post({ type: 'result', id: msg.id, error: JSON.parse(r) });
      return;
    }
    const packageError = await ensurePackages(py, msg.code, msg.id);
    if (packageError) {
      post({ type: 'result', id: msg.id, result: { packageError } });
      return;
    }
    out = [];
    err = [];
    outBytes = 0;
    limited = false;
    echoes = [];
    figures = [];
    eofAt = -1;
    liveId = msg.id;
    pending = '';
    post({ type: 'started', id: msg.id });
    const t0 = performance.now();
    const raw = py.globals.get('_bb_run')(msg.code, msg.input, JSON.stringify(msg.files ?? {}));
    const ms = performance.now() - t0;
    if (pending) post({ type: 'output', id: msg.id, chunk: pending });
    const r = JSON.parse(raw);
    const bytes = concat(out);
    const text = dec.decode(bytes);
    const ascii = text.length === bytes.length;
    const pos = (at: number) => (ascii ? at : new TextDecoder().decode(bytes.subarray(0, at)).length);
    post({
      type: 'result',
      id: msg.id,
      result: {
        stdout: text,
        stderr: new TextDecoder().decode(concat(err)),
        echoes: echoes.map((e) => ({ at: pos(e.at), text: e.text })),
        figures: figures.map((f) => ({ ...f, at: pos(f.at) })),
        eofAt: eofAt < 0 ? -1 : pos(eofAt),
        exitCode: r.exit,
        error: r.error,
        files: r.files ?? {},
        limited,
        ms,
      },
    });
  } catch (e) {
    post({ type: 'failed', id: 'id' in msg ? msg.id : -1, message: String((e as Error)?.message ?? e) });
  }
};
