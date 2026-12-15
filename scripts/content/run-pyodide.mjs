// Runs Python under Pyodide in Node: the same CPython build, libraries and prelude the app uses,
// so the data world's solutions are checked against exactly what students will see (NumPy's
// default integer is 32 bits there, for one). Libraries download once into node_modules/.cache.
//
// Libraries stay loaded from one program to the next, as they do in a browser tab. A lesson that
// works only because an earlier one loaded SciPy would fail for a student who opens it first, so
// each program runs with every library it would not load itself hidden from its imports.
import { mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPyodide } from 'pyodide';
import { EXTRA_PACKAGES, extraPackagesFor, fetchWheel } from '../../src/lib/runtimes/python/packages.js';

const root = fileURLToPath(new URL('../..', import.meta.url));
const PRELUDE = readFileSync(join(root, 'src/lib/runtimes/python/prelude.py'), 'utf8');
const CACHE = join(root, 'node_modules/.cache/pyodide');
const LOCK = JSON.parse(readFileSync(join(root, 'node_modules/pyodide/pyodide-lock.json'), 'utf8')).packages;
const PACKAGE_OF = new Map(Object.entries(LOCK).flatMap(([name, p]) => (p.imports ?? []).map((i) => [i, name])));
const EVERY_MODULE = [...PACKAGE_OF.keys(), ...EXTRA_PACKAGES.flatMap((p) => p.imports)];

const HIDE = `
import importlib.abc


class _BbHidden(importlib.abc.MetaPathFinder):
    names = frozenset()

    def find_spec(self, fullname, path=None, target=None):
        if fullname.partition(".")[0] in self.names:
            raise ModuleNotFoundError(f"No module named '{fullname}'", name=fullname)
        return None


_bb_hidden = _BbHidden()
_bb_stash = {}


def _bb_hide(names_json):
    _bb_hidden.names = frozenset(json.loads(names_json)) - sys.stdlib_module_names
    for key in list(sys.modules):
        if key.partition(".")[0] in _bb_hidden.names:
            _bb_stash[key] = sys.modules.pop(key)
    sys.meta_path.insert(0, _bb_hidden)


def _bb_unhide():
    sys.meta_path.remove(_bb_hidden)
    sys.modules.update(_bb_stash)
    _bb_stash.clear()
`;

/** Modules a program could not import on a fresh page: those of libraries it does not load. */
function hiddenFor(imports) {
  const extras = extraPackagesFor(imports);
  const todo = [...imports.map((i) => PACKAGE_OF.get(i)).filter(Boolean), ...extras.flatMap((p) => p.needs)];
  const loaded = new Set();
  while (todo.length) {
    const name = todo.pop();
    if (loaded.has(name) || !LOCK[name]) continue;
    loaded.add(name);
    todo.push(...(LOCK[name].depends ?? []));
  }
  const visible = new Set([...loaded].flatMap((n) => LOCK[n].imports ?? []));
  for (const p of extras) for (const i of p.imports) visible.add(i);
  const hidden = EVERY_MODULE.filter((i) => !visible.has(i));
  // The prelude's matplotlib backend comes in with pyplot.
  if (!visible.has('matplotlib')) hidden.push('_bb_mpl');
  return hidden;
}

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
  py.runPython(HIDE);
  return py;
}

const quiet = { messageCallback: () => {}, errorCallback: (m) => console.error(m) };

/** Loads what a program uses and returns the modules it imports. */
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
  await py.loadPackagesFromImports(imports.map((name) => `import ${name}`).join('\n'), quiet);
  // Same warm-up as the worker, so `ms` measures the program and not the first import.
  py.globals.get('_bb_warm')(py.globals.get('_bb_cold')(JSON.stringify(imports), code));
  return imports;
}

/**
 * Runs a program with its input and files.
 * @param {string} code
 * @param {string} [input]
 * @param {Record<string, string>} [files]
 */
export async function runPyodide(code, input = '', files = {}) {
  await load();
  const imports = await ensurePackages(code);
  out = [];
  err = [];
  figures = [];
  py.globals.get('_bb_hide')(JSON.stringify(hiddenFor(imports)));
  const t0 = performance.now();
  let r;
  try {
    r = JSON.parse(py.globals.get('_bb_run')(code, input ?? '', JSON.stringify(files ?? {})));
  } finally {
    py.globals.get('_bb_unhide')();
  }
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
