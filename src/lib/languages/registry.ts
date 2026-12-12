// Every supported language is described here. Adding a new language means:
//   1. adding its content under /content/<id>/
//   2. adding a runner under src/lib/runtimes/<id>/
//   3. registering it in this file.
// The rest of the app (navigation, progress, games, companion) is language agnostic.
import type { Extension } from '@codemirror/state';
import type { LangId } from '$lib/content/types';
import type { IconName } from '$lib/icons';

export interface LanguageDef {
  id: LangId;
  name: string;
  badge: string;
  course: string;
  tagline: string;
  description: string;
  fileName: string;
  icon: IconName;
  runtimeLabel: string;
  runtimeSize: string;
  defaultCode: string;
  editorLanguage: () => Promise<Extension>;
}

export const languages: Record<LangId, LanguageDef> = {
  c: {
    id: 'c',
    name: 'C',
    badge: 'C',
    course: 'Fundamentos de Programación',
    tagline: 'Memoria, punteros y control total.',
    description:
      'Desde printf y scanf hasta punteros, arreglos dinámicos, cadenas y archivos. Compilado de verdad con Clang dentro del navegador.',
    fileName: 'main.c',
    icon: 'brackets-curly',
    runtimeLabel: 'Clang 22 (WebAssembly)',
    runtimeSize: '≈ 22 MB, se descarga una sola vez',
    defaultCode: '#include <stdio.h>\n\nint main(void) {\n    printf("Hola, mundo\\n");\n    return 0;\n}\n',
    editorLanguage: async () => (await import('@codemirror/lang-cpp')).cpp(),
  },
  python: {
    id: 'python',
    name: 'Python',
    badge: 'Py',
    course: 'Fundamentos de Algoritmos',
    tagline: 'Piensa el algoritmo, escríbelo claro.',
    description:
      'Variables, decisiones, ciclos, funciones, listas, tuplas y cadenas. Python 3.14 real ejecutándose en tu navegador.',
    fileName: 'main.py',
    icon: 'terminal-window',
    runtimeLabel: 'Python 3.14 (Pyodide)',
    runtimeSize: '≈ 6 MB, se descarga una sola vez',
    defaultCode: 'nombre = input()\nprint(f"Hola, {nombre}")\n',
    editorLanguage: async () => (await import('@codemirror/lang-python')).python(),
  },
};

export const languageOrder: LangId[] = ['c', 'python'];

/** Shown in the language picker so users know more worlds are on the way. */
export const comingSoon: { name: string; badge: string }[] = [
  { name: 'JavaScript', badge: 'JS' },
  { name: 'Java', badge: 'Jv' },
  { name: 'Rust', badge: 'Rs' },
];
