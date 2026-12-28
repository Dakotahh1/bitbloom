// Pure helpers shared by the minigames: levels, decks, answers and the play clock.
import type { GamePair } from '$lib/content/types';
import type { GameLevel } from './record';

export function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** The card with its options in a new order, so the right one is not always in the same place. */
export function shuffleOptions<T extends { options?: string[]; answer?: number }>(card: T): T {
  const options = card.options;
  if (!options) return card;
  const order = shuffle(options.map((_, i) => i));
  return { ...card, options: order.map((i) => options[i]), answer: order.indexOf(card.answer ?? 0) };
}

export const LEVELS: { id: GameLevel; name: string }[] = [
  { id: 1, name: 'Fácil' },
  { id: 2, name: 'Media' },
  { id: 3, name: 'Difícil' },
];

export const levelName = (level: GameLevel) => LEVELS[level - 1].name;

export const asLevel = (n: unknown): GameLevel => (n === 2 || n === 3 ? n : 1);

/** Items of one level. Content without a level counts as the first one. */
export function ofLevel<T extends { level?: 1 | 2 | 3 }>(items: T[], level: GameLevel): T[] {
  return items.filter((it) => (it.level ?? 1) === level);
}

// Shared with the content check, which makes sure every Traza answer is the real output.
export { sameOutput } from '$lib/runtimes/judge-core.js';

/**
 * Boards of `size` pairs in which no two pairs share an expression or a value, so every match
 * has exactly one answer. Stops early when the pool runs out of pairs that fit.
 */
export function buildBoards(pool: GamePair[], count: number, size: number): GamePair[][] {
  const deck = shuffle(pool);
  const used = new Set<string>();
  const boards: GamePair[][] = [];
  for (let b = 0; b < count; b++) {
    const board: GamePair[] = [];
    const values = new Set<string>();
    const exprs = new Set<string>();
    for (const p of deck) {
      if (board.length === size) break;
      if (used.has(p.id) || values.has(p.value) || exprs.has(p.expr)) continue;
      board.push(p);
      values.add(p.value);
      exprs.add(p.expr);
    }
    if (board.length < size) break;
    for (const p of board) used.add(p.id);
    boards.push(board);
  }
  return boards;
}

/** Minutes and seconds, as in 1:05. */
export function clock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** The most a single tick can count, in seconds. */
const LATE_TICK = 1;

/**
 * Calls `tick` about ten times a second with the seconds that passed, except while `paused`
 * says so or the page is hidden: that time is not played. Phones freeze a page you leave and
 * computers sleep, so the first tick after coming back would bring all that time at once: a tick
 * counts one second at most. Returns a function that stops it.
 */
export function startTicker(tick: (dt: number) => void, paused: () => boolean): () => void {
  let last = performance.now();
  const id = setInterval(() => {
    const now = performance.now();
    const dt = Math.min(LATE_TICK, (now - last) / 1000);
    last = now;
    if (!paused() && !document.hidden) tick(dt);
  }, 100);
  return () => clearInterval(id);
}

/** Attachment that gives an element the focus as soon as it appears, and scrolls to it if needed. */
export function focusNow(node: HTMLElement) {
  node.focus({ preventScroll: true });
  node.scrollIntoView?.({ block: 'nearest' });
}
