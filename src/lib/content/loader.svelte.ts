// Lazy access to the generated course content. Every topic is its own chunk,
// so opening one exercise never downloads the whole course.
import type { CourseIndex, Doubt, Exercise, GamesData, LangId, Lesson, TopicBundle } from './types';

const indexLoaders = import.meta.glob<CourseIndex>('../../generated/*/index.json', { import: 'default' });
const topicLoaders = import.meta.glob<TopicBundle>('../../generated/*/topics/*.json', { import: 'default' });
const gameLoaders = import.meta.glob<GamesData>('../../generated/*/games.json', { import: 'default' });
const doubtLoaders = import.meta.glob<Doubt[]>('../../generated/*/doubts.json', { import: 'default' });

export const courses = $state<Partial<Record<LangId, CourseIndex>>>({});

const pending = new Map<string, Promise<unknown>>();
const topics = new Map<string, TopicBundle>();

function once<T>(key: string, load: () => Promise<T>): Promise<T> {
  let p = pending.get(key) as Promise<T> | undefined;
  if (!p) {
    p = load().catch((e) => {
      pending.delete(key);
      throw e;
    });
    pending.set(key, p);
  }
  return p;
}

export function loadCourse(lang: LangId): Promise<CourseIndex> {
  return once(`index:${lang}`, async () => {
    const loader = indexLoaders[`../../generated/${lang}/index.json`];
    if (!loader) throw new Error(`No hay contenido para ${lang}`);
    const index = await loader();
    courses[lang] = index;
    return index;
  });
}

export function loadTopic(lang: LangId, topicId: string): Promise<TopicBundle> {
  return once(`topic:${lang}:${topicId}`, async () => {
    const loader = topicLoaders[`../../generated/${lang}/topics/${topicId}.json`];
    if (!loader) throw new Error(`Tema no encontrado: ${topicId}`);
    const bundle = await loader();
    topics.set(`${lang}:${topicId}`, bundle);
    return bundle;
  });
}

export function cachedTopic(lang: LangId, topicId: string): TopicBundle | undefined {
  return topics.get(`${lang}:${topicId}`);
}

export async function loadExercise(lang: LangId, id: string): Promise<Exercise | undefined> {
  const index = await loadCourse(lang);
  const topicId = index.exerciseTopic[id];
  if (!topicId) return undefined;
  const bundle = await loadTopic(lang, topicId);
  return bundle.exercises.find((e) => e.id === id);
}

export async function loadLesson(lang: LangId, id: string): Promise<Lesson | undefined> {
  const topicId = id.split('/')[0];
  const bundle = await loadTopic(lang, topicId);
  return bundle.lessons.find((l) => l.id === id);
}

export function loadGames(lang: LangId): Promise<GamesData> {
  return once(`games:${lang}`, async () => {
    const loader = gameLoaders[`../../generated/${lang}/games.json`];
    const empty: GamesData = {
      outputRush: [],
      bugHunt: [],
      parsons: [],
      typing: [],
      trace: [],
      fill: [],
      pairs: [],
      pairsContext: {},
    };
    return { ...empty, ...(loader ? await loader() : {}) };
  });
}

/** The written doubts of a course. */
export function loadDoubts(lang: LangId): Promise<Doubt[]> {
  return once(`doubts:${lang}`, async () => (await doubtLoaders[`../../generated/${lang}/doubts.json`]?.()) ?? []);
}

/** Every lesson of a course, loading all its topics (used by the material search). */
export async function loadAllLessons(lang: LangId): Promise<Lesson[]> {
  const index = await loadCourse(lang);
  const ids = index.modules.flatMap((m) => m.topics.map((t) => t.id));
  const bundles = await Promise.all(ids.map((id) => loadTopic(lang, id)));
  return bundles.flatMap((b) => b.lessons);
}
