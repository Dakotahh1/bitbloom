import { describe, expect, it } from 'vitest';
import { codeOnly, prepareJava, readReport, restoreNames } from './engine.js';

const main = (body: string, head = '') =>
  `${head}public class Main {\n    public static void main(String[] args) {\n${body}\n    }\n}\n`;

describe('codeOnly', () => {
  it('blanks comments and literals and keeps every position', () => {
    const src = 'int a = 1; // Scanner\nString s = "System.in";\n/* x\n y */ char c = \'"\';';
    const out = codeOnly(src);
    expect(out).toHaveLength(src.length);
    expect(out.split('\n')).toHaveLength(src.split('\n').length);
    expect(out).not.toMatch(/Scanner|System\.in|x|y/);
    expect(out).toContain('int a = 1;');
    expect(out).toContain('char c =');
  });

  it('blanks text blocks', () => {
    const out = codeOnly('String t = """\n    Scanner\n    """;\nint n;');
    expect(out).not.toContain('Scanner');
    expect(out).toContain('int n;');
  });
});

describe('prepareJava', () => {
  it('names the file after the public class and starts from our wrapper', () => {
    const prep = prepareJava('public class Hola {\n    public static void main(String[] args) {}\n}\n');
    expect(prep.fileName).toBe('Hola.java');
    expect(prep.entry).toBe('Hola');
    expect(prep.mainClass).toBe('BitbloomInicio');
    expect(Object.keys(prep.sources!).sort()).toEqual(['BitbloomInicio.java', 'Hola.java']);
  });

  it('says what is missing', () => {
    expect(prepareJava('int x = 1;').error).toBe('no-class');
    expect(prepareJava('public class Main { void hola() {} }').error).toBe('no-main');
  });

  it('points Scanner, System.in and System.exit at the helpers, only in code', () => {
    const code = main(
      '        Scanner sc = new Scanner(System.in);\n        // System.exit(1)\n        System.out.println("Scanner y System.in");\n        System.exit(0);',
      'import java.util.Scanner;\n\n',
    );
    const prep = prepareJava(code);
    const src = prep.sources!['Main.java'];
    expect(src.split('\n')).toHaveLength(code.split('\n').length);
    expect(src).not.toContain('import java.util.Scanner;');
    expect(src).toContain('BitbloomScanner sc = new BitbloomScanner(BitbloomEntrada.IN);');
    expect(src).toContain('// System.exit(1)');
    expect(src).toContain('"Scanner y System.in"');
    expect(src).toContain('BitbloomInicio.salir(0);');
    expect(prep.sources).toHaveProperty('BitbloomEntrada.java');
    expect(prep.sources).toHaveProperty('BitbloomScanner.java');
  });

  it('adds the given collections a program uses, unless it writes them', () => {
    const files = (code: string) => Object.keys(prepareJava(code).library!);
    expect(files(main('        Riel r = new Riel();'))).toEqual(['Riel.java']);
    expect(files(main('        Fichero f = new Fichero();')).sort()).toEqual(['Bolsa.java', 'Fichero.java']);
    expect(files(main('        // Riel\n        String s = "Bolsa";'))).toEqual([]);
    expect(files(main('        Bolsa b = new Bolsa();', 'class Bolsa {\n}\n\n'))).toEqual([]);
    const prep = prepareJava(main('        Bolsa b = new Bolsa();', 'package tienda;\n\n'));
    expect(prep.sources!['Bolsa.java']).toMatch(/^package tienda;/);
  });

  it('leaves Scanner alone without its import, so javac asks for it', () => {
    const prep = prepareJava(main('        Scanner sc = new Scanner(System.in);'));
    expect(prep.sources!['Main.java']).toContain('Scanner sc = new Scanner(BitbloomEntrada.IN);');
    expect(prepareJava(main('        Scanner sc;', 'import java.util.*;\n')).sources!['Main.java']).toContain(
      'BitbloomScanner sc;',
    );
  });

  it('reads fully qualified names too', () => {
    const src = prepareJava(
      main('        java.util.Scanner sc = new java.util.Scanner(java.lang.System.in);'),
    ).sources!['Main.java'];
    expect(src).toContain('BitbloomScanner sc = new BitbloomScanner(BitbloomEntrada.IN);');
  });

  it('adds the full Scanner only for sources other than System.in', () => {
    const lean = prepareJava(
      main('        Scanner sc = new Scanner(System.in);', 'import java.util.Scanner;\n'),
    );
    const full = prepareJava(
      main('        Scanner sc = new Scanner("1 2 3");', 'import java.util.Scanner;\n'),
    );
    expect(lean.sources!['BitbloomScanner.java']).not.toContain('java.util.Scanner otro');
    expect(full.sources!['BitbloomScanner.java']).toContain('java.util.Scanner otro');
  });

  it('keeps the package of the program', () => {
    const prep = prepareJava(
      'package cl.curso;\n\npublic class App {\n    public static void main(String[] a) {}\n}\n',
    );
    expect(prep.mainClass).toBe('cl.curso.BitbloomInicio');
    expect(prep.entry).toBe('cl.curso.App');
    expect(prep.sources!['BitbloomInicio.java']).toMatch(/^package cl\.curso;/);
  });

  it('maps columns back to the original line', () => {
    const line = '        Scanner sc = new Scanner(System.in); int = 5;';
    const code = main(line, 'import java.util.Scanner;\n');
    const prep = prepareJava(code);
    const n = code.split('\n').indexOf(line) + 1;
    const prepared = prep.sources!['Main.java'].split('\n')[n - 1];
    const col = prepared.indexOf('int =') + 1;
    expect(prep.columns!(n, col)).toBe(line.indexOf('int =') + 1);
    // Before the first replacement nothing moves.
    expect(prep.columns!(n, 3)).toBe(3);
  });
});

describe('prepareJava and files', () => {
  it('opens files by name through the helper, when java.io is imported', () => {
    const code = main(
      '        PrintWriter a = new PrintWriter("a.txt");\n        PrintStream b = new PrintStream(new File("b.txt"));',
      'import java.io.*;\n',
    );
    const prep = prepareJava(code);
    const src = prep.sources!['Main.java'];
    expect(src).toContain('BitbloomArchivo.printWriter("a.txt")');
    expect(src).toContain('BitbloomArchivo.printStream(new File("b.txt"))');
    expect(prep.sources!['BitbloomArchivo.java']).toContain('printWriter(String nombre)');
    expect(src.split('\n')).toHaveLength(code.split('\n').length);
  });

  it('leaves PrintWriter alone without its import, and in an anonymous subclass', () => {
    const plain = prepareJava(main('        PrintWriter a = new PrintWriter("a.txt");'));
    expect(plain.sources!['Main.java']).toContain('new PrintWriter("a.txt")');
    expect(plain.sources!['BitbloomArchivo.java']).toBeUndefined();
    const anon = prepareJava(
      main(
        '        PrintWriter w = new PrintWriter(new StringWriter()) { };',
        'import java.io.PrintWriter;\n',
      ),
    );
    expect(anon.sources!['Main.java']).toContain('new PrintWriter(new StringWriter()) { }');
  });

  it('hands over a safe System.out, and leaves System.out.println and System.out::println alone', () => {
    const code = main(
      '        PrintWriter w = new PrintWriter(System.out);\n        System.out.println("x");\n        lista.forEach(System.out::println);',
      'import java.io.PrintWriter;\n',
    );
    const prep = prepareJava(code);
    const src = prep.sources!['Main.java'];
    expect(src).toContain('BitbloomArchivo.printWriter(BitbloomSalida.OUT)');
    expect(src).toContain('System.out.println("x")');
    expect(src).toContain('System.out::println');
    expect(prep.sources!['BitbloomSalida.java']).toContain('static final java.io.PrintStream OUT');
  });
});

describe('restoreNames', () => {
  it('puts back what the student wrote', () => {
    expect(restoreNames('method nextInteger() location: variable sc of type BitbloomScanner')).toBe(
      'method nextInteger() location: variable sc of type Scanner',
    );
    expect(restoreNames('BitbloomEntrada.IN and BitbloomInicio.salir')).toBe('System.in and System.exit');
    expect(restoreNames('BitbloomArchivo.printWriter(BitbloomSalida.OUT)')).toBe(
      'new PrintWriter(System.out)',
    );
  });
});

describe('readReport', () => {
  it('reads an uncaught exception and drops our frames', () => {
    const stderr =
      'aviso\n\u0001EXC java.lang.ArithmeticException\u0002/ by zero\u0002Main.promedio:6;Main.main:12;BitbloomInicio.main:20;\u0002\u0001';
    const r = readReport(stderr);
    expect(r.rest).toBe('aviso\n');
    expect(r.exit).toBeNull();
    expect(r.exception).toEqual({
      cls: 'java.lang.ArithmeticException',
      message: '/ by zero',
      frames: [
        { cls: 'Main', method: 'promedio', line: 6 },
        { cls: 'Main', method: 'main', line: 12 },
      ],
      cause: null,
    });
  });

  it('reads System.exit', () => {
    const r = readReport('\u0001EXIT 3\u0001');
    expect(r.exit).toBe(3);
    expect(r.exception).toBeNull();
    expect(r.rest).toBe('');
  });
});
