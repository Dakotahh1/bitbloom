// What the companion says and when. Rule based and fully local: it reacts to app events,
// keeps an eye on time (breaks, stuck, idle) and never needs an API key.
//
// Pip speaks without being asked only for things that matter (a level, an achievement,
// the daily goal, a record, the end of a challenge). Help about an error waits as a light
// bulb on Pip until you ask for it, and small talk only happens if you choose a chatty Pip.
// While a game or a timed challenge is being played, those lines wait until it ends.
import type { LangId } from '$lib/content/types';
import { on } from '$lib/events';
import { settings } from '$lib/state/settings.svelte';
import { progress, today } from '$lib/state/progress.svelte';
import { nav, world } from '$lib/state/nav.svelte';
import { levelFromXp, stageForLevel, STAGES } from '$lib/gamification/levels';
import { ACHIEVEMENTS } from '$lib/gamification/achievements';
import { dayKey, daysBetween } from '$lib/gamification/dates';
import type { Mood } from './looks';
import { typingDuration } from './typing';
import * as P from './phrases';

/** Why Pip says something: you asked, something important happened, or plain small talk. */
export type Kind = 'asked' | 'moment' | 'chat';

/** What Pip's card opens on when you take the offer that comes with a tip. */
export type Offer = 'menu' | 'result';

interface Line {
  text: string;
  mood: Mood;
  priority: number;
  kind: Kind;
  offer?: Offer | null;
}

/** Small talk never comes closer together than this. */
const CHAT_GAP_MS = 90_000;
/** A kept tip is dropped after this long: by then it is about something else. */
const TIP_TTL_MS = 15 * 60_000;

export const companion = $state({
  /** Grows with every new line, so the same text said twice still restarts the typing. */
  line: 0,
  text: '',
  mood: 'idle' as Mood,
  talking: false,
  visible: false,
  menuOpen: false,
  sleeping: false,
  /** Help Pip keeps for when you ask, shown as a light bulb next to it. Empty when there is none. */
  tip: '',
  /** The help that goes with the line in the bubble, offered as a button. */
  offer: null as Offer | null,
});

const queue: Line[] = [];
let current: Line | null = null;
let hideTimer: ReturnType<typeof setTimeout> | undefined;
let talkTimer: ReturnType<typeof setTimeout> | undefined;
let moodTimer: ReturnType<typeof setTimeout> | undefined;
let lastChat = 0;
let tipAt = 0;
let tipOffer: Offer | null = null;

const vars = () => ({ name: settings.profile.name || 'tú', pip: settings.companion.name });
const personality = () => settings.companion.personality as P.Personality;

export function companionStage(): number {
  return stageForLevel(levelFromXp(progress.xp)).index;
}

function allowed(kind: Kind): boolean {
  const when = settings.companion.chattiness;
  if (kind === 'asked') return true;
  if (kind === 'moment') return when !== 'nunca';
  return when === 'normal';
}

/**
 * Something is being played on screen: a game round or a timed challenge. A section you left
 * stays mounted but hidden, and does not count.
 */
const hushed = () =>
  typeof document !== 'undefined' &&
  [...document.querySelectorAll('[data-pip-hush]')].some((el) => !el.closest('[hidden]'));

let held: (Line & { at: number }) | null = null;
let heldTimer: ReturnType<typeof setInterval> | undefined;
/** A line kept longer than this (a long challenge) is old news by the end, and is dropped. */
const HELD_MAX_MS = 10 * 60_000;

/** Keeps the most important line until the round ends, then says it. */
function hold(line: Line) {
  if (!held || line.priority >= held.priority) held = { ...line, at: Date.now() };
  if (heldTimer) return;
  heldTimer = setInterval(() => {
    if (hushed()) return;
    clearInterval(heldTimer);
    heldTimer = undefined;
    const line = held;
    held = null;
    if (line && Date.now() - line.at < HELD_MAX_MS) say(line.text, line.mood, line.priority, 'moment');
  }, 1000);
}

/** Shows a line in the speech bubble when the talk setting allows it. Higher priority interrupts. */
export function say(
  text: string,
  mood: Mood = 'idle',
  priority = 1,
  kind: Kind = 'chat',
  offer: Offer | null = null,
) {
  if (!settings.companion.enabled || !text) return;
  const now = Date.now();
  if (!allowed(kind) || (kind === 'chat' && now - lastChat < CHAT_GAP_MS)) {
    // A quiet Pip still cheers with a flip, it just keeps the words.
    if (mood === 'celebrate') react('celebrate');
    return;
  }
  if (kind !== 'asked' && hushed()) {
    // Nothing unasked covers the board mid-round: important lines wait, small talk is dropped.
    if (kind === 'moment') hold({ text: P.fill(text, vars()), mood, priority, kind });
    return;
  }
  if (kind === 'chat') lastChat = now;
  const line: Line = { text: P.fill(text, vars()), mood, priority, kind, offer };
  if (current && priority <= current.priority && companion.talking) {
    if (queue.length < 3) queue.push(line);
    return;
  }
  show(line);
}

function sayFrom(
  pool: Parameters<typeof P.pick>[0],
  v: Record<string, string | number>,
  mood: Mood = 'idle',
  priority = 1,
  kind: Kind = 'chat',
) {
  say(P.fill(P.pick(pool, personality()), { ...vars(), ...v }), mood, priority, kind);
}

/** Changes Pip's face for a moment without saying anything. */
function react(mood: Mood) {
  if (companion.visible) return;
  clearTimeout(moodTimer);
  companion.mood = mood;
  moodTimer = setTimeout(() => (companion.mood = 'idle'), 2500);
}

/**
 * Keeps a piece of help for later: a light bulb appears on Pip and its menu offers it.
 * A chatty Pip also says it right away (as small talk, so not more than once in a while).
 */
function keepTip(
  pool: Parameters<typeof P.pick>[0],
  v: Record<string, string | number>,
  mood: Mood = 'thinking',
  offer: Offer | null = null,
) {
  const text = P.fill(P.pick(pool, personality()), { ...vars(), ...v });
  companion.tip = text;
  tipOffer = offer;
  tipAt = Date.now();
  if (allowed('chat') && !hushed() && Date.now() - lastChat >= CHAT_GAP_MS) {
    companion.tip = '';
    say(text, mood, 2, 'chat', offer);
  }
}

export function clearTip() {
  companion.tip = '';
  tipOffer = null;
}

/** Says the kept tip, if there is one. */
export function sayTip() {
  const text = companion.tip;
  companion.tip = '';
  if (text) say(text, 'thinking', 3, 'asked', tipOffer);
}

function show(line: Line) {
  clearTimeout(hideTimer);
  clearTimeout(talkTimer);
  clearTimeout(moodTimer);
  current = line;
  companion.sleeping = false;
  companion.line += 1;
  companion.text = line.text;
  companion.offer = line.offer ?? null;
  companion.mood = line.mood;
  companion.visible = true;
  companion.talking = true;
  const dur = typingDuration(line.text);
  talkTimer = setTimeout(() => {
    companion.talking = false;
    moodTimer = setTimeout(() => (companion.mood = 'idle'), 2500);
  }, dur);
  hideTimer = setTimeout(
    () => {
      companion.visible = false;
      current = null;
      const next = queue.shift();
      if (next) setTimeout(() => showWhenFree(next), 400);
    },
    dur + 4200 + Math.min(4000, line.text.length * 25),
  );
}

/** Shows a line that waited its turn, unless a round started meanwhile: then it waits for the end. */
function showWhenFree(line: Line) {
  if (line.kind === 'asked' || !hushed()) return show(line);
  for (const waiting of [line, ...queue.splice(0)]) if (waiting.kind === 'moment') hold(waiting);
}

export function hideBubble() {
  clearTimeout(hideTimer);
  companion.visible = false;
  companion.talking = false;
  current = null;
  queue.length = 0;
}

/**
 * A round is starting, so the bubble closes and leaves the board clear. A line still being
 * typed and the ones waiting their turn are said when the round ends, if they matter.
 */
export function clearForRound() {
  const unread = companion.talking && current ? [current, ...queue] : [...queue];
  hideBubble();
  for (const line of unread) if (line.kind === 'moment') hold(line);
}

export function sayJoke() {
  say(P.JOKES[Math.floor(Math.random() * P.JOKES.length)], 'happy', 3, 'asked');
}

export function sayMotivation() {
  say(P.MOTIVATION[Math.floor(Math.random() * P.MOTIVATION.length)], 'happy', 3, 'asked');
}

export function explainCurrentSection() {
  const key = nav.global ?? world().section;
  say(P.SECTION_INTRO[key] ?? 'Explora con calma, aquí no se rompe nada.', 'wave', 3, 'asked');
}

let lastErrorKind: string | null = null;
export function giveTip() {
  if (companion.tip) return sayTip();
  const tips: Record<string, string> = {
    compile: 'Lee el primer error de la lista: los siguientes muchas veces son consecuencia de ese.',
    runtime:
      'Revisa que tus índices existan y que no dividas por cero. Mostrar las variables justo antes de esa línea ayuda a encontrarlo.',
    timeout:
      'Revisa que la variable de tu ciclo cambie en cada vuelta y que la condición algún día sea falsa.',
    wrong: 'Haz el ejemplo a mano y compáralo con lo que imprime tu programa, paso a paso.',
    format: 'Mira con lupa los espacios, saltos de línea, mayúsculas y la cantidad de decimales.',
  };
  say(
    tips[lastErrorKind ?? ''] ??
      'Antes de escribir código, resuelve un ejemplo a mano. Después tradúcelo línea por línea.',
    'thinking',
    3,
    'asked',
  );
}

/** Small talk when the app opens: a test coming up is worth more than a hello. */
function greeting() {
  const soon = progress.agenda
    .filter((e) => !e.done && e.date >= dayKey())
    .map((e) => ({ e, d: daysBetween(dayKey(), e.date) }))
    .filter((x) => x.d <= 3)
    .sort((a, b) => a.d - b.d)[0];
  if (soon) {
    const when = soon.d === 0 ? 'hoy' : soon.d === 1 ? 'mañana' : `en ${soon.d} días`;
    return sayFrom(P.AGENDA_SOON, { title: soon.e.title, when }, 'thinking', 2);
  }
  const h = new Date().getHours();
  const slot = h >= 5 && h < 12 ? 'morning' : h < 20 ? 'afternoon' : h < 24 && h >= 20 ? 'night' : 'late';
  sayFrom(P.GREETING[slot as keyof typeof P.GREETING], {}, 'wave', 2);
}

export function initBrain() {
  let exerciseOpenedAt = 0;
  let exerciseMinutes = 10;
  let currentExercise: string | null = null;
  let stuckWarned = new Set<string>();
  let overtimeWarned = new Set<string>();
  let lastActivity = Date.now();
  let activeMinutes = 0;

  const offs = [
    on('app:ready', () => {
      // On the very first run the onboarding introduces Pip instead.
      if (settings.profile.onboarded) setTimeout(greeting, 900);
    }),

    on('section:visited', (e) => {
      const key = `intro:${e.section}`;
      if (progress.seenTips.includes(key)) return;
      progress.seenTips.push(key);
      setTimeout(() => say(P.SECTION_INTRO[e.section] ?? '', 'wave', 2), 500);
    }),

    on('exercise:opened', (e) => {
      currentExercise = `${e.lang}:${e.id}`;
      exerciseOpenedAt = Date.now();
      exerciseMinutes = e.minutes;
      clearTip();
      if (Math.random() < 0.35) sayFrom(P.EXERCISE_INTRO, { min: e.minutes }, 'idle', 1);
    }),

    on('code:ran', (e) => {
      if (e.where !== 'workspace') return;
      if (e.errorKind === 'compile' && e.title) {
        lastErrorKind = 'compile';
        keepTip(P.COMPILE_ERROR, { line: e.line ?? '?', msg: e.title });
      } else if (e.errorKind === 'runtime' && e.title) {
        lastErrorKind = 'runtime';
        keepTip(P.RUNTIME_ERROR, { title: e.title, detail: e.detail ?? '' }, 'surprised');
      } else if (e.errorKind === 'timeout') {
        lastErrorKind = 'timeout';
        keepTip(P.TIMEOUT, {});
      }
    }),

    on('exercise:checked', (e) => {
      if (e.passed) return;
      const rec = progress.langs[e.lang].exercises[e.id];
      const fails = rec?.fails ?? 0;
      lastErrorKind = e.errorKind ?? null;
      if (fails === 3) return keepTip(P.MANY_FAILS, {}, 'thinking', 'menu');
      if (fails === 6) return keepTip(P.VERY_MANY_FAILS, {}, 'sad', 'menu');
      if (e.errorKind === 'restriction') keepTip(P.RESTRICTION, {});
      else if (e.errorKind === 'format') keepTip(P.FORMAT, {}, 'thinking', 'result');
      else if (e.errorKind === 'timeout') keepTip(P.TIMEOUT, {});
      else if (e.errorKind === 'wrong') keepTip(P.WRONG, {}, 'thinking', 'result');
      else if (e.errorKind === 'runtime' && e.detail)
        keepTip(
          { entusiasta: [`${e.detail}. Mira la pestaña Pruebas para ver en qué caso falló.`] },
          {},
          'surprised',
        );
    }),

    on('exercise:solved', (e) => {
      clearTip();
      const rec = progress.langs[e.lang].exercises[e.id];
      // Beating a hard one, or one that took many tries, deserves a word; the rest a quick cheer.
      if ((rec?.fails ?? 0) >= 4)
        sayFrom(P.SOLVED_AFTER_STRUGGLE, { title: e.title }, 'celebrate', 3, 'moment');
      else if (e.difficulty === 'dificil')
        sayFrom(P.SOLVED_HARD, { title: e.title }, 'celebrate', 3, 'moment');
      else if (e.firstTry) sayFrom(P.SOLVED_FIRST_TRY, { title: e.title }, 'celebrate', 3);
      else sayFrom(P.SOLVED, { title: e.title }, 'celebrate', 3);
    }),

    on('leaf:grown', () => sayFrom(P.LEAF_GROWN, {}, 'celebrate', 2)),

    on('hint:revealed', () => {
      if (Math.random() < 0.5) sayFrom(P.HINT_TAKEN, {}, 'happy', 1);
    }),

    on('quiz:answered', (e) => {
      if (Math.random() < 0.6)
        sayFrom(e.correct ? P.QUIZ_RIGHT : P.QUIZ_WRONG, {}, e.correct ? 'happy' : 'thinking', 1);
    }),

    on('game:finished', (e) => {
      const pool = e.score <= 0 ? P.GAME_ZERO : e.best ? P.GAME_RECORD : P.GAME_DONE;
      setTimeout(
        () =>
          sayFrom(
            pool,
            { score: e.score },
            e.best ? 'celebrate' : e.score > 0 ? 'happy' : 'thinking',
            e.best ? 3 : 1,
            e.best && e.score > 0 ? 'moment' : 'chat',
          ),
        600,
      );
    }),
    on('challenge:finished', (e) => {
      setTimeout(
        () =>
          sayFrom(P.CHALLENGE_DONE, { stars: e.stars }, e.stars >= 2 ? 'celebrate' : 'thinking', 3, 'moment'),
        900,
      );
    }),

    on('level:up', (e) =>
      setTimeout(() => sayFrom(P.LEVEL_UP, { level: e.level }, 'celebrate', 4, 'moment'), 1200),
    ),
    on('stage:up', (e) =>
      setTimeout(() => sayFrom(P.STAGE_UP, { stage: STAGES[e.stage].name }, 'celebrate', 5, 'moment'), 1600),
    ),
    on('achievement:unlocked', (e) => {
      const a = ACHIEVEMENTS.find((x) => x.id === e.id);
      if (a) setTimeout(() => sayFrom(P.ACHIEVEMENT, { title: a.title }, 'happy', 3, 'moment'), 2200);
    }),
    on('streak:extended', (e) => {
      if (e.current > 1) setTimeout(() => sayFrom(P.STREAK, { n: e.current }, 'happy', 3), 800);
    }),
    on('goal:reached', () => setTimeout(() => sayFrom(P.GOAL, {}, 'celebrate', 3, 'moment'), 600)),
  ];

  const markActive = () => {
    const wasIdle = Date.now() - lastActivity > 4 * 60 * 1000;
    lastActivity = Date.now();
    if (companion.sleeping && wasIdle) {
      companion.sleeping = false;
      companion.mood = 'idle';
      if (Math.random() < 0.5) sayFrom(P.WAKE, {}, 'wave', 1);
    }
  };
  window.addEventListener('pointerdown', markActive, { passive: true });
  window.addEventListener('keydown', markActive, { passive: true });

  // Every 30 s: study minutes, breaks, idle and stuck detection.
  const tick = setInterval(() => {
    const now = Date.now();
    const idle = now - lastActivity;
    if (idle < 2 * 60 * 1000 && document.visibilityState === 'visible') {
      today().minutes += 0.5;
      activeMinutes += 0.5;
      const every = settings.learning.breakReminderMin;
      if (every > 0 && activeMinutes >= every) {
        activeMinutes = 0;
        // You asked for this reminder in the settings, so it counts as important.
        sayFrom(P.BREAK, { min: every }, 'happy', 2, 'moment');
      }
    } else if (idle > 10 * 60 * 1000) {
      activeMinutes = 0;
    }
    if (idle > 4 * 60 * 1000 && !companion.talking) {
      companion.sleeping = true;
      companion.mood = 'sleep';
    }
    if (companion.tip && now - tipAt > TIP_TTL_MS) clearTip();
    if (currentExercise && nav.worlds[nav.lang].section === 'practicar') {
      const [lang, ...rest] = currentExercise.split(':');
      const id = rest.join(':');
      const rec = progress.langs[lang as LangId]?.exercises[id];
      const mins = (now - exerciseOpenedAt) / 60000;
      if (rec?.status !== 'resuelto' && idle < 2 * 60 * 1000) {
        if (
          mins > Math.max(12, exerciseMinutes * 2) &&
          (rec?.fails ?? 0) >= 2 &&
          !stuckWarned.has(currentExercise)
        ) {
          stuckWarned.add(currentExercise);
          keepTip(P.STUCK, {}, 'thinking', 'menu');
        } else if (mins > exerciseMinutes * 2.5 && !overtimeWarned.has(currentExercise)) {
          overtimeWarned.add(currentExercise);
          sayFrom(P.OVERTIME, { min: exerciseMinutes }, 'thinking', 1);
        }
      }
    }
  }, 30000);

  return () => {
    offs.forEach((off) => off());
    clearInterval(tick);
    window.removeEventListener('pointerdown', markActive);
    window.removeEventListener('keydown', markActive);
    stuckWarned = new Set();
    overtimeWarned = new Set();
  };
}
