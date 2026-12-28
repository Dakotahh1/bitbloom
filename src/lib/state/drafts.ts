// Code drafts per exercise ("c:<exerciseId>", "python:playground", ...).
// Kept outside reactive state on purpose: the editor owns the live text, this only persists it.
import { idbGet, idbSave } from './persist';
import { migrateExerciseKeys } from './renames';

let cache: Record<string, string> = {};

export async function loadDrafts() {
  cache = await idbGet<Record<string, string>>('drafts', {});
  migrateExerciseKeys(cache);
}

export function getDraft(key: string): string | undefined {
  return cache[key];
}

export function setDraft(key: string, code: string) {
  cache[key] = code;
  idbSave('drafts', { ...cache }, 700);
}

export function deleteDraft(key: string) {
  delete cache[key];
  idbSave('drafts', { ...cache }, 100);
}

export function clearDrafts() {
  cache = {};
  idbSave('drafts', {}, 0);
}
