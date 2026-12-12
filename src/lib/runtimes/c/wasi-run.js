// Runs a compiled C program (wasm32-wasip1) with an in-memory WASI system.
// Shared by the browser runner worker and the Node content validator.
import { WASI, Fd, Inode, File, ConsoleStdout, PreopenDirectory, wasi } from '@bjorn3/browser_wasi_shim';

export class OutputLimitError extends Error {}

const isSpace = (b) => b === 32 || b === 9 || b === 10 || b === 13;

/**
 * stdin that hands out one line (or one token) per read, so we know where in the
 * output each piece of input was consumed. Token mode is used by the judge: with
 * "3 4" on one line, each scanf still triggers its own read.
 */
class LineStdin extends Fd {
  constructor(bytes, onRead, tokens) {
    super();
    this.data = bytes;
    this.pos = 0;
    this.onRead = onRead;
    this.tokens = tokens;
    this.ino = Inode.issue_ino();
  }
  fd_fdstat_get() {
    const s = new wasi.Fdstat(wasi.FILETYPE_CHARACTER_DEVICE, 0);
    s.fs_rights_base = BigInt(wasi.RIGHTS_FD_READ);
    return { ret: 0, fdstat: s };
  }
  fd_filestat_get() {
    return { ret: 0, filestat: new wasi.Filestat(this.ino, wasi.FILETYPE_CHARACTER_DEVICE, 0n) };
  }
  fd_read(size) {
    if (this.pos >= this.data.length) {
      this.onRead(null);
      return { ret: 0, data: new Uint8Array(0) };
    }
    let end;
    if (this.tokens) {
      const d = this.data;
      end = this.pos;
      while (end < d.length && isSpace(d[end])) end++;
      while (end < d.length && !isSpace(d[end])) end++;
      while (end < d.length && (d[end] === 32 || d[end] === 9 || d[end] === 13)) end++;
      if (end < d.length && d[end] === 10) end++;
    } else {
      end = this.data.indexOf(10, this.pos);
      end = end === -1 ? this.data.length : end + 1;
    }
    end = Math.min(end, this.pos + Number(size));
    const chunk = this.data.slice(this.pos, end);
    this.pos = end;
    this.onRead(chunk);
    return { ret: 0, data: chunk };
  }
}

const enc = new TextEncoder();

/**
 * @param {WebAssembly.Module} module
 * @param {{ input?: string, files?: Record<string,string>, maxOutput?: number, tokens?: boolean,
 *           onStdout?: (b: Uint8Array) => void, onStderr?: (b: Uint8Array) => void }} opts
 */
export function runWasi(module, opts = {}) {
  const maxOutput = opts.maxOutput ?? 1 << 20;
  const out = [];
  const err = [];
  let outBytes = 0;
  let errBytes = 0;
  const echoes = [];
  let eofAt = -1;

  const stdin = new LineStdin(
    enc.encode(opts.input ?? ''),
    (chunk) => {
      if (chunk === null) {
        if (eofAt < 0) eofAt = outBytes;
      } else echoes.push({ at: outBytes, text: new TextDecoder().decode(chunk) });
    },
    !!opts.tokens,
  );
  const stdout = new ConsoleStdout((b) => {
    outBytes += b.length;
    if (outBytes > maxOutput) throw new OutputLimitError('output limit');
    out.push(b.slice());
    opts.onStdout?.(b);
  });
  const stderr = new ConsoleStdout((b) => {
    errBytes += b.length;
    if (errBytes <= 65536) err.push(b.slice());
    opts.onStderr?.(b);
  });
  const entries = Object.entries(opts.files ?? {}).map(([name, text]) => [name, new File(enc.encode(text))]);
  const root = new PreopenDirectory('.', entries);
  const w = new WASI(['main'], [], [stdin, stdout, stderr, root], { debug: false });

  let exitCode = null;
  let trap = null;
  const t0 = performance.now();
  try {
    const instance = new WebAssembly.Instance(module, { wasi_snapshot_preview1: w.wasiImport });
    exitCode = w.start(instance);
  } catch (e) {
    if (e instanceof OutputLimitError)
      trap = { kind: 'output-limit', message: 'Se superó el límite de salida' };
    else trap = { kind: classifyTrap(e), message: String(e?.message ?? e) };
  }
  const ms = performance.now() - t0;

  const files = {};
  for (const [name, inode] of root.dir.contents) {
    if (inode instanceof File) files[name] = new TextDecoder().decode(inode.data);
  }
  return {
    exitCode,
    trap,
    stdout: concat(out),
    stderr: new TextDecoder().decode(concat(err)),
    echoes,
    eofAt,
    files,
    ms,
  };
}

function classifyTrap(e) {
  const msg = String(e?.message ?? e);
  if (/unreachable/i.test(msg)) return 'unreachable';
  if (/out of bounds/i.test(msg)) return 'memory';
  if (/divide by zero|remainder by zero/i.test(msg)) return 'div-zero';
  if (/integer overflow/i.test(msg)) return 'int-overflow';
  if (/call stack|stack overflow/i.test(msg)) return 'stack';
  return 'other';
}

function concat(chunks) {
  let n = 0;
  for (const c of chunks) n += c.length;
  const outArr = new Uint8Array(n);
  let o = 0;
  for (const c of chunks) {
    outArr.set(c, o);
    o += c.length;
  }
  return outArr;
}

/** Converts the byte based result into text, with echo positions as string indexes. */
export function decodeResult(r) {
  const dec = new TextDecoder();
  const text = dec.decode(r.stdout);
  const ascii = text.length === r.stdout.length;
  const pos = (at) => (ascii ? at : dec.decode(r.stdout.subarray(0, at)).length);
  return {
    ...r,
    stdout: text,
    echoes: r.echoes.map((e) => ({ at: pos(e.at), text: e.text })),
    eofAt: r.eofAt < 0 ? -1 : pos(r.eofAt),
  };
}
