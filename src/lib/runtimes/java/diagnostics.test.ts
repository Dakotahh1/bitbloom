import { describe, expect, it } from 'vitest';
import {
  explainException,
  explainJavac,
  explainJavaTrap,
  javaTrace,
  studentLine,
  toDiagnostics,
} from './diagnostics';

describe('explainJavac', () => {
  it('explains the usual messages', () => {
    expect(explainJavac("';' expected").message).toBe('Falta un punto y coma (;).');
    expect(
      explainJavac('cannot find symbol\n  symbol:   class Scanner\n  location: class Main').tip,
    ).toContain('import java.util.Scanner;');
    expect(
      explainJavac('incompatible types: possible lossy conversion from double to int').message,
    ).toContain('`double` a `int`');
    expect(
      explainJavac('unreported exception java.io.IOException; must be caught or declared to be thrown').tip,
    ).toContain('throws IOException');
  });

  it('reads the class names of java.lang as javac usually writes them', () => {
    expect(explainJavac('incompatible types: java.lang.String cannot be converted to int').message).toBe(
      'Un texto (String) no se puede guardar en un `int`.',
    );
  });

  it('points at String when the class is written in lower case', () => {
    const r = explainJavac('cannot find symbol\n  symbol:   class string\n  location: class Main');
    expect(r.tip).toContain('`String`');
  });

  it('keeps the first line of a message it does not know', () => {
    expect(explainJavac('something new\n  more').message).toBe('something new');
  });
});

describe('toDiagnostics', () => {
  it('keeps errors and warnings with a line', () => {
    const list = toDiagnostics([
      { severity: 'error', line: 3, col: 9, message: "';' expected" },
      { severity: 'note', line: 1, col: 1, message: 'Some input files use unchecked operations.' },
      { severity: 'warning', line: 0, col: 0, message: 'no line' },
    ]);
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({ line: 3, col: 9, severity: 'error', raw: "';' expected" });
  });
});

describe('exceptions', () => {
  const frames = [
    { cls: 'org.teavm.classlib.impl.math.Division', method: 'div', line: 22 },
    { cls: 'Main', method: 'promedio', line: 6 },
    { cls: 'Main', method: 'main', line: 12 },
  ];

  it('finds the line in the student code', () => {
    expect(studentLine(frames)).toBe(6);
    expect(studentLine([{ cls: 'Main', line: -1 }])).toBeUndefined();
  });

  it('writes the trace as Java does, without the engine frames', () => {
    expect(javaTrace('java.lang.ArithmeticException', '/ by zero', frames, 'Main.java')).toBe(
      'Exception in thread "main" java.lang.ArithmeticException: / by zero\n\tat Main.promedio(Main.java:6)\n\tat Main.main(Main.java:12)',
    );
  });

  it('explains an index out of bounds with its numbers', () => {
    const r = explainException({
      cls: 'java.lang.ArrayIndexOutOfBoundsException',
      message: 'Index 5 out of bounds for length 3',
      frames: [],
      cause: null,
    });
    expect(r.detail).toContain('posición 5');
    expect(r.detail).toContain('de 0 a 2');
  });

  it('names a trap after the exception Java would throw', () => {
    const t = explainJavaTrap('dereferencing a null pointer', [
      { cls: 'Main', method: 'main' },
      { cls: 'BitbloomInicio', method: 'main' },
    ]);
    expect(t.cls).toBe('java.lang.NullPointerException');
    expect(t.detail).toContain('main de Main');
  });
});
