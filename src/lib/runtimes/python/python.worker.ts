// Loads Pyodide (CPython compiled to WebAssembly) from the CDN and runs student code.
import PRELUDE from './prelude.py?raw';

export const PYODIDE_VERSION = '314.0.8';
const PYODIDE_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
const MAX_OUTPUT = 1 << 20;

interface Pyodide {
  runPython(code: string): unknown;
  setStdout(o: { write: (b: Uint8Array) => number }): void;
  setStderr(o: { write: (b: Uint8Array) => number }): void;
  globals: { get(name: string): (...args: unknown[]) => string };
}

type Msg =
  | { type: 'load' }
  | { type: 'run'; id: number; code: string; input: string; files: Record<string, string> }
  | { type: 'syntax'; id: number; code: string };

const post = (m: unknown) => (self as unknown as Worker).postMessage(m);

let pyodide: Promise<Pyodide> | null = null;
let out: Uint8Array[] = [];
let err: Uint8Array[] = [];
let outBytes = 0;
let limited = false;
let echoes: { at: number; text: string }[] = [];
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
    if (msg.type === 'syntax') {
      const r = py.globals.get('_bb_check')(msg.code);
      post({ type: 'result', id: msg.id, error: JSON.parse(r) });
      return;
    }
    out = [];
    err = [];
    outBytes = 0;
    limited = false;
    echoes = [];
    eofAt = -1;
    liveId = msg.id;
    pending = '';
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
