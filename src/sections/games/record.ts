// Saves a finished minigame and notifies the rest of the app (XP and achievements).
import type { LangId } from '$lib/content/types';
import { emit } from '$lib/events';
import { progress } from '$lib/state/progress.svelte';

export type GameId = 'outputRush' | 'bugHunt' | 'parsons' | 'typing' | 'trace' | 'fill' | 'pairs';
export type GameLevel = 1 | 2 | 3;

/** Records are kept per language, game and level. */
export const recordKey = (lang: LangId, game: GameId, level: GameLevel) => `${lang}:${game}:${level}`;

/**
 * A run beats the record with more points, or with the same points in less time.
 * `ms` is the time actually played: pauses to read an explanation do not count.
 */
export function recordGame(
  lang: LangId,
  game: GameId,
  level: GameLevel,
  score: number,
  ms: number,
): { best: boolean; previous: number } {
  const rec = (progress.games[recordKey(lang, game, level)] ??= {
    best: 0,
    plays: 0,
    lastAt: '',
    history: [],
  });
  const previous = rec.best;
  const best =
    score > rec.best || (score > 0 && score === rec.best && (rec.bestMs === undefined || ms < rec.bestMs));
  rec.plays += 1;
  rec.lastAt = new Date().toISOString();
  rec.history.unshift(score);
  if (rec.history.length > 20) rec.history.length = 20;
  if (best) {
    rec.best = score;
    rec.bestMs = Math.round(ms);
  }
  emit('game:finished', { game, lang, level, score, ms: Math.round(ms), best });
  return { best, previous };
}
