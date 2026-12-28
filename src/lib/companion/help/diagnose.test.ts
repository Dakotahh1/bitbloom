import { describe, expect, it } from 'vitest';
import type { CheckReport, TestKind } from '$lib/runtimes/judge';
import type { RunOutcome } from '$lib/runtimes/types';
import { costsLeaf, diagnose } from './diagnose';

const exercise = { solution: 'int main(void) { printf("%d\\n", 2 * n); }' };
const outcome = (o: Partial<RunOutcome>) => o as RunOutcome;
const result = (
  index: number,
  kind: TestKind,
  o: { hidden?: boolean; actual?: string; outcome?: RunOutcome } = {},
) => ({
  index,
  test: { name: String(index + 1), input: '7\n', expected: '14\n', hidden: o.hidden },
  pass: kind === 'ok',
  kind,
  outcome: o.outcome ?? null,
  actual: o.actual ?? '14\n',
  fileIssues: kind === 'files' ? ['No se creó el archivo x.txt.'] : [],
});
const report = (results: ReturnType<typeof result>[], o: Partial<CheckReport> = {}): CheckReport => ({
  pass: results.every((r) => r.pass),
  compileError: null,
  results,
  passed: results.filter((r) => r.pass).length,
  total: results.length,
  errorKind: null,
  usedPrompts: false,
  ms: 1,
  ...o,
});
const look = (r: CheckReport | null, changed = false) => diagnose('c', exercise, r, changed);

describe('diagnose', () => {
  it('needs a check of the program as it is now', () => {
    expect(look(null).kind).toBe('unchecked');
    expect(look(report([result(0, 'wrong', { actual: '7\n' })]), true).kind).toBe('changed');
    expect(look(report([result(0, 'ok')]), true).kind).toBe('passed');
  });

  it('reads the first visible test that fails', () => {
    const f = look(
      report([result(0, 'ok'), result(1, 'wrong', { hidden: true }), result(2, 'wrong', { actual: '13\n' })]),
    );
    expect(f).toMatchObject({ kind: 'output', test: 'la prueba 3', reading: { clue: 'off-by-one' } });
    expect(costsLeaf(f)).toBe(true);
  });

  it('says so when only hidden tests fail, without their data', () => {
    const f = look(report([result(0, 'ok'), result(1, 'wrong', { hidden: true, actual: '0\n' })]));
    expect(f).toEqual({ kind: 'hidden', count: 1 });
  });

  it('explains errors for free', () => {
    const compile = look(
      report([], {
        pass: false,
        compileError: outcome({
          diagnostics: [
            { line: 4, col: 1, severity: 'error', raw: '', message: 'Falta un punto y coma', notes: [] },
          ],
        }),
      }),
    );
    expect(compile).toMatchObject({ kind: 'compile', line: 4, message: 'Falta un punto y coma' });
    const stopped = look(
      report([
        result(0, 'error', {
          outcome: outcome({ error: { title: 'División por cero', detail: 'x', raw: '' } }),
        }),
      ]),
    );
    expect(stopped).toMatchObject({ kind: 'stopped', test: 'la prueba 1', title: 'División por cero' });
    expect(look(report([result(0, 'files')])).kind).toBe('files');
    for (const f of [compile, stopped]) expect(costsLeaf(f)).toBe(false);
  });

  it('knows when only the material of the course is missing', () => {
    const r = report([result(0, 'ok')], { pass: false, restriction: 'Usa struct.' });
    expect(look(r)).toEqual({ kind: 'restriction', text: 'Usa struct.' });
  });
});
