// What each exercise may use. The courses go module by module, like the university ones: a
// practice exercise may only use what the course has taught up to its topic, and a control or
// certamen only what its module and the earlier ones teach. This file lists, per language, the
// constructs that appear along the way and the topic that introduces each; `topic: null` marks
// something the course never teaches. An exercise can lift a rule with `allow`, or enforce one the
// course already allows with `forbid`, when its statement asks to write that part by hand. The app
// checks a student's code with it, and the content validator checks every reference solution.

/**
 * @typedef {{ id: string, what: string, topic: string | null, re?: RegExp, test?: (code: string) => boolean }} Rule
 * @typedef {{ topicId: string, moduleId: string, allow?: string[], forbid?: string[] }} Place
 * @typedef {{ id: string, title: string, moduleId: string }} TopicRef
 * @typedef {{ rule: Rule, topicTitle: string | null, forbidden?: boolean }} Breach
 */

// C-like code with comments, strings and characters emptied, so nothing inside them counts.
/** @param {string} code */
function stripCLike(code) {
  return code.replace(
    /\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g,
    (m) => (m[0] === '"' ? '""' : m[0] === "'" ? "''" : ' '),
  );
}

// Python code with comments and strings emptied. The prefix stays (an f-string is still `f""`)
// and so does the code inside the braces of an f-string.
/** @param {string} code */
function stripPython(code) {
  let out = '';
  let i = 0;
  while (i < code.length) {
    const c = code[i];
    if (c === '#') {
      while (i < code.length && code[i] !== '\n') i++;
      continue;
    }
    if (c === '"' || c === "'") {
      const prefix = (out.match(/[A-Za-z]{0,2}$/) ?? [''])[0].toLowerCase();
      const isF = prefix.includes('f');
      const triple = code.startsWith(c.repeat(3), i);
      const close = triple ? c.repeat(3) : c;
      i += close.length;
      let inner = '';
      let depth = 0;
      while (i < code.length && !(depth === 0 && code.startsWith(close, i))) {
        const d = code[i];
        if (d === '\\' && !prefix.includes('r')) {
          i += 2;
          continue;
        }
        if (!triple && d === '\n') break;
        if (isF && d === '{') {
          if (code[i + 1] === '{' && depth === 0) {
            i += 2;
            continue;
          }
          depth++;
          inner += depth === 1 ? ' ' : d;
        } else if (isF && d === '}' && depth > 0) {
          depth--;
          inner += depth === 0 ? ' ' : d;
        } else if (depth > 0) inner += d;
        i++;
      }
      i += close.length;
      out += close + inner.replace(/[^\s\w.()[\],+\-*/%<>=!:]/g, ' ') + close;
      continue;
    }
    out += c;
    i++;
  }
  return out;
}

const C_TYPE = '(?:unsigned\\s+|signed\\s+|const\\s+|static\\s+)*(?:int|void|char|float|double|long|short|bool)';

// A function that calls itself inside its own body.
/** @param {string} code */
function recursiveC(code) {
  const head = new RegExp(`^[ \\t]*${C_TYPE}\\s*\\**\\s*([A-Za-z_]\\w*)\\s*\\([^;{}]*\\)\\s*\\{`, 'gm');
  for (const m of code.matchAll(head)) {
    let depth = 0;
    let end = m.index + m[0].length - 1;
    for (; end < code.length; end++) {
      if (code[end] === '{') depth++;
      else if (code[end] === '}' && --depth === 0) break;
    }
    const body = code.slice(m.index + m[0].length, end);
    if (new RegExp(`\\b${m[1]}\\s*\\(`).test(body)) return true;
  }
  return false;
}

/** @param {string} code */
function recursivePython(code) {
  const lines = code.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^(\s*)def\s+(\w+)\s*\(/);
    if (!m) continue;
    const call = new RegExp(`\\b${m[2]}\\s*\\(`);
    for (let j = i + 1; j < lines.length; j++) {
      if (!lines[j].trim()) continue;
      if ((lines[j].match(/^\s*/) ?? [''])[0].length <= m[1].length) break;
      if (call.test(lines[j])) return true;
    }
  }
  return false;
}

// A tuple written without parentheses: `return a, b` or `a, b = b, a`.
/** @param {string} code */
function bareTuple(code) {
  for (const raw of code.split('\n')) {
    let line = raw;
    let prev;
    do {
      prev = line;
      line = line.replace(/\([^()]*\)|\[[^[\]]*\]|\{[^{}]*\}/g, '');
    } while (line !== prev);
    if (/^\s*return\b[^,]*,/.test(line) || /^\s*[\w.]+\s*,\s*[\w.]+(?:\s*,\s*[\w.]+)*\s*=[^=]/.test(line)) return true;
    if (/^\s*[\w.]+\s*=\s*[^=,][^,]*,/.test(line)) return true;
  }
  return false;
}

// Calls to the data-structure library (src/lib/runtimes/c/tdas), by header. Only its own names
// count, so a function of the student's called list_print is not the library.
const TDA_CALLS = {
  list: /\blist_(?:create|first|next|last|prev|current|pushFront|pushBack|pushCurrent|popFront|popBack|popCurrent|size|clean|destroy)\s*\(/,
  stack: /\bstack_(?:create|push|top|pop|size|clean|destroy)\s*\(/,
  queue: /\bqueue_(?:create|insert|front|remove|size|clean|destroy)\s*\(/,
  map: /\b(?:map_(?:create|insert|search|remove|first|next|size|clean|destroy)|sorted_map_create)\s*\(/,
  heap: /\bheap_(?:create|push|top|pop|size|clean|destroy)\s*\(/,
};
const TDA_CALL = new RegExp(Object.values(TDA_CALLS).map((r) => r.source).join('|'));

/** @type {Record<string, (code: string) => string>} */
const STRIP = {
  c: stripCLike,
  java: stripCLike,
  python: stripPython,
  datos: stripPython,
  estructuras: stripCLike,
  algoritmos: stripPython,
};

/** @type {Record<string, Rule[]>} */
export const RULES = {
  c: [
    { id: 'scanf', what: 'scanf', topic: 'variables-y-datos', re: /\bscanf\s*\(/ },
    { id: 'if', what: 'if', topic: 'decisiones', re: /\bif\s*\(/ },
    { id: 'switch', what: 'switch', topic: 'decisiones', re: /\bswitch\s*\(/ },
    { id: 'ternario', what: 'el operador ?:', topic: 'qsort-y-bsearch', re: /\?/ },
    { id: 'while', what: 'while', topic: 'ciclos', re: /\bwhile\s*\(/ },
    { id: 'for', what: 'for', topic: 'ciclos', re: /\bfor\s*\(/ },
    {
      id: 'funciones',
      what: 'funciones propias',
      topic: 'funciones',
      re: new RegExp(`^[ \\t]*${C_TYPE}\\s*\\**\\s*(?!main\\b)[A-Za-z_]\\w*\\s*\\([^;{}]*\\)\\s*[{;]`, 'm'),
    },
    { id: 'recursion', what: 'la recursión', topic: 'recursividad', test: (code) => recursiveC(code) },
    {
      id: 'punteros',
      what: 'punteros',
      topic: 'punteros',
      re: new RegExp(`\\b${C_TYPE}\\s*\\*+\\s*[A-Za-z_(]|\\(\\s*${C_TYPE}\\s*\\*+\\s*\\)`),
    },
    {
      id: 'arreglos',
      what: 'arreglos',
      topic: 'vectores',
      re: new RegExp(`\\b${C_TYPE}\\s+\\**[A-Za-z_]\\w*\\s*\\[`),
    },
    { id: 'matrices', what: 'matrices', topic: 'matrices', re: /\b[A-Za-z_]\w*\s*\[[^\]\n]*\]\s*\[/ },
    { id: 'struct', what: 'struct', topic: 'structs', re: /\bstruct\b|\btypedef\b|->/ },
    { id: 'qsort', what: 'qsort y bsearch', topic: 'qsort-y-bsearch', re: /\b(?:qsort|bsearch)\s*\(/ },
    { id: 'memoria', what: 'memoria dinámica', topic: 'memoria-dinamica', re: /\b(?:malloc|calloc|realloc|free)\s*\(/ },
    {
      id: 'string-h',
      what: 'las funciones de string.h',
      topic: 'cadenas',
      re: /\b(?:strlen|strcpy|strncpy|strcmp|strncmp|strcat|strncat|strchr|strrchr|strstr|strtok|strdup|memcpy|memset|memmove)\s*\(/,
    },
    {
      id: 'ctype',
      what: 'las funciones de ctype.h',
      topic: 'cadenas',
      re: /\b(?:toupper|tolower|isalpha|isdigit|isspace|isupper|islower|isalnum|ispunct)\s*\(/,
    },
    { id: 'fgets', what: 'fgets', topic: 'cadenas', re: /\bfgets\s*\(/ },
    {
      id: 'archivos',
      what: 'archivos',
      topic: 'archivos',
      re: /\bFILE\b|\b(?:fopen|fclose|fprintf|fscanf|fputs|fgetc|fputc|feof|rewind|fseek|ftell|fread|fwrite)\s*\(/,
    },
    { id: 'goto', what: 'goto', topic: null, re: /\bgoto\b/ },
    { id: 'rand', what: 'números al azar', topic: null, re: /\b(?:rand|srand)\s*\(/ },
    { id: 'tdas', what: 'la biblioteca de TDAs', topic: null, re: TDA_CALL },
  ],
  python: [
    { id: 'input', what: 'input', topic: 'variables-y-datos', re: /\binput\s*\(/ },
    { id: 'if', what: 'if', topic: 'decisiones', re: /\bif\b/ },
    { id: 'logicos', what: 'and, or y not', topic: 'decisiones', re: /\b(?:and|or|not)\b/ },
    { id: 'while', what: 'while', topic: 'ciclo-while', re: /^\s*while\b/m },
    { id: 'for', what: 'for', topic: 'ciclo-for', re: /\bfor\b/ },
    { id: 'def', what: 'funciones propias', topic: 'funciones', re: /^\s*def\s/m },
    {
      id: 'listas',
      what: 'listas',
      topic: 'listas',
      re: /(?:^|[=(,:[]|\breturn|\bin)\s*\[|\blist\s*\(|\.append\s*\(/m,
    },
    { id: 'len', what: 'len', topic: 'listas', re: /\blen\s*\(/ },
    { id: 'indices', what: 'índices y cortes con []', topic: 'listas', re: /[\w)\]"']\s*\[/ },
    { id: 'split', what: 'split', topic: 'metodos-de-listas', re: /\.split\s*\(/ },
    {
      id: 'metodos-listas',
      what: 'los métodos de listas',
      topic: 'metodos-de-listas',
      re: /\.(?:insert|pop|remove|sort|reverse|extend|clear)\s*\(|\bsorted\s*\(/,
    },
    { id: 'varios-valores', what: 'devolver o asignar varios valores a la vez', topic: 'funciones', test: (code) => bareTuple(code) },
    { id: 'tuplas', what: 'tuplas', topic: 'tuplas', re: /\btuple\s*\(/ },
    {
      id: 'metodos-cadenas',
      what: 'los métodos de cadenas',
      topic: 'cadenas',
      re: /\.(?:upper|lower|strip|lstrip|rstrip|join|replace|find|startswith|endswith|isdigit|isalpha|isupper|islower|isspace|capitalize|title|center|ljust|rjust|zfill)\s*\(/,
    },
    { id: 'recursion', what: 'la recursión', topic: null, test: (code) => recursivePython(code) },
    { id: 'import', what: 'import', topic: null, re: /^\s*(?:import|from)\s+\w/m },
    { id: 'try', what: 'try y except', topic: null, re: /^\s*try\s*:/m },
    { id: 'dict', what: 'diccionarios', topic: null, re: /\bdict\s*\(|\{[^{}\n]*:[^{}\n]*\}/ },
    { id: 'set', what: 'conjuntos', topic: null, re: /\b(?:set|frozenset)\s*\(/ },
    { id: 'comprension', what: 'listas por comprensión', topic: null, re: /\[[^\]\n]*\bfor\b[^\]\n]*\]/ },
    { id: 'lambda', what: 'lambda', topic: null, re: /\blambda\b/ },
    { id: 'class', what: 'clases', topic: null, re: /^\s*class\s/m },
    { id: 'archivos', what: 'archivos', topic: null, re: /\bopen\s*\(/ },
  ],
  java: [
    { id: 'scanner', what: 'Scanner', topic: 'primeros-programas', re: /\bScanner\b/ },
    { id: 'parse', what: 'Integer.parseInt y Double.parseDouble', topic: 'primeros-programas', re: /\b(?:Integer\.parseInt|Double\.parseDouble)\b/ },
    { id: 'if', what: 'if', topic: 'decisiones-y-ciclos', re: /\bif\s*\(/ },
    { id: 'switch', what: 'switch', topic: 'decisiones-y-ciclos', re: /\bswitch\s*\(/ },
    { id: 'ternario', what: 'el operador ?:', topic: 'decisiones-y-ciclos', re: /(?<![<,]\s*)\?/ },
    { id: 'ciclos', what: 'ciclos', topic: 'decisiones-y-ciclos', re: /\b(?:while|for)\s*\(/ },
    {
      id: 'metodos',
      what: 'métodos propios',
      topic: 'metodos-y-arreglos',
      re: /\bstatic\s+(?!void\s+main\b)(?:final\s+)?[\w<>[\],? ]+?\s+\w+\s*\(/,
    },
    { id: 'arreglos', what: 'arreglos', topic: 'metodos-y-arreglos', re: /\w\s*\[\s*\](?!\s*args\b)|\bnew\s+\w+\s*\[/ },
    // The class with main can have any name; a second class is a class of your own.
    { id: 'clases', what: 'clases propias', topic: 'clases', test: (code) => (code.match(/\bclass\s+\w+/g) ?? []).length > 1 },
    { id: 'static-atributo', what: 'atributos static', topic: 'encapsulamiento', re: /\bstatic\s+(?!final\b)(?!class\b)[\w<>[\],? ]+?\s+\w+\s*[=;]/ },
    { id: 'listas', what: 'listas, Vector y Stack', topic: 'listas', re: /\b(?:ArrayList|List|LinkedList|Vector|Stack)\b/ },
    {
      id: 'mapas',
      what: 'mapas, conjuntos y colas',
      topic: 'mapas-y-conjuntos',
      re: /\b(?:HashMap|Hashtable|TreeMap|LinkedHashMap|Map|HashSet|TreeSet|LinkedHashSet|Set|ArrayDeque|Deque|Queue|PriorityQueue)\b/,
    },
    {
      id: 'ordenar',
      what: 'Comparable, Comparator y Collections',
      topic: 'ordenar-y-buscar',
      re: /\b(?:Comparable|Comparator|Collections)\b|::/,
    },
    { id: 'lambdas', what: 'lambdas', topic: 'abstractas-e-interfaces', test: (code) => /(?:\)|\b\w+)\s*->/.test(code.replace(/\b(?:case\b[^:;\n]*|default\s*)->/g, ' ')) },
    { id: 'herencia', what: 'herencia', topic: 'herencia', re: /\bextends\s+(?!\w*Exception\b)\w|\bsuper\s*[.(]|\bprotected\b/ },
    { id: 'instanceof', what: 'instanceof', topic: 'sobrescritura-y-polimorfismo', re: /\binstanceof\b/ },
    { id: 'equals', what: 'equals y hashCode propios', topic: 'sobrescritura-y-polimorfismo', re: /\bequals\s*\(\s*Object\b|\bint\s+hashCode\s*\(/ },
    {
      id: 'abstractas',
      what: 'clases abstractas, interfaces y enum',
      topic: 'abstractas-e-interfaces',
      re: /\babstract\b|\binterface\b|\benum\b/,
    },
    // throws IOException comes with BufferedReader, from the first topic on.
    { id: 'excepciones', what: 'excepciones', topic: 'excepciones', re: /\b(?:try|catch|throw|finally)\b|\bthrows\s+(?!IOException\s*[{;])\w/ },
    {
      id: 'archivos',
      what: 'archivos',
      topic: 'archivos',
      re: /\b(?:File|FileReader|FileWriter|PrintWriter|BufferedWriter|Files|Paths|Path|FileOutputStream|FileInputStream)\b/,
    },
    { id: 'record', what: 'record', topic: null, re: /\brecord\s+\w+\s*[(<]/ },
    { id: 'streams', what: 'streams', topic: null, re: /\.stream\s*\(|\bCollectors\b|\bIntStream\b/ },
    { id: 'var', what: 'var', topic: null, re: /(?:^|[;{(]\s*)var\s+\w+\s*[=:]/m },
    { id: 'fabricas', what: 'List.of, Set.of, Map.of y Arrays.asList', topic: null, re: /\b(?:List|Set|Map)\.of\b|\bArrays\.asList\b/ },
    { id: 'optional', what: 'Optional', topic: null, re: /\bOptional\b/ },
    { id: 'hilos', what: 'hilos', topic: null, re: /\b(?:Thread|Runnable|ExecutorService|synchronized)\b/ },
  ],
  datos: [
    { id: 'pandas', what: 'pandas', topic: 'dataframes', re: /\bpd\.|\bpandas\b/ },
    { id: 'iloc', what: 'iloc', topic: 'dataframes', re: /\.iloc\b/ },
    { id: 'loc', what: 'loc', topic: 'filtrar', re: /\.loc\b/ },
    {
      id: 'ordenar',
      what: 'sort_values y los filtros de pandas',
      topic: 'filtrar',
      re: /\.(?:sort_values|sort_index|query|isin|between|nlargest|nsmallest)\s*\(/,
    },
    {
      id: 'limpieza',
      what: 'la limpieza de datos',
      topic: 'limpieza',
      re: /\.(?:isna|isnull|notna|fillna|dropna|astype|duplicated|drop_duplicates)\s*\(|\.str\.|\bto_numeric\s*\(/,
    },
    { id: 'agrupar', what: 'groupby y las tablas dinámicas', topic: 'agrupar', re: /\.groupby\s*\(|\bpivot_table\s*\(|\bcrosstab\s*\(/ },
    { id: 'combinar', what: 'merge y concat', topic: 'combinar', re: /\bmerge\s*\(|\bconcat\s*\(|(?<!["'])\.join\s*\(\s*\w/ },
    { id: 'matplotlib', what: 'matplotlib', topic: 'graficos', re: /\bplt\.|\bmatplotlib\b/ },
    { id: 'figuras', what: 'figuras, ejes y gráficos desde pandas', topic: 'figuras', re: /\bsubplots\s*\(|(?<!\bplt)\.plot\s*\(|\.plot\.\w/ },
    { id: 'plotnine', what: 'plotnine', topic: 'ggplot', re: /\bplotnine\b|\bggplot\s*\(|\bgeom_\w+\s*\(/ },
    { id: 'facetas', what: 'facetas, escalas y temas', topic: 'facetas', re: /\bfacet_\w+\s*\(|\bscale_\w+\s*\(|\btheme(?:_\w+)?\s*\(/ },
    { id: 'correlacion', what: 'la correlación', topic: 'correlacion', re: /\.corr\s*\(/ },
    { id: 'preparar', what: 'escalar y codificar', topic: 'preparar', re: /\bget_dummies\s*\(|\bqcut\s*\(|\bcut\s*\(/ },
    { id: 'sklearn', what: 'scikit-learn', topic: null, re: /\bsklearn\b/ },
  ],
  // Students arrive knowing C. What appears along the way is the TDA library (list.h, stack.h,
  // queue.h, map.h, heap.h): each part from the topic that presents it.
  estructuras: [
    { id: 'tda-lista', what: 'el TDA Lista (list.h)', topic: 'tda-lista', re: TDA_CALLS.list },
    { id: 'tda-pila', what: 'el TDA Pila (stack.h)', topic: 'pilas-y-colas', re: TDA_CALLS.stack },
    { id: 'tda-cola', what: 'el TDA Cola (queue.h)', topic: 'pilas-y-colas', re: TDA_CALLS.queue },
    { id: 'tda-mapa', what: 'el TDA Mapa (map.h)', topic: 'mapas', re: TDA_CALLS.map },
    { id: 'mapa-ordenado', what: 'el mapa ordenado', topic: 'arboles', re: /\b(?:sorted_map_create|map_upper_bound)\s*\(/ },
    { id: 'tda-heap', what: 'la cola con prioridad (heap.h)', topic: 'monticulos', re: TDA_CALLS.heap },
    { id: 'goto', what: 'goto', topic: null, re: /\bgoto\b/ },
    { id: 'rand', what: 'números al azar', topic: null, re: /\b(?:rand|srand)\s*\(/ },
  ],
  // Students arrive knowing Python, so the whole language is open from the first topic. These
  // rules only bite in the exercises that list them in `forbid`, because their statement asks for
  // something the library already does: sorting, a heap, a cache, a power or a gcd.
  algoritmos: [
    { id: 'ordenar', what: 'sorted y sort', topic: 'problemas-y-algoritmos', re: /\bsorted\s*\(|\.sort\s*\(/ },
    { id: 'min-max', what: 'min y max', topic: 'problemas-y-algoritmos', re: /\b(?:min|max)\s*\(/ },
    { id: 'buscar', what: 'index, count y find', topic: 'problemas-y-algoritmos', re: /\.(?:index|count|find)\s*\(/ },
    { id: 'heapq', what: 'heapq', topic: 'problemas-y-algoritmos', re: /\bheapq\b/ },
    { id: 'bisect', what: 'bisect', topic: 'problemas-y-algoritmos', re: /\bbisect\b/ },
    { id: 'itertools', what: 'itertools', topic: 'problemas-y-algoritmos', re: /\bitertools\b/ },
    { id: 'cache', what: 'cache y lru_cache', topic: 'problemas-y-algoritmos', re: /\blru_cache\b|\bfunctools\.cache\b|@cache\b/ },
    { id: 'recursion', what: 'la recursión', topic: 'problemas-y-algoritmos', test: (code) => recursivePython(code) },
    { id: 'potencia', what: 'pow y el operador **', topic: 'problemas-y-algoritmos', re: /\bpow\s*\(|\*\*/ },
    { id: 'mcd', what: 'math.gcd', topic: 'problemas-y-algoritmos', re: /\bgcd\b/ },
    {
      id: 'raiz',
      what: 'sqrt, isqrt y las potencias fraccionarias',
      topic: 'problemas-y-algoritmos',
      re: /\b(?:sqrt|isqrt|cbrt)\s*\(|\*\*\s*\(?\s*(?:\d*\.\d|1\s*\/)/,
    },
  ],
};

/**
 * Topic order of a course, from its modules, with each topic's module.
 * @param {{ id: string, topics: { id: string, title: string }[] }[]} modules
 * @returns {TopicRef[]}
 */
export function topicOrder(modules) {
  return modules.flatMap((m) => m.topics.map((t) => ({ id: t.id, title: t.title, moduleId: m.id })));
}

/**
 * What `code` uses that `place` does not allow yet. A practice exercise allows what was taught up
 * to its topic; a challenge (its topic is not part of the course map) allows what its module and
 * the earlier ones teach.
 * @param {string} lang
 * @param {string} code
 * @param {Place} place
 * @param {TopicRef[]} order
 * @returns {Breach[]}
 */
export function breaches(lang, code, place, order) {
  const rules = RULES[lang] ?? [];
  if (!rules.length || !order.length) return [];
  const at = order.findIndex((t) => t.id === place.topicId);
  let limit = at;
  if (at < 0) {
    const mods = [...new Set(order.map((t) => t.moduleId))];
    const m = mods.indexOf(place.moduleId);
    if (m < 0) return [];
    limit = order.map((t) => mods.indexOf(t.moduleId) <= m).lastIndexOf(true);
  }
  const clean = (STRIP[lang] ?? stripCLike)(code);
  const out = [];
  for (const rule of rules) {
    if (place.allow?.includes(rule.id)) continue;
    const forced = place.forbid?.includes(rule.id) ?? false;
    const intro = rule.topic === null ? -1 : order.findIndex((t) => t.id === rule.topic);
    if (!forced && rule.topic !== null && (intro < 0 || intro <= limit)) continue;
    if (!(rule.re?.test(clean) || rule.test?.(clean))) continue;
    if (forced) out.push({ rule, topicTitle: null, forbidden: true });
    else out.push({ rule, topicTitle: rule.topic === null ? null : order[intro].title });
  }
  return out;
}

/**
 * One sentence that says what is not allowed yet and where it is taught.
 * @param {Breach[]} list
 */
export function describeBreaches(list) {
  if (!list.length) return '';
  const sentences = [];
  const early = list.filter((b) => !b.forbidden);
  if (early.length) {
    // One group per topic, so three things taught in «Listas» are named together.
    /** @type {Map<string, string[]>} */
    const groups = new Map();
    for (const b of early) {
      const key = b.topicTitle ?? '';
      groups.set(key, [...(groups.get(key) ?? []), b.rule.what]);
    }
    const parts = [...groups].map(([title, whats]) => {
      const many = whats.length > 1;
      const where = title ? `se ${many ? 'ven' : 've'} en «${title}»` : `no ${many ? 'son' : 'es'} parte de este curso`;
      return `${joinList(whats)} (${where})`;
    });
    sentences.push(`Todavía no se puede usar ${parts.join('; ')}.`);
  }
  const own = list.filter((b) => b.forbidden).map((b) => b.rule.what);
  if (own.length) sentences.push(`Este ejercicio pide resolverlo sin ${joinList(own)}.`);
  return sentences.join(' ');
}

/** "a", "a y b", "a, b y c" ("e" before a word that sounds like i, as in "listas e índices"). */
function joinList(/** @type {string[]} */ xs) {
  if (xs.length === 1) return xs[0];
  const last = xs[xs.length - 1];
  const and = /^h?[ií](?![aeoáéó])/i.test(last) ? 'e' : 'y';
  return `${xs.slice(0, -1).join(', ')} ${and} ${last}`;
}

export { stripCLike, stripPython };
