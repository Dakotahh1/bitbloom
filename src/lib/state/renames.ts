// Kept apart from progress.svelte.ts so it can be tested without the app's state.
import type { LangId } from '$lib/content/types';
import type { LangProgress } from './progress.svelte';

type PerWorld = Partial<Record<LangId, Record<string, string>>>;

/**
 * Challenges that changed their name and kept their exercises. In 1.6 the Java world took the
 * names its course gives to its tests: the cátedras and the exam.
 */
export const RENAMED_CHALLENGES: PerWorld = {
  java: { 'certamen-2': 'catedra-2', 'certamen-global': 'examen' },
};

/** Exercises that left a challenge or a topic to be part of another topic. */
export const MOVED_EXERCISES: PerWorld = {
  java: {
    'desafio-certamen-1/notas-del-curso': 'sobrecarga-y-arreglos-de-objetos/notas-del-curso',
    'desafio-certamen-1/bodega': 'sobrecarga-y-arreglos-de-objetos/bodega-con-alertas',
    'desafio-certamen-1/tabla-del-torneo': 'sobrecarga-y-arreglos-de-objetos/tabla-del-torneo',
    'desafio-certamen-global/palabras': 'archivos/vocabulario',
    'desafio-certamen-global/figuras': 'archivos/figuras-de-un-archivo',
    'herencia/animales': 'sobrescritura-y-polimorfismo/animales',
    'herencia/cuentas': 'sobrescritura-y-polimorfismo/cuentas',
    'herencia/planilla': 'sobrescritura-y-polimorfismo/planilla',
    'herencia/puntos-distintos': 'sobrescritura-y-polimorfismo/puntos-distintos',
    'herencia/tienda-con-ofertas': 'sobrescritura-y-polimorfismo/tienda-con-ofertas',
    'herencia/batalla': 'sobrescritura-y-polimorfismo/batalla',
  },
};

/** Lessons that went to another topic. The id of a lesson starts with the one of its topic. */
export const MOVED_LESSONS: PerWorld = {
  java: { 'herencia/polimorfismo': 'sobrescritura-y-polimorfismo/polimorfismo' },
};

/** The id an exercise has now. */
export function currentExercise(lang: LangId, id: string): string {
  const moved = MOVED_EXERCISES[lang]?.[id];
  if (moved) return moved;
  for (const [from, to] of Object.entries(RENAMED_CHALLENGES[lang] ?? {})) {
    if (id.startsWith(`desafio-${from}/`)) return `desafio-${to}/${id.slice(from.length + 9)}`;
  }
  return id;
}

/** The id a lesson has now. */
export const currentLesson = (lang: LangId, id: string): string => MOVED_LESSONS[lang]?.[id] ?? id;

/** Moves the values saved under an old key, unless the new one already has something. */
function moveKeys(map: Record<string, unknown>, rename: (key: string) => string) {
  for (const key of Object.keys(map)) {
    const now = rename(key);
    if (now === key) continue;
    map[now] ??= map[key];
    delete map[key];
  }
}

/** Keys that start with the world, like "java:<exercise id>": the notes, the drafts and the attempts. */
export function migrateExerciseKeys(map: Record<string, unknown>): void {
  moveKeys(map, (key) => {
    const at = key.indexOf(':');
    return at < 0
      ? key
      : `${key.slice(0, at)}:${currentExercise(key.slice(0, at) as LangId, key.slice(at + 1))}`;
  });
}

/** Moves the results of the challenges, exercises and lessons that changed their name to the new one. */
export function migrateRenames(
  langs: Partial<Record<LangId, LangProgress>>,
  notes: Record<string, string> = {},
): void {
  for (const [lang, p] of Object.entries(langs) as [LangId, LangProgress][]) {
    moveKeys(p.challenges, (id) => RENAMED_CHALLENGES[lang]?.[id] ?? id);
    for (const map of [p.exercises, p.review]) moveKeys(map, (id) => currentExercise(lang, id));
    if (p.lastExercise) p.lastExercise = currentExercise(lang, p.lastExercise);
    moveKeys(p.lessons, (id) => currentLesson(lang, id));
    const lesson = MOVED_LESSONS[lang]?.[p.lastLesson?.lessonId ?? ''];
    if (lesson) p.lastLesson = { topicId: lesson.split('/')[0], lessonId: lesson };
  }
  migrateExerciseKeys(notes);
}
