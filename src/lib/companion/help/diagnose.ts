// Looks at the last check of an exercise and decides what there is to talk about: a program that
// does not compile, one that stops halfway, or an output that is not the expected one.
import type { Exercise, LangId } from '$lib/content/types';
import { languages } from '$lib/languages/registry';
import type { CheckReport, TestResult } from '$lib/runtimes/judge';
import { explain, scopeOf, type Reading } from './explain';

export type Finding =
  | { kind: 'unchecked' }
  /** The program is not the one of the last check. */
  | { kind: 'changed' }
  | { kind: 'passed' }
  | { kind: 'compile'; line?: number; message: string; tip?: string }
  | { kind: 'stopped'; test: string; title: string; detail: string; line?: number }
  | { kind: 'restriction'; text: string }
  | { kind: 'files'; test: string; issues: string[] }
  /** Every test you can see passes, but a hidden one does not. */
  | { kind: 'hidden'; count: number }
  | { kind: 'output'; test: string; input: string; reading: Reading };

/** Only reading an output costs a leaf: the console already explains the errors for free. */
export const costsLeaf = (f: Finding) => f.kind === 'output' || f.kind === 'hidden';

const nameOf = (r: TestResult) => `la prueba ${r.index + 1}`;

export function diagnose(
  lang: LangId,
  exercise: Pick<Exercise, 'solution'>,
  report: CheckReport | null,
  changed: boolean,
): Finding {
  if (!report) return { kind: 'unchecked' };
  if (report.pass) return { kind: 'passed' };
  if (changed) return { kind: 'changed' };

  if (report.compileError) {
    const o = report.compileError;
    const d = o.diagnostics.find((x) => x.severity === 'error');
    return {
      kind: 'compile',
      line: d?.line ?? o.error?.line,
      message: d?.message ?? o.error?.title ?? 'El programa no compila.',
      tip: d?.tip ?? o.error?.detail,
    };
  }

  const failed = report.results.filter((r) => !r.pass && r.kind !== 'skipped');
  if (!failed.length) return { kind: 'restriction', text: report.restriction ?? '' };
  const visible = failed.filter((r) => !r.test.hidden);
  const r = visible[0] ?? failed[0];

  if (r.kind === 'error' || r.kind === 'timeout') {
    const e = r.outcome?.error;
    return {
      kind: 'stopped',
      test: r.test.hidden ? 'una prueba oculta' : nameOf(r),
      title: e?.title ?? 'El programa se detuvo antes de terminar',
      detail: e?.detail ?? '',
      line: e?.line,
    };
  }
  if (r.test.hidden) return { kind: 'hidden', count: failed.length };
  if (r.kind === 'files' || r.kind === 'figures')
    return { kind: 'files', test: nameOf(r), issues: r.fileIssues };

  const reading = explain(r.test.expected, r.actual, scopeOf(languages[lang].runtime, exercise.solution));
  // The judge and the reading disagree only when the texts are the same once cleaned up.
  if (!reading) return { kind: 'files', test: nameOf(r), issues: r.fileIssues };
  return { kind: 'output', test: nameOf(r), input: r.test.input, reading };
}
