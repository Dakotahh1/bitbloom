// Loads Clang (LLVM compiled to WebAssembly) from the CDN and compiles C code.
import { CLANG_CDN, clangJob, OUTPUT_NAME } from './flags.js';

// The data-structure library (list.h, stack.h...), bundled as text: file name -> source.
const LIBRARY: Record<string, string> = Object.fromEntries(
  Object.entries(
    import.meta.glob<string>('./tdas/*.{c,h}', { query: '?raw', import: 'default', eager: true }),
  ).map(([path, text]) => [path.slice(path.lastIndexOf('/') + 1), text]),
);

interface ClangApi {
  runClang(
    args: string[],
    files: Record<string, string | Uint8Array>,
    options: {
      stderr?: (bytes: Uint8Array | null) => void;
      stdout?: (bytes: Uint8Array | null) => void;
      fetchProgress?: (s: { totalLength: number; doneLength: number }) => void;
    },
  ): Promise<Record<string, Uint8Array>>;
}

type Msg =
  | { type: 'load' }
  | { type: 'compile'; id: number; code: string }
  | { type: 'syntax'; id: number; code: string };

let api: Promise<ClangApi> | null = null;
let warmed = false;

const post = (m: unknown, transfer: Transferable[] = []) =>
  (self as unknown as Worker).postMessage(m, transfer);

function load(): Promise<ClangApi> {
  api ??= import(/* @vite-ignore */ CLANG_CDN).catch((e) => {
    api = null;
    throw e;
  });
  return api;
}

let lastProgress = 0;
function progress(s: { totalLength: number; doneLength: number }) {
  const now = performance.now();
  if (now - lastProgress < 120 && s.doneLength < s.totalLength) return;
  lastProgress = now;
  post({ type: 'progress', done: s.doneLength, total: s.totalLength });
}

async function compile(code: string, syntaxOnly: boolean) {
  const { runClang } = await load();
  let diagnostics = '';
  const dec = new TextDecoder();
  const onText = (b: Uint8Array | null) => {
    if (b) diagnostics += dec.decode(b, { stream: true });
  };
  try {
    const job = clangJob(code, LIBRARY, { syntaxOnly });
    const out = await runClang(job.args, job.files, {
      stderr: onText,
      stdout: onText,
      fetchProgress: warmed ? undefined : progress,
    });
    warmed = true;
    return { ok: true, wasm: syntaxOnly ? null : out[OUTPUT_NAME], diagnostics };
  } catch (e) {
    warmed = true;
    if (e && typeof (e as { code?: unknown }).code === 'number')
      return { ok: false, wasm: null, diagnostics };
    throw e;
  }
}

self.onmessage = async (event: MessageEvent<Msg>) => {
  const msg = event.data;
  try {
    if (msg.type === 'load') {
      // A tiny compile downloads and warms up the toolchain.
      await compile('int main(void){return 0;}\n', true);
      post({ type: 'ready' });
      return;
    }
    const r = await compile(msg.code, msg.type === 'syntax');
    const transfer = r.wasm ? [r.wasm.buffer as ArrayBuffer] : [];
    post({ type: 'result', id: msg.id, ok: r.ok, wasm: r.wasm, diagnostics: r.diagnostics }, transfer);
  } catch (e) {
    post({ type: 'failed', id: 'id' in msg ? msg.id : -1, message: String((e as Error)?.message ?? e) });
  }
};
