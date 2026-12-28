// Finds a written doubt from what a student types. It works offline: every word counts for how
// rare it is, small typos and other forms of a word still match, and the symbols of the code
// (==, &, %d) are words too. The app searches with it, and the content validator checks that
// every doubt finds itself.

/**
 * @typedef {{ id: string, topicId: string, question: string, also: string[], html: string, lessonId: string, section?: string }} Doubt
 * @typedef {{ stems: string[], text: Set<string> }} Entry
 * @typedef {{ docs: { doubt: Doubt, phrases: string[][], body: Set<string> }[], df: Map<string, number> }} Index
 * @typedef {{ doubt: Doubt, score: number }} Found
 * @typedef {{ lessonId: string, section?: string, heading: string, score: number }} FoundLesson
 */

const STOP = new Set(
  (
    'a al algo alguna alguno ante aqui asi cada como con cosa cual cuales cuando de debe del dos el ella ellos en entonces entre era es esa ese eso esta estan este esto estoy fue ha haber hace hacen hacer hago han hay la las le les lo los mas me mi mis mismo mucho muy ni nos o otra otro para parte pero poner pongo por porque puede puedo que quiero quien se sea ser si significa sirve sobre son su sus tambien tan te tengo tiene todo todos tu un una uno unos usa usar uso va ve veo ver veces y ya yo ' +
    'necesito entiendo entender explica explicame ayuda duda pregunta diferencia ejemplo sale salen'
  ).split(' '),
);

/** Words students use for the same thing. Each one finds the others with a little less weight. */
const SYNONYMS = [
  ['arreglo', 'vector', 'array'],
  ['ciclo', 'bucle', 'loop', 'repetir'],
  ['cadena', 'string', 'str', 'texto', 'palabra'],
  ['imprimir', 'mostrar', 'print', 'printf', 'pantalla', 'escribir'],
  ['leer', 'lectura', 'scanf', 'input', 'teclado', 'entrada', 'pedir', 'ingresar'],
  ['devolver', 'devuelve', 'return', 'retornar', 'entregar'],
  ['funcion', 'metodo', 'procedimiento'],
  ['entero', 'int'],
  ['decimal', 'float', 'double', 'real'],
  ['condicion', 'if', 'comparar'],
  ['igual', '=='],
  ['asignar', 'guardar', '='],
  ['direccion', '&', 'ampersand'],
  ['puntero', 'asterisco', '*'],
  ['resto', 'modulo', '%'],
  ['error', 'falla', 'problema'],
  ['salir', 'terminar', 'cortar', 'detener', 'break'],
  ['infinito', 'nunca', 'pegado', 'colgado'],
  ['largo', 'tamano', 'longitud', 'len', 'cantidad'],
  ['vacio', 'null', 'none'],
  ['ordenar', 'orden', 'sort'],
  ['buscar', 'encontrar', 'busqueda'],
  ['borrar', 'eliminar', 'quitar', 'sacar'],
  ['agregar', 'anadir', 'insertar', 'append', 'meter'],
  ['archivo', 'fichero', 'file'],
  ['posicion', 'indice', 'lugar'],
  ['parametro', 'argumento'],
  ['mayor', 'maximo', 'max'],
  ['menor', 'minimo', 'min'],
  ['caracter', 'char', 'letra'],
  ['calcular', 'sacar', 'obtener'],
  ['programa', 'codigo'],
  ['par', 'impar'],
  ['0', 'cero'],
  ['redondear', 'round'],
  ['juntar', 'unir', 'concatenar'],
  ['cambiar', 'modificar', 'reemplazar'],
  ['invertir', 'reves', 'voltear'],
];

/** @param {string} s */
const bare = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    // Java shows an object without toString as its class and a code that changes every time.
    .replace(/[\w.$;[]+@[0-9a-f]{5,8}\b/g, (m) =>
      m.startsWith('[') ? ' mostrar arreglo ' : ' mostrar objeto ',
    )
    // "Entre" is filler in "diferencia entre", but not in "un número entre 1 y 10".
    .replace(/\bentre (?=-?\d|dos (?:valor|numer))/g, 'rango ');

const SUFFIX =
  /(?:aciones|acion|iciones|icion|ciones|cion|iendo|ando|adores|ador|ados|adas|idos|idas|ado|ada|ido|ida|amos|emos|imos|ar|er|ir|an|en|as|es|os|a|e|o|s)$/;

/** Words the rules below would get wrong: the salida of a program is not salir, nor a range a rango. */
const OWN = new Map(
  Object.entries({
    salida: 'salida salidas',
    entrada: 'entrada entradas',
    estado: 'estado estados',
    resto: 'resto restos',
    file: 'file files',
    date: 'date dates',
    pass: 'pass',
    raiz: 'raiz raices',
    matriz: 'matriz matrices',
    interfaz: 'interfaz interfaces interface',
    valid: 'valido valida validos validas',
    sal: 'salgo salga',
    ped: 'pido pide piden',
    leer: 'leo lee leen leido leida leidos',
    repet: 'repito repite repiten',
    eleg: 'elijo elige eligen',
    deten: 'paro pare parar parara',
    orden: 'orden ordenes',
    contador: 'contador contadores',
    range: 'range',
  }).flatMap(([stem, forms]) => forms.split(' ').map((w) => /** @type {const} */ ([w, stem]))),
);

/**
 * A word without its ending: ciclos and ciclo, imprime and imprimir. Verbs that change a vowel
 * go back to it: cuento and contar, cierro and cerrar. @param {string} w
 */
export function stem(w) {
  const own = OWN.get(w);
  if (own) return own;
  if (!/^[a-z]/.test(w) || w.length < 4) return w;
  let cut = w.replace(SUFFIX, '');
  if (cut.length < 3) cut = w.replace(/s$/, '').replace(/[aeo]$/, '');
  if (cut.length < 3) return w;
  const root = cut.replace(/(?<!q)ue/, 'o').replace('ie', 'e');
  return root.length >= 4 ? root : cut;
}

const WORD = /[\p{L}_][\p{L}\p{N}_]*/u;
// Operators always count, and so does a cost like O(n log n). Signs that also belong to normal
// writing count only on their own.
const TOKENS =
  /\bo\([^()\n]{1,14}\)|%[-+0-9.]*l?[a-z]\b|\\[a-z0]|==|!=|<=|>=|&&|\|\||\+\+|--|[+\-*/]=|\*\*|->|\/\/|[=<>&*%[\]{};]|(?<=^|\s)[!:.,"'+\-/#](?=\s|$)|[\p{L}_][\p{L}\p{N}_]*|\d+/gu;

/** @param {string} text */
export function stemsOf(text) {
  /** @type {string[]} */
  const out = [];
  const tokens = [...bare(text).matchAll(TOKENS)].map(([t]) => t);
  for (const [i, t] of tokens.entries()) {
    // A phrase only ends in "del" when it asks about the one in Python: "qué hace del".
    if (t === 'del' && i === tokens.length - 1) out.push(t);
    else if (t.startsWith('o(')) out.push(t.replace(/\s/g, ''));
    else if (/^%[^a-z]*l?[a-z]$/.test(t)) {
      // %.2f is also %f, but asking for %f is not asking for %.2f.
      if (/\d/.test(t)) out.push(t);
      out.push(`%${t.at(-1)}`);
    } else if (!WORD.test(t) || t.startsWith('\\')) out.push(t);
    // The name of a variable says nothing, but the f before a Python string does.
    else if (!STOP.has(t) && (t.length > 1 || t === 'f')) out.push(stem(t));
  }
  return out;
}

/** The long words that say nothing, to know them even with a typo ("diferensia"). */
const FILLER = [...STOP].filter((w) => w.length >= 6).map(stem);

const GROUPS = SYNONYMS.map((g) => new Set(g.flatMap((w) => (/^[a-z]/.test(w) ? [stem(w)] : [w]))));

/** @param {string} html */
const textOf = (html) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&');

/** @param {Doubt[]} doubts @returns {Index} */
export function buildIndex(doubts) {
  const docs = doubts.map((doubt) => ({
    doubt,
    phrases: [doubt.question, ...doubt.also].map(stemsOf),
    body: new Set(stemsOf(textOf(doubt.html))),
  }));
  /** @type {Map<string, number>} */
  const df = new Map();
  for (const d of docs)
    for (const s of new Set([...d.phrases.flat(), ...d.body])) df.set(s, (df.get(s) ?? 0) + 1);
  return { docs, df };
}

/** Edits between two words, or `max` + 1 as soon as there are more. @param {string} a @param {string} b @param {number} max */
export function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  let before = prev;
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      let d = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        d = Math.min(d, before[j - 2] + 1);
      row.push(d);
    }
    if (Math.min(...row) > max) return max + 1;
    before = prev;
    prev = row;
  }
  return prev[b.length];
}

/**
 * Whether a word is probably another one with a typo. In a short word only a letter that is missing
 * or out of place counts: with a different one it is a word of its own ("menú" is not "menos").
 * @param {string} s @param {string} w
 */
function typo(s, w) {
  if (s.length < 5 && w.length <= s.length && [...s].sort().join() !== [...w].sort().join()) return false;
  const max = s.length >= 8 ? 2 : 1;
  return distance(s, w, max) <= max;
}

/** The words of the index each word of a search stands for, with how much they count. @param {string} s @param {Map<string, number>} df */
function meanings(s, df) {
  /** @type {Map<string, number>} */
  const out = new Map([[s, 1]]);
  const add = (/** @type {string} */ w, /** @type {number} */ k) => out.set(w, Math.max(out.get(w) ?? 0, k));
  const near = (/** @type {string} */ w, /** @type {number} */ k) => {
    for (const g of GROUPS) if (g.has(w)) for (const x of g) add(x, x === w ? k : 0.7 * k);
  };
  near(s, 1);
  if (!df.has(s) && /^[a-z]{4,}/.test(s)) {
    for (const w of df.keys()) {
      if (!/^[a-z]{3,}/.test(w)) continue;
      if (w.length > s.length && w.startsWith(s)) add(w, 0.8);
      else if (s.length > w.length && w.length >= 4 && s.startsWith(w)) add(w, 0.7);
      else if (typo(s, w)) {
        add(w, 0.75);
        near(w, 0.75);
      }
    }
  }
  return out;
}

/** Verbs that go with anything: "sacar el promedio", "calcular el largo". */
const LIGHT = new Set(['sacar', 'calcular', 'obtener', 'saber'].map(stem));

/**
 * How rare a word is. A light verb says less than the others, and so does a number, except 0.
 * @param {string} s @param {number} n @param {number} total
 */
const rarity = (s, n, total) =>
  (LIGHT.has(s) || /^[1-9]\d*$/.test(s) ? 0.4 : 1) * Math.log(1 + total / (1 + n));

/** @param {string[]} stems @param {Map<string, number>} df @param {number} total */
function weigh(stems, df, total) {
  // Neither a filler word with a typo nor a number nobody wrote about ("una matriz de 3x3").
  const filler = (/** @type {string} */ s) =>
    !df.has(s) && (/^[a-z]?\d+$/.test(s) || (s.length >= 5 && FILLER.some((w) => distance(s, w, 1) <= 1)));
  const said = new Set(stems.filter((s) => !filler(s)));
  return [...said].map((s) => {
    const words = meanings(s, df);
    // A word nobody wrote about weighs as much as the rarest: the doubt may be about it.
    const n = Math.max(0, ...[...words.keys()].map((w) => df.get(w) ?? 0));
    return { words, idf: rarity(s, n, total) };
  });
}

/** From here on, it is the doubt that was asked. */
export const GOOD = 0.5;
/** Below this, what was found is about something else. In between, it may still help. */
export const ALIKE = 0.34;

/**
 * Doubts that match what was typed, the best first. The ones of the topic at hand go ahead of
 * equally good ones. @param {Index} index @param {string} query @param {{ topicId?: string }} [here]
 * @returns {Found[]}
 */
export function search(index, query, here = {}) {
  const { docs, df } = index;
  const words = weigh(stemsOf(query), df, docs.length);
  const total = words.reduce((n, w) => n + w.idf, 0);
  if (!total) return [];
  const idf = (/** @type {string} */ s) => rarity(s, df.get(s) ?? 0, docs.length);

  /** @type {Found[]} */
  const found = [];
  for (const { doubt, phrases, body } of docs) {
    // How well one way of asking it matches: what it covers of the search, how much of it is used
    // and, to tell "de mayor a menor" from "de menor a mayor", how many words keep their order.
    let best = 0;
    for (const phrase of phrases) {
      const used = new Set();
      let hit = 0;
      let last = -1;
      let inOrder = 0;
      for (const w of words) {
        let k = 0;
        let at = -1;
        phrase.forEach((s, i) => {
          const v = w.words.get(s) ?? 0;
          if (v > k) [k, at] = [v, i];
        });
        hit += k * w.idf;
        if (at < 0) continue;
        used.add(phrase[at]);
        if (at > last) inOrder++;
        last = at;
      }
      const all = [...new Set(phrase)].reduce((n, s) => n + idf(s), 0);
      const part = [...used].reduce((n, s) => n + idf(s), 0);
      const fit = 0.72 + 0.25 * (all ? part / all : 0) + 0.03 * (inOrder / words.length);
      best = Math.max(best, (hit / total) * fit);
    }
    // Or with the words spread among all its ways of asking and its answer.
    const every = new Set(phrases.flat());
    let spread = 0;
    for (const w of words) {
      let k = 0;
      for (const [s, v] of w.words) k = Math.max(k, every.has(s) ? 0.8 * v : body.has(s) ? 0.45 * v : 0);
      spread += k * w.idf;
    }
    const score = Math.max(best, spread / total) * (doubt.topicId === here.topicId ? 1.12 : 1);
    if (score > 0.2) found.push({ doubt, score });
  }
  return found.sort((a, b) => b.score - a.score);
}

/**
 * The sections of the lessons closest to a search, for a doubt nobody has written.
 * @param {{ id: string, title: string, topicTitle: string, html: string }[]} lessons
 * @param {string} query
 * @returns {FoundLesson[]}
 */
export function searchLessons(lessons, query) {
  const parts = lessons.flatMap((l) => {
    const chunks = l.html.split(/(?=<h[23] id=")/);
    return chunks.map((html) => {
      const m = html.match(/^<h[23] id="([^"]+)">([\s\S]*?)<\/h[23]>/);
      return {
        lessonId: l.id,
        section: m?.[1],
        heading: m ? textOf(m[2]).trim() : l.title,
        title: new Set(stemsOf(m ? textOf(m[2]) : `${l.title} ${l.topicTitle}`)),
        around: new Set(stemsOf(`${l.title} ${l.topicTitle}`)),
        text: new Set(stemsOf(textOf(html))),
      };
    });
  });
  /** @type {Map<string, number>} */
  const df = new Map();
  for (const p of parts) for (const s of p.text) df.set(s, (df.get(s) ?? 0) + 1);
  const words = weigh(stemsOf(query), df, parts.length);
  const total = words.reduce((n, w) => n + w.idf, 0);
  if (!total) return [];
  /** @type {Map<string, FoundLesson>} */
  const best = new Map();
  for (const p of parts) {
    let hit = 0;
    for (const w of words) {
      let k = 0;
      for (const [s, v] of w.words)
        k = Math.max(k, p.title.has(s) ? v : p.around.has(s) ? 0.7 * v : p.text.has(s) ? 0.5 * v : 0);
      hit += k * w.idf;
    }
    const score = hit / total;
    const known = best.get(p.lessonId);
    if (score >= 0.3 && (!known || score > known.score))
      best.set(p.lessonId, { lessonId: p.lessonId, section: p.section, heading: p.heading, score });
  }
  return [...best.values()].sort((a, b) => b.score - a.score).slice(0, 3);
}
