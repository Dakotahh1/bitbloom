// Kept apart from progress.svelte.ts so it can be tested without the app's state.
import type { LangId } from '$lib/content/types';
import type { LangProgress } from './progress.svelte';

/**
 * Challenges that changed their name and kept their exercises. In 1.6 the Java world took the
 * names its course gives to its tests: the cátedras and the exam.
 */
export const RENAMED_CHALLENGES: Partial<Record<LangId, Record<string, string>>> = {
  java: { 'certamen-2': 'catedra-2', 'certamen-global': 'examen' },
};

/** Moves the results of a renamed challenge, and of its exercises, to the new name. */
export function migrateRenamedChallenges(
  langs: Partial<Record<LangId, LangProgress>>,
  notes: Record<string, string> = {},
  renamed = RENAMED_CHALLENGES,
): void {
  for (const [lang, names] of Object.entries(renamed) as [LangId, Record<string, string>][]) {
    const p = langs[lang];
    for (const [from, to] of Object.entries(names)) {
      const oldEx = `desafio-${from}/`;
      const newEx = `desafio-${to}/`;
      const rename = (id: string) => (id.startsWith(oldEx) ? newEx + id.slice(oldEx.length) : id);
      if (p) {
        if (p.challenges[from]) {
          p.challenges[to] ??= p.challenges[from];
          delete p.challenges[from];
        }
        for (const map of [p.exercises, p.review] as Record<string, unknown>[]) {
          for (const id of Object.keys(map)) {
            if (!id.startsWith(oldEx)) continue;
            map[rename(id)] ??= map[id];
            delete map[id];
          }
        }
        if (p.lastExercise) p.lastExercise = rename(p.lastExercise);
      }
      for (const key of Object.keys(notes)) {
        if (!key.startsWith(`${lang}:${oldEx}`)) continue;
        notes[`${lang}:${rename(key.slice(lang.length + 1))}`] ??= notes[key];
        delete notes[key];
      }
    }
  }
}
