// CodeMirror configuration shared by every editor in the app.
import { EditorView } from '@codemirror/view';
import {
  autocompletion,
  completeAnyWord,
  snippetCompletion,
  type Completion,
  type CompletionContext,
  type CompletionResult,
} from '@codemirror/autocomplete';
import type { Diagnostic as CMDiagnostic } from '@codemirror/lint';
import type { Text } from '@codemirror/state';
import type { LangId } from '$lib/content/types';
import { runtimeOf } from '$lib/languages/registry';
import type { Diagnostic } from '$lib/runtimes/types';

export const bitbloomTheme = EditorView.theme({
  '&': {
    height: '100%',
    fontSize: 'var(--code-size)',
    backgroundColor: 'var(--code-bg)',
    color: 'var(--ink)',
  },
  '.cm-scroller': {
    fontFamily: 'var(--font-code)',
    lineHeight: 'var(--code-line-height)',
  },
  '.cm-content': { caretColor: 'var(--accent)', padding: '10px 0' },
  '.cm-cursor, .cm-dropCursor': { borderLeft: '2px solid var(--accent)' },
  '&.cm-focused': { outline: 'none' },
  // The gutter shares the code background; --code-gutter is the color of its line numbers.
  '.cm-gutters': {
    backgroundColor: 'var(--code-bg)',
    color: 'var(--code-gutter)',
    border: 'none',
    borderRight: '1.5px solid var(--line)',
  },
  '.cm-activeLine': { backgroundColor: 'var(--code-active-line)' },
  '.cm-activeLineGutter': { backgroundColor: 'var(--code-active-line)', color: 'var(--ink)' },
  '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, ::selection':
    {
      backgroundColor: 'var(--code-selection) !important',
    },
  '.cm-matchingBracket': {
    backgroundColor: 'color-mix(in oklab, var(--accent) 28%, transparent)',
    outline: '1px solid color-mix(in oklab, var(--accent) 60%, transparent)',
    borderRadius: '2px',
  },
  '.cm-selectionMatch': { backgroundColor: 'color-mix(in oklab, var(--accent) 18%, transparent)' },
  '.cm-tooltip': {
    backgroundColor: 'var(--surface-2)',
    color: 'var(--ink)',
    border: 'none',
    outline: '1.5px solid var(--line-strong)',
    borderRadius: 'var(--r-sm)',
    boxShadow: 'var(--shadow-soft)',
    fontFamily: 'var(--font-body)',
  },
  '.cm-tooltip-autocomplete > ul > li[aria-selected]': {
    backgroundColor: 'var(--accent)',
    color: 'var(--accent-ink)',
  },
  '.cm-tooltip-autocomplete > ul': { fontFamily: 'var(--font-code)' },
  '.cm-completionDetail': { color: 'inherit', opacity: 0.7, fontStyle: 'normal', marginLeft: '1em' },
  '.cm-diagnostic': { padding: '6px 10px', fontSize: '0.9rem', maxWidth: '440px' },
  '.cm-diagnostic-error': { borderLeft: '4px solid var(--danger)' },
  '.cm-diagnostic-warning': { borderLeft: '4px solid var(--warning)' },
  '.cm-diagnosticText strong': { display: 'block', marginBottom: '2px' },
  '.cm-diagnosticText small': {
    display: 'block',
    opacity: 0.7,
    fontFamily: 'var(--font-code)',
    marginTop: '4px',
  },
  '.cm-lintRange-error': {
    backgroundImage: 'none',
    textDecoration: 'underline wavy var(--danger)',
    textUnderlineOffset: '4px',
    textDecorationSkipInk: 'none',
  },
  '.cm-lintRange-warning': {
    backgroundImage: 'none',
    textDecoration: 'underline wavy var(--warning)',
    textUnderlineOffset: '4px',
    textDecorationSkipInk: 'none',
  },
  '.cm-lint-marker': { width: '0.9em', height: '0.9em' },
  '.cm-panels': { backgroundColor: 'var(--surface-2)', color: 'var(--ink)' },
  '.cm-searchMatch': { backgroundColor: 'color-mix(in oklab, var(--sun) 35%, transparent)' },
  '.cm-foldPlaceholder': { backgroundColor: 'var(--surface-3)', border: 'none', color: 'var(--ink-2)' },
  '.cm-line-flash': { animation: 'cm-flash 1.4s var(--ease-out)' },
});

const C_SNIPPETS: Completion[] = [
  snippetCompletion('#include <${stdio.h}>', { label: '#include', detail: 'biblioteca', type: 'keyword' }),
  snippetCompletion('int main(void) {\n\t${}\n\treturn 0;\n}', {
    label: 'main',
    detail: 'función principal',
    type: 'function',
  }),
  snippetCompletion('printf("${}\\n");', { label: 'printf', detail: 'mostrar texto', type: 'function' }),
  snippetCompletion('scanf("%${d}", &${variable});', {
    label: 'scanf',
    detail: 'leer dato',
    type: 'function',
  }),
  snippetCompletion('for (int ${i} = 0; ${i} < ${n}; ${i}++) {\n\t${}\n}', {
    label: 'for',
    detail: 'ciclo',
    type: 'keyword',
  }),
  snippetCompletion('while (${condicion}) {\n\t${}\n}', { label: 'while', detail: 'ciclo', type: 'keyword' }),
  snippetCompletion('do {\n\t${}\n} while (${condicion});', {
    label: 'do',
    detail: 'ciclo',
    type: 'keyword',
  }),
  snippetCompletion('if (${condicion}) {\n\t${}\n}', { label: 'if', detail: 'condición', type: 'keyword' }),
  snippetCompletion('if (${condicion}) {\n\t${}\n} else {\n\t\n}', {
    label: 'ifelse',
    detail: 'if con else',
    type: 'keyword',
  }),
  snippetCompletion('switch (${valor}) {\n\tcase ${1}:\n\t\t${}\n\t\tbreak;\n\tdefault:\n\t\tbreak;\n}', {
    label: 'switch',
    detail: 'selección',
    type: 'keyword',
  }),
  snippetCompletion('typedef struct {\n\t${}\n} ${Nombre};', {
    label: 'struct',
    detail: 'typedef struct',
    type: 'keyword',
  }),
  snippetCompletion('malloc(${n} * sizeof(${int}))', {
    label: 'malloc',
    detail: 'memoria dinámica',
    type: 'function',
  }),
  snippetCompletion('FILE *${f} = fopen("${archivo.txt}", "${r}");', {
    label: 'fopen',
    detail: 'abrir archivo',
    type: 'function',
  }),
];

const C_WORDS = [
  'int',
  'double',
  'float',
  'char',
  'long',
  'short',
  'unsigned',
  'void',
  'const',
  'return',
  'break',
  'continue',
  'else',
  'case',
  'default',
  'sizeof',
  'typedef',
  'struct',
  'NULL',
  'EOF',
  'stdin',
  'stdout',
  'FILE',
  'puts',
  'putchar',
  'getchar',
  'fgets',
  'fprintf',
  'fscanf',
  'fclose',
  'free',
  'calloc',
  'realloc',
  'qsort',
  'bsearch',
  'strlen',
  'strcpy',
  'strcmp',
  'strcat',
  'strncpy',
  'strchr',
  'strstr',
  'sqrt',
  'pow',
  'fabs',
  'abs',
  'toupper',
  'tolower',
  'isdigit',
  'isalpha',
  'isspace',
  'rand',
  'srand',
  'exit',
].map((label) => ({ label, type: 'keyword' }));

const PY_SNIPPETS: Completion[] = [
  snippetCompletion('for ${i} in range(${n}):\n\t${}', { label: 'for', detail: 'ciclo', type: 'keyword' }),
  snippetCompletion('while ${condicion}:\n\t${}', { label: 'while', detail: 'ciclo', type: 'keyword' }),
  snippetCompletion('if ${condicion}:\n\t${}', { label: 'if', detail: 'condición', type: 'keyword' }),
  snippetCompletion('def ${nombre}(${parametros}):\n\t${}', {
    label: 'def',
    detail: 'función',
    type: 'keyword',
  }),
  snippetCompletion('print(${})', { label: 'print', detail: 'mostrar', type: 'function' }),
  snippetCompletion('int(input(${}))', { label: 'intinput', detail: 'leer entero', type: 'function' }),
  snippetCompletion('input(${})', { label: 'input', detail: 'leer texto', type: 'function' }),
];

const JAVA_SNIPPETS: Completion[] = [
  snippetCompletion('public static void main(String[] args) {\n\t${}\n}', {
    label: 'main',
    detail: 'método principal',
    type: 'function',
  }),
  snippetCompletion('System.out.println(${});', {
    label: 'sout',
    detail: 'mostrar con salto',
    type: 'function',
  }),
  snippetCompletion('System.out.printf("${}%n");', {
    label: 'printf',
    detail: 'mostrar con formato',
    type: 'function',
  }),
  snippetCompletion('BufferedReader ${lector} = new BufferedReader(new InputStreamReader(System.in));', {
    label: 'BufferedReader',
    detail: 'leer líneas',
    type: 'class',
  }),
  snippetCompletion('Scanner ${sc} = new Scanner(System.in);', {
    label: 'Scanner',
    detail: 'leer datos',
    type: 'class',
  }),
  snippetCompletion('for (int ${i} = 0; ${i} < ${n}; ${i}++) {\n\t${}\n}', {
    label: 'for',
    detail: 'ciclo',
    type: 'keyword',
  }),
  snippetCompletion('for (${String} ${x} : ${lista}) {\n\t${}\n}', {
    label: 'foreach',
    detail: 'recorrer',
    type: 'keyword',
  }),
  snippetCompletion('while (${condicion}) {\n\t${}\n}', { label: 'while', detail: 'ciclo', type: 'keyword' }),
  snippetCompletion('if (${condicion}) {\n\t${}\n}', { label: 'if', detail: 'condición', type: 'keyword' }),
  snippetCompletion('if (${condicion}) {\n\t${}\n} else {\n\t\n}', {
    label: 'ifelse',
    detail: 'if con else',
    type: 'keyword',
  }),
  snippetCompletion('switch (${valor}) {\n\tcase ${1}:\n\t\t${}\n\t\tbreak;\n\tdefault:\n\t\tbreak;\n}', {
    label: 'switch',
    detail: 'selección',
    type: 'keyword',
  }),
  snippetCompletion('try {\n\t${}\n} catch (${Exception} e) {\n\t\n}', {
    label: 'try',
    detail: 'atrapar excepción',
    type: 'keyword',
  }),
  snippetCompletion('public class ${Nombre} {\n\t${}\n}', {
    label: 'class',
    detail: 'clase',
    type: 'keyword',
  }),
  snippetCompletion('List<${String}> ${lista} = new ArrayList<>();', {
    label: 'ArrayList',
    detail: 'lista',
    type: 'class',
  }),
  snippetCompletion('Map<${String}, ${Integer}> ${mapa} = new HashMap<>();', {
    label: 'HashMap',
    detail: 'mapa',
    type: 'class',
  }),
];

// The data-structure library of the Estructuras en C world (src/lib/runtimes/c/tdas).
const TDA_SNIPPETS: Completion[] = [
  snippetCompletion('#include "${list}.h"', {
    label: '#include "',
    detail: 'biblioteca de TDAs',
    type: 'keyword',
  }),
  snippetCompletion(
    'for (${int} *${x} = list_first(${L}); ${x} != NULL; ${x} = list_next(${L})) {\n\t${}\n}',
    {
      label: 'forlist',
      detail: 'recorrer una lista',
      type: 'keyword',
    },
  ),
  snippetCompletion(
    'for (MapPair *${par} = map_first(${M}); ${par} != NULL; ${par} = map_next(${M})) {\n\t${}\n}',
    {
      label: 'formap',
      detail: 'recorrer un mapa',
      type: 'keyword',
    },
  ),
];

const TDA_WORDS = [
  ['List', 'Stack', 'Queue', 'Map', 'MapPair', 'Heap'].map((label) => ({ label, type: 'type' })),
  [
    'list_create',
    'list_first',
    'list_next',
    'list_last',
    'list_prev',
    'list_current',
    'list_pushFront',
    'list_pushBack',
    'list_pushCurrent',
    'list_popFront',
    'list_popBack',
    'list_popCurrent',
    'list_size',
    'list_clean',
    'list_destroy',
    'stack_create',
    'stack_push',
    'stack_top',
    'stack_pop',
    'stack_size',
    'stack_clean',
    'stack_destroy',
    'queue_create',
    'queue_insert',
    'queue_front',
    'queue_remove',
    'queue_size',
    'queue_clean',
    'queue_destroy',
    'map_create',
    'sorted_map_create',
    'map_insert',
    'map_search',
    'map_remove',
    'map_first',
    'map_next',
    'map_upper_bound',
    'map_size',
    'map_clean',
    'map_destroy',
    'hash_string',
    'equal_string',
    'lower_string',
    'hash_int',
    'equal_int',
    'lower_int',
    'heap_create',
    'heap_push',
    'heap_top',
    'heap_pop',
    'heap_size',
    'heap_clean',
    'heap_destroy',
  ].map((label) => ({ label, type: 'function' })),
].flat();

const JAVA_WORDS = [
  'int',
  'double',
  'long',
  'char',
  'boolean',
  'String',
  'void',
  'static',
  'final',
  'public',
  'private',
  'protected',
  'return',
  'break',
  'continue',
  'else',
  'case',
  'default',
  'new',
  'this',
  'super',
  'extends',
  'implements',
  'interface',
  'abstract',
  'throws',
  'throw',
  'catch',
  'finally',
  'null',
  'true',
  'false',
  'import',
  'Integer',
  'Double',
  'Math',
  'List',
  'Map',
  'Set',
  'TreeMap',
  'HashSet',
  'Arrays',
  'Collections',
  'BufferedReader',
  'InputStreamReader',
  'IOException',
  'Exception',
  'Override',
  'toString',
  'equals',
  'length',
  'charAt',
  'substring',
  'nextInt',
  'nextLine',
  'nextDouble',
  'parseInt',
  'parseDouble',
].map((label) => ({ label, type: 'keyword' }));

function source(snippets: Completion[], words: Completion[]) {
  return (ctx: CompletionContext): CompletionResult | null => {
    const word = ctx.matchBefore(/#?\w*/);
    if (!word || (word.from === word.to && !ctx.explicit)) return null;
    return { from: word.from, options: [...snippets, ...words], validFor: /^#?\w*$/ };
  };
}

export function completions(lang: LangId) {
  const rt = runtimeOf(lang);
  const override =
    lang === 'estructuras'
      ? [source([...C_SNIPPETS, ...TDA_SNIPPETS], [...C_WORDS, ...TDA_WORDS]), completeAnyWord]
      : rt === 'c'
        ? [source(C_SNIPPETS, C_WORDS), completeAnyWord]
        : rt === 'java'
          ? [source(JAVA_SNIPPETS, JAVA_WORDS), completeAnyWord]
          : [source(PY_SNIPPETS, []), completeAnyWord];
  return autocompletion({ override, icons: false, maxRenderedOptions: 30 });
}

function wordEnd(doc: Text, pos: number, lineEnd: number) {
  let end = pos;
  while (end < lineEnd && /[\w.]/.test(doc.sliceString(end, end + 1))) end++;
  return end === pos ? Math.min(pos + 1, lineEnd) : end;
}

export function toCmDiagnostics(doc: Text, list: Diagnostic[]): CMDiagnostic[] {
  return list.map((d) => {
    const line = doc.line(Math.max(1, Math.min(d.line, doc.lines)));
    const from = Math.min(line.from + Math.max(0, d.col - 1), line.to);
    let to = wordEnd(doc, from, line.to);
    if (from === line.to) to = from;
    return {
      from: from === to && from > line.from ? from - 1 : from,
      to,
      severity: d.severity === 'note' ? 'info' : d.severity,
      message: d.message,
      renderMessage: () => {
        const el = document.createElement('div');
        const strong = document.createElement('strong');
        strong.textContent = d.message;
        el.append(strong);
        if (d.tip) el.append(document.createTextNode(d.tip));
        const small = document.createElement('small');
        small.textContent = d.raw;
        el.append(small);
        return el;
      },
    };
  });
}
