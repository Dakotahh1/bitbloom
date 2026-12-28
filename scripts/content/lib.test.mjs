import { describe, expect, it } from 'vitest';
import { defaultTemplate, splitExercise, splitFrontmatter, parseTests } from './lib.mjs';

describe('content parsing', () => {
  it('splits frontmatter and body', () => {
    const { meta, body } = splitFrontmatter('---\ntitle: X\n---\nHola', 'x.md');
    expect(meta.title).toBe('X');
    expect(body).toBe('Hola');
  });

  it('splits an exercise into its sections', () => {
    const body = 'Enunciado\n\n<!-- plantilla -->\n```c\nint a;\n```\n\n<!-- solucion -->\n```c\nint b;\n```\n\n<!-- explicacion -->\nPorque si.';
    const ex = splitExercise(body, 'x.md');
    expect(ex.statement).toBe('Enunciado');
    expect(ex.template).toBe('int a;\n');
    expect(ex.solution).toBe('int b;\n');
    expect(ex.explanation).toBe('Porque si.');
  });

  it('requires a solution', () => {
    expect(() => splitExercise('Solo enunciado', 'x.md')).toThrow(/solucion/);
  });

  it('starts a Java exercise with the reader its solution uses', () => {
    const reads = [{ input: '3\n' }];
    const buffered = 'BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));';
    expect(defaultTemplate('java', reads, buffered)).toContain('throws IOException');
    expect(defaultTemplate('java', reads, 'Scanner sc = new Scanner(System.in);')).toContain('new Scanner(System.in)');
    expect(defaultTemplate('java', [{ input: '' }], buffered)).not.toContain('System.in');
  });

  it('normalizes tests', () => {
    const tests = parseTests({ tests: [{ in: '1\r\n', out: '2\n', hidden: true }, { in: '3\n' }] }, 'x.md');
    expect(tests[0]).toMatchObject({ name: '1', input: '1\n', expected: '2\n', hidden: true });
    expect(tests[1].expected).toBeNull();
  });
});
