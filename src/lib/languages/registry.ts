// Every world is described here. Adding a new one means:
//   1. adding its content under /content/<id>/
//   2. pointing it at a runtime, or adding a runner under src/lib/runtimes/<id>/
//   3. registering it in this file and giving it a petal in styles/themes.css.
// The rest of the app (navigation, progress, games, companion) is language agnostic.
import type { Extension } from '@codemirror/state';
import type { LangId, RuntimeId } from '$lib/content/types';
import type { IconName } from '$lib/icons';

/** The petals of the palette a world can take as its color (docs/DESIGN.md). */
export type Petal = 'sky' | 'sun' | 'tangerine' | 'grape';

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
};

export const languageOrder: LangId[] = ['c', 'python'];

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
