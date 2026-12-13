// Output comparison shared by the in-app judge and the content validator.

/** CRLF to LF, no trailing spaces per line, no trailing blank lines. */
export function normalize(s) {
  return String(s ?? '')
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((l) => l.replace(/[ \t]+$/, ''))
    .join('\n')
    .replace(/\n+$/, '');
}

/**
 * Compares an output a person typed with the real one the way a person reads it: line ends and
 * the ends of each line do not matter, and a run of spaces counts as one. Case does matter.
 * @param {string} typed
 * @param {string} expected
 */
export function sameOutput(typed, expected) {
  /** @param {string} s */
  const squash = (s) =>
    String(s ?? '')
      .replace(/\r\n?/g, '\n')
      .split('\n')
      .map((line) => line.trim().replace(/\s+/g, ' '))
      .join('\n')
      .trim();
  return squash(typed) === squash(expected);
}

export function tokens(s) {
  return normalize(s).split(/\s+/).filter(Boolean);
}

const PROMPT_LINE = /[:?]\s*$/;

/**
 * Removes the messages a program prints right before reading input
 * ("Ingrese un número: "), using the positions where each read happened.
 * @param {string} out
 * @param {number[]} reads ascending string indexes of each read
 */
export function stripPrompts(out, reads) {
  if (!reads.length) return out;
  let result = '';
  let last = 0;
  for (const at of reads) {
    if (at < last) continue;
    const seg = out.slice(last, at);
    const nl = seg.lastIndexOf('\n');
    let keep = nl >= 0 ? seg.slice(0, nl + 1) : '';
    if (nl >= 0 && seg.slice(nl + 1).trim() === '') {
      const lines = keep.split('\n');
      const prev = lines[lines.length - 2];
      if (prev !== undefined && PROMPT_LINE.test(prev)) {
        lines.splice(lines.length - 2, 1);
        keep = lines.join('\n');
      }
    }
    result += keep;
    last = at;
  }
  return result + out.slice(last);
}

function numbersMatch(a, b) {
  if (a.length !== b.length) return false;
  return a.every((t, i) => {
    if (t === b[i]) return true;
    const x = Number(t);
    const y = Number(b[i]);
    return Number.isFinite(x) && Number.isFinite(y) && Math.abs(x - y) <= 1e-6 * Math.max(1, Math.abs(y));
  });
}

/**
 * @param {string} actual
 * @param {string} expected
 * @param {{ reads?: number[], mode?: 'exact' | 'tokens' | 'numbers' }} [opts]
 * @returns {{ pass: boolean, kind: 'ok' | 'ok-prompts' | 'format' | 'case' | 'wrong' | 'empty', compared: string }}
 */
export function compareOutput(actual, expected, opts = {}) {
  const mode = opts.mode ?? 'exact';
  const reads = opts.reads ?? [];
  const e = normalize(expected);
  const a = normalize(actual);
  const stripped = reads.length ? normalize(stripPrompts(actual, reads)) : a;

  if (mode === 'exact') {
    if (a === e) return { pass: true, kind: 'ok', compared: a };
    if (stripped === e) return { pass: true, kind: 'ok-prompts', compared: stripped };
  }
  const ta = tokens(stripped);
  const te = tokens(e);
  if (mode === 'tokens' && ta.join(' ') === te.join(' '))
    return { pass: true, kind: 'ok', compared: stripped };
  if (mode === 'numbers' && numbersMatch(ta, te)) return { pass: true, kind: 'ok', compared: stripped };

  if (!stripped.trim()) return { pass: false, kind: 'empty', compared: stripped };
  if (ta.join(' ') === te.join(' ')) return { pass: false, kind: 'format', compared: stripped };
  if (ta.join(' ').toLowerCase() === te.join(' ').toLowerCase())
    return { pass: false, kind: 'case', compared: stripped };
  return { pass: false, kind: 'wrong', compared: stripped };
}
