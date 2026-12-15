// Runs an exercise's tests and explains the result.
import type { Exercise, LangId, TestCase } from '$lib/content/types';
import { compareOutput, normalize } from './judge-core.js';
import { runCode } from './manager.svelte';
import type { RunOutcome } from './types';

export type TestKind =
  | 'ok'
  | 'ok-prompts'
  | 'format'
  | 'case'
  | 'wrong'
  | 'empty'
  | 'files'
  | 'figures'
  | 'error'
  | 'timeout'
  | 'skipped';

export interface TestResult {
  index: number;
  test: TestCase;
  pass: boolean;
  kind: TestKind;
  outcome: RunOutcome | null;
  /** What we compared against the expected output (prompts removed). */
  actual: string;
  fileIssues: string[];
}

export interface CheckReport {
  pass: boolean;
  compileError: RunOutcome | null;
  results: TestResult[];
  passed: number;
  total: number;
  /** Main reason of the failure, for the companion and the stats. */
  errorKind: 'compile' | 'runtime' | 'timeout' | 'wrong' | 'format' | 'restriction' | null;
  /** What the code uses that the exercise does not allow yet (see content/restrictions.js). */
  restriction?: string;
  usedPrompts: boolean;
  ms: number;
}

export function readsOf(o: RunOutcome): number[] {
  const reads = o.echoes.map((e) => e.at);
  if (o.eofAt >= 0) reads.push(o.eofAt);
  return reads.sort((a, b) => a - b);
}

export async function checkExercise(
  lang: LangId,
  code: string,
  exercise: Pick<Exercise, 'tests' | 'timeoutMs' | 'check'>,
  onProgress?: (done: number, total: number) => void,
): Promise<CheckReport> {
  const t0 = performance.now();
  const results: TestResult[] = [];
  const total = exercise.tests.length;
  let stopAll = false;

  for (const [index, test] of exercise.tests.entries()) {
    if (stopAll) {
      results.push({ index, test, pass: false, kind: 'skipped', outcome: null, actual: '', fileIssues: [] });
      continue;
    }
    const outcome = await runCode(lang, code, {
      input: test.input,
      files: test.files,
      timeoutMs: exercise.timeoutMs,
      judge: true,
    });
    onProgress?.(index + 1, total);

    if (outcome.status === 'compile-error') {
      return {
        pass: false,
        compileError: outcome,
        results: [],
        passed: 0,
        total,
        errorKind: 'compile',
        usedPrompts: false,
        ms: performance.now() - t0,
      };
    }
    if (outcome.status !== 'ok') {
      const kind: TestKind = outcome.status === 'timeout' ? 'timeout' : 'error';
      results.push({ index, test, pass: false, kind, outcome, actual: outcome.stdout, fileIssues: [] });
      if (kind === 'timeout' || outcome.status === 'internal-error') stopAll = true;
      continue;
    }

    const cmp = compareOutput(outcome.stdout, test.expected, {
      reads: readsOf(outcome),
      mode: exercise.check,
    });
    const fileIssues: string[] = [];
    for (const [name, want] of Object.entries(test.expectedFiles ?? {})) {
      const got = outcome.files[name];
      if (got === undefined) fileIssues.push(`No se creó el archivo ${name}.`);
      else if (normalize(got) !== normalize(want))
        fileIssues.push(`El contenido de ${name} no es el esperado.`);
    }
    const missingCharts = (test.figures ?? 0) - outcome.figures.filter((f) => !f.name).length;
    if (missingCharts > 0)
      fileIssues.push(
        test.figures === 1
          ? 'El programa no mostró el gráfico. Si lo armaste con plotnine, muéstralo con p.show().'
          : `El programa debía mostrar ${test.figures} gráficos y mostró ${test.figures! - missingCharts}.`,
      );
    const pass = cmp.pass && fileIssues.length === 0;
    results.push({
      index,
      test,
      pass,
      kind: cmp.pass && fileIssues.length ? (missingCharts > 0 ? 'figures' : 'files') : cmp.kind,
      outcome,
      actual: cmp.compared,
      fileIssues,
    });
  }

  const passed = results.filter((r) => r.pass).length;
  const failed = results.find((r) => !r.pass && r.kind !== 'skipped');
  let errorKind: CheckReport['errorKind'] = null;
  if (failed) {
    errorKind =
      failed.kind === 'timeout'
        ? 'timeout'
        : failed.kind === 'error'
          ? 'runtime'
          : failed.kind === 'format' || failed.kind === 'case'
            ? 'format'
            : 'wrong';
  }
  return {
    pass: passed === total,
    compileError: null,
    results,
    passed,
    total,
    errorKind,
    usedPrompts: results.some((r) => r.kind === 'ok-prompts'),
    ms: performance.now() - t0,
  };
}

export interface DiffLine {
  type: 'same' | 'add' | 'del';
  text: string;
}

/** Line diff between expected and actual output (small inputs, plain LCS). */
export function lineDiff(expected: string, actual: string): DiffLine[] {
  const a = normalize(expected).split('\n');
  const b = normalize(actual).split('\n');
  const n = a.length;
  const m = b.length;
  if (n * m > 250000) {
    return [
      ...a.map((text) => ({ type: 'del' as const, text })),
      ...b.map((text) => ({ type: 'add' as const, text })),
    ];
  }
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const out: DiffLine[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      out.push({ type: 'same', text: a[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) out.push({ type: 'del', text: a[i++] });
    else out.push({ type: 'add', text: b[j++] });
  }
  while (i < n) out.push({ type: 'del', text: a[i++] });
  while (j < m) out.push({ type: 'add', text: b[j++] });
  return out;
}
