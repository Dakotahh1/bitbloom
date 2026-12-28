import { describe, expect, it } from 'vitest';
import { checkCase, explain, scopeOf, type Clue } from './explain';

const C = scopeOf(
  'c',
  'int main(void) { for (int i = 0; i < n; i++) { if (x >= 4) printf("Nota %.1f: Aprobado\\n", x); else printf("Nota %.1f: Reprobado\\n", x); } }',
);
const plain = scopeOf('c', 'int main(void) { printf("Doble: %d\\n", 2 * n); }');
const py = scopeOf('python', 'for x in datos:\n    print(f"Total: {x}")\n');
const java = scopeOf('java', 'class Main { void f() { System.out.println("Total: " + t); } }');

const clue = (expected: string, actual: string, scope = plain): Clue | undefined =>
  explain(expected, actual, scope)?.clue;

describe('scopeOf', () => {
  it('knows what the solution uses, without looking inside its texts', () => {
    expect(C).toMatchObject({ loops: true, decisions: true });
    expect(plain).toMatchObject({ loops: false, decisions: false });
    expect(scopeOf('python', 'print("if for while")')).toMatchObject({ loops: false, decisions: false });
  });

  it('keeps the texts the program may print', () => {
    expect(C.texts).toEqual(['Nota', 'Aprobado', 'Reprobado']);
    expect(py.texts).toEqual(['Total']);
  });
});

describe('explain', () => {
  it('has nothing to say when the output is right', () => {
    expect(explain('7\n', '7', plain)).toBeNull();
    expect(explain('7 \n\n', '7\n', plain)).toBeNull();
  });

  it('tells apart the shape of the output from its values', () => {
    expect(clue('5\n', '')).toBe('empty');
    expect(clue('1 2 3\n', '1  2 3\n')).toBe('spaces');
    expect(clue('a\n\nb\n', 'a\nb\n')).toBe('blank-line');
    expect(clue('1 2 3\n', '1\n2\n3\n')).toBe('breaks');
    expect(clue('Hola\n', 'hola\n')).toBe('letters');
    expect(clue('Año\n', 'Ano\n')).toBe('letters');
    expect(clue('Total: 5\n', 'Total 5\n')).toBe('punctuation');
    expect(clue('3.50\n', '3.5\n')).toBe('decimals');
    expect(clue('Suma: 5\n', 'Total: 5\n')).toBe('label');
  });

  it('finds lines that are missing, left over or out of place', () => {
    expect(clue('1\n2\n3\n', '1\n2\n', C)).toBe('missing');
    expect(clue('1\n2\n3\n', '1\n3\n')).toBe('missing');
    expect(clue('1\n2\n', '1\n2\n3\n', C)).toBe('extra');
    expect(clue('1\n2\n3\n', '3\n2\n1\n')).toBe('reversed');
    expect(clue('1\n2\n3\n', '1\n3\n2\n')).toBe('order');
  });

  it('reads what changes in a number', () => {
    expect(clue('10\n', '9\n', C)).toBe('off-by-one');
    expect(clue('-4\n', '4\n')).toBe('sign');
    expect(clue('2.5\n', '2.0\n')).toBe('truncated');
    expect(clue('2.55\n', '2.54\n')).toBe('rounding');
    expect(clue('12\n', '0\n', C)).toBe('zero');
    expect(clue('12\n', '-858993460\n')).toBe('garbage');
    expect(clue('12\n', '30\n')).toBe('number');
  });

  it('reads what happens inside a line', () => {
    expect(clue('1 2 3\n', '3 2 1\n')).toBe('reversed');
    expect(clue('1 2 3\n', '1 3 2\n')).toBe('order');
    expect(clue('1 2 3 4\n', '1 2 3\n', C)).toBe('cut');
    expect(clue('1 2 3\n', '1 2 3 4\n', C)).toBe('longer');
    expect(clue('Nota 4.0: Aprobado\n', 'Nota 4.0: Reprobado\n', C)).toBe('branch');
  });

  it('knows how each language prints the wrong thing', () => {
    expect(clue('1 2 3\n', '[1, 2, 3]\n', py)).toBe('list-printed');
    expect(clue('Total: 3\n', 'None\n', py)).toBe('none-printed');
    expect(clue('Total: 3\n', 'Total: null\n', java)).toBe('none-printed');
    expect(clue('Ana\n', 'Socio@1b6d3586\n', java)).toBe('object-printed');
    expect(clue('0.0\n', 'nan\n')).toBe('nan');
  });

  it('only talks about loops when the exercise has them', () => {
    expect(explain('10\n', '9\n', C)?.look).toMatch(/ciclo/);
    expect(explain('10\n', '9\n', plain)?.look).not.toMatch(/ciclo/);
  });

  it('says which part is right and shows the line that changes', () => {
    const r = explain('1\n2\n3\n4\n', '1\n2\n9\n4\n', plain)!;
    expect(r.good).toBe('Las otras 3 líneas están bien.');
    expect(r.pair).toEqual({ line: 3, expected: '3', actual: '9' });
    expect(r.what).toMatch(/línea 3/);
    expect(r.logic).toBe(true);
    expect(explain('Hola\n', 'hola\n', plain)!.logic).toBe(false);
  });
});

describe('checkCase', () => {
  it('accepts the idea even when the format changes', () => {
    expect(checkCase('Total: 5\n', 'Total: 5')).toEqual({ ok: true, note: '', where: '' });
    expect(checkCase('Total: 5\n', 'total 5')).toMatchObject({ ok: true });
    expect(checkCase('Total: 5\n', 'total 5').note).not.toBe('');
    expect(checkCase('Promedio: 4.50\n', '4.5')).toMatchObject({ ok: true });
    expect(checkCase('1\n2\n3\n', '1 2 3')).toMatchObject({ ok: true });
  });

  it('points to the line without giving the answer', () => {
    const r = checkCase('1\n2\n3\n', '1\n5\n3');
    expect(r.ok).toBe(false);
    expect(r.where).toBe('Las otras 2 líneas están bien. Mira de nuevo la línea 2.');
    expect(checkCase('1\n2\n3\n', '1\n2').where).toMatch(/falta/);
    expect(checkCase('1\n2\n3\n', '').ok).toBe(false);
  });
});
