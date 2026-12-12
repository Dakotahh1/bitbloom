// The challenge in progress for each language. It lives in localStorage with a wall-clock
// deadline, so a reload or a visit to another section never pauses or resets the exam.
import type { LangId } from '$lib/content/types';
import { lsGet, lsSet } from '$lib/state/persist';

export interface ChallengeRunState {
  id: string;
  startedAt: number;
  deadline: number;
  solved: string[];
  current: string;
}

export interface ChallengeResult {
  id: string;
  solved: number;
  total: number;
  stars: number;
  seconds: number;
  timedOut: boolean;
  exercises: { id: string; title: string; solved: boolean }[];
  best: boolean;
}

const key = (lang: LangId) => `run:${lang}`;

export function loadRun(lang: LangId): ChallengeRunState | null {
  return lsGet<ChallengeRunState | null>(key(lang), null);
}

export function saveRun(lang: LangId, run: ChallengeRunState | null) {
  lsSet(key(lang), run);
}

/** 3 stars: everything solved. 2: at least 60 %. 1: at least one exercise. */
export function starsFor(solved: number, total: number): number {
  if (total === 0 || solved === 0) return 0;
  if (solved === total) return 3;
  return solved / total >= 0.6 ? 2 : 1;
}

export function formatClock(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
