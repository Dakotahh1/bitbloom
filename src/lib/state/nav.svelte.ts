// Navigation state.
// Every language world remembers its own section, open lesson and open exercises, and
// sections stay mounted after the first visit, so switching tabs never resets your work.
import { flushSync } from 'svelte';
import type { LangId } from '$lib/content/types';
import { isLang, languageOrder, perWorld } from '$lib/languages/registry';
import { lsGet, lsSet, plain } from './persist';
import { currentExercise, currentLesson } from './renames';

export type SectionId = 'inicio' | 'aprender' | 'practicar' | 'desafios' | 'juegos' | 'progreso';
export type GlobalView = 'ajustes' | 'acerca';

export interface WorldNav {
  section: SectionId;
  /** `section` is a heading of the lesson to go to; the reader clears it once there. */
  learn: { topicId: string | null; lessonId: string | null; section?: string | null };
  practice: {
    open: string[];
    active: string | null;
    topic: string | null;
    difficulty: string | null;
    status: string | null;
  };
  challenges: { active: string | null };
  /** `open` is the game whose lobby is showing, `active` the one being played. */
  games: { open: string | null; active: string | null; levels: Record<string, number> };
  progress: { tab: 'resumen' | 'logros' | 'agenda' };
}

interface NavState {
  lang: LangId;
  global: GlobalView | null;
  worlds: Record<LangId, WorldNav>;
}

export const SECTIONS: SectionId[] = ['inicio', 'aprender', 'practicar', 'desafios', 'juegos', 'progreso'];

const defaultWorld = (): WorldNav => ({
  section: 'inicio',
  learn: { topicId: null, lessonId: null },
  practice: { open: [], active: null, topic: null, difficulty: null, status: null },
  challenges: { active: null },
  games: { open: null, active: null, levels: {} },
  progress: { tab: 'resumen' },
});

function restoreWorld(lang: LangId, saved: Partial<WorldNav> | undefined): WorldNav {
  const base = defaultWorld();
  const w = { ...base, ...saved };
  // Saved before games had lobbies and levels: fill in what is missing.
  w.games = { ...base.games, ...saved?.games };
  w.games.open ??= w.games.active;
  // What was open stays open, even if an update gave it another name.
  const { open, active } = w.practice;
  w.practice = {
    ...w.practice,
    open: [...new Set(open.map((id) => currentExercise(lang, id)))],
    active: active && currentExercise(lang, active),
  };
  const lessonId = w.learn.lessonId && currentLesson(lang, w.learn.lessonId);
  if (lessonId && lessonId !== w.learn.lessonId) w.learn = { topicId: lessonId.split('/')[0], lessonId };
  return w;
}

function restore(): NavState {
  const saved = lsGet<Partial<NavState> | null>('nav', null);
  const base: NavState = { lang: languageOrder[0], global: null, worlds: perWorld(() => defaultWorld()) };
  if (!saved) return base;
  return {
    lang: isLang(saved.lang) ? saved.lang : languageOrder[0],
    global: null,
    worlds: perWorld((l) => restoreWorld(l, saved.worlds?.[l])),
  };
}

export const nav = $state<NavState>(restore());

/** Sections that have been opened at least once (they stay mounted afterwards). */
export const mounted = $state<{ worlds: LangId[]; sections: Record<LangId, SectionId[]> }>({
  worlds: [nav.lang],
  sections: perWorld((l) => [nav.worlds[l].section]),
});

export const world = () => nav.worlds[nav.lang];

function markMounted() {
  if (!mounted.worlds.includes(nav.lang)) mounted.worlds.push(nav.lang);
  const list = mounted.sections[nav.lang];
  const s = nav.worlds[nav.lang].section;
  if (!list.includes(s)) list.push(s);
}

/** Runs a navigation change inside a View Transition when the browser supports it. */
type VT = { ready: Promise<void>; finished: Promise<void>; updateCallbackDone: Promise<void> };

function transition(mutate: () => void) {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => VT };
  const reduce = document.documentElement.dataset.motion === 'reduced';
  if (doc.startViewTransition && !reduce && document.visibilityState === 'visible') {
    const vt = doc.startViewTransition(() => {
      mutate();
      markMounted();
      flushSync();
    });
    // A transition can be skipped (hidden tab, another one starting): the update still runs.
    const ignore = () => {};
    vt.ready.catch(ignore);
    vt.finished.catch(ignore);
    vt.updateCallbackDone.catch(ignore);
  } else {
    mutate();
    markMounted();
  }
}

export function go(section: SectionId) {
  if (nav.global === null && world().section === section) return;
  transition(() => {
    nav.global = null;
    world().section = section;
  });
}

export function setLang(lang: LangId) {
  if (nav.lang === lang && nav.global === null) return;
  transition(() => {
    nav.global = null;
    nav.lang = lang;
  });
}

export function openGlobal(view: GlobalView) {
  transition(() => {
    nav.global = view;
  });
}

export function closeGlobal() {
  transition(() => {
    nav.global = null;
  });
}

export function openExercise(id: string, lang: LangId = nav.lang) {
  transition(() => {
    nav.global = null;
    nav.lang = lang;
    const w = nav.worlds[lang];
    w.section = 'practicar';
    if (!w.practice.open.includes(id)) w.practice.open.push(id);
    if (w.practice.open.length > 6) w.practice.open.splice(0, w.practice.open.length - 6);
    w.practice.active = id;
  });
}

export function closeExercise(id: string) {
  const w = world();
  const i = w.practice.open.indexOf(id);
  if (i < 0) return;
  w.practice.open.splice(i, 1);
  if (w.practice.active === id) w.practice.active = w.practice.open[Math.max(0, i - 1)] ?? null;
}

export function showExerciseList() {
  world().practice.active = null;
}

export function openLesson(
  topicId: string,
  lessonId: string | null = null,
  lang: LangId = nav.lang,
  section: string | null = null,
) {
  transition(() => {
    nav.global = null;
    nav.lang = lang;
    const w = nav.worlds[lang];
    w.section = 'aprender';
    w.learn.topicId = topicId;
    w.learn.lessonId = lessonId;
    w.learn.section = section;
  });
}

// ---- URL sync (#/c/practicar/<id>) so links and the back button work ----

function toHash(): string {
  if (nav.global) return `#/${nav.global}`;
  const w = world();
  let h = `#/${nav.lang}/${w.section}`;
  if (w.section === 'practicar' && w.practice.active) h += `/${encodeURIComponent(w.practice.active)}`;
  if (w.section === 'aprender' && w.learn.topicId) h += `/${encodeURIComponent(w.learn.topicId)}`;
  return h;
}

function fromHash(hash: string) {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  if (!parts.length) return;
  if (parts[0] === 'ajustes' || parts[0] === 'acerca') {
    nav.global = parts[0];
    return;
  }
  const lang = isLang(parts[0]) ? parts[0] : null;
  if (!lang) return;
  nav.global = null;
  nav.lang = lang;
  const section = parts[1] as SectionId | undefined;
  if (section && SECTIONS.includes(section)) {
    const w = nav.worlds[lang];
    w.section = section;
    const rest = parts.slice(2).join('/');
    if (section === 'practicar' && rest) {
      // Links from before an exercise changed its name still open it.
      const id = currentExercise(lang, rest);
      if (!w.practice.open.includes(id)) w.practice.open.push(id);
      w.practice.active = id;
    } else if (section === 'practicar') {
      w.practice.active = null;
    }
    if (section === 'aprender' && rest) w.learn.topicId = rest;
  }
  markMounted();
}

export function initNav() {
  if (location.hash) fromHash(location.hash);
  markMounted();

  let lastHash = toHash();
  history.replaceState(null, '', lastHash);

  $effect(() => {
    const snapshot = plain(nav);
    lsSet('nav', snapshot);
    const h = toHash();
    if (h !== lastHash) {
      const sectionChanged = h.split('/').slice(0, 3).join('/') !== lastHash.split('/').slice(0, 3).join('/');
      if (sectionChanged) history.pushState(null, '', h);
      else history.replaceState(null, '', h);
      lastHash = h;
    }
  });

  window.addEventListener('popstate', () => {
    transition(() => fromHash(location.hash));
    lastHash = toHash();
  });
}
