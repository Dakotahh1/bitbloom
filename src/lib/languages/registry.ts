// Every world is described here. Adding a new one means:
//   1. adding its content under /content/<id>/
//   2. pointing it at a runtime, or adding a runner under src/lib/runtimes/<id>/
//   3. registering it in this file and giving it a petal in styles/themes.css.
// The rest of the app (navigation, progress, games, companion) is language agnostic.
import type { Extension } from '@codemirror/state';
import type { LangId, RuntimeId } from '$lib/content/types';
import type { IconName } from '$lib/icons';

/** The petals of the palette a world can take as its color (docs/DESIGN.md). */
export type Petal = 'sky' | 'sun' | 'tangerine' | 'grape' | 'mint' | 'orchid';

export interface LanguageDef {
  id: LangId;
  /** The engine that runs this world's code. */
  runtime: RuntimeId;
  /** Its color; styles/themes.css maps [data-lang] to the same petal. */
  petal: Petal;
  name: string;
  badge: string;
  course: string;
  tagline: string;
  description: string;
  fileName: string;
  icon: IconName;
  runtimeLabel: string;
  /** Short version shown under the editor, e.g. "C17 con Clang 22". */
  engineNote: string;
  runtimeSize: string;
  defaultCode: string;
  editorLanguage: () => Promise<Extension>;
  /** Libraries fetched in the background when the world opens (Python worlds). */
  prefetch?: string[];
  /** Output is mostly tables: long lines scroll sideways instead of wrapping. */
  tables?: boolean;
  /** Time limit for the examples in lessons, in milliseconds (default 4000). */
  snippetTimeoutMs?: number;
}

export const languages: Record<LangId, LanguageDef> = {
  c: {
    id: 'c',
    runtime: 'c',
    petal: 'sky',
    name: 'C',
    badge: 'C',
    course: 'Fundamentos de Programación',
    tagline: 'Memoria, punteros y control total.',
    description:
      'Desde printf y scanf hasta punteros, arreglos dinámicos, cadenas y archivos. Compilado de verdad con Clang dentro del navegador.',
    fileName: 'main.c',
    icon: 'brackets-curly',
    runtimeLabel: 'Clang 22 (WebAssembly)',
    engineNote: 'C17 con Clang 22',
    runtimeSize: '≈ 22 MB, se descarga una sola vez',
    defaultCode: '#include <stdio.h>\n\nint main(void) {\n    printf("Hola, mundo\\n");\n    return 0;\n}\n',
    editorLanguage: async () => (await import('@codemirror/lang-cpp')).cpp(),
  },
  python: {
    id: 'python',
    runtime: 'python',
    petal: 'sun',
    name: 'Python',
    badge: 'Py',
    course: 'Fundamentos de Algoritmos',
    tagline: 'Piensa el algoritmo, escríbelo claro.',
    description:
      'Variables, decisiones, ciclos, funciones, listas, tuplas y cadenas. Python 3.14 real ejecutándose en tu navegador.',
    fileName: 'main.py',
    icon: 'terminal-window',
    runtimeLabel: 'Python 3.14 (Pyodide)',
    engineNote: 'Python 3.14',
    runtimeSize: '≈ 6 MB, se descarga una sola vez',
    defaultCode: 'nombre = input()\nprint(f"Hola, {nombre}")\n',
    editorLanguage: async () => (await import('@codemirror/lang-python')).python(),
  },
  java: {
    id: 'java',
    runtime: 'java',
    petal: 'tangerine',
    name: 'Java',
    badge: 'J',
    course: 'Programación Avanzada',
    tagline: 'Modela el problema con clases y objetos.',
    description:
      'Clases y objetos, colecciones, diagramas UML, herencia, interfaces, excepciones, archivos y principios de diseño. Compilado con javac dentro de tu navegador.',
    fileName: 'Main.java',
    icon: 'coffee',
    runtimeLabel: 'javac de OpenJDK 25 y TeaVM (WebAssembly)',
    engineNote: 'Java 25 con javac',
    runtimeSize: '≈ 8 MB, se descarga una sola vez',
    defaultCode:
      'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hola, mundo");\n    }\n}\n',
    editorLanguage: async () => (await import('@codemirror/lang-java')).java(),
  },
  datos: {
    id: 'datos',
    runtime: 'python',
    petal: 'grape',
    name: 'Python para datos',
    badge: 'pd',
    course: 'Análisis Inteligente de Datos',
    tagline: 'Del dato crudo al gráfico que lo explica.',
    description:
      'NumPy, pandas, matplotlib y plotnine: arreglos, tablas, limpieza, agrupaciones y gráficos que aparecen junto a la salida de tu programa.',
    fileName: 'analisis.py',
    icon: 'chart-bar',
    runtimeLabel: 'Python 3.14 con NumPy, pandas, matplotlib y plotnine (Pyodide)',
    engineNote: 'Python 3.14 con pandas',
    runtimeSize: '≈ 25 MB con NumPy, pandas y matplotlib; plotnine suma otros 24 MB',
    defaultCode:
      'import pandas as pd\n\nnotas = pd.Series([5.5, 6.2, 4.8, 7.0], index=["Ana", "Benja", "Cami", "Dani"])\nprint(notas.describe())\n',
    editorLanguage: async () => (await import('@codemirror/lang-python')).python(),
    prefetch: ['numpy', 'pandas'],
    tables: true,
    snippetTimeoutMs: 10000,
  },
  estructuras: {
    id: 'estructuras',
    runtime: 'c',
    petal: 'mint',
    name: 'Estructuras en C',
    badge: 'ED',
    course: 'Estructura de Datos',
    tagline: 'Cada problema pide su estructura.',
    description:
      'Listas, pilas, colas, mapas, tablas hash, árboles, montículos y grafos: primero los usas como TDA, después los implementas en C y mides cuánto tarda cada operación.',
    fileName: 'main.c',
    icon: 'tree-structure',
    runtimeLabel: 'Clang 22 (WebAssembly) con una biblioteca de TDAs',
    engineNote: 'C17 con Clang 22',
    runtimeSize: '≈ 22 MB, se descarga una sola vez',
    defaultCode:
      '#include <stdio.h>\n#include "list.h"\n\nint main(void) {\n    List *notas = list_create();\n    int a = 55, b = 62, c = 70;\n    list_pushBack(notas, &a);\n    list_pushBack(notas, &b);\n    list_pushBack(notas, &c);\n    for (int *n = list_first(notas); n != NULL; n = list_next(notas)) {\n        printf("%d\\n", *n);\n    }\n    list_destroy(notas);\n    return 0;\n}\n',
    editorLanguage: async () => (await import('@codemirror/lang-cpp')).cpp(),
  },
  algoritmos: {
    id: 'algoritmos',
    runtime: 'python',
    petal: 'orchid',
    name: 'Algoritmos en Python',
    badge: 'ADA',
    course: 'Análisis y Diseño de Algoritmos',
    tagline: 'Demuestra que funciona y mide cuánto tarda.',
    description:
      'Algoritmos iterativos, divide y vencerás, recurrencias, grafos, programación dinámica y problemas NP-Hard con greedy y búsqueda local. Python 3.14 real en tu navegador.',
    fileName: 'main.py',
    icon: 'flow-arrow',
    runtimeLabel: 'Python 3.14 (Pyodide)',
    engineNote: 'Python 3.14',
    runtimeSize: '≈ 6 MB, se descarga una sola vez',
    defaultCode:
      'def mcd(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a\n\n\nprint(mcd(1071, 462))\n',
    editorLanguage: async () => (await import('@codemirror/lang-python')).python(),
  },
};

export const languageOrder: LangId[] = ['c', 'python', 'java', 'datos', 'estructuras', 'algoritmos'];

export const isLang = (v: unknown): v is LangId => languageOrder.includes(v as LangId);

export const runtimeOf = (lang: LangId): RuntimeId => languages[lang].runtime;

/**
 * The world a lesson code block runs in: the current one when the block is written in its
 * language (a Python block in the data world uses that world's libraries), otherwise the world
 * of the block's language.
 */
export function snippetWorld(blockLang: string | undefined, current: LangId): LangId {
  const runtime = blockLang === 'py' ? 'python' : blockLang;
  if (!runtime || runtime === runtimeOf(current)) return current;
  return isLang(runtime) ? runtime : (languageOrder.find((l) => runtimeOf(l) === runtime) ?? current);
}

/** One value per world, in world order. */
export function perWorld<T>(make: (lang: LangId) => T): Record<LangId, T> {
  return Object.fromEntries(languageOrder.map((l) => [l, make(l)])) as Record<LangId, T>;
}

/** Shown in the language picker so users know more worlds are on the way. */
export const comingSoon: { name: string; badge: string }[] = [
  { name: 'C++', badge: 'C++' },
  { name: 'SQL', badge: 'SQL' },
  { name: 'JavaScript', badge: 'JS' },
];
