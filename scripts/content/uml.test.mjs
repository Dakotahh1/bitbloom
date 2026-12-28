import { describe, expect, it } from 'vitest';
import { parseUml, renderUml } from './uml.mjs';

const CURSO = `class Curso
  - sigla: String
  - alumnos: ArrayList<Alumno>
  + inscribir(a: Alumno): boolean
  + contar(): int {static}

class Alumno
  - nombre: String

Curso "1" o-- "0..* alumnos" Alumno : inscripción`;

describe('parseUml', () => {
  it('reads classes, their members and a line with its ends', () => {
    const m = parseUml(CURSO);
    expect(m.elements.map((e) => e.id)).toEqual(['Curso', 'Alumno']);
    const [curso] = m.elements;
    expect(curso.attrs.map((a) => a.text)).toEqual(['- sigla: String', '- alumnos: ArrayList<Alumno>']);
    expect(curso.ops.map((o) => [o.text, o.isStatic])).toEqual([
      ['+ inscribir(a: Alumno): boolean', false],
      ['+ contar(): int', true],
    ]);
    expect(m.edges).toHaveLength(1);
    expect(m.edges[0]).toMatchObject({
      kind: 'aggregation',
      a: { id: 'Curso', mult: '1', role: '' },
      b: { id: 'Alumno', mult: '0..*', role: 'alumnos' },
      decoA: 'diamond',
      name: 'inscripción',
    });
  });

  it('turns a relation around so the decorated end is always the first', () => {
    const m = parseUml('class A\nclass B\nB --|> A\nB ..|> A\nA <-- B');
    expect(m.edges.map((e) => [e.kind, e.a.id, e.b.id])).toEqual([
      ['extends', 'A', 'B'],
      ['implements', 'A', 'B'],
      ['navigable', 'B', 'A'],
    ]);
  });

  it('separates the values of an enum from its members', () => {
    const [zona] = parseUml('enum Zona\n  NORTE\n  SUR\n  - base: int\n  + getBase(): int').elements;
    expect(zona.values.map((v) => v.text)).toEqual(['NORTE', 'SUR']);
    expect(zona.attrs).toHaveLength(1);
    expect(zona.ops).toHaveLength(1);
  });

  it('reads objects, named or anonymous', () => {
    const m = parseUml('object ana : Alumno\n  nota = 6.5\nobject :Curso\nobject :Curso as otro\nana -- :Curso\nana -- otro');
    expect(m.elements.map((e) => [e.id, e.title])).toEqual([
      ['ana', 'ana:Alumno'],
      [':Curso', ':Curso'],
      ['otro', ':Curso'],
    ]);
    expect(m.elements[0].attrs.map((a) => a.text)).toEqual(['nota = 6.5']);
  });

  it('points out what it cannot understand', () => {
    expect(() => parseUml('class A\nA -- B')).toThrow('"B" no está declarada');
    expect(() => parseUml('class A\nA ~~ A')).toThrow('no se entiende');
    expect(() => parseUml('  - x: int')).toThrow('bajo una clase');
    expect(() => parseUml('class A\nclass A')).toThrow('aparece dos veces');
    expect(() => parseUml('class A\nclass B\n(A, B) .. A')).toThrow('clase asociación');
  });
});

describe('renderUml', () => {
  it('draws a figure with a description for screen readers', () => {
    const html = renderUml(CURSO);
    expect(html).toMatch(/^<figure class="uml" role="img" aria-label="Diagrama de clases\. Clase Curso: /);
    expect(html).toContain('Curso (1) agrupa a Alumno (0..*) como alumnos, en la asociación inscripción.');
    expect(html).toContain('ArrayList&lt;Alumno&gt;');
    expect(html).toContain('class="uml-hollow"');
    expect(html).not.toMatch(/NaN|Infinity|undefined/);
  });

  it('puts a parent above its children and joins them with one line', () => {
    const html = renderUml('abstract class Figura\n  + area(): double {abstracto}\nclass Circulo\nclass Cuadrado\nFigura <|-- Circulo\nFigura <|-- Cuadrado');
    const y = (name) => Number(html.match(new RegExp(`y="([\\d.]+)" class="uml-name[^"]*" text-anchor="middle">${name}<`))[1]);
    expect(y('Circulo')).toBeGreaterThan(y('Figura'));
    expect(y('Circulo')).toBe(y('Cuadrado'));
    expect(html.match(/class="uml-hollow"/g)).toHaveLength(1);
    expect(html).toContain('{abstracta}');
    expect(html).toContain('class="uml-abstract"');
  });

  it('gives a class with two parents one line for each', () => {
    const html = renderUml('interface A\ninterface B\nclass C\nA <|.. C\nB <|.. C\nfila: A B\nfila: C');
    // The last piece of each line comes down to the top of C.
    const cTop = Number(html.match(/y="([\d.]+)" width="[\d.]+" height="[\d.]+" rx="3"\/>(?![\s\S]*rx="3")/)[1]);
    const ends = [...html.matchAll(/class="uml-edge uml-dashed" d="M([\d.]+) [\d.]+ L([\d.]+) ([\d.]+)"/g)]
      .filter((m) => m[1] === m[2] && Number(m[3]) === cTop)
      .map((m) => Number(m[1]));
    expect(ends).toHaveLength(2);
    expect(Math.abs(ends[0] - ends[1])).toBeGreaterThan(10);
  });

  it('centers a class between its two parents', () => {
    const html = renderUml('interface A\ninterface B\n  + buscar(codigo: String): Lugar\nclass C\nA <|.. C\nB <|.. C');
    const x = (name) => Number(html.match(new RegExp(`<text x="([-\\d.]+)"[^>]*uml-name[^>]*>${name}<`))[1]);
    expect(x('C')).toBeCloseTo((x('A') + x('B')) / 2, 0);
  });

  it('lines up associated boxes that are in different rows', () => {
    const html = renderUml('class Tienda\n  + agregar(codigo: String, cantidad: int): Producto\nclass P\nTienda *-- P\nfila: Tienda\nfila: P');
    const x = (name) => Number(html.match(new RegExp(`<text x="([\\d.]+)"[^>]*uml-name[^>]*>${name}<`))[1]);
    expect(x('P')).toBeCloseTo(x('Tienda'), 0);
  });

  it('stacks associated classes that are too wide side by side', () => {
    const wide = (name) => `class ${name}\n  + buscar(codigo: String, desde: String): Contenedor\n`;
    const tops = (src) => [...renderUml(src).matchAll(/<rect[^>]*class="uml-box"[^>]*>/g)].map((m) => Number(/ y="([\d.]+)"/.exec(m[0])[1]));
    const chain = `${wide('A')}${wide('B')}${wide('C')}A "1" -- "*" B\nB "1" -- "*" C`;
    const [a, b, c] = tops(chain);
    expect(a).toBeLessThan(b);
    expect(b).toBeLessThan(c);
    expect(new Set(tops('class A\nclass B\nclass C\nA -- B\nB -- C')).size).toBe(1);
    // A line that jumps over a class keeps the row.
    expect(new Set(tops(`${chain}\nA -- C`)).size).toBe(1);
  });

  it('keeps the labels of nearby lines from overlapping', () => {
    const labels = (src) =>
      [...renderUml(src).matchAll(/<text x="([-\d.]+)" y="([-\d.]+)" class="uml-label[^"]*"(?: text-anchor="(\w+)")?>([^<]+)</g)].map((m) => {
        const w = m[4].length * 7.6;
        const x = Number(m[1]) - (m[3] === 'end' ? w : m[3] === 'middle' ? w / 2 : 0);
        return { text: m[4], x0: x, x1: x + w, y0: Number(m[2]) - 9, y1: Number(m[2]) + 2 };
      });
    const overlaps = (list) =>
      list.flatMap((a, i) => list.slice(i + 1).filter((b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1).map((b) => [a.text, b.text]));
    const boxes = 'class Viaje\n  - fecha: String\nclass Puerto\n  - nombre: String\n';
    const two = 'Viaje "0..* salidas" -- "1 origen" Puerto\nViaje "0..* llegadas" -- "1 destino" Puerto';
    for (const [src, count] of [
      [`${boxes}Viaje "0..* visitas" -- "1..* escalas" Puerto : Recorrido`, 5],
      [boxes + two, 4],
      [`${boxes + two}\nfila: Viaje\nfila: Puerto`, 4],
      ['class Barco\n  - nombre: String\nBarco "0..1 remolcador" -- "0..* remolcados" Barco : Remolque', 3],
    ]) {
      expect(labels(src)).toHaveLength(count);
      expect(overlaps(labels(src))).toEqual([]);
    }
  });

  it('puts an association class under the middle of its line', () => {
    const html = renderUml('class Actor\nclass Obra\n  - titulo: String\nclass Papel\n  - personaje: String\nActor -- Obra\n(Actor, Obra) .. Papel');
    const [, x1, , x2] = html.match(/class="uml-edge uml-dashed" d="M([-\d.]+) ([-\d.]+) L([-\d.]+)/).map(Number);
    expect(x1).toBeCloseTo(x2, 0);
  });

  it('keeps a class with nothing above or below next to its neighbor', () => {
    const html = renderUml('interface I\nclass Ancha\n  + buscar(codigo: String, desde: String): Lugar\nclass Vecina\nI <|.. Ancha\nAncha --> Vecina\nfila: I\nfila: Ancha Vecina');
    const [, ancha, vecina] = [...html.matchAll(/class="uml-box" x="([-\d.]+)" y="[-\d.]+" width="([\d.]+)"/g)].map((m) => [Number(m[1]), Number(m[2])]);
    expect(vecina[0] - (ancha[0] + ancha[1])).toBeCloseTo(70, 0);
  });

  it('continues a long member on the next line', () => {
    const m = parseUml('class A\n  + reservar(sala: String,\n      hora: int)\n  + otro()');
    expect(m.elements[0].ops.map((o) => o.lines)).toEqual([['+ reservar(sala: String,', 'hora: int)'], ['+ otro()']]);
  });

  it('draws every kind of line without leaving the drawing', () => {
    const src = `class A
class B
class C
interface I
  + f(): int
A "1" *-- "*" B
B --> C
C ..> I
A .. C
B -- B : siguiente
I <|.. A
(A, B) .. C`;
    const html = renderUml(src);
    const [, , , w, h] = html.match(/viewBox="(-?[\d.]+) (-?[\d.]+) ([\d.]+) ([\d.]+)"/).map(Number);
    expect(w).toBeGreaterThan(200);
    expect(h).toBeGreaterThan(100);
    expect(html).toContain('«interfaz»');
    expect(html).not.toMatch(/NaN|Infinity|undefined/);
  });
});
