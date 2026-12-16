// Parses Clang diagnostics and explains the usual ones in Spanish.
import type { Diagnostic, Severity } from '../types';

const LINE_RE = /^(?:\/)?main\.c:(\d+):(\d+): (error|warning|note|fatal error): (.*)$/;
// The linker runs after the compiler: a function declared but never written, or one that the
// data-structure library already defines.
const LINK_RE = /^wasm-ld: error: (?:\S+\.o: )?(undefined|duplicate) symbol: (\w+)/;
const LINK_FILE_RE = /^>>> defined in \S*?\/?(\w+?)-[0-9a-f]+\.o$/;

const HEADERS: Record<string, string> = {
  printf: 'stdio.h',
  scanf: 'stdio.h',
  puts: 'stdio.h',
  getchar: 'stdio.h',
  putchar: 'stdio.h',
  fopen: 'stdio.h',
  fclose: 'stdio.h',
  fprintf: 'stdio.h',
  fscanf: 'stdio.h',
  fgets: 'stdio.h',
  sprintf: 'stdio.h',
  snprintf: 'stdio.h',
  sscanf: 'stdio.h',
  fputs: 'stdio.h',
  feof: 'stdio.h',
  malloc: 'stdlib.h',
  calloc: 'stdlib.h',
  realloc: 'stdlib.h',
  free: 'stdlib.h',
  exit: 'stdlib.h',
  rand: 'stdlib.h',
  srand: 'stdlib.h',
  qsort: 'stdlib.h',
  bsearch: 'stdlib.h',
  abs: 'stdlib.h',
  atoi: 'stdlib.h',
  atof: 'stdlib.h',
  sqrt: 'math.h',
  pow: 'math.h',
  fabs: 'math.h',
  floor: 'math.h',
  ceil: 'math.h',
  round: 'math.h',
  sin: 'math.h',
  cos: 'math.h',
  tan: 'math.h',
  log: 'math.h',
  log10: 'math.h',
  exp: 'math.h',
  hypot: 'math.h',
  strlen: 'string.h',
  strcpy: 'string.h',
  strncpy: 'string.h',
  strcmp: 'string.h',
  strncmp: 'string.h',
  strcat: 'string.h',
  strchr: 'string.h',
  strstr: 'string.h',
  strtok: 'string.h',
  memset: 'string.h',
  memcpy: 'string.h',
  strcspn: 'string.h',
  toupper: 'ctype.h',
  tolower: 'ctype.h',
  isdigit: 'ctype.h',
  isalpha: 'ctype.h',
  isspace: 'ctype.h',
  isupper: 'ctype.h',
  islower: 'ctype.h',
  isalnum: 'ctype.h',
  ispunct: 'ctype.h',
  time: 'time.h',
  clock: 'time.h',
  bool: 'stdbool.h',
  true: 'stdbool.h',
  false: 'stdbool.h',
};

// The data-structure library a program can include with quotes: #include "list.h".
const LIBRARY_HEADERS: [RegExp, string][] = [
  [/^(?:List|list_\w+)$/, 'list.h'],
  [/^(?:Stack|stack_\w+)$/, 'stack.h'],
  [/^(?:Queue|queue_\w+)$/, 'queue.h'],
  [/^(?:Map|MapPair|map_\w+|sorted_map_create|(?:hash|equal|lower)_(?:string|int))$/, 'map.h'],
  [/^(?:Heap|heap_\w+)$/, 'heap.h'],
];

/** The #include line that declares a name, when it comes from a known library. */
function includeFor(name: string): string | null {
  const std = HEADERS[name];
  if (std) return `#include <${std}>`;
  const lib = LIBRARY_HEADERS.find(([re]) => re.test(name));
  return lib ? `#include "${lib[1]}"` : null;
}

type Rule = [RegExp, (m: RegExpMatchArray) => { message: string; tip?: string }];

const code = (s: string) => `\`${s}\``;

const RULES: Rule[] = [
  [
    /^expected ';'/,
    () => ({
      message: 'Falta un punto y coma (;).',
      tip: 'Clang marca la línea donde falta: agrégalo al final de esa instrucción.',
    }),
  ],
  [
    /^use of undeclared identifier '(\w+)'; did you mean '(\w+)'\?/,
    (m) => ({
      message: `${code(m[1])} no existe. ¿Quisiste escribir ${code(m[2])}?`,
    }),
  ],
  [
    /^use of undeclared identifier '(\w+)'/,
    (m) => {
      const h = includeFor(m[1]);
      return {
        message: `${code(m[1])} no está declarado.`,
        tip: h
          ? `Si es de una biblioteca, agrega ${h}.`
          : 'Revisa que la variable esté declarada antes de usarla, en el mismo bloque, y que el nombre esté bien escrito (C distingue mayúsculas).',
      };
    },
  ],
  [
    /^call to undeclared (?:library )?function '(\w+)'/,
    (m) => {
      const h = includeFor(m[1]);
      return {
        message: `La función ${code(m[1])} no está declarada.`,
        tip: h
          ? `Agrega ${h} al inicio del archivo.`
          : 'Revisa que esté bien escrita. Si es tuya, escribe su prototipo antes de main o define la función antes de usarla.',
      };
    },
  ],
  [
    /^implicit declaration of function '(\w+)'/,
    (m) => {
      const h = includeFor(m[1]);
      return {
        message: `La función ${code(m[1])} se usa sin declararla antes.`,
        tip: h ? `Agrega ${h}.` : 'Escribe su prototipo antes de main.',
      };
    },
  ],
  [
    /^unknown type name '(\w+)'/,
    (m) => {
      const t = m[1];
      const tip =
        t === 'string'
          ? 'En C no existe el tipo string. Para textos se usa un arreglo de char, por ejemplo char nombre[50];'
          : t === 'bool'
            ? 'Para usar bool agrega #include <stdbool.h>.'
            : includeFor(t)
              ? `Ese tipo viene de una biblioteca: agrega ${includeFor(t)}.`
              : 'Revisa si está bien escrito o si falta el typedef del struct.';
      return { message: `No existe el tipo ${code(t)}.`, tip };
    },
  ],
  [
    /^'(.+)' file not found/,
    (m) => ({
      message: `No se encontró la biblioteca ${code(m[1])}.`,
      tip: 'Revisa el nombre del #include. Las más usadas son stdio.h, stdlib.h, string.h, math.h y ctype.h.',
    }),
  ],
  [
    /^expected expression/,
    () => ({
      message: 'Aquí se esperaba un valor o una operación.',
      tip: 'Suele pasar por un paréntesis o un operador de más, o una coma fuera de lugar.',
    }),
  ],
  [
    /^expected '([)}\]])'/,
    (m) => ({
      message: `Falta cerrar con ${code(m[1])}.`,
      tip: 'Cuenta los paréntesis y llaves: cada uno que se abre debe cerrarse.',
    }),
  ],
  [/^expected '([({[])'/, (m) => ({ message: `Falta un ${code(m[1])} en esta posición.` })],
  [
    /^extraneous closing brace/,
    () => ({
      message: 'Sobra una llave de cierre }.',
      tip: 'Puede que hayas cerrado main antes de tiempo.',
    }),
  ],
  [
    /^expected identifier or '\('/,
    () => ({
      message: 'Hay código fuera de lugar.',
      tip: 'Suele aparecer cuando sobra una llave } y lo que sigue queda fuera de cualquier función.',
    }),
  ],
  [
    /^function definition is not allowed here/,
    () => ({
      message: 'Estás definiendo una función dentro de otra.',
      tip: 'Probablemente falta cerrar con } la función anterior.',
    }),
  ],
  [
    /^missing terminating (['"]) character/,
    (m) => ({
      message:
        m[1] === '"'
          ? 'Falta cerrar las comillas dobles del texto.'
          : 'Falta cerrar la comilla simple del carácter.',
    }),
  ],
  [
    /^redefinition of '(\w+)'/,
    (m) => ({
      message: `${code(m[1])} está declarado dos veces.`,
      tip: 'Usa otro nombre o elimina la segunda declaración (sin el tipo delante solo se asigna).',
    }),
  ],
  [
    /^conflicting types for '(\w+)'/,
    (m) => ({
      message: `La declaración de ${code(m[1])} no coincide con otra anterior.`,
      tip: 'El prototipo y la definición deben tener el mismo tipo de retorno y los mismos parámetros.',
    }),
  ],
  [
    /^too few arguments to function call, expected (\d+), have (\d+)/,
    (m) => ({
      message: `Faltan argumentos: la función espera ${m[1]} y le pasaste ${m[2]}.`,
    }),
  ],
  [
    /^too many arguments to function call, expected (?:at most )?(\d+), have (\d+)/,
    (m) => ({
      message: `Sobran argumentos: la función espera ${m[1]} y le pasaste ${m[2]}.`,
    }),
  ],
  [
    /^non-void function '(\w+)' should return a value/,
    (m) => ({
      message: `${code(m[1])} debe devolver un valor: escribe return seguido del valor.`,
    }),
  ],
  [
    /^void function '(\w+)' should not return a value/,
    (m) => ({
      message: `${code(m[1])} es void, así que su return no puede llevar valor.`,
    }),
  ],
  [
    /^non-void function does not return a value in all control paths/,
    () => ({
      message: 'Hay caminos por los que la función termina sin devolver nada.',
      tip: 'Revisa que cada if/else termine con un return.',
    }),
  ],
  [
    /^non-void function does not return a value/,
    () => ({
      message: 'La función termina sin devolver un valor.',
    }),
  ],
  [
    /^array type '(.+)' is not assignable/,
    () => ({
      message: 'Un arreglo no se puede asignar completo con =.',
      tip: 'Copia elemento por elemento, o usa strcpy si es un texto.',
    }),
  ],
  [
    /^subscripted value is not an array, pointer, or vector/,
    () => ({
      message: 'Usas [ ] sobre algo que no es un arreglo ni un puntero.',
    }),
  ],
  [
    /^member reference type '(.+)' is a pointer; did you mean to use '->'\?/,
    () => ({
      message: 'Es un puntero a struct: usa -> en vez de punto.',
    }),
  ],
  [
    /^member reference type '(.+)' is not a pointer; did you mean to use '\.'\?/,
    () => ({
      message: 'No es un puntero: usa punto en vez de ->.',
    }),
  ],
  [
    /^member reference base type '(.+)' is not a structure or union/,
    () => ({
      message: 'Usas . o -> sobre algo que no es un struct.',
    }),
  ],
  [
    /^no member named '(\w+)' in '(.+)'/,
    (m) => ({
      message: `${code(m[2])} no tiene un campo llamado ${code(m[1])}.`,
    }),
  ],
  [
    /^invalid operands to binary expression \('(.+)' and '(.+)'\)/,
    (m) => ({
      message: `Ese operador no se puede usar entre ${code(m[1])} y ${code(m[2])}.`,
    }),
  ],
  [
    /^expression is not assignable/,
    () => ({
      message: 'Lo que está a la izquierda del = no es una variable.',
      tip: 'Si querías comparar, usa ==.',
    }),
  ],
  [
    /^indirection requires pointer operand/,
    () => ({
      message: 'Usas * sobre algo que no es un puntero.',
    }),
  ],
  [
    /^called object type '(.+)' is not a function/,
    () => ({
      message: 'Usas ( ) sobre algo que no es una función.',
      tip: '¿Tienes una variable con el mismo nombre que una función?',
    }),
  ],
  [
    /^incompatible pointer to integer conversion/,
    () => ({
      message: 'Estás mezclando un puntero (o un texto) con un número.',
      tip: "Un carácter va entre comillas simples: 'a'. Las comillas dobles son para textos.",
    }),
  ],
  [
    /^incompatible integer to pointer conversion/,
    () => ({
      message: 'Se pasa un número donde se esperaba una dirección (puntero).',
      tip: '¿Falta un & antes de la variable?',
    }),
  ],
  [
    /^incompatible pointer types/,
    () => ({
      message: 'Los tipos de puntero no coinciden.',
    }),
  ],
  [
    /^variable-sized object may not be initialized/,
    () => ({
      message: 'Un arreglo con tamaño variable no se puede inicializar con { }.',
      tip: 'Usa un tamaño constante o llénalo con un ciclo.',
    }),
  ],
  [/^duplicate case value/, () => ({ message: 'Hay dos case con el mismo valor en el switch.' })],
  [
    /^'break' statement not in loop or switch statement/,
    () => ({
      message: 'break solo puede ir dentro de un ciclo o un switch.',
    }),
  ],
  [
    /^'continue' statement not in loop statement/,
    () => ({ message: 'continue solo puede ir dentro de un ciclo.' }),
  ],
  [
    /^variable has incomplete type '(.+)'/,
    (m) => ({
      message: `El tipo ${code(m[1])} no está definido completo.`,
      tip: 'Define el struct antes de usarlo.',
    }),
  ],
  [
    /^initializer element is not a compile-time constant/,
    () => ({
      message: 'Una variable global solo puede iniciar con un valor constante.',
    }),
  ],
  // Warnings
  [
    /^format specifies type '(.+)\s?\*' but the argument has type '([^*']+)'/,
    (m) => ({
      message: `Se espera la dirección de la variable: falta el & (${m[2].trim()}).`,
      tip: 'En scanf cada variable va con &, por ejemplo scanf("%d", &n); (los textos char[] no lo llevan).',
    }),
  ],
  [
    /^format specifies type '(.+)' but the argument has type '(.+)'/,
    (m) => ({
      message: `El formato espera ${code(m[1])} pero la variable es ${code(m[2])}.`,
      tip: 'Recuerda: %d para int, %f para double en printf, %lf para double en scanf, %c para char y %s para textos.',
    }),
  ],
  [
    /^more '%' conversions than data arguments/,
    () => ({
      message: 'Hay más % en el formato que variables después de la coma.',
    }),
  ],
  [
    /^data argument not used by format string/,
    () => ({
      message: 'Sobran variables: el formato no tiene suficientes %.',
    }),
  ],
  [
    /^variable '(\w+)' is uninitialized when used here/,
    (m) => ({
      message: `Usas ${code(m[1])} sin haberle dado un valor. Su contenido es basura.`,
      tip: `Inicialízala al declararla, por ejemplo int ${m[1]} = 0;`,
    }),
  ],
  [
    /^variable '(\w+)' (?:may be|is) (?:uninitialized|used uninitialized)/,
    (m) => ({
      message: `${code(m[1])} puede quedar sin valor en algún caso.`,
      tip: 'Dale un valor inicial al declararla.',
    }),
  ],
  [/^unused variable '(\w+)'/, (m) => ({ message: `Declaraste ${code(m[1])} pero no la usas.` })],
  [
    /^variable '(\w+)' set but not used/,
    (m) => ({ message: `${code(m[1])} recibe valores pero nunca se usa.` }),
  ],
  [
    /^using the result of an assignment as a condition without parentheses/,
    () => ({
      message: 'En la condición hay un = (asignar). Para comparar se usa ==.',
    }),
  ],
  [
    /^implicit conversion from '(.+)' to '(.+)' changes value from (.+) to (.+)/,
    (m) => ({
      message: `Al guardar ${m[3]} en un ${code(m[2])} queda como ${m[4]}.`,
      tip: 'Un int no guarda decimales.',
    }),
  ],
  [
    /^(if|for|while) (?:statement|loop) has empty body/,
    (m) => ({
      message: `El ${m[1]} tiene un ; justo después del paréntesis, así que no controla nada.`,
      tip: 'Quita ese punto y coma.',
    }),
  ],
  [
    /^misleading indentation; statement is not part of the previous '(\w+)'/,
    (m) => ({
      message: `Esta línea parece estar dentro del ${m[1]}, pero no lo está.`,
      tip: 'Sin llaves, el if o ciclo solo controla la primera instrucción. Usa { }.',
    }),
  ],
  [
    /^(?:expression|relational comparison|equality comparison) result unused/,
    () => ({
      message: 'Este cálculo no se guarda ni se usa.',
      tip: 'Si querías asignar, usa =. Si querías comparar, ponlo en un if.',
    }),
  ],
  [
    /^all paths through this function will call itself/,
    () => ({
      message: 'La función se llama a sí misma siempre: recursión infinita.',
      tip: 'Falta un caso base que termine sin volver a llamarse.',
    }),
  ],
  [
    /^array index (-?\d+) is (?:past the end|before the beginning) of the array(?: \(that has type '.+\[(\d+)\]'\))?/,
    (m) => ({
      message: `El índice ${m[1]} queda fuera del arreglo${m[2] ? `: los válidos van de 0 a ${Number(m[2]) - 1}` : ''}.`,
    }),
  ],
  [
    /^result of comparison against a string literal is unspecified/,
    () => ({
      message: 'Los textos no se comparan con ==.',
      tip: 'Usa strcmp(a, b) == 0 de string.h.',
    }),
  ],
  [
    /^comparison between pointer and integer/,
    () => ({
      message: 'Comparas un puntero o texto con un número.',
      tip: "Para un carácter usa comillas simples: c == 'a'.",
    }),
  ],
  [
    /^format string is not a string literal/,
    () => ({
      message: 'El primer argumento de printf debería ser un texto entre comillas.',
      tip: 'Para mostrar una variable de texto usa printf("%s", texto);',
    }),
  ],
  [/^division by zero is undefined/, () => ({ message: 'División por cero.' })],
  [
    /^comparison of integers of different signs/,
    () => ({ message: 'Comparas un entero con signo con uno sin signo.' }),
  ],
  [
    /^'&&' within '\|\|'/,
    () => ({ message: 'Mezclas && y || sin paréntesis. Agrégalos para dejar claro el orden.' }),
  ],
  [
    /^self-comparison always evaluates/,
    () => ({ message: 'Comparas una variable consigo misma: el resultado siempre es el mismo.' }),
  ],
  [
    /^(?:to match this|previous definition is here|previous declaration is here)/,
    () => ({ message: 'Relacionado con el error anterior.' }),
  ],
  [
    /^initialize the variable '(\w+)' to silence this warning/,
    (m) => ({ message: `Puedes inicializar ${code(m[1])} aquí.` }),
  ],
];

export function explain(raw: string): { message: string; tip?: string } {
  const text = raw.replace(/\s*\[-W[\w-]+(?:,-W[\w-]+)*\]$/, '');
  for (const [re, fn] of RULES) {
    const m = text.match(re);
    if (m) return fn(m);
  }
  return { message: text };
}

/** First line of the program where a name appears outside comments and strings (1 if none). */
function lineOf(source: string, name: string): number {
  const clean = source.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\\n]|\\.)*"/g, (s) =>
    s.replace(/[^\n]/g, ' '),
  );
  const at = clean.search(new RegExp(`\\b${name}\\b`));
  return at < 0 ? 1 : clean.slice(0, at).split('\n').length;
}

/** Explains an error of the linker, which reports names instead of lines. */
function linkError(kind: string, name: string, files: string[], source: string): Diagnostic {
  const lib = files.find((f) => f !== 'main');
  const isFunction = new RegExp(`\\b${name}\\s*\\(`).test(source);
  const text =
    kind === 'duplicate'
      ? {
          message: `${code(name)} ya existe en la biblioteca${lib ? ` ${lib}.h` : ''}.`,
          tip: 'Ponle otro nombre a tu función, o no la escribas y usa la de la biblioteca.',
        }
      : isFunction
        ? {
            message: `La función ${code(name)} está declarada, pero falta escribir su cuerpo.`,
            tip: 'Escribe la función completa, con sus llaves, o borra el prototipo si no la usas.',
          }
        : { message: `${code(name)} se usa, pero no está definida en ninguna parte.` };
  return {
    line: lineOf(source, name),
    col: 1,
    severity: 'error',
    raw: `${kind} symbol: ${name}`,
    notes: [],
    ...text,
  };
}

/**
 * Turns Clang's output into diagnostics for the student's file. `source` is the program, used to
 * point the linker's errors at a line.
 */
export function parseClang(output: string, source = ''): Diagnostic[] {
  const list: Diagnostic[] = [];
  const lines = output.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const link = line.match(LINK_RE);
    if (link) {
      const files: string[] = [];
      for (let j = i + 1; j < lines.length && lines[j].startsWith('>>>'); j++) {
        const f = lines[j].match(LINK_FILE_RE);
        if (f) files.push(f[1]);
      }
      list.push(linkError(link[1], link[2], files, source));
      continue;
    }
    const m = line.match(LINE_RE);
    if (!m) continue;
    const severity: Severity = m[3] === 'note' ? 'note' : m[3] === 'warning' ? 'warning' : 'error';
    const { message, tip } = explain(m[4]);
    const d: Diagnostic = {
      line: Number(m[1]),
      col: Number(m[2]),
      severity,
      raw: m[4],
      message,
      tip,
      notes: [],
    };
    if (severity === 'note' && list.length) list[list.length - 1].notes.push(d);
    else list.push(d);
  }
  return list;
}

/** Explains a WebAssembly trap of the student's program. */
export function explainTrap(kind: string, stderr: string): { title: string; detail: string } {
  if (/Assertion failed/i.test(stderr)) {
    return {
      title: 'Falló un assert',
      detail: 'Una condición que el programa daba por cierta resultó falsa.',
    };
  }
  switch (kind) {
    case 'unreachable':
      return {
        title: 'Acceso inválido a memoria',
        detail:
          'El programa usó un índice fuera de un arreglo o desreferenció un puntero NULL. En tu computador esto suele terminar en "Segmentation fault".',
      };
    case 'memory':
      return {
        title: 'Acceso fuera de la memoria',
        detail:
          'El programa leyó o escribió fuera de la memoria disponible: revisa índices, punteros y la memoria pedida con malloc.',
      };
    case 'div-zero':
      return {
        title: 'División por cero',
        detail: 'Se dividió un entero por 0 (con / o con %). Revisa el divisor antes de operar.',
      };
    case 'int-overflow':
      return { title: 'Desborde en una división', detail: 'El resultado de la división no cabe en un int.' };
    case 'stack':
      return {
        title: 'Se acabó la pila',
        detail:
          'Demasiadas llamadas anidadas. Lo más común es una función recursiva sin caso base, o que nunca llega a él.',
      };
    case 'output-limit':
      return {
        title: 'Demasiada salida',
        detail: 'El programa imprimió más de 1 MB. Probablemente hay un ciclo que no termina.',
      };
    default:
      return {
        title: 'El programa se detuvo con un error',
        detail: 'Ocurrió un error mientras se ejecutaba.',
      };
  }
}
