// Java in the browser: OpenJDK's javac and TeaVM compiled to WebAssembly (the LiveCodes build).
// javac checks the program and TeaVM turns its classes into a WebAssembly module that runs it.
// Shared by the compiler and runner workers and by the content validator (Node), like ../c/flags.js.
import { libraryFiles } from './library.js';
import { archivoSource, entradaSource, inicioSource, salidaSource, scannerSource } from './support.js';

export const JAVA_WASM_VERSION = '0.1.0';
export const JAVA_CDN = `https://cdn.jsdelivr.net/npm/@live-codes/java-wasm@${JAVA_WASM_VERSION}/dist/teavm/`;

/** The engine's files: the compiler, its loader and the class libraries. */
export const JAVA_ASSETS = {
  runtime: 'compiler.wasm-runtime.js',
  compiler: 'compiler.wasm',
  sdk: 'compile-classlib-teavm.bin',
  classlib: 'runtime-classlib-teavm.bin',
  deobfuscator: 'compiler.wasm-deobfuscator.wasm',
};

// ---------------------------------------------------------------- preparing the source

/**
 * The source with comments and the inside of literals blanked out (same length, newlines kept),
 * so searches only see code.
 * @param {string} src
 */
export function codeOnly(src) {
  const out = src.split('');
  const blank = (from, to) => {
    for (let k = from; k < to; k++) if (out[k] !== '\n') out[k] = ' ';
  };
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    const next = src[i + 1];
    if (c === '/' && next === '/') {
      const end = src.indexOf('\n', i);
      const stop = end < 0 ? src.length : end;
      blank(i, stop);
      i = stop;
    } else if (c === '/' && next === '*') {
      const end = src.indexOf('*/', i + 2);
      const stop = end < 0 ? src.length : end + 2;
      blank(i, stop);
      i = stop;
    } else if (c === '"' && src.startsWith('"""', i)) {
      const end = src.indexOf('"""', i + 3);
      const stop = end < 0 ? src.length : end + 3;
      blank(i + 3, Math.max(i + 3, stop - 3));
      i = stop;
    } else if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < src.length && src[j] !== c && src[j] !== '\n') j += src[j] === '\\' ? 2 : 1;
      blank(i + 1, Math.min(j, src.length));
      i = j + 1;
    } else i++;
  }
  return out.join('');
}

const ID = '[A-Za-z_$][\\w$]*';

/**
 * Top-level types and the class whose body declares `static void main(String[] ...)`.
 * @param {string} code source from codeOnly
 */
function findTypes(code) {
  const types = [];
  let depth = 0;
  let current = null;
  const decl = new RegExp(`\\b(class|interface|enum|record)\\s+(${ID})`, 'y');
  for (let i = 0; i < code.length; i++) {
    const c = code[i];
    if (c === '{') {
      depth++;
      if (depth === 1 && current && current.open < 0) current.open = i;
    } else if (c === '}') {
      depth--;
      if (depth === 0 && current) {
        current.close = i;
        types.push(current);
        current = null;
      }
    } else if (depth === 0 && !current && /[a-z]/.test(c) && (i === 0 || !/[\w$]/.test(code[i - 1]))) {
      decl.lastIndex = i;
      const m = decl.exec(code);
      if (m) {
        const before = code.slice(Math.max(0, code.lastIndexOf(';', i), code.lastIndexOf('}', i)), i);
        current = { name: m[2], kind: m[1], isPublic: /\bpublic\b/.test(before), at: i, open: -1, close: -1 };
        i += m[0].length - 1;
      }
    }
  }
  const main = new RegExp(
    `\\bstatic\\b[^;{}()]*\\bvoid\\s+main\\s*\\(\\s*(?:final\\s+)?String\\s*(?:\\[\\s*\\]|\\.\\.\\.)\\s*${ID}(?:\\s*\\[\\s*\\])?\\s*\\)`,
    'g',
  );
  let mainClass = null;
  for (const m of code.matchAll(main)) {
    const owner = types.find((t) => t.open < m.index && m.index < t.close);
    if (!owner) continue;
    let d = 0;
    for (let k = owner.open; k < m.index; k++) d += code[k] === '{' ? 1 : code[k] === '}' ? -1 : 0;
    if (d === 1) {
      mainClass = owner.name;
      break;
    }
  }
  return { types, mainClass };
}

/**
 * Turns the student's file into what the engine compiles: the file itself (named after its public
 * class) with System.in, Scanner and System.exit pointed at our helpers, plus those helpers and
 * the given collections it uses (library.js).
 * Replacements keep every line where it was; `columns` maps a diagnostic back to the original.
 * @param {string} code
 */
export function prepareJava(code) {
  const masked = codeOnly(code);
  const pkg = /^\s*package\s+([\w.\s]+?)\s*;/m.exec(masked)?.[1].replace(/\s+/g, '') ?? '';
  const { types, mainClass } = findTypes(masked);
  const visible = types.find((t) => t.isPublic)?.name;
  const fileName = `${visible ?? mainClass ?? types[0]?.name ?? 'Main'}.java`;
  if (!mainClass) return { error: types.length ? 'no-main' : 'no-class', fileName };

  const edits = [];
  const find = (re, make) => {
    for (const m of masked.matchAll(re)) edits.push({ at: m.index, len: m[0].length, text: make(m[0]) });
  };
  find(/\bimport\s+java\s*\.\s*util\s*\.\s*Scanner\s*;/g, (s) => s.replace(/[^\n]/g, ' '));
  find(/(?<![\w$.])java\s*\.\s*util\s*\.\s*Scanner(?![\w$])/g, () => 'BitbloomScanner');
  // A plain Scanner is java.util's only when imported: without the import javac must say so.
  if (/\bimport\s+java\s*\.\s*util\s*\.\s*(?:Scanner|\*)\s*;/.test(masked)) {
    find(/(?<![\w$.])Scanner(?![\w$])/g, () => 'BitbloomScanner');
  }
  find(/(?<![\w$.])(?:java\s*\.\s*lang\s*\.\s*)?System\s*\.\s*in(?![\w$])/g, () => 'BitbloomEntrada.IN');
  find(/(?<![\w$.])(?:java\s*\.\s*lang\s*\.\s*)?System\s*\.\s*exit(?![\w$])/g, () => 'BitbloomInicio.salir');
  // System.out passed along as a value (not System.out.println, not System.out::println).
  find(
    /(?<![\w$.])(?:java\s*\.\s*lang\s*\.\s*)?System\s*\.\s*out(?![\w$])(?!\s*(?:\.|::))/g,
    () => 'BitbloomSalida.OUT',
  );
  // TeaVM's PrintWriter and PrintStream cannot open a file by name: see archivoSource. An
  // anonymous subclass (new PrintWriter(w) { ... }) keeps its constructor.
  const opensBody = (paren) => {
    for (let i = paren, depth = 0; i < masked.length; i++) {
      if (masked[i] === '(') depth++;
      else if (masked[i] === ')' && --depth === 0) return /^\s*\{/.test(masked.slice(i + 1));
    }
    return false;
  };
  for (const [type, method] of [
    ['PrintWriter', 'printWriter'],
    ['PrintStream', 'printStream'],
  ]) {
    const imported = new RegExp(`\\bimport\\s+java\\s*\\.\\s*io\\s*\\.\\s*(?:${type}|\\*)\\s*;`).test(masked);
    const re = new RegExp(
      `\\bnew\\s+(?:java\\s*\\.\\s*io\\s*\\.\\s*)${imported ? '?' : ''}${type}\\s*\\(`,
      'g',
    );
    for (const m of masked.matchAll(re)) {
      if (!opensBody(m.index + m[0].length - 1)) {
        edits.push({ at: m.index, len: m[0].length, text: `BitbloomArchivo.${method}(` });
      }
    }
  }
  // The import line also contains a match of the Scanner rule: the edit that starts first wins.
  edits.sort((a, b) => a.at - b.at || b.len - a.len);
  const kept = [];
  for (const e of edits) {
    const prev = kept[kept.length - 1];
    if (!prev || e.at >= prev.at + prev.len) kept.push(e);
  }

  let source = '';
  let last = 0;
  /** Per line: [original column where an edit ends, how much it shifted the rest]. */
  const shifts = new Map();
  for (const e of kept) {
    source += code.slice(last, e.at) + e.text;
    last = e.at + e.len;
    const lineStart = code.lastIndexOf('\n', e.at - 1) + 1;
    const line = code.slice(0, e.at).split('\n').length;
    const list = shifts.get(line) ?? [];
    list.push([e.at - lineStart + e.len + 1, e.text.length - e.len]);
    shifts.set(line, list);
  }
  source += code.slice(last);

  const library = libraryFiles(
    masked,
    types.map((t) => t.name),
    pkg,
  );
  const sources = { [fileName]: source, 'BitbloomInicio.java': inicioSource(pkg, mainClass), ...library };
  if (/BitbloomEntrada|BitbloomScanner/.test(source)) sources['BitbloomEntrada.java'] = entradaSource(pkg);
  if (/BitbloomArchivo/.test(source)) sources['BitbloomArchivo.java'] = archivoSource(pkg);
  if (/BitbloomSalida/.test(source)) sources['BitbloomSalida.java'] = salidaSource(pkg);
  if (/BitbloomScanner/.test(source)) {
    // Scanning anything but System.in, or changing the delimiter, needs the full class.
    const full =
      /\bnew\s+(?:java\s*\.\s*util\s*\.\s*)?Scanner\s*\(\s*(?!(?:java\s*\.\s*lang\s*\.\s*)?System\s*\.\s*in\s*\))/.test(
        masked,
      ) || /\.\s*useDelimiter\s*\(/.test(masked);
    const big = /\.\s*nextBig(?:Integer|Decimal)\s*\(/.test(masked);
    sources['BitbloomScanner.java'] = scannerSource(pkg, { full, big });
  }

  /** A column javac reported on `line` of the prepared file, as a column of the original. */
  const columns = (line, col) => {
    let c = col;
    for (const [end, shift] of shifts.get(line) ?? []) if (c - shift >= end) c -= shift;
    return c;
  };
  const qualified = (name) => (pkg ? `${pkg}.${name}` : name);
  // mainClass is what the engine starts (our wrapper); entry is the student's class with main.
  return {
    sources,
    library,
    fileName,
    mainClass: qualified('BitbloomInicio'),
    entry: qualified(mainClass),
    columns,
  };
}

/** Our helpers' names, put back to what the student wrote, in a compiler or runtime message. */
export function restoreNames(text) {
  return String(text ?? '')
    .replace(/BitbloomEntrada\.IN/g, 'System.in')
    .replace(/BitbloomEntrada/g, 'InputStream')
    .replace(/BitbloomInicio\.salir/g, 'System.exit')
    .replace(/BitbloomSalida\.OUT/g, 'System.out')
    .replace(/BitbloomArchivo\.printWriter/g, 'new PrintWriter')
    .replace(/BitbloomArchivo\.printStream/g, 'new PrintStream')
    .replace(/BitbloomScanner/g, 'Scanner');
}

// ---------------------------------------------------------------- compiling

/**
 * @param {(input: Int8Array | string, options?: object) => Promise<any>} load the engine's loader
 * @param {{ compiler: Int8Array | string, sdk: Int8Array, classlib: Int8Array }} files
 */
export async function createJavaCompiler(load, files) {
  const mod = await load(files.compiler);
  const compiler = mod.exports.createCompiler();
  compiler.setSdk(files.sdk);
  compiler.setTeaVMClasslib(files.classlib);
  let diagnostics = [];
  compiler.onDiagnostic((d) => {
    const get = (k) => {
      try {
        const v = d[k];
        return v == null ? null : typeof v === 'object' ? String(v) : v;
      } catch {
        return null;
      }
    };
    diagnostics.push({
      severity: String(get('severity') ?? 'error').toLowerCase(),
      file: get('fileName'),
      line: Number(get('lineNumber') ?? 0),
      col: Number(get('columnNumber') ?? 0),
      message: String(get('message') ?? ''),
    });
  });

  /**
   * Compiles the student's file. With `generate`, also builds the WebAssembly module that runs it.
   * @param {string} code
   * @param {{ generate?: boolean }} [opts]
   */
  function compile(code, opts = {}) {
    const generate = opts.generate ?? true;
    const prep = prepareJava(code);
    const fileName = prep.fileName;
    if (prep.error) return { ok: false, wasm: null, diagnostics: [], missing: prep.error, fileName };
    diagnostics = [];
    compiler.clearSourceFiles();
    for (const [name, text] of Object.entries(prep.sources)) compiler.addSourceFile(name, text);
    // Only the student's file speaks: our helpers are correct, and what fails in them is a symptom.
    const mine = () =>
      diagnostics
        .filter((d) => !d.file || d.file === prep.fileName)
        .map((d) => ({ ...d, col: prep.columns(d.line, d.col), message: restoreNames(d.message) }));
    let ok;
    try {
      ok = compiler.compile();
    } catch (e) {
      return { ok: false, wasm: null, diagnostics: mine(), crash: String(e?.message ?? e), fileName };
    }
    if (!ok || !generate) return { ok, wasm: null, diagnostics: mine(), fileName };
    let wasm = null;
    try {
      const generated = compiler.generateWebAssembly({
        outputName: 'app',
        mainClass: prep.mainClass,
        optimizationLevel: 'SIMPLE',
      });
      if (generated) wasm = compiler.getWebAssemblyOutputFile('app.wasm');
    } catch (e) {
      return { ok: false, wasm: null, diagnostics: mine(), crash: String(e?.message ?? e), fileName };
    }
    if (!wasm)
      return { ok: false, wasm: null, diagnostics: mine(), crash: 'no se generó el programa', fileName };
    return {
      ok: true,
      wasm: new Uint8Array(wasm.buffer, wasm.byteOffset, wasm.byteLength).slice(),
      diagnostics: mine(),
      fileName,
    };
  }

  return { compile };
}

// ---------------------------------------------------------------- running

const enc = new TextEncoder();
const dec = new TextDecoder();
const isSpace = (b) => b === 32 || b === 9 || b === 10 || b === 13;

// The engine's file system snapshots (TEAVMFS1): "F:<name length>:<byte count>\n<name><bytes>",
// with one character per byte.
const toLatin = (bytes) => {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return s;
};
const fromLatin = (s) => Uint8Array.from(s, (c) => c.charCodeAt(0) & 255);

function makeSnapshot(files) {
  let out = 'TEAVMFS1\n';
  for (const [name, bytes] of files) out += `F:${name.length}:${bytes.length}\n${name}${toLatin(bytes)}`;
  return out;
}

function parseSnapshot(s) {
  const files = new Map();
  if (!s || !s.startsWith('TEAVMFS1\n')) return files;
  let i = 9;
  while (i < s.length) {
    const nl = s.indexOf('\n', i);
    if (nl < 0) break;
    const [kind, a, b] = s.slice(i, nl).split(':');
    i = nl + 1;
    const name = s.slice(i, i + Number(a));
    i += Number(a);
    if (kind === 'F') {
      files.set(name.replace(/^\/+/, ''), fromLatin(s.slice(i, i + Number(b))));
      i += Number(b);
    }
  }
  return files;
}

const okResult = (bytes = new Uint8Array(0)) => {
  const r = new Int8Array(bytes.length + 1);
  r.set(bytes, 1);
  return r;
};
const errorResult = (e) => {
  const m = enc.encode(String(e?.message ?? e));
  const r = new Int8Array(m.length + 1);
  r[0] = 1;
  r.set(m, 1);
  return r;
};
const bytesOf = (v) =>
  v instanceof Uint8Array
    ? v
    : ArrayBuffer.isView(v)
      ? new Uint8Array(v.buffer, v.byteOffset, v.byteLength)
      : v instanceof ArrayBuffer
        ? new Uint8Array(v)
        : new Uint8Array(0);
const asText = (v) => (v == null ? '' : typeof v === 'string' ? v : dec.decode(bytesOf(v)));

export class OutputLimitError extends Error {}

/**
 * Runs a module built by compile(). The input is handed out one line at a time (one token in the
 * judge), each piece followed by a 0 byte that BitbloomEntrada uses to know where it ends, so we
 * know where in the output each piece was read.
 * @param {(input: Int8Array | Uint8Array, options?: object) => Promise<any>} load
 * @param {Uint8Array} wasm
 * @param {{ input?: string, files?: Record<string, string>, tokens?: boolean, maxOutput?: number,
 *   deobfuscator?: string | BufferSource, onOutput?: (chunk: string) => void, onStart?: () => void }} [opts]
 */
export async function runJavaModule(load, wasm, opts = {}) {
  const data = enc.encode(opts.input ?? '');
  const maxOutput = opts.maxOutput ?? 1_000_000;
  const given = new Map(Object.entries(opts.files ?? {}).map(([k, v]) => [k, enc.encode(v)]));
  const host = new Map(given);
  const seed = makeSnapshot(host);
  let pos = 0;
  let end = -1;
  let stdout = '';
  let stderr = '';
  let pending = '';
  let eofAt = -1;
  const echoes = [];
  let saved = null;
  let prog = null;
  let nextId = 0;
  const held = new Map();
  /** The loader's own way to read a stack, which knows the program's lines. */
  let takeStackTrace = null;
  const keep = (b) => {
    const id = ++nextId;
    held.set(id, b);
    return id;
  };
  const get = (id) => held.get(id | 0) ?? errorResult(new Error('released'));
  const flush = () => {
    if (pending && opts.onOutput) opts.onOutput(pending);
    pending = '';
  };
  const lookup = (k) => {
    const key = k.replace(/^\/+/, '');
    if (host.has(key)) return host.get(key);
    try {
      prog?.instance.exports.teavm_fs_snapshot?.();
    } catch {
      // the program's own files are not readable yet
    }
    return parseSnapshot(saved).get(key);
  };
  const open = (path, mode) => {
    const k = asText(path);
    const m = asText(mode) || 'read';
    if (m === 'write') return okResult();
    const d = lookup(k);
    return d ? okResult(d) : m === 'append' ? okResult() : errorResult(new Error(`File not found: ${k}`));
  };
  const store = (path, bytes) => host.set(asText(path).replace(/^\/+/, ''), bytesOf(bytes).slice());

  prog = await load(wasm, {
    stackDeobfuscator: opts.deobfuscator
      ? { enabled: true, infoLocation: 'embedded', path: opts.deobfuscator }
      : { enabled: false },
    installImports(imports) {
      for (const ns of Object.values(imports)) {
        if (typeof ns?.takeStackTrace === 'function') takeStackTrace = ns.takeStackTrace;
      }
      imports.teavmConsole = {
        readStdin() {
          if (end < 0) {
            if (pos >= data.length) {
              if (eofAt < 0) eofAt = stdout.length;
              return -1;
            }
            if (opts.tokens) {
              end = pos;
              while (end < data.length && isSpace(data[end])) end++;
              while (end < data.length && !isSpace(data[end])) end++;
              while (end < data.length && (data[end] === 32 || data[end] === 9 || data[end] === 13)) end++;
              if (end < data.length && data[end] === 10) end++;
            } else {
              end = data.indexOf(10, pos);
              end = end < 0 ? data.length : end + 1;
            }
            echoes.push({ at: stdout.length, text: dec.decode(data.subarray(pos, end)) });
          }
          if (pos < end) return data[pos++];
          end = -1;
          return 0;
        },
        putcharStdout(c) {
          const ch = String.fromCharCode(c & 0xffff);
          stdout += ch;
          pending += ch;
          if (ch === '\n' || pending.length > 512) flush();
          if (stdout.length > maxOutput) throw new OutputLimitError('output limit');
        },
        putcharStderr(c) {
          stderr += String.fromCharCode(c & 0xffff);
          if (stderr.length > maxOutput) throw new OutputLimitError('output limit');
        },
      };
      imports.teavmFile = {
        loadFileSystem: () => seed,
        saveFileSystem: (s) => {
          saved = s;
        },
        setActiveProgram: (p) => {
          globalThis.__teavmActiveProgram = p;
        },
        errorResult: (e) => errorResult(e),
        storeOperationBytes: (b) => keep(bytesOf(b)),
        operationBytes: (v) => (typeof v === 'number' ? get(v) : bytesOf(v)),
        operationByteLength: (id) => get(id).length | 0,
        operationByteAt: (id, i) => get(id)[i | 0] | 0,
        releaseOperationBytes: (id) => {
          held.delete(id | 0);
        },
        open: (path, mode) => open(path, mode),
        openAsyncStart: (id, path, mode) => {
          const p = globalThis.__teavmActiveProgram;
          const done = p?.exports?.teavm_file_open_complete ?? p?.instance?.exports?.teavm_file_open_complete;
          done?.(id | 0, keep(open(path, mode)));
        },
        write: (path, bytes) => {
          store(path, bytes);
          return okResult();
        },
        writeSync: (path, bytes) => {
          store(path, bytes);
          return keep(okResult());
        },
        close: (path, _mode, bytes) => {
          if (bytes != null) store(path, bytes);
          return okResult();
        },
        closeSync: (path, _mode, bytes) => {
          if (bytes != null) store(path, bytes);
          return keep(okResult());
        },
        loadImageAsyncStart: () => {},
        loadFontAsyncStart: () => {},
      };
      globalThis.teavmFile = imports.teavmFile;
    },
  });

  opts.onStart?.();
  const t0 = performance.now();
  let trap = null;
  let limited = false;
  try {
    let done = false;
    prog.exports.main([], () => {
      done = true;
    });
    const stopped = () => !!prog.instance.exports.teavm_stopped?.();
    // Thread.sleep and the like hand control back; anything else finished inside main().
    while (!done && !stopped()) await new Promise((r) => setTimeout(r, 0));
  } catch (e) {
    if (e instanceof OutputLimitError) limited = true;
    else trap = { message: String(e?.message ?? e), frames: trapFrames(e, takeStackTrace) };
  }
  flush();
  try {
    prog.instance.exports.teavm_fs_snapshot?.();
  } catch {
    // keep what we have
  }
  const all = parseSnapshot(saved);
  for (const [k, v] of host) all.set(k, v);
  const files = {};
  for (const [k, v] of all) {
    const text = dec.decode(v);
    if (!given.has(k) || dec.decode(given.get(k)) !== text) files[k] = text;
  }
  const report = readReport(stderr);
  return {
    stdout,
    stderr: report.rest,
    echoes,
    eofAt,
    exitCode: report.exit ?? (report.exception || trap ? 1 : 0),
    exception: report.exception,
    trap,
    limited,
    files,
    ms: performance.now() - t0,
  };
}

/**
 * Java frames of a WebAssembly trap, innermost first. A trap (null, an index out of bounds, the
 * stack running out) is not a Java exception, so the program never reads its stack; the loader's
 * takeStackTrace reads the stack of a new Error, so it gets the trap's stack in its place, and
 * its deobfuscator turns the addresses into classes, methods and lines. Without it, the names of
 * the functions in the stack ("at Main::promedio (wasm://...)") still give the method.
 * @param {any} e
 * @param {((cls: string | null) => { getStack(): any[] }) | null} take
 */
function trapFrames(e, take) {
  const stack = String(e?.stack ?? '');
  if (take) {
    const RealError = globalThis.Error;
    try {
      globalThis.Error = function () {
        return { stack };
      };
      const found = take(null);
      globalThis.Error = RealError;
      const frames = found.getStack();
      if (Array.isArray(frames) && frames.length && !frames.some((f) => /FakeClass/.test(f.className))) {
        return frames.map((f) => ({
          cls: String(f.className),
          method: String(f.method),
          line: Number(f.line) || -1,
        }));
      }
    } catch {
      // fall back to the names in the stack
    } finally {
      globalThis.Error = RealError;
    }
  }
  return framesOf(e);
}

/** Java frames from the function names in a trap's stack ("at Main::promedio (wasm://...)"). */
function framesOf(e) {
  return String(e?.stack ?? '')
    .split('\n')
    .map((l) => /at\s+([\w$.]+)::([\w$<>]+)\s*\(wasm/.exec(l))
    .filter(Boolean)
    .map((m) => ({ cls: m[1], method: m[2], line: -1 }));
}

/** BitbloomInicio's markers, written to stderr: \u0001 KIND body \u0001. */
// eslint-disable-next-line no-control-regex -- the markers are control characters so no program prints them by accident
const MARKER = /\u0001(EXC|EXIT) ([^\u0001]*)\u0001/g;

/**
 * Splits BitbloomInicio's markers out of stderr.
 * @param {string} stderr
 */
export function readReport(stderr) {
  let exception = null;
  let exit = null;
  const rest = stderr.replace(MARKER, (_, kind, body) => {
    if (kind === 'EXIT') exit = Number(body) || 0;
    else {
      const [cls, message, frames, cause] = body.split('\u0002');
      exception = {
        cls,
        message: restoreNames(message),
        frames: (frames ?? '')
          .split(';')
          .filter(Boolean)
          .map((f) => {
            const m = /^(.*)\.([^.:]+):(-?\d+)$/.exec(f);
            return m ? { cls: m[1], method: m[2], line: Number(m[3]) } : { cls: f, method: '', line: -1 };
          })
          .filter((f) => !/^(?:.*\.)?Bitbloom(?:Inicio|Entrada|Scanner)(?:\$.*)?$/.test(f.cls)),
        cause: cause ? restoreNames(cause) : null,
      };
    }
    return '';
  });
  return { exception, exit, rest };
}
