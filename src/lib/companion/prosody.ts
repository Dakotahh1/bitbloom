// The "music" of Pip's voice, kept apart from Web Audio so it can be tested.
// Text is split into Spanish syllables, and each syllable becomes a note of a
// major pentatonic scale with a small melodic contour: stressed syllables rise,
// sentences drift down, questions go up at the end and exclamations lift.

export type Vowel = 'a' | 'e' | 'i' | 'o' | 'u';
export type Onset = 'plosive' | 'fricative' | 'nasal' | 'liquid' | 'none';
export type VoicePersonality = 'entusiasta' | 'tranquilo' | 'bromista';
export type VoiceMood = 'idle' | 'happy' | 'thinking' | 'sad' | 'surprised' | 'sleep' | 'celebrate' | 'wave';

export interface Syllable {
  /** Index in the original text where the syllable starts. */
  start: number;
  /** Index right after the syllable's last character. */
  end: number;
  text: string;
  vowel: Vowel;
  stressed: boolean;
  onset: Onset;
  word: number;
  sentence: number;
}

export interface Note {
  /** Milliseconds from the start of the line. */
  at: number;
  dur: number;
  /** Semitones above the voice's base pitch. */
  semis: number;
  /** Semitones the note slides from when it starts (a scoop up is negative). */
  bendIn: number;
  /** Semitones it slides to when it ends. */
  bendOut: number;
  gain: number;
  /** Multiplies how bright the vowel sounds (the cutoff of its filter). */
  bright: number;
  vowel: Vowel;
  word: number;
}

const STRONG = new Set(['a', 'e', 'o', 'á', 'é', 'ó', 'í', 'ú']);
const VOWELS = new Set(['a', 'e', 'i', 'o', 'u', 'á', 'é', 'í', 'ó', 'ú', 'ü']);
const ACCENTED = new Set(['á', 'é', 'í', 'ó', 'ú']);
const BASE_VOWEL: Record<string, Vowel> = {
  a: 'a',
  á: 'a',
  e: 'e',
  é: 'e',
  i: 'i',
  í: 'i',
  y: 'i',
  o: 'o',
  ó: 'o',
  u: 'u',
  ú: 'u',
  ü: 'u',
};
const LETTER = /[a-zñáéíóúü]/;
const ONSET_CLUSTERS = new Set([
  'pr',
  'br',
  'tr',
  'dr',
  'cr',
  'kr',
  'gr',
  'fr',
  'pl',
  'bl',
  'cl',
  'kl',
  'gl',
  'fl',
  'ch',
  'll',
  'rr',
  // gu and qu before e or i: the u is silent, so they act as one consonant.
  'gu',
  'qu',
]);
/** Short words that lean on the next one and carry no stress of their own. */
const CLITICS = new Set([
  'el',
  'la',
  'los',
  'las',
  'lo',
  'le',
  'les',
  'de',
  'del',
  'al',
  'a',
  'en',
  'y',
  'e',
  'o',
  'u',
  'que',
  'un',
  'mi',
  'tu',
  'su',
  'se',
  'me',
  'te',
  'nos',
  'con',
  'por',
  'sin',
]);

/** When each character of a line appears in the speech bubble, and how long the whole line takes. */
export function typingTimes(text: string, step: number): { times: number[]; total: number } {
  const times: number[] = new Array<number>(text.length);
  let t = 0;
  for (let i = 0; i < text.length; i++) {
    times[i] = t;
    t += step;
    const ch = text[i];
    const breakAfter = i + 1 < text.length && /\s/.test(text[i + 1]);
    if (!breakAfter) continue;
    if (/[.!?…]/.test(ch)) t += step * 4;
    else if (/[,;:]/.test(ch)) t += step * 2;
  }
  return { times, total: t };
}

function onsetOf(chars: string[], from: number, to: number): Onset {
  let i = from;
  if (chars[i] === 'h') i++; // silent
  if (i >= to) return 'none';
  const c = chars[i];
  const next = chars[i + 1] ?? '';
  if (VOWELS.has(c)) return 'none';
  if (c === 'c' && next === 'h') return 'fricative';
  if (c === 'l' && next === 'l') return 'liquid';
  if ((c === 'c' || c === 'g') && /[eiéí]/.test(next)) return 'fricative';
  if ('ptkqbdgcv'.includes(c)) return 'plosive';
  if ('szfjx'.includes(c)) return 'fricative';
  if ('mnñ'.includes(c)) return 'nasal';
  return 'liquid';
}

/** Splits a word (lowercase letters only) into syllables, as offsets into the word. */
function splitWord(w: string): { start: number; end: number; vowel: Vowel; accented: boolean }[] {
  const chars = [...w];
  const n = chars.length;
  // Mark which letters sound as vowels.
  const isV = chars.map((c, i) => {
    if (c === 'y') return i === n - 1 || !VOWELS.has(chars[i + 1] ?? '');
    if (
      c === 'u' &&
      i > 0 &&
      (chars[i - 1] === 'q' || chars[i - 1] === 'g') &&
      /[eiéí]/.test(chars[i + 1] ?? '')
    )
      return false; // the silent u of que, qui, gue, gui
    return VOWELS.has(c);
  });
  // Group vowels into nuclei: two strong vowels split (hiatus), anything with a weak vowel joins.
  const nuclei: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    if (!isV[i]) continue;
    const last = nuclei[nuclei.length - 1];
    if (last && last[1] === i - 1 && !(STRONG.has(chars[i - 1]) && STRONG.has(chars[i]))) last[1] = i;
    else nuclei.push([i, i]);
  }
  if (!nuclei.length) return [{ start: 0, end: n, vowel: 'e', accented: false }];
  const out: { start: number; end: number; vowel: Vowel; accented: boolean }[] = [];
  for (let k = 0; k < nuclei.length; k++) {
    const [ns, ne] = nuclei[k];
    let start = 0;
    if (k > 0) {
      const prevEnd = nuclei[k - 1][1];
      const cons = ns - prevEnd - 1;
      if (cons <= 0) start = ns;
      else if (cons === 1) start = ns - 1;
      else start = ONSET_CLUSTERS.has(chars[ns - 2] + chars[ns - 1]) ? ns - 2 : ns - 1;
    }
    let main = ne;
    for (let i = ns; i <= ne; i++) if (STRONG.has(chars[i])) main = i;
    let accented = false;
    for (let i = ns; i <= ne; i++) if (ACCENTED.has(chars[i])) accented = true;
    out.push({ start, end: n, vowel: BASE_VOWEL[chars[main]] ?? 'e', accented });
    if (k > 0) out[k - 1].end = start;
  }
  return out;
}

/** Spanish syllables of a line, with their position in the original text. */
export function syllabify(text: string): Syllable[] {
  // One entry per UTF-16 unit, so indices match text[i] and the typing effect.
  const low = Array.from({ length: text.length }, (_, i) => text[i].toLowerCase()[0] ?? text[i]);
  const out: Syllable[] = [];
  let word = 0;
  let sentence = 0;
  let i = 0;
  while (i < low.length) {
    const c = low[i];
    if (/[0-9]/.test(c)) {
      out.push({
        start: i,
        end: i + 1,
        text: c,
        vowel: 'e',
        stressed: true,
        onset: 'plosive',
        word,
        sentence,
      });
      word++;
      i++;
      continue;
    }
    if (LETTER.test(c)) {
      let j = i;
      while (j < low.length && LETTER.test(low[j])) j++;
      const w = low.slice(i, j).join('');
      const parts = splitWord(w);
      let stress = parts.findIndex((p) => p.accented);
      if (stress < 0) {
        const lastCh = w[w.length - 1];
        stress =
          parts.length > 1 && (VOWELS.has(lastCh) || lastCh === 'n' || lastCh === 's')
            ? parts.length - 2
            : parts.length - 1;
        if (parts.length === 1 && CLITICS.has(w)) stress = -1;
      }
      parts.forEach((p, k) => {
        out.push({
          start: i + p.start,
          end: i + p.end,
          text: w.slice(p.start, p.end),
          vowel: p.vowel,
          stressed: k === stress,
          onset: onsetOf([...w], p.start, p.end),
          word,
          sentence,
        });
      });
      word++;
      i = j;
      continue;
    }
    if (/[.!?…]/.test(c) && (i + 1 >= low.length || /\s/.test(low[i + 1]))) sentence++;
    i++;
  }
  return out;
}

const SCALE = [0, 2, 4, 7, 9, 12, 14];

interface Style {
  /** Highest scale degree the melody wanders to. */
  span: number;
  /** Degrees a stressed syllable climbs. */
  lift: number;
  /** How much consonants bend the start of a note. */
  scoop: number;
  /** Notes are a bit longer and smoother. */
  legato: number;
  /** Chance of a playful slide up at the end of a word (0 to 1). */
  boing: number;
}

const STYLES: Record<VoicePersonality, Style> = {
  entusiasta: { span: 4, lift: 1, scoop: 1, legato: 1, boing: 0.06 },
  tranquilo: { span: 3, lift: 1, scoop: 0.5, legato: 1.12, boing: 0 },
  bromista: { span: 5, lift: 2, scoop: 1.35, legato: 0.95, boing: 0.22 },
};

interface MoodShape {
  shift: number;
  bright: number;
  gain: number;
  /** Extra slide at the end of each sentence. */
  tail: number;
  span: number;
}

const MOODS: Record<VoiceMood, MoodShape> = {
  idle: { shift: 0, bright: 1, gain: 1, tail: 0, span: 0 },
  wave: { shift: 2, bright: 1.08, gain: 1, tail: 0, span: 0 },
  happy: { shift: 2, bright: 1.1, gain: 1, tail: 0, span: 0 },
  celebrate: { shift: 3, bright: 1.18, gain: 1.05, tail: 1, span: 1 },
  surprised: { shift: 1, bright: 1.1, gain: 1, tail: 2, span: 1 },
  thinking: { shift: -1, bright: 0.92, gain: 0.95, tail: -1.5, span: -1 },
  sad: { shift: -3, bright: 0.8, gain: 0.85, tail: -2, span: -1 },
  sleep: { shift: -4, bright: 0.7, gain: 0.6, tail: -2, span: -2 },
};

const ONSET_BEND: Record<Onset, number> = {
  plosive: 2.5,
  fricative: 1,
  nasal: -1.5,
  liquid: -1,
  none: -0.6,
};

/** Small stable hash, so a syllable always gets the same note. */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Squeezes extremes so the voice never turns shrill or growly, however the shifts add up. */
function soften(semis: number): number {
  if (semis > 12) return 12 + (semis - 12) * 0.5;
  if (semis < -5) return -5 + (semis + 5) * 0.5;
  return semis;
}

/** Turns a line into notes, timed to match the speech bubble's typing. */
export function melody(
  text: string,
  step: number,
  personality: VoicePersonality = 'entusiasta',
  mood: VoiceMood = 'idle',
): { notes: Note[]; total: number } {
  const { times, total } = typingTimes(text, step);
  const syl = syllabify(text);
  const style = STYLES[personality] ?? STYLES.entusiasta;
  const m = MOODS[mood] ?? MOODS.idle;
  const span = clamp(style.span + m.span, 2, SCALE.length - 2);

  // How each sentence ends, and where its syllables sit.
  const ends = new Map<number, string>();
  {
    let s = 0;
    for (let i = 0; i < text.length; i++) {
      if (/[.!?…]/.test(text[i]) && (i + 1 >= text.length || /\s/.test(text[i + 1]))) {
        if (!ends.has(s)) ends.set(s, text[i]);
        s++;
      }
    }
  }
  const counts = new Map<number, number>();
  for (const s of syl) counts.set(s.sentence, (counts.get(s.sentence) ?? 0) + 1);

  const notes: Note[] = [];
  let prev = Math.floor(span / 2);
  let lastSentence = -1;
  let index = 0;
  for (let k = 0; k < syl.length; k++) {
    const s = syl[k];
    if (s.sentence !== lastSentence) {
      lastSentence = s.sentence;
      prev = Math.floor(span / 2);
      index = 0;
    }
    const count = counts.get(s.sentence) ?? 1;
    const pos = count > 1 ? index / (count - 1) : 0;
    const isLast = index === count - 1;
    const mark = ends.get(s.sentence) ?? '.';
    const h = hash(s.text + ':' + (index % 3));

    // A gentle melody: wander around the scale, never jumping more than two steps.
    const target = h % (span + 1);
    const degree = clamp(target, prev - 2, prev + 2);
    prev = degree;
    const lifted = clamp(degree + (s.stressed ? style.lift : 0), 0, SCALE.length - 1);

    let semis = SCALE[lifted] + m.shift - 1.5 * pos;
    let bendIn = ONSET_BEND[s.onset] * style.scoop;
    let bendOut = 0;
    let gain = (s.stressed ? 1.15 : 1) * m.gain;
    let durMul = (s.stressed ? 1.12 : 1) * style.legato;

    if (mark === '!') {
      semis += 2;
      if (s.stressed && pos > 0.5) {
        bendIn -= 2;
        gain *= 1.1;
      }
    }
    if (isLast) {
      if (mark === '?') {
        semis += 3;
        bendOut += 4;
      } else if (mark === '!') {
        bendOut += 2;
      } else {
        semis -= 2;
        bendOut -= 1.5;
        durMul *= 1.15;
      }
      bendOut += m.tail;
    } else if (mark === '?' && index === count - 2) {
      semis += 1;
    }
    const lastOfWord = k + 1 >= syl.length || syl[k + 1].word !== s.word;
    if (lastOfWord && !isLast && (h % 1000) / 1000 < style.boing) bendOut += 3;

    // Length: until the next syllable of the same word, or the end of the word.
    const at = times[s.start] ?? 0;
    const next = !lastOfWord ? times[syl[k + 1].start] : (times[s.end - 1] ?? at) + step;
    const dur = clamp((next - at) * 0.92 * durMul, 45, 210);

    notes.push({
      at,
      dur,
      semis: soften(semis),
      bendIn,
      bendOut,
      gain,
      bright: m.bright,
      vowel: s.vowel,
      word: s.word,
    });
    index++;
  }
  const end = notes.reduce((t, n) => Math.max(t, n.at + n.dur), 0);
  return { notes, total: Math.max(total, end) };
}
