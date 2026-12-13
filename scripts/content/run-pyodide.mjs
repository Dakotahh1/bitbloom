// Runs Python under Pyodide in Node: the same CPython build, libraries and prelude the app uses,
// so the data world's solutions are checked against exactly what students will see (NumPy's
// default integer is 32 bits there, for one). Libraries download once into node_modules/.cache.
import { mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPyodide } from 'pyodide';
import { extraPackagesFor, fetchWheel } from '../../src/lib/runtimes/python/packages.js';

const root = fileURLToPath(new URL('../..', import.meta.url));
const PRELUDE = readFileSync(join(root, 'src/lib/runtimes/python/prelude.py'), 'utf8');
const CACHE = join(root, 'node_modules/.cache/pyodide');

/** The app loads Pyodide from the CDN at the version the worker names; this must be the same. */
function checkVersion() {
  const worker = readFileSync(join(root, 'src/lib/runtimes/python/python.worker.ts'), 'utf8');
  const app = /PYODIDE_VERSION = '([^']+)'/.exec(worker)?.[1];
  const pkg = JSON.parse(readFileSync(join(root, 'node_modules/pyodide/package.json'), 'utf8')).version;
  if (app !== pkg) throw new Error(`La app usa Pyodide ${app} y el validador ${pkg}: instala pyodide@${app}`);
}

let py = null;
let out = [];
let err = [];
let figures = [];
const installed = new Set();
const dec = new TextDecoder();

const concat = (chunks) => dec.decode(Buffer.concat(chunks));

async function load() {
  if (py) return py;
  checkVersion();
  mkdirSync(CACHE, { recursive: true });
  // The prelude reports input echoes and figures through these, as it does in the worker.
  globalThis.bbEcho = () => {};
  globalThis.bbEof = () => {};
  globalThis.bbFigure = (_b64, width, height, name, scale, title) =>
    figures.push({
      name: name || undefined,
      title: title || undefined,
      width: Math.round(width * scale),
      height: Math.round(height * scale),
    });
  py = await loadPyodide({ packageCacheDir: CACHE });
  py.setStdout({ write: (b) => (out.push(Buffer.from(b)), b.length) });
  py.setStderr({ write: (b) => (err.push(Buffer.from(b)), b.length) });
  py.runPython(PRELUDE);
  return py;
}

const quiet = { messageCallback: () => {}, errorCallback: (m) => console.error(m) };

async function ensurePackages(code) {
  const imports = JSON.parse(py.globals.get('_bb_imports')(code));
  for (const p of extraPackagesFor(imports)) {
    if (installed.has(p.name)) continue;
    await py.loadPackage(p.needs, quiet);
    const site = String(py.runPython('import site; site.getsitepackages()[0]'));
    for (const w of p.wheels) py.unpackArchive(await fetchWheel(w), 'wheel', { extractDir: site });
    py.runPython('import importlib; importlib.invalidate_caches()');
    installed.add(p.name);
  }
  await py.loadPackagesFromImports(code, quiet);
  // Same warm-up as the worker, so `ms` measures the program and not the first import.
  py.globals.get('_bb_warm')(JSON.stringify(imports));
}

/**
 * Runs a program with its input and files.
 * @param {string} code
 * @param {string} [input]
 * @param {Record<string, string>} [files]
 */
export async function runPyodide(code, input = '', files = {}) {
  await load();
  await ensurePackages(code);
  out = [];
  err = [];
  figures = [];
  const t0 = performance.now();
  const r = JSON.parse(py.globals.get('_bb_run')(code, input ?? '', JSON.stringify(files ?? {})));
  const ms = performance.now() - t0;
  const stderr = concat(err);
  return {
    stdout: concat(out),
    stderr,
    failed: r.exit !== 0 || !!r.error,
    error: r.error ? r.error.trace || `${r.error.type}: ${r.error.message}` : stderr,
    files: r.files ?? {},
    // Charts the program showed; images it saved come with their file name.
    charts: figures.filter((f) => !f.name).length,
    figures,
    ms,
  };
}
