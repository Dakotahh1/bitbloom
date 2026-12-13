// Kept apart from progress.svelte.ts so it can be tested without the app's state.
import type { GameRecord } from './progress.svelte';

/**
 * Until 1.2 there was one record per game (`c:outputRush`); now there is one per level
 * (`c:outputRush:1`). Old records count as the first level.
 */
export function migrateGameRecords(games: Record<string, GameRecord> = {}): Record<string, GameRecord> {
  const out = { ...games };
  for (const [key, rec] of Object.entries(games)) {
    if (key.split(':').length !== 2) continue;
    out[`${key}:1`] ??= rec;
    delete out[key];
  }
  return out;
}
