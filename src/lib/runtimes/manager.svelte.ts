// Single entry point to compile, run and check code in any language.
// Each language runs in Web Workers so the interface never freezes.
import type { LangId, RuntimeId } from '$lib/content/types';
import { languages, runtimeOf } from '$lib/languages/registry';
import type { Diagnostic, RunOptions, RunOutcome, RuntimeState } from './types';
import { explainTrap, parseClang } from './c/diagnostics';
import { explainPython, type PyError } from './python/errors';
import {
  explainCrash,
  explainException,
  explainJavaTrap,
  explainMissing,
  javaTrace,
  studentLine,
  toDiagnostics,
  type JavacDiagnostic,
  type JavaException,
} from './java/diagnostics';

/** Loading state of each engine. Worlds that share an engine share its state. */
export const runtimes = $state<Record<RuntimeId, RuntimeState>>({
  c: { phase: 'idle', progress: 0, message: '' },
  python: { phase: 'idle', progress: 0, message: '' },
  java: { phase: 'idle', progress: 0, message: '' },
});

const IDLE_MS = 10 * 60 * 1000;
const DEFAULT_TIMEOUT = 4000;
/** Longest wait for libraries to download before a program starts. */
const PACKAGE_WAIT = 180_000;
/** Longest wait for Java's runner to start a program (the first time it loads from the CDN). */
const JAVA_START_WAIT = 60_000;

type Handler = {
  resolve: (v: any) => void;
  reject: (e: Error) => void;
  onOutput?: (chunk: string) => void;
  /** Any other message about this call (the program started, libraries loading...). */
  onMessage?: (msg: any) => void;
};

class WorkerClient {
  private worker: Worker | null = null;
  private pending = new Map<number, Handler>();
  private seq = 0;
  private idleTimer: ReturnType<typeof setTimeout> | undefined;
  constructor(
    private readonly create: () => Worker,
    private readonly onEvent: (msg: any) => void = () => {},
    private readonly idleMs = 0,
  ) {}

  get alive() {
    return this.worker !== null;
  }

  private ensure(): Worker {
    if (this.worker) return this.worker;
    const w = this.create();
    w.onmessage = (e: MessageEvent) => {
      const msg = e.data;
      const h = typeof msg.id === 'number' ? this.pending.get(msg.id) : undefined;
      if (msg.type === 'output') h?.onOutput?.(msg.chunk);
      else if (msg.type === 'result' && h) {
        this.pending.delete(msg.id);
        h.resolve(msg);
      } else if (msg.type === 'failed' && h) {
        this.pending.delete(msg.id);
        h.reject(new Error(msg.message));
      } else if (h) h.onMessage?.(msg);
      else this.onEvent(msg);
    };
    w.onerror = (e) => {
      e.preventDefault();
      this.kill(new Error(e.message || 'El proceso se detuvo'));
    };
    this.worker = w;
    return w;
  }

  send(msg: object) {
    this.ensure().postMessage(msg);
    this.touch();
  }

  call<T>(
    msg: object,
    opts: { onOutput?: (c: string) => void; onMessage?: (m: any) => void; transfer?: Transferable[] } = {},
  ): Promise<T> {
    const id = ++this.seq;
    const w = this.ensure();
    this.touch();
    return new Promise<T>((resolve, reject) => {
      this.pending.set(id, { resolve, reject, onOutput: opts.onOutput, onMessage: opts.onMessage });
      w.postMessage({ ...msg, id }, opts.transfer ?? []);
    });
  }

  kill(reason = new Error('cancelado')) {
    this.worker?.terminate();
    this.worker = null;
    clearTimeout(this.idleTimer);
    for (const h of this.pending.values()) h.reject(reason);
    this.pending.clear();
  }

  private touch() {
    if (!this.idleMs) return;
    clearTimeout(this.idleTimer);
    this.idleTimer = setTimeout(() => {
      if (this.pending.size === 0) {
        this.kill();
        this.onEvent({ type: 'idle-unloaded' });
      }
    }, this.idleMs);
  }
}

class TimeoutError extends Error {}
class StoppedError extends Error {}

const STOPPED = { title: 'Ejecución detenida', detail: 'Detuviste el programa.', raw: 'stopped' };

function withTimeout<T>(p: Promise<T>, ms: number, onTimeout: () => void): Promise<T> {
  return timed(p, ms, onTimeout).promise;
}

/** Like withTimeout, and `restart(ms)` sets a new limit counted from now. */
function timed<T>(p: Promise<T>, ms: number, onTimeout: () => void) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let fail: (e: Error) => void = () => {};
  const restart = (limit: number) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      onTimeout();
      fail(new TimeoutError('timeout'));
    }, limit);
  };
  const promise = new Promise<T>((resolve, reject) => {
    fail = reject;
    restart(ms);
    p.then(
      (v) => {
        clearTimeout(timer);
        resolve(v);
      },
      (e) => {
        clearTimeout(timer);
        reject(e);
      },
    );
  });
  return { promise, restart };
}

function emptyOutcome(partial: Partial<RunOutcome>): RunOutcome {
  return {
    status: 'ok',
    stdout: '',
    stderr: '',
    echoes: [],
    eofAt: -1,
    exitCode: null,
    diagnostics: [],
    files: {},
    figures: [],
    ms: 0,
    ...partial,
  };
}

/** Plain copy of a file map: reactive proxies from component state cannot be posted to a worker. */
function plainFiles(files: RunOptions['files']): Record<string, string> {
  return files ? $state.snapshot(files) : {};
}

/** The engine state a world shows. */
export const runtimeState = (lang: LangId): RuntimeState => runtimes[runtimeOf(lang)];

function setState(rt: RuntimeId, patch: Partial<RuntimeState>) {
  Object.assign(runtimes[rt], patch);
}

// ---------------------------------------------------------------- C

interface CompileResult {
  ok: boolean;
  wasm: Uint8Array | null;
  diagnostics: Diagnostic[];
  raw: string;
}

const compileCache = new Map<string, CompileResult>();

const cCompiler = new WorkerClient(
  () => new Worker(new URL('./c/compiler.worker.ts', import.meta.url), { type: 'module' }),
  (msg) => {
    if (msg.type === 'progress') {
      setState('c', {
        phase: 'loading',
        progress: msg.total ? Math.min(1, msg.done / msg.total) : -1,
        message: 'Descargando el compilador de C',
      });
    } else if (msg.type === 'ready')
      setState('c', { phase: 'ready', progress: 1, message: 'Compilador listo' });
    else if (msg.type === 'idle-unloaded') setState('c', { phase: 'idle', progress: 0, message: '' });
  },
  IDLE_MS,
);
const cRunner = new WorkerClient(
  () => new Worker(new URL('./c/runner.worker.ts', import.meta.url), { type: 'module' }),
);

function hash(s: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619);
    h2 = (h2 * 31 + c) | 0;
  }
  return `${(h1 >>> 0).toString(36)}${(h2 >>> 0).toString(36)}${s.length}`;
}

async function compileC(code: string): Promise<CompileResult> {
  const cached = compileCache.get(code);
  if (cached) return cached;
  if (runtimes.c.phase !== 'ready')
    setState('c', { phase: 'loading', progress: -1, message: 'Preparando el compilador de C' });
  try {
    const r = await cCompiler.call<{ ok: boolean; wasm: Uint8Array | null; diagnostics: string }>({
      type: 'compile',
      code,
    });
    setState('c', { phase: 'ready', progress: 1, message: 'Compilador listo' });
    const result: CompileResult = {
      ok: r.ok,
      wasm: r.wasm,
      diagnostics: parseClang(r.diagnostics, code),
      raw: r.diagnostics,
    };
    compileCache.set(code, result);
    if (compileCache.size > 24) compileCache.delete(compileCache.keys().next().value!);
    return result;
  } catch (e) {
    setState('c', { phase: 'error', message: 'No se pudo cargar el compilador. Revisa tu conexión.' });
    throw e;
  }
}

async function runC(code: string, opts: RunOptions): Promise<RunOutcome> {
  const c = await compileC(code);
  if (!c.ok || !c.wasm) {
    return emptyOutcome({ status: 'compile-error', diagnostics: c.diagnostics, stderr: c.raw });
  }
  let live = '';
  const onOutput = (chunk: string) => {
    live += chunk;
    opts.onOutput?.(chunk);
  };
  try {
    const msg = await withTimeout(
      cRunner.call<{ result: any }>(
        {
          key: hash(code),
          wasm: c.wasm,
          input: opts.input ?? '',
          files: plainFiles(opts.files),
          tokens: !!opts.judge,
        },
        { onOutput },
      ),
      opts.timeoutMs ?? DEFAULT_TIMEOUT,
      () => cRunner.kill(),
    );
    const r = msg.result;
    const base = {
      stdout: r.stdout,
      stderr: r.stderr,
      echoes: r.echoes,
      eofAt: r.eofAt,
      exitCode: r.exitCode,
      diagnostics: c.diagnostics,
      files: r.files,
      ms: r.ms,
    };
    if (r.trap) {
      const t = explainTrap(r.trap.kind, r.stderr);
      return emptyOutcome({
        ...base,
        status: r.trap.kind === 'output-limit' ? 'output-limit' : 'runtime-error',
        error: { title: t.title, detail: t.detail, raw: r.trap.message },
      });
    }
    return emptyOutcome({ ...base, status: 'ok' });
  } catch (e) {
    if (e instanceof StoppedError) return emptyOutcome({ status: 'stopped', stdout: live, error: STOPPED });
    if (e instanceof TimeoutError) {
      return emptyOutcome({
        status: 'timeout',
        stdout: live,
        diagnostics: c.diagnostics,
        error: timeoutError(opts),
      });
    }
    return emptyOutcome({ status: 'internal-error', error: internalError(e) });
  }
}

// ---------------------------------------------------------------- Python

let pyReady = false;
/** Worlds whose usual libraries the current Python worker was asked to fetch. */
const prefetched = new Set<LangId>();
const py = new WorkerClient(
  () => new Worker(new URL('./python/python.worker.ts', import.meta.url), { type: 'module' }),
  (msg) => {
    if (msg.type === 'ready') {
      pyReady = true;
      setState('python', { phase: 'ready', progress: 1, message: 'Python listo' });
    } else if (msg.type === 'idle-unloaded') {
      pyReady = false;
      setState('python', { phase: 'idle', progress: 0, message: '' });
    }
  },
  IDLE_MS,
);

function ensurePython() {
  if (pyReady || runtimes.python.phase === 'loading') return;
  // A new worker starts without any library.
  prefetched.clear();
  setState('python', { phase: 'loading', progress: -1, message: 'Cargando Python' });
  py.send({ type: 'load' });
}

function pyDiagnostic(err: PyError): Diagnostic {
  const ex = explainPython(err);
  return {
    line: err.line ?? 1,
    col: err.col ?? 1,
    severity: 'error',
    raw: `${err.type}: ${err.message}`,
    message: `${ex.title}: ${ex.detail}`,
    tip: ex.tip,
    notes: [],
  };
}

async function runPython(code: string, opts: RunOptions): Promise<RunOutcome> {
  ensurePython();
  let live = '';
  const onOutput = (chunk: string) => {
    live += chunk;
    opts.onOutput?.(chunk);
  };
  // Before the program starts, Pyodide may still be loading and the libraries it imports may be
  // downloading; only the program itself is timed, from the moment it starts.
  const runMs = opts.timeoutMs ?? DEFAULT_TIMEOUT;
  const loadWait = (pyReady ? 0 : 60000) + PACKAGE_WAIT;
  let clock: { restart: (ms: number) => void } | undefined;
  const onMessage = (m: { type: string; names?: string[]; step?: 'download' | 'import' }) => {
    if (m.type === 'packages') opts.onPackages?.(m.names ?? [], m.step ?? 'download');
    else if (m.type === 'started') clock?.restart(runMs);
  };
  try {
    const call = py.call<{ result: any }>(
      { type: 'run', code, input: opts.input ?? '', files: plainFiles(opts.files) },
      { onOutput, onMessage },
    );
    const run = timed(call, runMs + loadWait, () => {
      py.kill();
      pyReady = false;
      setState('python', { phase: 'idle', progress: 0, message: 'Python se reinició' });
    });
    clock = run;
    const msg = await run.promise;
    const r = msg.result;
    if (r.packageError) {
      return emptyOutcome({
        status: 'internal-error',
        error: {
          title: 'No se pudo descargar una librería',
          detail:
            'Las librerías se descargan la primera vez que las importas y después quedan guardadas. Revisa tu conexión e intenta de nuevo.',
          raw: r.packageError,
        },
      });
    }
    const err: PyError | null = r.error;
    const base = {
      stdout: r.stdout,
      stderr: r.stderr,
      echoes: r.echoes,
      eofAt: r.eofAt,
      exitCode: r.exitCode,
      files: r.files,
      figures: r.figures ?? [],
      ms: r.ms,
    };
    if (r.limited) {
      const t = explainTrap('output-limit', '');
      return emptyOutcome({
        ...base,
        status: 'output-limit',
        error: { title: t.title, detail: t.detail, raw: '' },
      });
    }
    if (err) {
      const ex = explainPython(err);
      const isSyntax = /SyntaxError|IndentationError|TabError/.test(err.type);
      return emptyOutcome({
        ...base,
        status: isSyntax ? 'compile-error' : 'runtime-error',
        diagnostics: [pyDiagnostic(err)],
        error: {
          title: ex.title,
          detail: ex.tip ? `${ex.detail} ${ex.tip}` : ex.detail,
          line: err.line ?? undefined,
          raw: err.trace,
        },
      });
    }
    return emptyOutcome({ ...base, status: 'ok' });
  } catch (e) {
    if (e instanceof StoppedError) return emptyOutcome({ status: 'stopped', stdout: live, error: STOPPED });
    if (e instanceof TimeoutError)
      return emptyOutcome({ status: 'timeout', stdout: live, error: timeoutError(opts) });
    pyReady = false;
    setState('python', { phase: 'error', message: 'No se pudo cargar Python. Revisa tu conexión.' });
    return emptyOutcome({ status: 'internal-error', error: internalError(e) });
  }
}

// ---------------------------------------------------------------- Java

interface JavaBuild {
  ok: boolean;
  wasm: Uint8Array | null;
  diagnostics: Diagnostic[];
  raw: string;
  /** The file javac expects the program in, named after its public class. */
  fileName: string;
}

interface JavaRun {
  stdout: string;
  stderr: string;
  echoes: RunOutcome['echoes'];
  eofAt: number;
  exitCode: number;
  exception: JavaException | null;
  trap: { message: string; frames: { cls: string; method: string; line: number }[] } | null;
  limited: boolean;
  files: Record<string, string>;
  ms: number;
}

const javaCache = new Map<string, JavaBuild>();

const javaCompiler = new WorkerClient(
  () => new Worker(new URL('./java/compiler.worker.ts', import.meta.url), { type: 'module' }),
  (msg) => {
    if (msg.type === 'progress') {
      setState('java', {
        phase: 'loading',
        progress: msg.total ? Math.min(1, msg.done / msg.total) : -1,
        message: 'Descargando el compilador de Java',
      });
    } else if (msg.type === 'ready')
      setState('java', { phase: 'ready', progress: 1, message: 'Compilador listo' });
    else if (msg.type === 'load-failed')
      setState('java', { phase: 'error', message: 'No se pudo cargar Java. Revisa tu conexión.' });
    else if (msg.type === 'idle-unloaded') setState('java', { phase: 'idle', progress: 0, message: '' });
  },
  IDLE_MS,
);
const javaRunner = new WorkerClient(
  () => new Worker(new URL('./java/runner.worker.ts', import.meta.url), { type: 'module' }),
);

type JavacReply = {
  ok: boolean;
  wasm: Uint8Array | null;
  diagnostics: JavacDiagnostic[];
  missing?: string;
  crash?: string;
  fileName: string;
};

function javaDiagnostics(r: JavacReply): Diagnostic[] {
  if (r.missing) return [explainMissing(r.missing)];
  const list = toDiagnostics(r.diagnostics);
  if (r.crash && !list.some((d) => d.severity === 'error')) list.push(explainCrash(r.crash));
  return list;
}

async function compileJava(code: string): Promise<JavaBuild> {
  const cached = javaCache.get(code);
  if (cached) return cached;
  if (runtimes.java.phase !== 'ready')
    setState('java', { phase: 'loading', progress: -1, message: 'Preparando el compilador de Java' });
  try {
    const r = await javaCompiler.call<JavacReply>({ type: 'compile', code });
    setState('java', { phase: 'ready', progress: 1, message: 'Compilador listo' });
    const diagnostics = javaDiagnostics(r);
    const result: JavaBuild = {
      ok: r.ok && !!r.wasm,
      wasm: r.wasm,
      diagnostics,
      raw: r.crash ?? diagnostics.map((d) => `${d.line}:${d.col}: ${d.raw}`).join('\n'),
      fileName: r.fileName,
    };
    // A crash may be the engine's and not the program's: try again next time.
    if (!r.crash) {
      javaCache.set(code, result);
      if (javaCache.size > 24) javaCache.delete(javaCache.keys().next().value!);
    }
    return result;
  } catch (e) {
    setState('java', { phase: 'error', message: 'No se pudo cargar el compilador. Revisa tu conexión.' });
    throw e;
  }
}

async function runJava(code: string, opts: RunOptions): Promise<RunOutcome> {
  let c: JavaBuild;
  try {
    c = await compileJava(code);
  } catch (e) {
    return emptyOutcome({ status: 'internal-error', error: internalError(e) });
  }
  if (!c.ok || !c.wasm) {
    return emptyOutcome({ status: 'compile-error', diagnostics: c.diagnostics, stderr: c.raw });
  }
  let live = '';
  const onOutput = (chunk: string) => {
    live += chunk;
    opts.onOutput?.(chunk);
  };
  // The first run loads the runner from the CDN: only the program itself is timed.
  const runMs = opts.timeoutMs ?? DEFAULT_TIMEOUT;
  let clock: { restart: (ms: number) => void } | undefined;
  try {
    const call = javaRunner.call<{ result: JavaRun }>(
      {
        wasm: c.wasm,
        input: opts.input ?? '',
        files: plainFiles(opts.files),
        tokens: !!opts.judge,
      },
      {
        onOutput,
        onMessage: (m: { type: string }) => {
          if (m.type === 'started') clock?.restart(runMs);
        },
      },
    );
    const run = timed(call, runMs + JAVA_START_WAIT, () => javaRunner.kill());
    clock = run;
    const r = (await run.promise).result;
    const base = {
      stdout: r.stdout,
      stderr: r.stderr,
      echoes: r.echoes,
      eofAt: r.eofAt,
      exitCode: r.exitCode,
      diagnostics: c.diagnostics,
      files: r.files,
      ms: r.ms,
    };
    if (r.limited) {
      const t = explainTrap('output-limit', '');
      return emptyOutcome({
        ...base,
        status: 'output-limit',
        error: { title: t.title, detail: t.detail, raw: '' },
      });
    }
    const { fileName } = c;
    if (r.exception) {
      const e = r.exception;
      const ex = explainException(e);
      return emptyOutcome({
        ...base,
        status: 'runtime-error',
        error: {
          title: ex.title,
          detail: ex.detail,
          line: studentLine(e.frames),
          raw: javaTrace(e.cls, e.message, e.frames, fileName, e.cause),
        },
      });
    }
    if (r.trap) {
      const t = explainJavaTrap(r.trap.message, r.trap.frames);
      return emptyOutcome({
        ...base,
        status: 'runtime-error',
        error: {
          title: t.title,
          detail: t.detail,
          line: studentLine(r.trap.frames),
          raw: javaTrace(t.cls, '', r.trap.frames, fileName),
        },
      });
    }
    return emptyOutcome({ ...base, status: 'ok' });
  } catch (e) {
    if (e instanceof StoppedError) return emptyOutcome({ status: 'stopped', stdout: live, error: STOPPED });
    if (e instanceof TimeoutError) {
      return emptyOutcome({
        status: 'timeout',
        stdout: live,
        diagnostics: c.diagnostics,
        error: timeoutError(opts),
      });
    }
    return emptyOutcome({ status: 'internal-error', error: internalError(e) });
  }
}

// ---------------------------------------------------------------- shared

function timeoutError(opts: RunOptions) {
  const secs = ((opts.timeoutMs ?? DEFAULT_TIMEOUT) / 1000).toFixed(0);
  return {
    title: 'El programa tardó demasiado',
    detail: `Se detuvo después de ${secs} s. Lo más probable es un ciclo que nunca termina, o que el programa espera un dato que no le diste.`,
    raw: 'timeout',
  };
}

function internalError(e: unknown) {
  return {
    title: 'No se pudo ejecutar',
    detail: 'Hubo un problema al preparar el entorno. Revisa tu conexión a internet e intenta de nuevo.',
    raw: String((e as Error)?.message ?? e),
  };
}

/** Starts downloading a runtime in the background so the first run feels instant. */
export function preload(lang: LangId) {
  const rt = runtimeOf(lang);
  if (rt === 'java') {
    if (runtimes.java.phase === 'ready' || runtimes.java.phase === 'loading') return;
    setState('java', { phase: 'loading', progress: -1, message: 'Preparando el compilador de Java' });
    javaCompiler.send({ type: 'load' });
    return;
  }
  if (rt === 'python') {
    ensurePython();
    // A world's usual libraries follow once Python is up.
    const packages = languages[lang].prefetch;
    if (packages?.length && !prefetched.has(lang)) {
      prefetched.add(lang);
      py.send({ type: 'prefetch', packages });
    }
    return;
  }
  if (runtimes.c.phase === 'ready' || runtimes.c.phase === 'loading') return;
  setState('c', { phase: 'loading', progress: -1, message: 'Preparando el compilador de C' });
  cCompiler.send({ type: 'load' });
}

export function runCode(lang: LangId, code: string, opts: RunOptions = {}): Promise<RunOutcome> {
  const rt = runtimeOf(lang);
  if (rt === 'c') return runC(code, opts);
  if (rt === 'java') return runJava(code, opts);
  return runPython(code, opts);
}

/** Fast check used while typing: only syntax and compiler warnings, no execution. */
export async function checkCode(lang: LangId, code: string): Promise<Diagnostic[] | null> {
  const rt = runtimeOf(lang);
  if (runtimes[rt].phase !== 'ready') return null;
  try {
    if (rt === 'c') {
      const r = await cCompiler.call<{ diagnostics: string }>({ type: 'syntax', code });
      return parseClang(r.diagnostics, code);
    }
    if (rt === 'java') {
      const r = await javaCompiler.call<JavacReply>({ type: 'syntax', code });
      return javaDiagnostics(r);
    }
    const r = await py.call<{ error: PyError | null }>({ type: 'syntax', code });
    return r.error ? [pyDiagnostic(r.error)] : [];
  } catch {
    return null;
  }
}

/** Stops whatever is running in that language. */
export function stop(lang: LangId) {
  const rt = runtimeOf(lang);
  if (rt === 'c') cRunner.kill(new StoppedError('detenido'));
  else if (rt === 'java') javaRunner.kill(new StoppedError('detenido'));
  else {
    py.kill(new StoppedError('detenido'));
    pyReady = false;
    setState('python', { phase: 'idle', progress: 0, message: '' });
  }
}
