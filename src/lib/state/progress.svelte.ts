// Learning progress, persisted in IndexedDB. Pure data plus small mutation helpers;
// rewards and side effects live in src/lib/gamification/engine.ts.
import type { LangId } from '$lib/content/types';
import { perWorld } from '$lib/languages/registry';
import { migrateGameRecords } from './game-records';
import { migrateRenames } from './renames';
import { emptyHelp, type HelpState } from '$lib/companion/help/leaves';
import { dayKey } from '$lib/gamification/dates';
import type { StreakState } from '$lib/gamification/streak';
import { idbGet, idbSave, plain } from './persist';

export interface ExerciseProgress {
  status: 'intentado' | 'resuelto';
  checks: number;
  fails: number;
  hintsUsed: number;
  firstTry: boolean;
  solvedAt: string | null;
  lastAt: string;
  bestMs: number | null;
}

export interface ReviewItem {
  box: number;
  due: string;
  addedAt: string;
}

export interface LangProgress {
  exercises: Record<string, ExerciseProgress>;
  lessons: Record<string, string>;
  challenges: Record<
    string,
    { best: number; stars: number; attempts: number; bestTimeS: number | null; lastAt: string }
  >;
  review: Record<string, ReviewItem>;
  lastExercise: string | null;
  lastLesson: { topicId: string; lessonId: string | null } | null;
}

export interface DayActivity {
  xp: number;
  solved: number;
  runs: number;
  minutes: number;
}

export interface AgendaEvent {
  id: string;
  date: string;
  title: string;
  kind: 'certamen' | 'control' | 'tarea' | 'estudio' | 'otro';
  lang: LangId | null;
  notes: string;
  done: boolean;
}

export interface GameRecord {
  best: number;
  /** Time played in the best run, used to break ties. */
  bestMs?: number;
  plays: number;
  lastAt: string;
  history: number[];
}

export interface Progress {
  version: 1;
  xp: number;
  xpLog: { at: string; amount: number; reason: string }[];
  activity: Record<string, DayActivity>;
  streak: StreakState;
  achievements: Record<string, string>;
  games: Record<string, GameRecord>;
  langs: Record<LangId, LangProgress>;
  agenda: AgendaEvent[];
  notes: Record<string, string>;
  counters: Record<string, number>;
  seenTips: string[];
  /** Pip's leaves and the help already open in each exercise. */
  help: HelpState;
}

const emptyLang = (): LangProgress => ({
  exercises: {},
  lessons: {},
  challenges: {},
  review: {},
  lastExercise: null,
  lastLesson: null,
});

export const emptyProgress = (): Progress => ({
  version: 1,
  xp: 0,
  xpLog: [],
  activity: {},
  streak: { current: 0, best: 0, lastDay: null, freezes: 0 },
  achievements: {},
  games: {},
  langs: perWorld(() => emptyLang()),
  agenda: [],
  notes: {},
  counters: {},
  seenTips: [],
  help: emptyHelp(),
});

export const progress = $state<Progress>(emptyProgress());
export const progressStatus = $state({ ready: false });

const KEY = 'progress';

export async function loadProgress() {
  const saved = await idbGet<Partial<Progress> | null>(KEY, null);
  if (saved) {
    const base = emptyProgress();
    Object.assign(progress, base, saved, {
      games: migrateGameRecords(saved.games),
      streak: { ...base.streak, ...saved.streak },
      langs: perWorld((l) => ({ ...emptyLang(), ...saved.langs?.[l] })),
    });
    migrateRenames(progress.langs, progress.notes);
  }
  progressStatus.ready = true;
}

export function initProgressPersistence() {
  $effect(() => {
    if (!progressStatus.ready) return;
    idbSave(KEY, plain(progress));
  });
}

export function today(): DayActivity {
  const k = dayKey();
  return (progress.activity[k] ??= { xp: 0, solved: 0, runs: 0, minutes: 0 });
}

export function bump(counter: string, by = 1) {
  progress.counters[counter] = (progress.counters[counter] ?? 0) + by;
}

export function exerciseState(lang: LangId, id: string): ExerciseProgress | undefined {
  return progress.langs[lang].exercises[id];
}

export function isSolved(lang: LangId, id: string): boolean {
  return progress.langs[lang].exercises[id]?.status === 'resuelto';
}

export function solvedCount(lang: LangId, ids?: string[]): number {
  const ex = progress.langs[lang].exercises;
  if (!ids) return Object.values(ex).filter((e) => e.status === 'resuelto').length;
  return ids.filter((id) => ex[id]?.status === 'resuelto').length;
}

/** Records one "check" (running the tests). Returns the updated record. */
export function recordCheck(lang: LangId, id: string, passed: boolean): ExerciseProgress {
  const map = progress.langs[lang].exercises;
  const now = new Date().toISOString();
  const rec = (map[id] ??= {
    status: 'intentado',
    checks: 0,
    fails: 0,
    hintsUsed: 0,
    firstTry: false,
    solvedAt: null,
    lastAt: now,
    bestMs: null,
  });
  rec.checks += 1;
  rec.lastAt = now;
  if (!passed) rec.fails += 1;
  progress.langs[lang].lastExercise = id;
  return rec;
}

/** `extra` adds other data to the backup, like the ranking nickname. */
export function exportProgress(extra: Record<string, unknown> = {}): string {
  return JSON.stringify(
    { app: 'bitbloom', exportedAt: new Date().toISOString(), ...extra, progress: plain(progress) },
    null,
    2,
  );
}

export function importProgress(json: string): boolean {
  try {
    const data = JSON.parse(json);
    if (data?.app !== 'bitbloom' || !data.progress) return false;
    const base = emptyProgress();
    Object.assign(progress, base, data.progress, { games: migrateGameRecords(data.progress.games) });
    migrateRenames(progress.langs, progress.notes);
    return true;
  } catch {
    return false;
  }
}

export function resetProgress() {
  Object.assign(progress, emptyProgress());
}
