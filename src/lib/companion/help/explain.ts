// Puts the difference between two outputs into words, the way a teaching assistant would: what
// is already right, what changes, and a question that points to where to look. It never says
// what to write. Everything comes from comparing text, so it works offline.
import type { RuntimeId } from '$lib/content/types';
import { normalize, sameOutput } from '$lib/runtimes/judge-core.js';

export type Clue =
  // Only the shape of the output changes.
  | 'empty'
  | 'spaces'
  | 'blank-line'
  | 'breaks'
  | 'letters'
  | 'punctuation'
  | 'decimals'
  | 'label'
  // Lines that are missing, left over or in another place.
  | 'missing'
  | 'extra'
  | 'order'
  | 'reversed'
  // One line has another value.
  | 'cut'
  | 'longer'
  | 'off-by-one'
  | 'sign'
  | 'truncated'
  | 'rounding'
  | 'zero'
  | 'garbage'
  | 'nan'
  | 'branch'
  | 'number'
  | 'text'
  // The program printed the wrong thing.
  | 'list-printed'
  | 'object-printed'
  | 'none-printed';

/** Clues about the shape of the output: the logic of the program may be fine. */
const SHAPE = new Set<Clue>([
  'empty',
  'spaces',
  'blank-line',
  'breaks',
  'letters',
  'punctuation',
  'decimals',
  'label',
  'list-printed',
  'object-printed',
  'none-printed',
]);

export interface Reading {
  clue: Clue;
  /** What is already right, or nothing. */
  good: string;
  /** What changes. */
  what: string;
  /** A question that points to where to look. */
  look: string;
  /** The first two lines that differ, to show one above the other. */
  pair?: { line: number; expected: string; actual: string };
  /** The difference comes from the logic, so the detail of the statement may be what is missing. */
  logic: boolean;
}

/** What the reference solution uses, so the questions only mention things the exercise needs. */
export interface Scope {
  code: RuntimeId;
  loops: boolean;
  decisions: boolean;
  /** The texts the program may print, without the values that go inside. */
  texts: string[];
}

const LITERAL = /"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'/g;

export function scopeOf(code: RuntimeId, solution: string): Scope {
  const texts = new Set<string>();
  for (const m of solution.matchAll(LITERAL)) {
    // "Nota %.1f: Aprobado\n" and f"Nota {n}: Aprobado" both leave "Nota" and ": Aprobado".
    for (const piece of (m[1] ?? m[2] ?? '').split(/%[-+0-9.]*l?[a-z]|\{[^{}]*\}|\\./)) {
      const text = squash(piece.replace(/^[\s:.,]+|[\s:]+$/g, ''));
      if (/\p{L}{2}/u.test(text)) texts.add(text);
    }
  }
  const bare = solution.replace(LITERAL, '""');
  return {
    code,
    loops: /\b(?:for|while)\b/.test(bare),
    decisions: /\b(?:if|switch|match)\b|\?/.test(bare),
    texts: [...texts],
  };
}

// ---------- text helpers ----------

const linesOf = (s: string) => (normalize(s).trim() ? normalize(s).split('\n') : []);
const squash = (s: string) => s.trim().replace(/\s+/g, ' ');
const plainLetters = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
const noPunctuation = (s: string) => squash(s.replace(/[^\p{L}\p{N}\s.+-]|\.(?!\d)|[+-](?!\d)/gu, ' '));
const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const equal = (a: readonly string[], b: readonly string[]) =>
  a.length === b.length && a.every((x, i) => x === b[i]);
const sorted = (list: readonly string[]) => [...list].sort();

const TOKEN = /[+-]?\d+(?:\.\d+)?|[\p{L}_][\p{L}\p{N}_]*|\S/gu;
const tokensOf = (s: string): string[] => s.match(TOKEN) ?? [];
const isNumber = (t: string) => /^[+-]?\d+(?:\.\d+)?$/.test(t);
const isWord = (t: string) => /^[\p{L}_]/u.test(t);
const decimals = (t: string) => t.split('.')[1]?.length ?? 0;

/** What is in `a` and not in `b`, counting repeats. */
function minus(a: readonly string[], b: readonly string[]): string[] {
  const rest = [...b];
  return a.filter((x) => {
    const i = rest.indexOf(x);
    if (i >= 0) rest.splice(i, 1);
    return i < 0;
  });
}

const quote = (s: string) => `«${s.length > 60 ? `${s.slice(0, 57)}…` : s}»`;

/** The lines before the first difference, or all the others when only one changes. */
function goodPart(e: string[], a: string[], at: number): string {
  if (e.length === a.length) {
    const wrong = e.filter((line, i) => line !== a[i]).length;
    const right = e.length - wrong;
    if (wrong === 1 && right > 0)
      return right === 1 ? 'La otra línea está bien.' : `Las otras ${right} líneas están bien.`;
  }
  if (at === 0) return '';
  return at === 1 ? 'La primera línea está bien.' : `Las primeras ${at} líneas están bien.`;
}

type Detail = Pick<Reading, 'clue' | 'what' | 'look'>;

// ---------- one line ----------

function readNumbers(x: string, y: string, scope: Scope): Detail {
  const [nx, ny] = [Number(x), Number(y)];
  const [dx, dy] = [decimals(x), decimals(y)];
  if (nx === ny) {
    return dx === dy
      ? {
          clue: 'decimals',
          what: `El valor es el mismo, pero se espera escrito como ${x} y sale ${y}.`,
          look: '¿Cómo pide el enunciado que se muestre?',
        }
      : {
          clue: 'decimals',
          what: `El valor está bien, pero se espera con ${count(dx, 'decimal', 'decimales')} y sale con ${dy}.`,
          look: '¿Cuántos decimales pide el enunciado?',
        };
  }
  if (dx > 0 && ny === Math.trunc(nx))
    return {
      clue: 'truncated',
      what: `Se perdieron los decimales: se espera ${x} y sale ${y}.`,
      look:
        scope.code === 'python'
          ? '¿En algún paso se redondea o se descarta la parte decimal?'
          : '¿Hay una división entre dos enteros? Esa división descarta los decimales.',
    };
  if (nx === -ny)
    return {
      clue: 'sign',
      what: `El número es el mismo con el signo cambiado: se espera ${x} y sale ${y}.`,
      look: '¿En qué orden va la resta?',
    };
  if (dx > 0 && Math.abs(nx - ny) <= 1.01 * 10 ** -Math.max(1, dx))
    return {
      clue: 'rounding',
      what: `Cambia solo el último decimal: se espera ${x} y sale ${y}.`,
      look: '¿Se redondea o se corta un valor antes del final? Conviene guardar el valor completo y redondear solo al mostrarlo.',
    };
  if (Number.isInteger(nx) && Number.isInteger(ny) && Math.abs(nx - ny) === 1)
    return {
      clue: 'off-by-one',
      what: `Se espera ${x} y sale ${y}: ${ny < nx ? 'uno menos' : 'uno más'}.`,
      look: scope.loops
        ? '¿Dónde parte y dónde termina el ciclo? Revisa si cuenta el primer y el último valor.'
        : '¿Alguna cuenta parte en 0 y debía partir en 1, o al revés?',
    };
  if (ny === 0)
    return {
      clue: 'zero',
      what: `Se espera ${x} y sale ${y}.`,
      look: scope.loops
        ? '¿La variable del resultado cambia en alguna vuelta, o vuelve a partir de cero en cada una?'
        : '¿La variable del resultado llega a cambiar antes de mostrarla?',
    };
  if (scope.code === 'c' && Math.abs(ny) >= 1e6 && Math.abs(nx) < 1e6)
    return {
      clue: 'garbage',
      what: `Se espera ${x} y sale ${y}, un número que no viene de los datos.`,
      look: '¿Alguna variable se usa antes de darle un valor?',
    };
  return {
    clue: 'number',
    what: `Se espera ${x} y sale ${y}.`,
    look: 'Haz ese caso a mano. ¿En qué paso tu programa hace algo distinto?',
  };
}

/** The program printed something that is not what the statement asks for, in a way each language has. */
function readWrongThing(e: string, a: string, scope: Scope): Detail | null {
  const te = tokensOf(e);
  const ta = tokensOf(a);

  if (scope.code === 'java' && /[\w$]@[0-9a-f]{3,}/.test(a) && !e.includes('@'))
    return {
      clue: 'object-printed',
      what: 'Tu programa muestra la dirección de un objeto en vez de sus datos.',
      look: '¿Qué dato del objeto pide el enunciado? ¿Su clase dice cómo se escribe como texto?',
    };
  if (scope.code === 'java' && ta.includes('null') && !te.includes('null'))
    return {
      clue: 'none-printed',
      what: 'Aparece «null»: ese dato todavía no tiene un valor.',
      look: '¿El atributo recibe su valor antes de mostrarlo?',
    };
  if (scope.code === 'python' && ta.includes('None') && !te.includes('None'))
    return {
      clue: 'none-printed',
      what: 'Aparece «None»: así se ve una función que no devolvió nada.',
      look: '¿La función entrega su resultado con return en todos los casos?',
    };
  if (scope.code === 'python' && /[[(]/.test(a) && !/[[(]/.test(e))
    return {
      clue: 'list-printed',
      what: 'Tu programa muestra la lista completa, con sus paréntesis o corchetes.',
      look: '¿Cómo se muestran sus elementos uno por uno?',
    };
  const broken = ta.find((t) => /^(?:nan|inf|infinity)$/i.test(t));
  if (broken && !te.includes(broken))
    return {
      clue: 'nan',
      what: `Aparece «${broken}»: así se ve una división por cero.`,
      look: '¿Qué debería pasar cuando el divisor es 0?',
    };
  return null;
}

function readLine(e: string, a: string, scope: Scope): Detail {
  const wrongThing = readWrongThing(e, a, scope);
  if (wrongThing) return wrongThing;
  const te = tokensOf(e);
  const ta = tokensOf(a);

  // The other message of a decision: the program knows it, but this case called for another one.
  if (scope.decisions) {
    const chosen = scope.texts.filter((t) => a.includes(t) && !e.includes(t));
    const wanted = scope.texts.filter((t) => e.includes(t) && !a.includes(t));
    const knows = chosen.length > 0 && (wanted.length > 0 || te.length !== ta.length);
    if (knows)
      return {
        clue: 'branch',
        what: `Se espera ${quote(squash(e))} y tu programa muestra ${quote(squash(a))}.`,
        look: '¿Qué condición lleva a ese mensaje? Revisa qué hace justo en el límite.',
      };
  }

  if (te.length === ta.length) {
    const pairs = te.flatMap((t, i) => (t === ta[i] ? [] : [[t, ta[i]] as const]));
    const numeric = pairs.every(([x, y]) => isNumber(x) && isNumber(y));
    if (pairs.length > 1) {
      const from = te.findIndex((t, i) => t !== ta[i]);
      const to = te.findLastIndex((t, i) => t !== ta[i]) + 1;
      const [xs, ys] = [te.slice(from, to), ta.slice(from, to)];
      if (equal(sorted(xs), sorted(ys)))
        return equal(xs, [...ys].reverse()) && xs.length > 2
          ? {
              clue: 'reversed',
              what: 'Están todos los valores, pero al revés.',
              look: '¿Desde qué lado se recorren los datos?',
            }
          : {
              clue: 'order',
              what: 'Están todos los valores, pero en otro orden.',
              look: '¿Qué dice el enunciado sobre el orden?',
            };
    }
    if (numeric && pairs.length) {
      const detail = readNumbers(pairs[0][0], pairs[0][1], scope);
      return pairs.length === 1
        ? detail
        : {
            ...detail,
            what: `En esa línea cambian ${pairs.length} números. En el primero: ${lower(detail.what)}`,
          };
    }
    const word = pairs.find(([x, y]) => isWord(x) && isWord(y));
    if (word)
      return {
        clue: 'label',
        what: `Se espera ${quote(word[0])} y tu programa muestra ${quote(word[1])}.`,
        look: 'Compara el texto con el del enunciado, palabra por palabra.',
      };
  }

  const lack = minus(te, ta);
  const extra = minus(ta, te);
  if (!extra.length && lack.length) {
    const end = equal(te.slice(0, ta.length), ta);
    return {
      clue: 'cut',
      what: end
        ? `La línea se corta antes: falta ${quote(lack.join(' '))} al final.`
        : `En esa línea falta ${quote(lack.join(' '))}.`,
      look: scope.loops
        ? '¿El ciclo llega hasta el último valor, o termina una vuelta antes?'
        : '¿Qué más pide mostrar el enunciado en esa línea?',
    };
  }
  if (!lack.length && extra.length) {
    const end = equal(ta.slice(0, te.length), te);
    return {
      clue: 'longer',
      what: `En esa línea sobra ${quote(extra.join(' '))}${end ? ' al final' : ''}.`,
      look: scope.loops
        ? '¿El ciclo da una vuelta de más?'
        : '¿Hay algo que se muestra y el enunciado no pide?',
    };
  }
  return {
    clue: 'text',
    what: `Se espera ${quote(squash(e))} y tu programa muestra ${quote(squash(a))}.`,
    look: 'Haz ese caso a mano. ¿En qué paso tu programa hace algo distinto?',
  };
}

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

// ---------- the whole output ----------

/** Lines of `long` that are not in `short`, when `short` is `long` with some lines removed. */
function removed(long: string[], short: string[]): number[] | null {
  const out: number[] = [];
  let j = 0;
  for (let i = 0; i < long.length; i++) {
    if (j < short.length && long[i] === short[j]) j++;
    else out.push(i);
  }
  return j === short.length ? out : null;
}

function readSpaces(e: string, a: string): string {
  const lead = (s: string) => s.length - s.trimStart().length;
  if (lead(e) !== lead(a))
    return `Cambian los espacios del principio: se esperan ${lead(e)} y hay ${lead(a)}.`;
  let i = 0;
  while (i < e.length && e[i] === a[i]) i++;
  const missing = e[i] === ' ' && a[i] !== ' ';
  const before = e.slice(0, i).trim().split(/\s+/).pop() ?? '';
  const where = before ? ` después de ${quote(before)}` : '';
  return missing ? `Falta un espacio${where}.` : `Sobra un espacio${where}.`;
}

/** Explains why `actual` is not `expected`. Null when they are the same. */
export function explain(expected: string, actual: string, scope: Scope): Reading | null {
  const e = linesOf(expected);
  const a = linesOf(actual);
  if (equal(e, a)) return null;

  const at = e.findIndex((line, i) => line !== a[i]);
  const first = at < 0 ? e.length : at;
  const pairAt = (i: number) =>
    i < e.length && i < a.length ? { line: i + 1, expected: e[i], actual: a[i] } : undefined;
  const reading = (d: Detail, o: Partial<Reading> = {}): Reading => ({
    ...d,
    good: goodPart(e, a, first),
    pair: pairAt(first),
    logic: !SHAPE.has(d.clue),
    ...o,
  });

  if (!a.length)
    return reading(
      {
        clue: 'empty',
        what: 'Tu programa terminó sin mostrar nada.',
        look: scope.decisions
          ? '¿La instrucción que muestra el resultado quedó dentro de una condición que no se cumple?'
          : '¿Ya está la instrucción que muestra el resultado?',
      },
      { good: '', pair: undefined },
    );

  // The same text with other spaces, line breaks, capital letters or signs.
  if (equal(e.map(squash), a.map(squash)))
    return reading({
      clue: 'spaces',
      what: `Los valores están bien. ${readSpaces(e[first], a[first])}`,
      look: 'Los espacios también cuentan: compara esa línea letra por letra.',
    });
  const full = (list: string[]) => list.map(squash).filter(Boolean);
  if (equal(full(e), full(a)))
    return reading(
      {
        clue: 'blank-line',
        what:
          a.length > e.length
            ? 'Los valores están bien, pero sobra una línea en blanco.'
            : 'Los valores están bien, pero falta una línea en blanco.',
        look: '¿En qué momento se cambia de línea sin mostrar nada más?',
      },
      { pair: undefined },
    );
  if (squash(e.join(' ')) === squash(a.join(' ')))
    return reading(
      {
        clue: 'breaks',
        what: `Los valores están bien, pero se esperan en ${count(e.length, 'línea', 'líneas')} y salen en ${a.length}.`,
        look: '¿Después de qué dato hay que cambiar de línea?',
      },
      { good: '', pair: undefined },
    );
  const wrongThing = first < a.length ? readWrongThing(e[first] ?? '', a[first], scope) : null;
  if (!wrongThing && e.length === a.length) {
    const letters = (list: string[]) => list.map((l) => plainLetters(squash(l)));
    if (equal(letters(e), letters(a))) {
      const words = squash(e[first]).split(' ');
      const mine = squash(a[first]).split(' ');
      const w = words.findIndex((x, i) => x !== mine[i]);
      const onlyCase = words[w].toLowerCase() === mine[w].toLowerCase();
      return reading({
        clue: 'letters',
        what: `Los valores están bien, pero cambia ${onlyCase ? 'una mayúscula' : 'una tilde'}: se espera ${quote(words[w])} y sale ${quote(mine[w])}.`,
        look: 'Copia el texto tal como está en el enunciado.',
      });
    }
    const signs = (list: string[]) => list.map((l) => noPunctuation(plainLetters(l)));
    if (equal(signs(e), signs(a))) {
      const lack = minus(tokensOf(e[first]), tokensOf(a[first])).filter((t) => !isWord(t) && !isNumber(t));
      const extra = minus(tokensOf(a[first]), tokensOf(e[first])).filter((t) => !isWord(t) && !isNumber(t));
      return reading({
        clue: 'punctuation',
        what: `Los valores están bien, pero ${lack.length ? `falta ${quote(lack.join(' '))}` : `sobra ${quote(extra.join(' '))}`}.`,
        look: 'Compara los signos con los del enunciado.',
      });
    }
  }

  // Whole lines missing, left over or in another order.
  const missing = a.length < e.length ? removed(e, a) : null;
  if (missing) {
    const n = missing.length;
    const atEnd = missing[0] === a.length;
    return reading(
      {
        clue: 'missing',
        what: atEnd
          ? n === 1
            ? 'Falta la última línea.'
            : `Faltan las últimas ${n} líneas.`
          : n === 1
            ? `Falta la línea ${missing[0] + 1}: ${quote(e[missing[0]].trim())}.`
            : `Faltan ${n} líneas. La primera es la ${missing[0] + 1}: ${quote(e[missing[0]].trim())}.`,
        look:
          scope.loops && atEnd
            ? '¿El ciclo termina antes de tiempo, o falta algo que se muestra al terminar?'
            : '¿Qué pide mostrar el enunciado en esa parte?',
      },
      { good: missing[0] > 0 ? goodPart(e, [], missing[0]) : 'Lo que muestra está bien.', pair: undefined },
    );
  }
  const extra = a.length > e.length ? removed(a, e) : null;
  if (extra) {
    const n = extra.length;
    const atEnd = extra[0] === e.length;
    return reading(
      {
        clue: 'extra',
        what: atEnd
          ? n === 1
            ? `Después de lo que se espera sobra una línea: ${quote(a[extra[0]].trim())}.`
            : `Después de lo que se espera sobran ${n} líneas.`
          : n === 1
            ? `Sobra la línea ${extra[0] + 1}: ${quote(a[extra[0]].trim())}.`
            : `Sobran ${n} líneas. La primera es la ${extra[0] + 1}: ${quote(a[extra[0]].trim())}.`,
        look: scope.loops
          ? '¿El ciclo da vueltas de más, o quedó algún mensaje de prueba?'
          : '¿Quedó algún mensaje de prueba?',
      },
      { good: 'Lo que se espera está completo.', pair: undefined },
    );
  }
  if (e.length === a.length && equal(sorted(e), sorted(a))) {
    const back = e.length > 2 && equal(e, [...a].reverse());
    return reading({
      clue: back ? 'reversed' : 'order',
      what: back
        ? 'Están todas las líneas, pero al revés.'
        : `Están todas las líneas, pero en otro orden. ${first ? 'Después' : 'Primero'} va ${quote(e[first].trim())}.`,
      look: back ? '¿Desde qué lado se recorren los datos?' : '¿Qué dice el enunciado sobre el orden?',
    });
  }

  // Something in one line. With the line it happened in, and how many lines there should be.
  const d = readLine(e[first] ?? '', a[first] ?? '', scope);
  const place = e.length > 1 ? `En la línea ${first + 1}: ${lower(d.what)}` : d.what;
  const lines =
    e.length !== a.length
      ? ` Además se esperan ${count(e.length, 'línea', 'líneas')} y hay ${a.length}.`
      : '';
  return reading({ ...d, what: place + lines });
}

// ---------- a case solved by hand ----------

export interface CaseCheck {
  ok: boolean;
  /** Right, with a detail the program will need. */
  note: string;
  /** Not right yet: where to look again, without giving the answer away. */
  where: string;
}

const loose = (line: string) =>
  tokensOf(noPunctuation(plainLetters(line)))
    .map((t) => (isNumber(t) ? String(Number(t)) : t))
    .join(' ');

/** Checks the output a student wrote by hand for a case. The idea counts more than the format. */
export function checkCase(expected: string, typed: string): CaseCheck {
  if (sameOutput(typed, expected)) return { ok: true, note: '', where: '' };
  const e = linesOf(expected).filter((l) => l.trim());
  const t = linesOf(typed).filter((l) => l.trim());
  if (!t.length) return { ok: false, note: '', where: 'Escribe lo que crees que muestra el programa.' };

  const le = e.map(loose);
  const lt = t.map(loose);
  if (le.join(' ') === lt.join(' '))
    return {
      ok: true,
      note:
        e.length === t.length
          ? 'Un detalle para el programa: el texto tiene que salir igual, con sus mayúsculas, tildes, signos y decimales.'
          : `Un detalle para el programa: la salida va en ${count(e.length, 'línea', 'líneas')}.`,
      where: '',
    };
  // Only the values, without the text around them.
  const values = (list: string[]) => tokensOf(list.join(' ')).filter(isNumber);
  const onlyNumbers = tokensOf(lt.join(' ')).every(isNumber);
  if (onlyNumbers && values(lt).length && equal(values(le), values(lt)))
    return {
      ok: true,
      note: `El valor está bien. El programa también tiene que mostrar el texto: ${quote(squash(e.length === 1 ? e[0] : e[e.length - 1]))}.`,
      where: '',
    };

  const wrong = le.flatMap((line, i) => (lt[i] === line ? [] : [i + 1]));
  let where: string;
  if (t.length < e.length && wrong[0] === t.length + 1)
    where = `Vas bien, pero falta: el programa muestra ${e.length} líneas.`;
  else if (t.length !== e.length)
    where = `El programa muestra ${count(e.length, 'línea', 'líneas')} y escribiste ${t.length}.`;
  else if (e.length === 1) where = 'Todavía no.';
  else if (wrong.length === 1) {
    const rest = e.length - 1;
    where = `${rest === 1 ? 'La otra línea está bien' : `Las otras ${rest} líneas están bien`}. Mira de nuevo la línea ${wrong[0]}.`;
  } else if (wrong.length === e.length) where = 'Todavía no: cambian todas las líneas.';
  else where = `Mira de nuevo las líneas ${wrong.slice(0, -1).join(', ')} y ${wrong[wrong.length - 1]}.`;
  return { ok: false, note: '', where };
}
