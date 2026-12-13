// What the companion says and when. Rule based and fully local: it reacts to app events,
// keeps an eye on time (breaks, stuck, idle) and never needs an API key.
import { on } from '$lib/events';
import { settings } from '$lib/state/settings.svelte';
import { progress, today } from '$lib/state/progress.svelte';
import { nav, world } from '$lib/state/nav.svelte';
import { levelFromXp, stageForLevel, STAGES } from '$lib/gamification/levels';
import { ACHIEVEMENTS } from '$lib/gamification/achievements';
import { dayKey, daysBetween } from '$lib/gamification/dates';
import type { Mood } from './looks';
import { speak, stopVoice, typing } from './voice';
import * as P from './phrases';

interface Line {
  text: string;
  mood: Mood;
  priority: number;
}

export const companion = $state({
  /** Grows with every new line, so the same text said twice still restarts the typing. */
  line: 0,
  text: '',
  mood: 'idle' as Mood,
  talking: false,
  visible: false,
  menuOpen: false,
  sleeping: false,
});

const queue: Line[] = [];
let current: Line | null = null;
let hideTimer: ReturnType<typeof setTimeout> | undefined;
let talkTimer: ReturnType<typeof setTimeout> | undefined;
let moodTimer: ReturnType<typeof setTimeout> | undefined;

const vars = () => ({ name: settings.profile.name || 'tú', pip: settings.companion.name });
const personality = () => settings.companion.personality as P.Personality;

export function companionStage(): number {
  return stageForLevel(levelFromXp(progress.xp)).index;
}

/** Shows a line in the speech bubble (and speaks it). Higher priority interrupts. */
export function say(text: string, mood: Mood = 'idle', priority = 1) {
  if (!settings.companion.enabled) return;
  const chat = settings.companion.chattiness;
  if (chat === 'poco' && priority < 2) return;
  const line = { text: P.fill(text, vars()), mood, priority };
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
) {
  say(P.fill(P.pick(pool, personality()), { ...vars(), ...v }), mood, priority);
}

function show(line: Line) {
  clearTimeout(hideTimer);
  clearTimeout(talkTimer);
  clearTimeout(moodTimer);
  current = line;
  companion.sleeping = false;
  companion.line += 1;
  companion.text = line.text;
  companion.mood = line.mood;
  companion.visible = true;
  companion.talking = true;
  const dur = Math.max(speak(line.text, line.mood), typing(line.text).total);
  talkTimer = setTimeout(() => {
    companion.talking = false;
    moodTimer = setTimeout(() => (companion.mood = 'idle'), 2500);
  }, dur);
  hideTimer = setTimeout(
    () => {
      companion.visible = false;
      current = null;
      const next = queue.shift();
      if (next) setTimeout(() => show(next), 400);
    },
    dur + 4200 + Math.min(4000, line.text.length * 25),
  );
}

export function hideBubble() {
  clearTimeout(hideTimer);
  stopVoice();
  companion.visible = false;
  companion.talking = false;
  current = null;
  queue.length = 0;
}

export function sayJoke() {
  say(P.JOKES[Math.floor(Math.random() * P.JOKES.length)], 'happy', 3);
}

export function sayMotivation() {
  say(P.MOTIVATION[Math.floor(Math.random() * P.MOTIVATION.length)], 'happy', 3);
}

export function explainCurrentSection() {
  const key = nav.global ?? world().section;
  say(P.SECTION_INTRO[key] ?? 'Explora con calma, aquí no se rompe nada.', 'wave', 3);
}

let lastErrorKind: string | null = null;
export function giveTip() {
  const tips: Record<string, string> = {
    compile: 'Lee el primer error de la lista: los siguientes muchas veces son consecuencia de ese.',
    runtime:
      'Revisa los índices de tus arreglos y que no dividas por cero. Un printf antes de la línea problemática ayuda a encontrarlo.',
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
  );
}

function greeting() {
  const h = new Date().getHours();
  const slot = h >= 5 && h < 12 ? 'morning' : h < 20 ? 'afternoon' : h < 24 && h >= 20 ? 'night' : 'late';
  sayFrom(P.GREETING[slot as keyof typeof P.GREETING], {}, 'wave', 2);
  const soon = progress.agenda
    .filter((e) => !e.done && e.date >= dayKey())
    .map((e) => ({ e, d: daysBetween(dayKey(), e.date) }))
    .filter((x) => x.d <= 3)
    .sort((a, b) => a.d - b.d)[0];
  if (soon) {
    const when = soon.d === 0 ? 'hoy' : soon.d === 1 ? 'mañana' : `en ${soon.d} días`;
    sayFrom(P.AGENDA_SOON, { title: soon.e.title, when }, 'thinking', 2);
  }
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
      if (settings.companion.chattiness === 'mucho' || Math.random() < 0.35) {
        sayFrom(P.EXERCISE_INTRO, { min: e.minutes }, 'idle', 1);
      }
    }),

    on('code:ran', (e) => {
      if (e.where !== 'workspace') return;
      if (e.errorKind === 'compile' && e.title) {
        lastErrorKind = 'compile';
        sayFrom(P.COMPILE_ERROR, { line: e.line ?? '?', msg: e.title }, 'thinking', 2);
      } else if (e.errorKind === 'runtime' && e.title) {
        lastErrorKind = 'runtime';
        sayFrom(P.RUNTIME_ERROR, { title: e.title, detail: e.detail ?? '' }, 'surprised', 2);
      } else if (e.errorKind === 'timeout') {
        lastErrorKind = 'timeout';
        sayFrom(P.TIMEOUT, {}, 'thinking', 2);
      }
    }),

    on('exercise:checked', (e) => {
      if (e.passed) return;
      const rec = progress.langs[e.lang].exercises[e.id];
      const fails = rec?.fails ?? 0;
      lastErrorKind = e.errorKind ?? null;
      if (fails === 3) return sayFrom(P.MANY_FAILS, {}, 'thinking', 2);
      if (fails === 6) return sayFrom(P.VERY_MANY_FAILS, {}, 'sad', 2);
      if (e.errorKind === 'format') sayFrom(P.FORMAT, {}, 'thinking', 2);
      else if (e.errorKind === 'timeout') sayFrom(P.TIMEOUT, {}, 'thinking', 2);
      else if (e.errorKind === 'wrong') sayFrom(P.WRONG, {}, 'thinking', 2);
      else if (e.errorKind === 'runtime' && e.detail)
        say(`${e.detail}. Mira la pestaña Pruebas para ver en qué caso falló.`, 'surprised', 2);
    }),

    on('exercise:solved', (e) => {
      const rec = progress.langs[e.lang].exercises[e.id];
      if (e.firstTry) sayFrom(P.SOLVED_FIRST_TRY, { title: e.title }, 'celebrate', 3);
      else if ((rec?.fails ?? 0) >= 4) sayFrom(P.SOLVED_AFTER_STRUGGLE, { title: e.title }, 'celebrate', 3);
      else if (e.difficulty === 'dificil') sayFrom(P.SOLVED_HARD, { title: e.title }, 'celebrate', 3);
      else sayFrom(P.SOLVED, { title: e.title }, 'celebrate', 3);
    }),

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
          ),
        600,
      );
    }),
    on('challenge:finished', (e) => {
      setTimeout(
        () => sayFrom(P.CHALLENGE_DONE, { stars: e.stars }, e.stars >= 2 ? 'celebrate' : 'thinking', 3),
        900,
      );
    }),

    on('level:up', (e) => setTimeout(() => sayFrom(P.LEVEL_UP, { level: e.level }, 'celebrate', 4), 1200)),
    on('stage:up', (e) =>
      setTimeout(() => sayFrom(P.STAGE_UP, { stage: STAGES[e.stage].name }, 'celebrate', 5), 1600),
    ),
    on('achievement:unlocked', (e) => {
      const a = ACHIEVEMENTS.find((x) => x.id === e.id);
      if (a) setTimeout(() => sayFrom(P.ACHIEVEMENT, { title: a.title }, 'happy', 3), 2200);
    }),
    on('streak:extended', (e) => {
      if (e.current > 1) setTimeout(() => sayFrom(P.STREAK, { n: e.current }, 'happy', 3), 800);
    }),
    on('goal:reached', () => setTimeout(() => sayFrom(P.GOAL, {}, 'celebrate', 3), 600)),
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
        sayFrom(P.BREAK, { min: every }, 'happy', 2);
      }
    } else if (idle > 10 * 60 * 1000) {
      activeMinutes = 0;
    }
    if (idle > 4 * 60 * 1000 && !companion.talking) {
      companion.sleeping = true;
      companion.mood = 'sleep';
    }
    if (currentExercise && nav.worlds[nav.lang].section === 'practicar') {
      const [lang, ...rest] = currentExercise.split(':');
      const id = rest.join(':');
      const rec = progress.langs[lang as 'c' | 'python']?.exercises[id];
      const mins = (now - exerciseOpenedAt) / 60000;
      if (rec?.status !== 'resuelto' && idle < 2 * 60 * 1000) {
        if (
          mins > Math.max(12, exerciseMinutes * 2) &&
          (rec?.fails ?? 0) >= 2 &&
          !stuckWarned.has(currentExercise)
        ) {
          stuckWarned.add(currentExercise);
          sayFrom(P.STUCK, {}, 'thinking', 2);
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
