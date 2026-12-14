// Runs Java for the content validator: in the engine the app uses (javac + TeaVM in WebAssembly)
// and, when a JDK is installed, in the real JVM too, so every expected output is what both give.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createJavaCompiler, JAVA_ASSETS, prepareJava, runJavaModule } from '../../src/lib/runtimes/java/engine.js';

const root = fileURLToPath(new URL('../..', import.meta.url));
const DIST = join(root, 'node_modules', '@live-codes', 'java-wasm', 'dist', 'teavm');

let engine = null;
async function getEngine() {
  if (engine) return engine;
  const { load } = await import(pathToFileURL(join(DIST, JAVA_ASSETS.runtime)).href);
  const bin = (name) => new Int8Array(readFileSync(join(DIST, name)));
  const compiler = await createJavaCompiler(load, {
    compiler: join(DIST, JAVA_ASSETS.compiler),
    sdk: bin(JAVA_ASSETS.sdk),
    classlib: bin(JAVA_ASSETS.classlib),
  });
  engine = { load, compiler };
  return engine;
}

const compiled = new Map();

/** Compiles once per source: the validator runs each solution against several tests. */
export async function compileJava(code) {
  const hit = compiled.get(code);
  if (hit) return hit;
  const { compiler } = await getEngine();
  const t0 = performance.now();
  const r = compiler.compile(code);
  r.ms = performance.now() - t0;
  compiled.set(code, r);
  if (compiled.size > 16) compiled.delete(compiled.keys().next().value);
  return r;
}

/**
 * @param {string} code
 * @param {string} [input]
 * @param {Record<string, string>} [files]
 * @param {{ tokens?: boolean }} [opts]
 */
export async function runJava(code, input = '', files = {}, opts = {}) {
  const c = await compileJava(code);
  if (!c.ok) {
    // As javac writes them, so a message can be looked for in either.
    const why =
      c.missing ??
      c.crash ??
      c.diagnostics
        .filter((d) => d.severity === 'error')
        .map((d) => `${c.fileName}:${d.line}: error: ${d.message}`)
        .join('\n');
    return { failed: true, compileError: why, stdout: '', files: {}, error: why };
  }
  const { load } = await getEngine();
  const r = await runJavaModule(load, c.wasm, {
    input,
    files,
    tokens: opts.tokens,
    deobfuscator: join(DIST, JAVA_ASSETS.deobfuscator),
  });
  const problem = r.limited
    ? 'la salida es demasiado larga'
    : r.trap
      ? `trap: ${r.trap.message} en ${r.trap.frames.map((f) => `${f.cls}.${f.method}`).join(' < ')}`
      : r.exception
        ? `${r.exception.cls}: ${r.exception.message}`
        : null;
  return {
    stdout: r.stdout,
    failed: !!problem || r.exitCode !== 0,
    error: problem ?? `terminó con código ${r.exitCode}`,
    files: r.files,
    echoes: r.echoes,
    eofAt: r.eofAt,
    ms: r.ms,
  };
}

// ---------------------------------------------------------------- the real JDK

function findJava() {
  const home = process.env.JAVA_HOME;
  const exe = process.platform === 'win32' ? '.exe' : '';
  if (home && existsSync(join(home, 'bin', `java${exe}`))) {
    return { java: join(home, 'bin', `java${exe}`), javac: join(home, 'bin', `javac${exe}`) };
  }
  try {
    execFileSync('javac', ['-version'], { stdio: 'ignore' });
    return { java: 'java', javac: 'javac' };
  } catch {
    return null;
  }
}

export const jdk = findJava();

// Same locale as the engine (en_GB), UTF-8 everywhere, and "\n" line ends as in the browser.
const JVM_FLAGS = [
  '-Duser.language=en',
  '-Duser.country=GB',
  '-Dfile.encoding=UTF-8',
  '-Dstdout.encoding=UTF-8',
  '-Dstderr.encoding=UTF-8',
  '-Dline.separator=\n',
];

const jdkBuilds = new Map();

function buildJdk(code) {
  const hit = jdkBuilds.get(code);
  if (hit) return hit;
  const prep = prepareJava(code);
  const dir = mkdtempSync(join(tmpdir(), 'bitbloom-java-'));
  const build = { dir, mainClass: null, error: null };
  if (prep.error) build.error = prep.error;
  else {
    writeFileSync(join(dir, prep.fileName), code);
    const r = spawnSync(jdk.javac, ['-encoding', 'UTF-8', '-nowarn', '-d', join(dir, 'out'), prep.fileName], {
      cwd: dir,
      encoding: 'utf8',
    });
    if (r.status !== 0) build.error = r.stderr || r.stdout || 'javac falló';
    else build.mainClass = prep.entry;
  }
  jdkBuilds.set(code, build);
  if (jdkBuilds.size > 16) {
    const [oldCode, old] = jdkBuilds.entries().next().value;
    rmSync(old.dir, { recursive: true, force: true });
    jdkBuilds.delete(oldCode);
  }
  return build;
}

/**
 * Runs the original source on the real JVM, in a folder with the test's files.
 * @param {string} code
 * @param {string} input
 * @param {Record<string, string>} [files]
 */
export function runJdk(code, input = '', files = {}) {
  const build = buildJdk(code);
  if (build.error) return { failed: true, error: build.error, stdout: '', files: {} };
  const work = mkdtempSync(join(tmpdir(), 'bitbloom-java-run-'));
  try {
    for (const [name, text] of Object.entries(files)) writeFileSync(join(work, name), text);
    const r = spawnSync(jdk.java, [...JVM_FLAGS, '-cp', join(build.dir, 'out'), build.mainClass], {
      cwd: work,
      input,
      encoding: 'utf8',
      timeout: 15000,
    });
    const out = {};
    for (const name of readdirSync(work)) {
      if (statSync(join(work, name)).isFile()) out[name] = readFileSync(join(work, name), 'utf8');
    }
    for (const [name, text] of Object.entries(files)) if (out[name] === text) delete out[name];
    return {
      stdout: (r.stdout ?? '').replace(/\r\n/g, '\n'),
      failed: r.status !== 0 || !!r.error,
      error: r.error?.code === 'ETIMEDOUT' ? 'timeout' : r.stderr,
      files: out,
    };
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

/**
 * Runs in the engine and, when there is a JDK, on the JVM too. A program that behaves differently
 * in each depends on something the engine does not do like Java, so it cannot be course content.
 * @param {string} code
 * @param {string} [input]
 * @param {Record<string, string>} [files]
 */
export async function runJavaChecked(code, input = '', files = {}) {
  const r = await runJava(code, input, files);
  if (!jdk) return r;
  const j = runJdk(code, input, files);
  if (r.failed !== j.failed) {
    const error = r.failed
      ? `falla en el navegador y no en Java:\n${r.error}`
      : `falla en Java y no en el navegador:\n${String(j.error).slice(0, 600)}`;
    return { ...r, failed: true, error };
  }
  if (r.failed) return r;
  if (r.stdout !== j.stdout) {
    const error = `el navegador y Java muestran salidas distintas\n    navegador: ${JSON.stringify(r.stdout)}\n    java:      ${JSON.stringify(j.stdout)}`;
    return { ...r, failed: true, error };
  }
  for (const name of new Set([...Object.keys(r.files), ...Object.keys(j.files)])) {
    if (r.files[name] !== j.files[name]) {
      return { ...r, failed: true, error: `el archivo ${name} queda distinto en el navegador y en Java` };
    }
  }
  return r;
}

/**
 * Compiles without running, in the engine and with javac: for examples that wait for the
 * student to type data.
 * @param {string} code
 */
export async function compileJavaChecked(code) {
  const c = await compileJava(code);
  if (!c.ok) {
    const why = c.missing ?? c.crash ?? c.diagnostics.map((d) => `${c.fileName}:${d.line}: ${d.message}`).join('\n');
    return { ok: false, error: why };
  }
  if (jdk) {
    const build = buildJdk(code);
    if (build.error) return { ok: false, error: `javac no lo acepta:\n${build.error}` };
  }
  return { ok: true, error: null };
}

/** Removes the JDK builds left in the temporary folder. */
export function cleanJdk() {
  for (const b of jdkBuilds.values()) rmSync(b.dir, { recursive: true, force: true });
  jdkBuilds.clear();
}
