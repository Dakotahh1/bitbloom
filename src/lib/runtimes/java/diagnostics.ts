// Explains javac's messages and Java's exceptions in Spanish.
import type { Diagnostic } from '../types';

type Explained = { message: string; tip?: string };
type Rule = [RegExp, (m: RegExpMatchArray) => Explained];

const code = (s: string) => `\`${s}\``;

/** Classes students use most, and the package they come from. */
const PACKAGES: Record<string, string> = {
  Scanner: 'java.util',
  ArrayList: 'java.util',
  List: 'java.util',
  LinkedList: 'java.util',
  HashMap: 'java.util',
  Map: 'java.util',
  TreeMap: 'java.util',
  LinkedHashMap: 'java.util',
  HashSet: 'java.util',
  Set: 'java.util',
  TreeSet: 'java.util',
  LinkedHashSet: 'java.util',
  Arrays: 'java.util',
  Collections: 'java.util',
  Random: 'java.util',
  Iterator: 'java.util',
  Queue: 'java.util',
  Deque: 'java.util',
  ArrayDeque: 'java.util',
  Stack: 'java.util',
  Comparator: 'java.util',
  Objects: 'java.util',
  Optional: 'java.util',
  Locale: 'java.util',
  InputMismatchException: 'java.util',
  NoSuchElementException: 'java.util',
  BufferedReader: 'java.io',
  InputStreamReader: 'java.io',
  IOException: 'java.io',
  FileReader: 'java.io',
  FileWriter: 'java.io',
  PrintWriter: 'java.io',
  BufferedWriter: 'java.io',
  File: 'java.io',
  FileNotFoundException: 'java.io',
};

/** Parts of Java that the engine in the browser does not include. */
const MISSING = /\b(StringJoiner|ExecutorService|Executors|setIn)\b/;

const TYPOS: Record<string, string> = {
  string: 'String',
  system: 'System',
  scanner: 'Scanner',
  integer: 'Integer',
  boolean: 'boolean',
  Int: 'int',
  Double: 'Double',
  Bool: 'boolean',
};

function symbolKind(m: RegExpMatchArray): Explained {
  const kind = m[1];
  const name = m[2].replace(/\(.*$/, '');
  const where = m[3] ?? '';
  if (kind === 'class') {
    const pkg = PACKAGES[name];
    if (pkg)
      return {
        message: `Java no encuentra la clase ${code(name)}.`,
        tip: `Agrega import ${pkg}.${name}; al inicio del archivo (o import ${pkg}.*;).`,
      };
    const fix = TYPOS[name];
    return {
      message: `Java no conoce la clase ${code(name)}.`,
      tip: fix
        ? `En Java se escribe ${code(fix)}: distingue mayúsculas de minúsculas.`
        : 'Revisa cómo está escrita (Java distingue mayúsculas) y que la clase esté declarada en el archivo.',
    };
  }
  if (kind === 'method') {
    if (MISSING.test(m[2]))
      return {
        message: `${code(name)} no está disponible aquí.`,
        tip: 'Esta parte de Java no viene en el motor que corre en el navegador. Hazlo de otra forma, con lo que se ve en las lecciones.',
      };
    return {
      message: `No existe el método ${code(m[2])}${where ? ` en ${where}` : ''}.`,
      tip: /Scanner/.test(where)
        ? 'Los métodos de Scanner son next(), nextLine(), nextInt(), nextDouble(), nextBoolean() y sus hasNext...().'
        : 'Revisa el nombre (Java distingue mayúsculas), cuántos argumentos le das y de qué tipo, y que el método esté declarado en esa clase.',
    };
  }
  return {
    message: `Java no encuentra ${code(name)}.`,
    tip: 'Revisa que la variable esté declarada antes de usarla y dentro del mismo bloque { }, y que el nombre esté escrito igual: Java distingue mayúsculas.',
  };
}

const RULES: Rule[] = [
  [
    /^';' expected/,
    () => ({
      message: 'Falta un punto y coma (;).',
      tip: 'Cada instrucción termina en ;. Java marca dónde lo esperaba, que suele ser el final de esta línea.',
    }),
  ],
  [
    /^reached end of file while parsing/,
    () => ({
      message: 'El archivo terminó antes de tiempo: falta cerrar una llave }.',
      tip: 'Cada { necesita su }. Revisa que estén cerrados el método y la clase.',
    }),
  ],
  [/^'(.+)' expected/, (m) => ({ message: `Falta ${code(m[1])} en esta línea.` })],
  [/^cannot find symbol\s+symbol:\s+(class|method|variable)\s+(\S+)(?:\s+location:\s+(.+))?/, symbolKind],
  [
    /^incompatible types: possible lossy conversion from (\w+) to (\w+)/,
    (m) => ({
      message: `Se perdería información al convertir ${code(m[1])} a ${code(m[2])}.`,
      tip: `Si de verdad quieres descartar decimales o bits, conviértelo tú: (${m[2]}) valor. Si no, declara la variable como ${m[1]}.`,
    }),
  ],
  [
    /^incompatible types: String cannot be converted to (int|double|long|char|boolean)/,
    (m) => ({
      message: `Un texto (String) no se puede guardar en un ${code(m[1])}.`,
      tip:
        m[1] === 'char'
          ? "Para un carácter usa comillas simples ('a'), o texto.charAt(0)."
          : `Para pasar un texto a número usa ${m[1] === 'double' ? 'Double.parseDouble' : m[1] === 'long' ? 'Long.parseLong' : m[1] === 'boolean' ? 'Boolean.parseBoolean' : 'Integer.parseInt'}(texto).`,
    }),
  ],
  [
    /^incompatible types: (int|double|long|char|boolean) cannot be converted to String/,
    (m) => ({
      message: `Un ${code(m[1])} no se puede guardar directamente en un String.`,
      tip: 'Conviértelo con String.valueOf(valor), o concaténalo: "" + valor.',
    }),
  ],
  [
    /^incompatible types: unexpected return value/,
    () => ({
      message: 'Este método es void: no puede devolver un valor.',
      tip: 'Cambia void por el tipo que devuelve, o quita el valor del return.',
    }),
  ],
  [/^incompatible types: missing return value/, () => ({ message: 'Falta el valor después de return.' })],
  [
    /^incompatible types: (\S+) cannot be converted to (\S+)/,
    (m) => ({ message: `Un ${code(m[1])} no se puede usar donde se espera un ${code(m[2])}.` }),
  ],
  [
    /^missing return statement/,
    () => ({
      message: 'Falta un return.',
      tip: 'Un método que no es void debe devolver un valor en todos los caminos, también cuando no entra a un if.',
    }),
  ],
  [
    /^variable (\w+) might not have been initialized/,
    (m) => ({
      message: `La variable ${code(m[1])} podría no tener valor todavía.`,
      tip: 'Dale un valor al declararla, o asígnala en todos los caminos antes de usarla.',
    }),
  ],
  [
    /^variable (\w+) is already defined in/,
    (m) => ({
      message: `Ya existe una variable ${code(m[1])} aquí.`,
      tip: `Para cambiar su valor no repitas el tipo: ${m[1]} = ...; Si es otra variable, usa otro nombre.`,
    }),
  ],
  [
    /^non-static (method|variable) (\S+) cannot be referenced from a static context/,
    (m) => ({
      message: `No puedes usar ${code(m[2].replace(/\(.*$/, ''))} desde un método static sin un objeto.`,
      tip:
        m[1] === 'method'
          ? 'main es static. Crea un objeto (new Clase()) y llama al método desde él, o declara el método static si no usa atributos.'
          : 'main es static. Los atributos pertenecen a cada objeto: crea uno con new y úsalo, o declara la variable static.',
    }),
  ],
  [
    /^unreported exception (\S+); must be caught or declared to be thrown/,
    (m) => {
      const name = m[1].replace(/^.*\./, '');
      return {
        message: `La excepción ${code(name)} tiene que atraparse o declararse.`,
        tip: `Envuelve esa línea en try { ... } catch (${name} e) { ... }, o agrega throws ${name} al método (por ejemplo: main(String[] args) throws ${name}).`,
      };
    },
  ],
  [
    /^class (\w+) is public, should be declared in a file named/,
    (m) => ({
      message: `La clase ${code(m[1])} no puede ser public aquí.`,
      tip: 'En un archivo solo una clase puede ser public: déjasela a la que tiene main y quítasela a las demás.',
    }),
  ],
  [
    /^'else' without 'if'/,
    () => ({
      message: 'Hay un else sin su if.',
      tip: 'Revisa las llaves, y que no haya un ; justo después del if (...).',
    }),
  ],
  [
    /^unreachable statement/,
    () => ({
      message: 'Esta instrucción nunca se ejecuta.',
      tip: 'Está después de un return, un break o un throw en el mismo bloque.',
    }),
  ],
  [
    /^(\w+) is abstract; cannot be instantiated/,
    (m) => ({
      message: `No se pueden crear objetos de ${code(m[1])}: es abstracta.`,
      tip: 'Crea un objeto de una subclase que implemente sus métodos abstractos.',
    }),
  ],
  [
    /^(\w+) is not abstract and does not override abstract method (\w+)\((.*?)\) in (\w+)/,
    (m) => ({
      message: `${code(m[1])} debe implementar el método ${code(`${m[2]}(${m[3]})`)} de ${code(m[4])}.`,
      tip: 'Agrégalo con el mismo nombre, parámetros y tipo de retorno, o declara la clase abstract.',
    }),
  ],
  [
    /^(\w+)(?:\(.*\))? has private access in (\w+)/,
    (m) => ({
      message: `${code(m[1])} es privado en ${code(m[2])}.`,
      tip: 'Desde otra clase no se puede tocar directamente: usa un método público, como un getter.',
    }),
  ],
  [
    /^method (\w+) in (?:class|interface|enum|record) (\S+) cannot be applied to given types;?\s+required:\s*(.*)\s+found:\s*(.*?)(?:\s+reason:|$)/s,
    (m) => ({
      message: `Llamaste a ${code(m[1])} con argumentos distintos de los que pide.`,
      tip: `Pide: ${m[3].trim() === 'no arguments' ? 'ningún argumento' : m[3].trim()}. Le diste: ${m[4].trim() === 'no arguments' ? 'ninguno' : m[4].trim()}.`,
    }),
  ],
  [
    /^constructor (\w+) in (?:class|record|enum) (\S+) cannot be applied to given types;?\s+required:\s*(.*)\s+found:\s*(.*?)(?:\s+reason:|$)/s,
    (m) => ({
      message: `Los argumentos no calzan con el constructor de ${code(m[1])}.`,
      tip: `Pide: ${m[3].trim() === 'no arguments' ? 'ningún argumento' : m[3].trim()}. Le diste: ${m[4].trim() === 'no arguments' ? 'ninguno' : m[4].trim()}.`,
    }),
  ],
  [
    /^no suitable (method|constructor) found for (\w+)/,
    (m) => ({
      message: `Ninguna versión de ${code(m[2])} acepta esos argumentos.`,
      tip: 'Revisa cuántos argumentos das y de qué tipo.',
    }),
  ],
  [
    /^cannot assign a value to final variable (\w+)/,
    (m) => ({ message: `${code(m[1])} es final: su valor no se puede cambiar.` }),
  ],
  [
    /^invalid method declaration; return type required/,
    () => ({
      message: 'Falta el tipo de retorno del método.',
      tip: 'Escribe void si no devuelve nada. Si es un constructor, debe llamarse igual que la clase.',
    }),
  ],
  [
    /^missing method body, or declare abstract/,
    () => ({
      message: 'Falta el cuerpo { } del método.',
      tip: 'Revisa que no haya un ; después de los paréntesis.',
    }),
  ],
  [
    /^illegal start of (expression|type)/,
    () => ({
      message: 'Algo no calza en esta línea.',
      tip: 'Suele ser una llave o un paréntesis que falta antes, o un método escrito dentro de otro.',
    }),
  ],
  [
    /^not a statement/,
    () => ({
      message: 'Esto no es una instrucción completa.',
      tip: 'Por ejemplo, x + 1; no hace nada: x = x + 1; sí. ¿Falta una asignación o un paréntesis?',
    }),
  ],
  [/^unclosed string literal/, () => ({ message: 'Falta cerrar las comillas del texto.' })],
  [
    /^unclosed character literal|^empty character literal/,
    () => ({
      message: "Un carácter va entre comillas simples y es uno solo: 'a'.",
      tip: 'Para un texto usa comillas dobles: "hola".',
    }),
  ],
  [/^unclosed comment/, () => ({ message: 'Falta cerrar un comentario /* ... */.' })],
  [
    /^bad operand types? for (?:binary|unary) operator '(.+?)'/,
    (m) => ({
      message: `El operador ${code(m[1])} no sirve con esos tipos.`,
      tip:
        m[1] === '&&' || m[1] === '||'
          ? 'Los dos lados deben ser condiciones (boolean), por ejemplo x > 0 && x < 10.'
          : undefined,
    }),
  ],
  [
    /^incomparable types: (\S+) and (\S+)/,
    (m) => ({ message: `No se puede comparar un ${code(m[1])} con un ${code(m[2])}.` }),
  ],
  [
    /^(int|double|long|char|boolean|float|short|byte) cannot be dereferenced/,
    (m) => ({
      message: `Un ${code(m[1])} no tiene métodos.`,
      tip: 'Los tipos primitivos (int, double, char, boolean) no tienen métodos. Para un texto usa String.valueOf(x); para comparar, ==.',
    }),
  ],
  [
    /^array required, but (\S+) found/,
    (m) => ({ message: `Usas [ ] con algo que no es un arreglo (es ${code(m[1])}).` }),
  ],
  [
    /^class, interface, enum, or record expected/,
    () => ({
      message: 'Hay código fuera de la clase.',
      tip: 'Todo va dentro de una clase. Revisa que no sobre una } antes de esta línea.',
    }),
  ],
  [
    /^<identifier> expected/,
    () => ({
      message: 'Se esperaba un nombre aquí.',
      tip: 'Las instrucciones van dentro de un método, no sueltas en la clase.',
    }),
  ],
  [/^break outside switch or loop/, () => ({ message: 'break solo se usa dentro de un ciclo o un switch.' })],
  [/^continue outside of loop/, () => ({ message: 'continue solo se usa dentro de un ciclo.' })],
  [/^duplicate class: (\S+)/, (m) => ({ message: `La clase ${code(m[1])} está declarada dos veces.` })],
  [
    /^method does not override or implement a method from a supertype/,
    () => ({
      message: '@Override marca un método que no existe en la clase padre ni en la interfaz.',
      tip: 'Revisa el nombre, los parámetros y que la clase herede (extends) o implemente (implements).',
    }),
  ],
  [
    /attempting to assign weaker access privileges/,
    () => ({
      message: 'Al sobrescribir un método no puedes hacerlo menos visible.',
      tip: 'Si el original es public, el tuyo también debe serlo.',
    }),
  ],
  [
    /^method (\w+)\(.*\) is already defined in (?:class|interface|enum|record) (\w+)/,
    (m) => ({ message: `${code(m[2])} ya tiene un método ${code(m[1])} con esos mismos parámetros.` }),
  ],
  [
    /^illegal character: '(.+?)'/,
    () => ({
      message: 'Hay un carácter que Java no reconoce.',
      tip: 'Suele pasar al copiar comillas curvas (“ ”) o espacios raros. Reescríbelo a mano.',
    }),
  ],
  [
    /^integer number too large/,
    () => ({
      message: 'El número es demasiado grande para un int.',
      tip: 'Para un long agrega L al final: 3000000000L.',
    }),
  ],
  [/^orphaned (case|default)/, (m) => ({ message: `Hay un ${m[1]} fuera de un switch.` })],
  [
    /does not cover all possible input values/,
    () => ({ message: 'El switch no cubre todos los casos.', tip: 'Agrega un default.' }),
  ],
  [
    /^local variables referenced from (?:a lambda expression|an inner class) must be final or effectively final/,
    () => ({
      message: 'Una lambda solo puede usar variables que no cambian después.',
      tip: 'Copia el valor a una variable nueva que no modifiques, o usa un atributo.',
    }),
  ],
  [/^modifier (\w+) not allowed here/, (m) => ({ message: `${code(m[1])} no se puede usar aquí.` })],
];

/**
 * The message as javac prints it on a computer: this build names classes of java.lang in full
 * ("java.lang.String cannot be converted to int"), where the usual javac says "String".
 */
export const simplifyJavac = (raw: string) => raw.trim().replace(/\bjava\.lang\.(?=[A-Z])/g, '');

export function explainJavac(raw: string): Explained {
  const text = simplifyJavac(raw);
  for (const [re, fn] of RULES) {
    const m = text.match(re);
    if (m) return fn(m);
  }
  return { message: text.split('\n')[0] };
}

export interface JavacDiagnostic {
  severity: string;
  line: number;
  col: number;
  message: string;
}

export function toDiagnostics(list: JavacDiagnostic[]): Diagnostic[] {
  return list
    .filter((d) => d.line > 0 && (d.severity === 'error' || d.severity === 'warning'))
    .map((d) => {
      const { message, tip } = explainJavac(d.message);
      return {
        line: d.line,
        col: Math.max(1, d.col),
        severity: d.severity === 'warning' ? 'warning' : 'error',
        raw: simplifyJavac(d.message),
        message,
        tip,
        notes: [],
      };
    });
}

/** A program with no class, or no main to start from. */
export function explainMissing(kind: string): Diagnostic {
  const noClass = kind === 'no-class';
  return {
    line: 1,
    col: 1,
    severity: 'error',
    raw: noClass ? 'no class' : 'no main method',
    message: noClass ? 'Falta la clase.' : 'No encontré el método main.',
    tip: noClass
      ? 'En Java todo el código va dentro de una clase: public class Main { ... }, y el programa parte en su main.'
      : 'El programa parte en public static void main(String[] args), dentro de la clase. Revisa que esté escrito así.',
    notes: [],
  };
}

/** When javac itself fails: the one known case is an integer division by a literal 0. */
export function explainCrash(message: string): Diagnostic {
  const zero = /divide by zero|divide result unrepresentable/i.test(message);
  return {
    line: 1,
    col: 1,
    severity: 'error',
    raw: message,
    message: zero
      ? 'Este compilador no acepta una división entera por un 0 escrito directamente (por ejemplo 10 / 0).'
      : 'El compilador falló con este programa.',
    tip: zero
      ? 'En Java real compila y lanza ArithmeticException al ejecutarse. Para probarlo aquí, guarda el 0 en una variable: int divisor = 0; 10 / divisor.'
      : 'Prueba de nuevo. Si se repite, simplifica la parte que cambiaste al final.',
    notes: [],
  };
}

export interface JavaException {
  cls: string;
  message: string;
  frames: { cls: string; method: string; line: number }[];
  cause: string | null;
}

const short = (cls: string) => cls.replace(/^.*[.$]/, '');

/** Explains an exception nobody caught. */
export function explainException(e: JavaException): { title: string; detail: string } {
  const msg = e.message?.trim() ?? '';
  const index = /Index (-?\d+) out of bounds for length (\d+)/.exec(msg);
  switch (e.cls) {
    case 'java.lang.ArithmeticException':
      return {
        title: 'División por cero',
        detail: 'Se dividió un entero por 0 (con / o con %). Revisa el divisor antes de dividir.',
      };
    case 'java.lang.ArrayIndexOutOfBoundsException':
      return {
        title: 'Índice fuera del arreglo',
        detail: index
          ? `Usaste la posición ${index[1]} en un arreglo de largo ${index[2]}: las posiciones válidas van de 0 a ${Number(index[2]) - 1}.`
          : 'Usaste una posición que el arreglo no tiene: las válidas van de 0 a largo - 1.',
      };
    case 'java.lang.StringIndexOutOfBoundsException':
      return {
        title: 'Posición fuera del texto',
        detail: 'charAt o substring recibieron una posición que el texto no tiene: van de 0 a length() - 1.',
      };
    case 'java.lang.IndexOutOfBoundsException':
      return {
        title: 'Posición fuera de la lista',
        detail: index
          ? `Pediste la posición ${index[1]} de una lista con ${index[2]} elementos: las válidas van de 0 a ${Number(index[2]) - 1}.`
          : 'Pediste una posición que la lista no tiene: van de 0 a size() - 1.',
      };
    case 'java.lang.NullPointerException':
      return {
        title: 'Usaste un objeto que es null',
        detail:
          'Una variable que debía apuntar a un objeto vale null: no se le asignó un new, o un método devolvió null.',
      };
    case 'java.lang.NumberFormatException':
      return {
        title: 'El texto no es un número',
        detail: `parseInt o parseDouble recibió un texto que no es un número${msg ? ` (${msg.replace(/^For input string: /, '')})` : ''}. Revisa la entrada, o atrapa NumberFormatException.`,
      };
    case 'java.util.InputMismatchException':
      return {
        title: 'El dato no es del tipo esperado',
        detail:
          'Scanner esperaba un número (nextInt, nextDouble...) y encontró otra cosa. Revisa el orden en que lees los datos.',
      };
    case 'java.util.NoSuchElementException':
      return {
        title: 'Se acabaron los datos de entrada',
        detail:
          'El programa pidió más datos de los que había. Revisa cuántas veces lees, o la entrada que le diste.',
      };
    case 'java.lang.ClassCastException':
      return {
        title: 'Conversión de tipo inválida',
        detail: 'Se intentó tratar un objeto como si fuera de una clase que no es.',
      };
    case 'java.util.ConcurrentModificationException':
      return {
        title: 'La colección cambió mientras la recorrías',
        detail:
          'Agregaste o quitaste elementos dentro de un for-each sobre esa misma colección. Usa un Iterator con remove(), o recórrela con índices.',
      };
    case 'java.lang.UnsupportedOperationException':
      return {
        title: 'Operación no permitida',
        detail:
          'Por ejemplo, agregar o quitar en una lista creada con List.of(...), que no se puede modificar.',
      };
    case 'java.lang.StackOverflowError':
      return {
        title: 'Se acabó la pila',
        detail:
          'Demasiadas llamadas anidadas. Lo más común es un método recursivo sin caso base, o que nunca llega a él.',
      };
    case 'java.lang.OutOfMemoryError':
      return {
        title: 'Se acabó la memoria',
        detail: 'El programa creó demasiados objetos o un arreglo enorme.',
      };
    case 'java.lang.NegativeArraySizeException':
      return {
        title: 'Tamaño de arreglo negativo',
        detail: 'Se intentó crear un arreglo con un largo menor que 0.',
      };
    case 'java.io.FileNotFoundException':
      return {
        title: 'No se encontró el archivo',
        detail: msg
          ? `No existe ${msg.replace(/ \(.*\)$/, '')}.`
          : 'El archivo que intentas abrir no existe.',
      };
    case 'java.io.IOException':
    case 'java.io.UncheckedIOException':
      return { title: 'Error de entrada o salida', detail: msg || 'Falló una lectura o escritura.' };
    case 'java.lang.IllegalArgumentException':
      return { title: 'Argumento inválido', detail: msg || 'Un método recibió un valor que no acepta.' };
    case 'java.lang.IllegalStateException':
      return {
        title: 'Estado inválido',
        detail: msg || 'Se llamó a un método en un momento en que no corresponde.',
      };
    default:
      return {
        title: `Excepción ${short(e.cls)}`,
        detail: msg
          ? `${msg}. Nadie la atrapó con try/catch, así que el programa se detuvo.`
          : 'El programa la lanzó y nadie la atrapó con try/catch, así que se detuvo.',
      };
  }
}

/** Classes of the engine and of Java itself, as opposed to the student's. */
const LIBRARY = /^(?:java|javax|jdk|sun|org\.teavm)\.|^(?:.*\.)?Bitbloom(?:Inicio|Entrada|Scanner)\b/;

export const isStudentClass = (cls: string) => !LIBRARY.test(cls);

/** The first line of the student's code in a stack, innermost first. */
export function studentLine(frames: { cls: string; line: number }[]): number | undefined {
  const f = frames.find((x) => isStudentClass(x.cls) && x.line > 0);
  return f?.line;
}

/** The exception as Java prints it, for "Mensaje original". */
export function javaTrace(
  cls: string,
  message: string,
  frames: JavaException['frames'],
  fileName: string,
  cause?: string | null,
): string {
  const head = `Exception in thread "main" ${cls}${message ? `: ${message}` : ''}`;
  const lines = frames
    // The engine's own frames (org.teavm, our helpers) would not appear in Java.
    .filter((f) => !/^org\.teavm\./.test(f.cls) && !/^(?:.*\.)?Bitbloom/.test(f.cls))
    .map((f) => {
      const where = isStudentClass(f.cls) && f.line > 0 ? `${fileName}:${f.line}` : 'Unknown Source';
      return `\tat ${f.cls}.${f.method}(${where})`;
    });
  return [head, ...lines, ...(cause ? [`Caused by: ${cause}`] : [])].join('\n');
}

/** A WebAssembly trap: the engine stops instead of throwing, so it cannot be caught. */
export function explainJavaTrap(
  message: string,
  frames: { cls: string; method: string }[],
): { title: string; detail: string; cls: string } {
  const user = frames.find((f) => isStudentClass(f.cls));
  const where = user ? ` (en el método ${user.method} de ${short(user.cls)})` : '';
  if (/null pointer|null reference|dereferenc/i.test(message))
    return {
      cls: 'java.lang.NullPointerException',
      title: 'Usaste un objeto que es null',
      detail: `Una variable que debía apuntar a un objeto vale null${where}: no se le asignó un new, o un método devolvió null.`,
    };
  if (/out of bounds/i.test(message))
    return {
      cls: 'java.lang.ArrayIndexOutOfBoundsException',
      title: 'Índice fuera del arreglo',
      detail: `Usaste una posición que el arreglo no tiene${where}: las válidas van de 0 a largo - 1.`,
    };
  if (/call stack|too much recursion/i.test(message))
    return {
      cls: 'java.lang.StackOverflowError',
      title: 'Se acabó la pila',
      detail: `Demasiadas llamadas anidadas${where}. Lo más común es un método recursivo sin caso base, o que nunca llega a él.`,
    };
  if (/array is too large|negative|invalid array/i.test(message))
    return {
      cls: 'java.lang.NegativeArraySizeException',
      title: 'Tamaño de arreglo inválido',
      detail: `Se intentó crear un arreglo con un largo negativo o enorme${where}.`,
    };
  if (/illegal cast|cast failure/i.test(message))
    return {
      cls: 'java.lang.ClassCastException',
      title: 'Conversión de tipo inválida',
      detail: `Se trató un objeto como si fuera de una clase que no es${where}.`,
    };
  if (/divide by zero/i.test(message))
    return {
      cls: 'java.lang.ArithmeticException',
      title: 'División por cero',
      detail: `Se dividió un entero por 0${where}.`,
    };
  return {
    cls: 'Error',
    title: 'El programa se detuvo con un error',
    detail: `Ocurrió un error mientras se ejecutaba${where}.`,
  };
}
