// Last checks of each exercise with the code that was tested, so any version can be restored.
import { idbGet, idbSave } from './persist';
import { migrateExerciseKeys } from './renames';

export interface Attempt {
  at: string;
  passed: number;
  total: number;
  ok: boolean;
  code: string;
}

const MAX = 12;
let cache: Record<string, Attempt[]> = {};

export async function loadAttempts() {
  cache = await idbGet<Record<string, Attempt[]>>('attempts', {});
  migrateExerciseKeys(cache);
}

export function getAttempts(key: string): Attempt[] {
  return cache[key] ?? [];
}

export function addAttempt(key: string, a: Attempt) {
  const list = [a, ...(cache[key] ?? []).filter((x) => x.code !== a.code || x.ok !== a.ok)].slice(0, MAX);
  cache[key] = list;
  idbSave('attempts', { ...cache }, 500);
  return list;
}

export function clearAttempts() {
  cache = {};
  idbSave('attempts', {}, 0);
}
