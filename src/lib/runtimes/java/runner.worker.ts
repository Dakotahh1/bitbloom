// Runs a Java program built by the compiler worker. A program that never ends blocks this worker,
// so the app stops it by terminating the worker and starting a new one.
import { JAVA_ASSETS, JAVA_CDN, runJavaModule } from './engine.js';

type Run = { id: number; wasm: Uint8Array; input: string; files: Record<string, string>; tokens: boolean };
type Loader = { load: (input: Uint8Array, opts?: object) => Promise<unknown> };

const post = (m: unknown) => (self as unknown as Worker).postMessage(m);

let loader: Promise<Loader> | null = null;
/** Turns the addresses in a stack into classes and lines; fetched once, not on every run. */
let deobfuscator: Promise<Uint8Array<ArrayBuffer> | null> | null = null;

function getDeobfuscator() {
  deobfuscator ??= fetch(JAVA_CDN + JAVA_ASSETS.deobfuscator)
    .then((r) => (r.ok ? r.arrayBuffer() : null))
    .then((b) => (b ? new Uint8Array(b) : null))
    // Without it errors still name the method, only not the line.
    .catch(() => null);
  return deobfuscator;
}

self.onmessage = async (e: MessageEvent<Run>) => {
  const { id, wasm, input, files, tokens } = e.data;
  try {
    loader ??= import(/* @vite-ignore */ JAVA_CDN + JAVA_ASSETS.runtime) as Promise<Loader>;
    const [{ load }, deob] = await Promise.all([loader, getDeobfuscator()]);
    const result = await runJavaModule(load as never, wasm, {
      input,
      files,
      tokens,
      deobfuscator: deob ?? undefined,
      onOutput: (chunk: string) => post({ type: 'output', id, chunk }),
      onStart: () => post({ type: 'started', id }),
    });
    post({ type: 'result', id, result });
  } catch (err) {
    loader = null;
    post({ type: 'failed', id, message: String((err as Error)?.message ?? err) });
  }
};
