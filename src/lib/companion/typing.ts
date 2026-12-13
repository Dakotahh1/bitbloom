// The typewriter effect of the speech bubble: each character appears a moment after
// the previous one, with a short hold after punctuation so the line reads naturally.
import { reducedMotion } from '$lib/state/settings.svelte';

/** Milliseconds per character: quick enough to never make you wait to read. */
const STEP_MS = 24;

/** When each character of a line appears (ms), and how long the whole line takes. */
export function typingTimes(text: string, step = STEP_MS): { times: number[]; total: number } {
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

/** How long a line takes to appear, or 0 when animations are reduced. */
export function typingDuration(text: string): number {
  return reducedMotion() ? 0 : typingTimes(text).total;
}

/**
 * Reveals `text` little by little, calling `show` with each new prefix.
 * Returns a function that stops it. With reduced motion the whole line appears at once.
 */
export function typewriter(text: string, show: (shown: string) => void): () => void {
  if (reducedMotion()) {
    show(text);
    return () => {};
  }
  const { times } = typingTimes(text);
  const start = performance.now();
  let i = 0;
  let raf = 0;
  const tick = () => {
    const elapsed = performance.now() - start;
    let n = i;
    while (n < text.length && times[n] <= elapsed) n++;
    if (n !== i) {
      i = n;
      show(text.slice(0, i));
    }
    if (i < text.length) raf = requestAnimationFrame(tick);
  };
  show('');
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}
