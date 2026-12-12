// Explains Python errors in Spanish, in the words a first-year student needs.

export interface PyError {
  type: string;
  message: string;
  line: number | null;
  col: number | null;
  text: string;
  trace: string;
}

interface Explained {
  title: string;
  detail: string;
  tip?: string;
}

const q = (s: string) => `\`${s}\``;

const TITLES: Record<string, string> = {
  SyntaxError: 'Error de sintaxis',
  IndentationError: 'Error de indentación',
  TabError: 'Mezcla de tabs y espacios',
  NameError: 'Nombre no definido',
  TypeError: 'Tipos incompatibles',
  ValueError: 'Valor inválido',
  ZeroDivisionError: 'División por cero',
  IndexError: 'Índice fuera de rango',
  KeyError: 'Clave inexistente',
  AttributeError: 'Método o atributo inexistente',
  RecursionError: 'Demasiada recursión',
  UnboundLocalError: 'Variable local sin valor',
  EOFError: 'Faltan datos de entrada',
  ModuleNotFoundError: 'Módulo no encontrado',
  ImportError: 'Error al importar',
  FileNotFoundError: 'Archivo no encontrado',
  OverflowError: 'Número demasiado grande',
  KeyboardInterrupt: 'Programa interrumpido',
  AssertionError: 'Falló un assert',
};

type Rule = [RegExp, (m: RegExpMatchArray) => { detail: string; tip?: string }];

const RULES: Rule[] = [
  // SyntaxError / IndentationError
  [
    /^Missing parentheses in call to 'print'/,
    () => ({
      detail: 'En Python 3, print es una función y necesita paréntesis.',
      tip: 'Escribe print("hola") en vez de print "hola".',
    }),
  ],
  [
    /^expected ':'/,
    () => ({
      detail: 'Falta un dos puntos (:) al final de la línea.',
      tip: 'Las líneas con if, elif, else, while, for y def terminan en :',
    }),
  ],
  [/^'(.)' was never closed/, (m) => ({ detail: `Abriste ${q(m[1])} y nunca lo cerraste.` })],
  [
    /^unmatched '(.)'/,
    (m) => ({ detail: `Hay un ${q(m[1])} de cierre que no tiene su pareja de apertura.` }),
  ],
  [
    /^closing parenthesis '(.)' does not match opening parenthesis '(.)'/,
    (m) => ({
      detail: `Cerraste con ${q(m[1])} algo que se abrió con ${q(m[2])}.`,
    }),
  ],
  [
    /^unterminated (?:triple-quoted )?string literal/,
    () => ({
      detail: 'Un texto no tiene su comilla de cierre.',
      tip: 'Cada texto empieza y termina con el mismo tipo de comilla.',
    }),
  ],
  [
    /^invalid character '(.)' \(U\+(\w+)\)/,
    (m) => ({
      detail: `El carácter ${q(m[1])} no es válido en el código.`,
      tip: /201[CD]|2018|2019/.test(m[2])
        ? 'Son comillas tipográficas, de las que pone un procesador de texto. Cámbialas por comillas normales " o \'.'
        : 'Puede venir de copiar y pegar desde un documento.',
    }),
  ],
  [
    /^invalid syntax\. Perhaps you forgot a comma\?/,
    () => ({
      detail: 'Parece que falta una coma entre dos valores.',
    }),
  ],
  [
    /^invalid syntax\. Maybe you meant '==' or ':=' instead of '='\?/,
    () => ({
      detail: 'Usaste = (asignar) donde va una comparación.',
      tip: 'Para comparar se usa ==.',
    }),
  ],
  [
    /^cannot assign to (literal|expression|function call)/,
    () => ({
      detail: 'A la izquierda del = debe ir el nombre de una variable.',
      tip: 'Si querías comparar, usa ==.',
    }),
  ],
  [
    /^invalid decimal literal/,
    () => ({
      detail: 'Hay un número pegado a letras.',
      tip: 'Los nombres de variables no pueden empezar con un número.',
    }),
  ],
  [
    /^expected an indented block after '(\w+)' statement on line (\d+)/,
    (m) => ({
      detail: `Después del ${q(m[1])} de la línea ${m[2]} las instrucciones deben ir con sangría (4 espacios).`,
    }),
  ],
  [
    /^expected an indented block after function definition on line (\d+)/,
    (m) => ({
      detail: `El cuerpo de la función de la línea ${m[1]} debe ir con sangría.`,
    }),
  ],
  [/^expected an indented block/, () => ({ detail: 'Falta la sangría en el bloque que sigue.' })],
  [
    /^unexpected indent/,
    () => ({
      detail: 'Esta línea tiene sangría donde no corresponde.',
      tip: 'Quita los espacios del inicio o revisa que esté dentro de un bloque.',
    }),
  ],
  [
    /^unindent does not match any outer indentation level/,
    () => ({
      detail: 'La sangría de esta línea no coincide con ningún bloque anterior.',
      tip: 'Usa siempre 4 espacios por nivel.',
    }),
  ],
  [/^inconsistent use of tabs and spaces/, () => ({ detail: 'Se mezclan tabs y espacios en la sangría.' })],
  [/^'return' outside function/, () => ({ detail: 'return solo puede ir dentro de una función.' })],
  [/^'break' outside loop/, () => ({ detail: 'break solo puede ir dentro de un ciclo.' })],
  [/^'continue' not properly in loop/, () => ({ detail: 'continue solo puede ir dentro de un ciclo.' })],
  [
    /^invalid syntax/,
    () => ({
      detail: 'Python no entiende esta línea.',
      tip: 'Revisa paréntesis, comillas, dos puntos y operadores. A veces el error está en la línea anterior.',
    }),
  ],
  // NameError / UnboundLocalError
  [
    /^name '(\w+)' is not defined\. Did you mean: '(\w+)'\?/,
    (m) => ({
      detail: `${q(m[1])} no existe. ¿Quisiste escribir ${q(m[2])}?`,
    }),
  ],
  [
    /^name '(\w+)' is not defined/,
    (m) => ({
      detail: `${q(m[1])} no está definido.`,
      tip: 'Revisa que le hayas dado un valor antes de usarlo y que esté bien escrito. Si es un texto, va entre comillas.',
    }),
  ],
  [
    /^cannot access local variable '(\w+)' where it is not associated with a value/,
    (m) => ({
      detail: `Dentro de la función usas ${q(m[1])} antes de darle un valor.`,
      tip: 'Si le asignas un valor dentro de la función, Python la considera local en toda la función.',
    }),
  ],
  // TypeError
  [
    /^can only concatenate str \(not "(\w+)"\) to str/,
    (m) => ({
      detail: `Intentas unir un texto con un ${m[1]} usando +.`,
      tip: 'Convierte el número con str(), usa comas en print o un f-string: f"Total: {x}".',
    }),
  ],
  [
    /^unsupported operand type\(s\) for (.+): '(\w+)' and '(\w+)'/,
    (m) => ({
      detail: `No se puede usar ${q(m[1])} entre ${m[2]} y ${m[3]}.`,
      tip:
        m[2] === 'str' || m[3] === 'str' ? '¿Olvidaste convertir lo leído con int() o float()?' : undefined,
    }),
  ],
  [
    /^'(.+)' not supported between instances of '(\w+)' and '(\w+)'/,
    (m) => ({
      detail: `No se puede comparar con ${q(m[1])} un ${m[2]} con un ${m[3]}.`,
      tip: 'input() siempre devuelve texto. Conviértelo con int() antes de comparar con números.',
    }),
  ],
  [
    /^'(\w+)' object does not support item assignment/,
    (m) => ({
      detail: `Un ${m[1]} no se puede modificar por posición.`,
      tip:
        m[1] === 'str'
          ? 'Los textos son inmutables: arma uno nuevo.'
          : m[1] === 'tuple'
            ? 'Las tuplas son inmutables.'
            : undefined,
    }),
  ],
  [
    /^'(\w+)' object is not subscriptable/,
    (m) => ({ detail: `Usas [ ] sobre un ${m[1]}, que no tiene posiciones.` }),
  ],
  [
    /^'(\w+)' object is not iterable/,
    (m) => ({
      detail: `No se puede recorrer un ${m[1]} con for.`,
      tip: m[1] === 'int' ? 'Para repetir n veces usa range(n).' : undefined,
    }),
  ],
  [
    /^'(\w+)' object is not callable/,
    (m) => ({
      detail: `Usas ( ) sobre un ${m[1]}, que no es una función.`,
      tip: '¿Le pusiste a una variable el nombre de una función, como sum o max?',
    }),
  ],
  [
    /^'(\w+)' object cannot be interpreted as an integer/,
    (m) => ({
      detail: `Se esperaba un entero y llegó un ${m[1]}.`,
      tip: 'range() solo acepta enteros: convierte con int().',
    }),
  ],
  [
    /^(\w+)\(\) missing (\d+) required positional arguments?: (.+)/,
    (m) => ({
      detail: `A ${q(m[1])} le faltan ${m[2]} argumento(s): ${m[3]}.`,
    }),
  ],
  [
    /^(\w+)\(\) takes (\d+) positional arguments? but (\d+) (?:were|was) given/,
    (m) => ({
      detail: `${q(m[1])} recibe ${m[2]} argumento(s) y le pasaste ${m[3]}.`,
    }),
  ],
  [/^object of type '(\w+)' has no len\(\)/, (m) => ({ detail: `Un ${m[1]} no tiene largo.` })],
  [
    /^(?:list|tuple|string) indices must be integers or slices, not (\w+)/,
    (m) => ({
      detail: `Los índices deben ser enteros, no ${m[1]}.`,
      tip: m[1] === 'float' ? 'Usa // para dividir y obtener un entero.' : undefined,
    }),
  ],
  [
    /^can't multiply sequence by non-int of type '(\w+)'/,
    (m) => ({
      detail: `Multiplicas un texto o lista por un ${m[1]}.`,
      tip: '¿Olvidaste convertir con int() o float()?',
    }),
  ],
  [
    /^'NoneType' object/,
    () => ({
      detail: 'Estás usando un valor None.',
      tip: 'Pasa cuando una función no tiene return, o cuando guardas el resultado de lista.sort() (que devuelve None).',
    }),
  ],
  // ValueError
  [
    /^invalid literal for int\(\) with base 10: (.+)/,
    (m) => ({
      detail: `int() no puede convertir ${m[1]} en un número entero.`,
      tip: 'Si el dato tiene decimales usa float(). Revisa también los espacios o letras.',
    }),
  ],
  [
    /^could not convert string to float: (.+)/,
    (m) => ({ detail: `float() no puede convertir ${m[1]} en número.` }),
  ],
  [/^list\.remove\(x\): x not in list/, () => ({ detail: 'remove() no encontró ese valor en la lista.' })],
  [
    /^(.+) is not in list/,
    (m) => ({ detail: `${m[1]} no está en la lista.`, tip: 'Revisa con in antes de usar index().' }),
  ],
  [
    /^substring not found/,
    () => ({ detail: 'index() no encontró ese texto.', tip: 'find() devuelve -1 en vez de fallar.' }),
  ],
  [
    /^too many values to unpack \(expected (\d+)/,
    (m) => ({ detail: `Hay más valores que variables (se esperaban ${m[1]}).` }),
  ],
  [
    /^not enough values to unpack \(expected (\d+), got (\d+)\)/,
    (m) => ({
      detail: `Hay ${m[1]} variables pero solo ${m[2]} valores.`,
    }),
  ],
  [
    /^math domain error/,
    () => ({
      detail: 'La operación matemática no está definida para ese valor (por ejemplo, raíz de un negativo).',
    }),
  ],
  // Others
  [
    /division by zero|modulo by zero/,
    () => ({ detail: 'Se dividió por cero.', tip: 'Revisa el divisor con un if antes de dividir.' }),
  ],
  [
    /^(list|string|tuple) index out of range/,
    (m) => ({
      detail: `Usas una posición que no existe en el ${m[1] === 'list' ? 'la lista' : m[1] === 'string' ? 'el texto' : 'la tupla'}.`,
      tip: 'Las posiciones van de 0 a len() - 1.',
    }),
  ],
  [/^pop from empty list/, () => ({ detail: 'pop() sobre una lista vacía.' })],
  [
    /^'(\w+)' object has no attribute '(\w+)'/,
    (m) => ({
      detail: `Un ${m[1]} no tiene ${q(m[2])}.`,
      tip:
        m[1] === 'list' && m[2] === 'push'
          ? 'Para agregar a una lista se usa append().'
          : m[1] === 'str' && m[2] === 'append'
            ? 'Los textos no tienen append: usa + para unirlos.'
            : undefined,
    }),
  ],
  [
    /^maximum recursion depth exceeded/,
    () => ({
      detail: 'La función se llamó a sí misma demasiadas veces.',
      tip: 'Revisa el caso base y que cada llamada se acerque a él.',
    }),
  ],
  [
    /^EOF when reading a line/,
    () => ({
      detail: 'El programa pidió un dato con input() pero ya no quedaban datos de entrada.',
      tip: 'Escribe los datos en la caja de entrada, uno por línea, o revisa si estás leyendo más veces de las necesarias.',
    }),
  ],
  [/^No module named '(\w+)'/, (m) => ({ detail: `No existe el módulo ${q(m[1])} aquí.` })],
  [/No such file or directory: '(.+)'/, (m) => ({ detail: `No existe el archivo ${q(m[1])}.` })],
];

export function explainPython(e: PyError): Explained {
  const title = TITLES[e.type] ?? e.type;
  for (const [re, fn] of RULES) {
    const m = e.message.match(re);
    if (m) return { title, ...fn(m) };
  }
  return { title, detail: e.message || title };
}
