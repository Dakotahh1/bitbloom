// Runs one compiled C program. The main thread terminates this worker on timeout.
import { runWasi, decodeResult } from './wasi-run.js';

interface RunMsg {
  id: number;
  key: string;
  wasm: Uint8Array;
  input: string;
  files: Record<string, string>;
  tokens: boolean;
}

const post = (m: unknown) => (self as unknown as Worker).postMessage(m);
const modules = new Map<string, WebAssembly.Module>();

self.onmessage = (event: MessageEvent<RunMsg>) => {
  const { id, key, wasm, input, files, tokens } = event.data;
  try {
    let module = modules.get(key);
    if (!module) {
      module = new WebAssembly.Module(wasm as BufferSource);
      modules.clear();
      modules.set(key, module);
    }
    const dec = new TextDecoder();
    let pending = '';
    let last = performance.now();
    const result = runWasi(module, {
      input,
      files,
      tokens,
      onStdout: (b: Uint8Array) => {
        pending += dec.decode(b, { stream: true });
        const now = performance.now();
        if (now - last > 60) {
          post({ type: 'output', id, chunk: pending });
          pending = '';
          last = now;
        }
      },
    });
    if (pending) post({ type: 'output', id, chunk: pending });
    post({ type: 'result', id, result: decodeResult(result) });
  } catch (e) {
    post({ type: 'failed', id, message: String((e as Error)?.message ?? e) });
  }
};
