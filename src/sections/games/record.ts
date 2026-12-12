// Saves a finished minigame and notifies the rest of the app (XP and achievements).
import type { LangId } from '$lib/content/types';
import { emit } from '$lib/events';
import { progress } from '$lib/state/progress.svelte';

export type GameId = 'outputRush' | 'bugHunt' | 'parsons' | 'typing';

export function recordGame(lang: LangId, game: GameId, score: number): { best: boolean; previous: number } {
  const key = `${lang}:${game}`;
  const rec = (progress.games[key] ??= { best: 0, plays: 0, lastAt: '', history: [] });
  const previous = rec.best;
  const best = score > rec.best;
  rec.plays += 1;
  rec.lastAt = new Date().toISOString();
  rec.history.unshift(score);
  if (rec.history.length > 20) rec.history.length = 20;
  if (best) rec.best = score;
  emit('game:finished', { game, lang, score, best });
  return { best, previous };
}

export function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
