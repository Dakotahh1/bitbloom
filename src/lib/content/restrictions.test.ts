import { describe, expect, it } from 'vitest';
import { breaches, describeBreaches, stripPython, topicOrder } from './restrictions.js';

const C_ORDER = topicOrder([
  {
    id: 'fundamentos',
    topics: [
      { id: 'primeros-pasos', title: 'Primeros pasos' },
      { id: 'variables-y-datos', title: 'Variables y datos' },
      { id: 'decisiones', title: 'Decisiones' },
      { id: 'ciclos', title: 'Ciclos' },
      { id: 'funciones', title: 'Funciones' },
      { id: 'recursividad', title: 'Recursividad' },
      { id: 'punteros', title: 'Punteros' },
    ],
  },
  {
    id: 'arreglos-y-structs',
    topics: [
      { id: 'vectores', title: 'Vectores' },
      { id: 'structs', title: 'Structs' },
    ],
  },
]);

const ids = (list: ReturnType<typeof breaches>) => list.map((b) => b.rule.id);

describe('restrictions in C', () => {
  const code = (body: string) => `#include <stdio.h>\n\nint main(void) {\n${body}\n    return 0;\n}\n`;

  it('lets each topic use what came before it', () => {
    const src = code('    int n;\n    scanf("%d", &n);\n    if (n > 0) {\n        printf("positivo\\n");\n    }');
    expect(ids(breaches('c', src, { topicId: 'decisiones', moduleId: 'fundamentos' }, C_ORDER))).toEqual([]);
    expect(ids(breaches('c', src, { topicId: 'variables-y-datos', moduleId: 'fundamentos' }, C_ORDER))).toEqual(['if']);
  });

  it('ignores what is inside strings and comments', () => {
    const src = code('    // for (i = 0; i < 3; i++) es un ciclo\n    printf("if (x) while (y) v[3]\\n");');
    expect(breaches('c', src, { topicId: 'primeros-pasos', moduleId: 'fundamentos' }, C_ORDER)).toEqual([]);
  });

  it('sees arrays, own functions and recursion', () => {
    const src =
      'int fact(int n) {\n    if (n <= 1) {\n        return 1;\n    }\n    return n * fact(n - 1);\n}\n\n' +
      code('    int v[3] = {1, 2, 3};\n    printf("%d\\n", fact(v[2]));');
    expect(ids(breaches('c', src, { topicId: 'funciones', moduleId: 'fundamentos' }, C_ORDER))).toEqual(['recursion', 'arreglos']);
    expect(ids(breaches('c', src, { topicId: 'vectores', moduleId: 'arreglos-y-structs' }, C_ORDER))).toEqual([]);
  });

  it('does not take multiplication or a cast for a pointer', () => {
    const src = code('    int a = 3, b = 4;\n    double r = (double) a * b;\n    printf("%f\\n", r);');
    expect(breaches('c', src, { topicId: 'ciclos', moduleId: 'fundamentos' }, C_ORDER)).toEqual([]);
  });

  it('limits a challenge to its module and the earlier ones', () => {
    const src = code('    int v[2] = {1, 2};\n    printf("%d\\n", v[0]);');
    const control1 = { topicId: 'desafio-control-1', moduleId: 'fundamentos' };
    const control2 = { topicId: 'desafio-control-2', moduleId: 'arreglos-y-structs' };
    expect(ids(breaches('c', src, control1, C_ORDER))).toEqual(['arreglos']);
    expect(breaches('c', src, control2, C_ORDER)).toEqual([]);
  });

  it('lets an exercise allow what its statement asks for', () => {
    const src = code('    int v[2] = {1, 2};\n    printf("%d\\n", v[0]);');
    expect(breaches('c', src, { topicId: 'ciclos', moduleId: 'fundamentos', allow: ['arreglos'] }, C_ORDER)).toEqual([]);
  });

  it('marks what the course never teaches', () => {
    const src = code('    srand(1);\n    printf("%d\\n", rand() % 6);');
    const list = breaches('c', src, { topicId: 'structs', moduleId: 'arreglos-y-structs' }, C_ORDER);
    expect(ids(list)).toEqual(['rand']);
    expect(describeBreaches(list)).toBe('Todavía no se puede usar números al azar (no es parte de este curso).');
  });
});

const PY_ORDER = topicOrder([
  {
    id: 'basicos',
    topics: [
      { id: 'variables-y-datos', title: 'Variables y datos' },
      { id: 'decisiones', title: 'Decisiones' },
    ],
  },
  {
    id: 'ciclos-y-funciones',
    topics: [
      { id: 'ciclo-while', title: 'Ciclo while' },
      { id: 'descomposicion-numerica', title: 'Descomposición numérica' },
      { id: 'funciones', title: 'Funciones' },
    ],
  },
  { id: 'colecciones', topics: [{ id: 'listas', title: 'Listas' }] },
]);

describe('restrictions in Python', () => {
  it('catches counting digits through a string before lists', () => {
    const src = 'n = int(input())\nprint(len(str(n)))\n';
    const list = breaches('python', src, { topicId: 'descomposicion-numerica', moduleId: 'ciclos-y-funciones' }, PY_ORDER);
    expect(ids(list)).toEqual(['len']);
    expect(describeBreaches(list)).toBe('Todavía no se puede usar len (se ve en «Listas»).');
  });

  it('names together what one topic teaches', () => {
    const src = 'total = int(input())\npartes = [total // 60]\nprint(partes[0])\n';
    const list = breaches('python', src, { topicId: 'variables-y-datos', moduleId: 'basicos' }, PY_ORDER);
    expect(describeBreaches(list)).toBe('Todavía no se puede usar listas e índices y cortes con [] (se ven en «Listas»).');
  });

  it('reads the code inside f-strings and skips the text around it', () => {
    expect(stripPython('print(f"{len(xs)} for if")')).toBe('print(f" len(xs) ")');
    const src = 'x = 3\nprint(f"{x} con for, while y def")\n';
    expect(breaches('python', src, { topicId: 'variables-y-datos', moduleId: 'basicos' }, PY_ORDER)).toEqual([]);
  });

  it('sees two values returned at once before functions', () => {
    const src = 'a, b = 3, 5\nprint(a + b)\n';
    expect(ids(breaches('python', src, { topicId: 'ciclo-while', moduleId: 'ciclos-y-funciones' }, PY_ORDER))).toEqual([
      'varios-valores',
    ]);
    expect(breaches('python', src, { topicId: 'funciones', moduleId: 'ciclos-y-funciones' }, PY_ORDER)).toEqual([]);
  });

  it('does not take a call with several arguments for a tuple', () => {
    const src = 'x = max(3, 5)\nprint(x, "listo")\n';
    expect(breaches('python', src, { topicId: 'variables-y-datos', moduleId: 'basicos' }, PY_ORDER)).toEqual([]);
  });

  it('marks recursion and dictionaries, which the course never teaches', () => {
    const src = 'def f(n):\n    return 1 if n == 0 else n * f(n - 1)\n\nd = {"a": 1}\nprint(f(3), d)\n';
    expect(ids(breaches('python', src, { topicId: 'listas', moduleId: 'colecciones' }, PY_ORDER))).toEqual(['recursion', 'dict']);
  });
});

const JAVA_ORDER = topicOrder([
  {
    id: 'fundamentos',
    topics: [
      { id: 'primeros-programas', title: 'Primeros programas' },
      { id: 'decisiones-y-ciclos', title: 'Decisiones y ciclos' },
      { id: 'metodos-y-arreglos', title: 'Métodos, arreglos y texto' },
    ],
  },
  { id: 'objetos', topics: [{ id: 'clases', title: 'Clases y objetos' }] },
  { id: 'colecciones', topics: [{ id: 'listas', title: 'Listas' }] },
  {
    id: 'abstraccion',
    topics: [
      { id: 'abstractas-e-interfaces', title: 'Abstractas, interfaces y enum' },
      { id: 'ordenar-y-buscar', title: 'Ordenar y buscar' },
    ],
  },
  { id: 'excepciones-y-archivos', topics: [{ id: 'excepciones', title: 'Excepciones' }, { id: 'archivos', title: 'Archivos' }] },
]);

describe('restrictions in Java', () => {
  const main = (body: string, extra = '') =>
    `${extra}public class Main {\n    public static void main(String[] args) {\n${body}\n    }\n}\n`;

  it('does not count the String[] of main as an array', () => {
    const src = main('        System.out.println("Hola");');
    expect(breaches('java', src, { topicId: 'primeros-programas', moduleId: 'fundamentos' }, JAVA_ORDER)).toEqual([]);
  });

  it('tells a ternary from a generic wildcard and a lambda from a switch arrow', () => {
    const ternary = main('        int x = 3;\n        System.out.println(x > 2 ? "si" : "no");');
    expect(ids(breaches('java', ternary, { topicId: 'primeros-programas', moduleId: 'fundamentos' }, JAVA_ORDER))).toEqual(['ternario']);
    const arrow = main('        int d = 2;\n        switch (d) {\n            case 1, 2 -> System.out.println("a");\n            default -> System.out.println("b");\n        }');
    expect(breaches('java', arrow, { topicId: 'decisiones-y-ciclos', moduleId: 'fundamentos' }, JAVA_ORDER)).toEqual([]);
  });

  it('sees a second class, lists and lambdas', () => {
    const src = main(
      '        ArrayList<Punto> l = new ArrayList<>();\n        l.removeIf(p -> p.x < 0);',
      'import java.util.ArrayList;\n\nclass Punto {\n    int x;\n}\n\n',
    );
    expect(ids(breaches('java', src, { topicId: 'metodos-y-arreglos', moduleId: 'fundamentos' }, JAVA_ORDER))).toEqual([
      'clases',
      'listas',
      'lambdas',
    ]);
    expect(ids(breaches('java', src, { topicId: 'listas', moduleId: 'colecciones' }, JAVA_ORDER))).toEqual(['lambdas']);
    expect(breaches('java', src, { topicId: 'abstractas-e-interfaces', moduleId: 'abstraccion' }, JAVA_ORDER)).toEqual([]);
  });

  it('lets the first programs read with BufferedReader and declare throws IOException', () => {
    const read =
      'import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n' +
      '        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));\n' +
      '        int n = Integer.parseInt(lector.readLine());\n        System.out.println(n * 2);\n    }\n}\n';
    expect(breaches('java', read, { topicId: 'primeros-programas', moduleId: 'fundamentos' }, JAVA_ORDER)).toEqual([]);
    const other = read.replace('throws IOException', 'throws Exception');
    expect(ids(breaches('java', other, { topicId: 'primeros-programas', moduleId: 'fundamentos' }, JAVA_ORDER))).toEqual(['excepciones']);
    const file = read.replace('new InputStreamReader(System.in)', 'new FileReader("datos.txt")');
    expect(ids(breaches('java', file, { topicId: 'listas', moduleId: 'colecciones' }, JAVA_ORDER))).toEqual(['archivos']);
  });

  it('teaches Vector and Stack with the lists, and Comparator after interfaces', () => {
    const src = main('        Stack<Integer> p = new Stack<>();\n        p.push(1);\n        System.out.println(p.peek());', 'import java.util.Stack;\n\n');
    expect(breaches('java', src, { topicId: 'listas', moduleId: 'colecciones' }, JAVA_ORDER)).toEqual([]);
    const sorted = main('        ArrayList<String> l = new ArrayList<>();\n        l.sort(Comparator.naturalOrder());', 'import java.util.*;\n\n');
    expect(ids(breaches('java', sorted, { topicId: 'abstractas-e-interfaces', moduleId: 'abstraccion' }, JAVA_ORDER))).toEqual(['ordenar']);
    expect(breaches('java', sorted, { topicId: 'ordenar-y-buscar', moduleId: 'abstraccion' }, JAVA_ORDER)).toEqual([]);
  });

  it('lets the class with main have any name', () => {
    const src = 'public class Ejercicio {\n    public static void main(String[] args) {\n        System.out.println(1);\n    }\n}\n';
    expect(breaches('java', src, { topicId: 'primeros-programas', moduleId: 'fundamentos' }, JAVA_ORDER)).toEqual([]);
  });
});

describe('restrictions in the data structures world', () => {
  const ED_ORDER = topicOrder([
    {
      id: 'memoria-y-tdas-lineales',
      topics: [
        { id: 'memoria', title: 'Memoria' },
        { id: 'tda-lista', title: 'El TDA Lista' },
        { id: 'pilas-y-colas', title: 'Pilas y colas' },
      ],
    },
    {
      id: 'mapas-y-arboles',
      topics: [
        { id: 'mapas', title: 'Mapas' },
        { id: 'arboles', title: 'Árboles' },
      ],
    },
    { id: 'monticulos-y-grafos', topics: [{ id: 'monticulos', title: 'Montículos' }] },
  ]);
  const at = (topicId: string, moduleId = 'memoria-y-tdas-lineales') => ({ topicId, moduleId });

  it('opens each part of the library with its topic', () => {
    const src = '#include "list.h"\n#include "stack.h"\nint main(void) {\n    List *L = list_create();\n    Stack *S = stack_create();\n    return list_size(L) + stack_size(S);\n}\n';
    expect(ids(breaches('estructuras', src, at('memoria'), ED_ORDER))).toEqual(['tda-lista', 'tda-pila']);
    expect(ids(breaches('estructuras', src, at('tda-lista'), ED_ORDER))).toEqual(['tda-pila']);
    expect(breaches('estructuras', src, at('pilas-y-colas'), ED_ORDER)).toEqual([]);
  });

  it('keeps the sorted map for the trees topic and the heap for its own', () => {
    const src = '#include "map.h"\nint main(void) {\n    Map *M = sorted_map_create(lower_int);\n    return map_size(M);\n}\n';
    expect(ids(breaches('estructuras', src, at('mapas', 'mapas-y-arboles'), ED_ORDER))).toEqual(['mapa-ordenado']);
    expect(breaches('estructuras', src, at('arboles', 'mapas-y-arboles'), ED_ORDER)).toEqual([]);
    const heap = '#include "heap.h"\nint main(void) {\n    Heap *H = heap_create();\n    return heap_size(H);\n}\n';
    expect(ids(breaches('estructuras', heap, { topicId: 'desafio-control-2', moduleId: 'mapas-y-arboles' }, ED_ORDER))).toEqual(['tda-heap']);
  });

  it("does not take the student's own functions for the library", () => {
    const src = 'struct Nodo { int dato; struct Nodo *sig; };\nvoid list_print(struct Nodo *n) {}\nint stack_push_all(int x) { return x; }\nint main(void) { return 0; }\n';
    expect(breaches('estructuras', src, at('memoria'), ED_ORDER)).toEqual([]);
  });

  it('keeps the library out of the C world', () => {
    const src = '#include "queue.h"\nint main(void) {\n    Queue *Q = queue_create();\n    return queue_size(Q);\n}\n';
    expect(ids(breaches('c', src, { topicId: 'structs', moduleId: 'arreglos-y-structs' }, C_ORDER))).toContain('tdas');
  });
});

describe('restrictions in the algorithms world', () => {
  const ADA_ORDER = topicOrder([
    {
      id: 'iterativos',
      topics: [
        { id: 'problemas-y-algoritmos', title: 'Problemas y algoritmos' },
        { id: 'notacion-asintotica', title: 'Notación asintótica' },
      ],
    },
    { id: 'programacion-dinamica', topics: [{ id: 'memoizacion-y-bottom-up', title: 'Memoización y bottom-up' }] },
  ]);
  const at = (topicId: string, moduleId = 'iterativos') => ({ topicId, moduleId });

  it('leaves the whole language open by default', () => {
    const src = 'from functools import lru_cache\nimport heapq\n\nnums = sorted(map(int, input().split()))\nprint(max(nums), 2 ** len(nums))\n';
    expect(breaches('algoritmos', src, at('problemas-y-algoritmos'), ADA_ORDER)).toEqual([]);
  });

  it('enforces what an exercise forbids, even in a challenge', () => {
    const src = 'nums = list(map(int, input().split()))\nnums.sort()\nprint(nums[0])\n';
    const place = { ...at('problemas-y-algoritmos'), forbid: ['ordenar', 'min-max'] };
    const found = breaches('algoritmos', src, place, ADA_ORDER);
    expect(ids(found)).toEqual(['ordenar']);
    expect(found[0].forbidden).toBe(true);
    expect(describeBreaches(found)).toBe('Este ejercicio pide resolverlo sin sorted y sort.');
    const challenge = { topicId: 'desafio-informe-1', moduleId: 'iterativos', forbid: ['ordenar'] };
    expect(ids(breaches('algoritmos', src, challenge, ADA_ORDER))).toEqual(['ordenar']);
  });

  it('tells a bottom-up table apart from recursion and a cache variable from lru_cache', () => {
    const table = 'n = int(input())\ncache = [0] * (n + 1)\nfor i in range(1, n + 1):\n    cache[i] = cache[i - 1] + i\nprint(cache[n])\n';
    const place = { ...at('memoizacion-y-bottom-up', 'programacion-dinamica'), forbid: ['recursion', 'cache'] };
    expect(breaches('algoritmos', table, place, ADA_ORDER)).toEqual([]);
    const memo = 'from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef f(n):\n    return 1 if n < 2 else f(n - 1) + f(n - 2)\n\nprint(f(30))\n';
    expect(ids(breaches('algoritmos', memo, place, ADA_ORDER))).toEqual(['cache', 'recursion']);
  });
});
