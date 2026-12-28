// Tiny typed event bus. The workspace, games and challenges emit events; gamification and
// the companion listen. This keeps features decoupled and easy to extend.
import type { Difficulty, LangId } from '$lib/content/types';

export type ErrorKind = 'compile' | 'runtime' | 'timeout' | 'wrong' | 'format' | 'restriction';

export interface AppEvents {
  'app:ready': { firstRun: boolean };
  'section:visited': { section: string; lang: LangId; first: boolean };
  'exercise:opened': { id: string; lang: LangId; title: string; minutes: number };
  'code:ran': {
    lang: LangId;
    ok: boolean;
    where: 'lesson' | 'workspace' | 'challenge' | 'playground';
    errorKind?: ErrorKind;
    title?: string;
    detail?: string;
    line?: number;
  };
  'exercise:checked': {
    id: string;
    lang: LangId;
    passed: boolean;
    passedCount: number;
    total: number;
    attempt: number;
    errorKind?: ErrorKind;
    detail?: string;
    title: string;
    difficulty: Difficulty;
    hintsUsed: number;
    usedPrompts: boolean;
  };
  'exercise:solved': {
    id: string;
    lang: LangId;
    title: string;
    difficulty: Difficulty;
    firstTry: boolean;
    xp: number;
  };
  'hint:revealed': { id: string; lang: LangId; index: number };
  /** An exercise solved without help gave Pip one of its daily leaves back. */
  'leaf:grown': { leaves: number };
  'lesson:read': { id: string; lang: LangId };
  'quiz:answered': { correct: boolean };
  'material:opened': { lang: LangId };
  'solution:viewed': { id: string; lang: LangId };
  'game:finished': { game: string; lang: LangId; level: number; score: number; ms: number; best: boolean };
  'challenge:finished': { id: string; lang: LangId; solved: number; total: number; stars: number };
  'xp:gained': { amount: number; reason: string };
  'level:up': { level: number };
  'stage:up': { stage: number };
  'achievement:unlocked': { id: string };
  'streak:extended': { current: number };
  'goal:reached': { xp: number };
  'companion:say': { text: string; mood?: string; priority?: number };
}

type Handler<K extends keyof AppEvents> = (payload: AppEvents[K]) => void;

const handlers = new Map<keyof AppEvents, Set<Handler<any>>>();

export function on<K extends keyof AppEvents>(event: K, handler: Handler<K>): () => void {
  let set = handlers.get(event);
  if (!set) handlers.set(event, (set = new Set()));
  set.add(handler);
  return () => set!.delete(handler);
}

export function emit<K extends keyof AppEvents>(event: K, payload: AppEvents[K]) {
  for (const h of handlers.get(event) ?? []) {
    try {
      h(payload);
    } catch (e) {
      console.error(`[events] ${String(event)} handler failed`, e);
    }
  }
}
