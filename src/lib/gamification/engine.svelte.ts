// Turns what you do into rewards: XP, levels, daily goal, streak, achievements and the
// spaced review queue. Everything reacts to events, so features never call it directly.
import { emit, on } from '$lib/events';
import type { LangId } from '$lib/content/types';
import { refill, regrow } from '$lib/companion/help/leaves';
import { courses } from '$lib/content/loader.svelte';
import { languageOrder } from '$lib/languages/registry';
import { progress, today } from '$lib/state/progress.svelte';
import { settings } from '$lib/state/settings.svelte';
import { toast } from '$lib/ui/toast.svelte';
import { ACHIEVEMENTS, type Achievement } from './achievements';
import { UNLOCKS, type Unlock } from './rewards';
import { dayKey, addDays } from './dates';
import { levelFromXp, stageForLevel, XP_BY_DIFFICULTY, XP_FIRST_TRY_BONUS, XP_LESSON } from './levels';
import { registerGoalDay } from './streak';

export interface Celebration {
  kind: 'level' | 'stage' | 'achievement';
  title: string;
  message: string;
  achievement?: Achievement;
  level?: number;
  stage?: number;
  unlocks?: string[];
}

/** Big moments shown one at a time by the Celebrations overlay. */
export const celebrations = $state<Celebration[]>([]);

export const GAME_XP_PER_DAY = 60;
const REVIEW_BOXES = [1, 3, 7, 16, 35];

function unlockedNames(): Set<string> {
  return new Set(UNLOCKS.filter((u) => u.test(progress)).map((u) => `${u.kind}:${u.id}`));
}

const KIND_NAME: Record<Unlock['kind'], string> = {
  theme: 'Tema',
  backdrop: 'Fondo',
  body: 'Color',
  leaf: 'Hoja',
  accessory: 'Accesorio',
};

function describeUnlocks(before: Set<string>): string[] {
  return UNLOCKS.filter((u) => !before.has(`${u.kind}:${u.id}`) && u.test(progress)).map(
    (u) => `${KIND_NAME[u.kind]}: ${u.name}`,
  );
}

export function award(amount: number, reason: string, quiet = false) {
  if (amount <= 0) return;
  const unlockedBefore = unlockedNames();
  const levelBefore = levelFromXp(progress.xp);
  const day = today();
  const goal = settings.learning.dailyGoal;
  const reachedBefore = day.xp >= goal;

  progress.xp += amount;
  day.xp += amount;
  progress.xpLog.unshift({ at: new Date().toISOString(), amount, reason });
  if (progress.xpLog.length > 200) progress.xpLog.length = 200;
  emit('xp:gained', { amount, reason });
  if (!quiet)
    toast({ title: `+${amount} XP`, message: reason, tone: 'reward', icon: 'star', duration: 3200 });

  const levelAfter = levelFromXp(progress.xp);
  if (levelAfter > levelBefore) {
    const stageBefore = stageForLevel(levelBefore);
    const stageAfter = stageForLevel(levelAfter);
    emit('level:up', { level: levelAfter });
    if (stageAfter.index > stageBefore.index) {
      emit('stage:up', { stage: stageAfter.index });
      celebrations.push({
        kind: 'stage',
        title: `${settings.companion.name} ahora es ${stageAfter.name}`,
        message: stageAfter.description,
        level: levelAfter,
        stage: stageAfter.index,
        unlocks: describeUnlocks(unlockedBefore),
      });
    } else {
      celebrations.push({
        kind: 'level',
        title: `Nivel ${levelAfter}`,
        message: 'Sigue así: cada nivel trae algo nuevo.',
        level: levelAfter,
        unlocks: describeUnlocks(unlockedBefore),
      });
    }
  }

  if (!reachedBefore && day.xp >= goal) {
    const r = registerGoalDay(progress.streak, dayKey());
    progress.streak = r.state;
    emit('goal:reached', { xp: day.xp });
    if (r.extended) emit('streak:extended', { current: r.state.current });
    toast({
      title: 'Meta del día cumplida',
      message:
        r.state.current > 1 ? `Racha de ${r.state.current} días.` : 'Mañana vuelve para empezar una racha.',
      tone: 'success',
      icon: 'flag',
      duration: 4500,
    });
    if (r.earnedFreeze) {
      toast({
        title: 'Ganaste un escudo de racha',
        message: 'Te protege si fallas un día.',
        tone: 'info',
        icon: 'snowflake',
      });
    }
  }

  checkAchievements();
}

function topicsCtx() {
  const list: { lang: LangId; id: string; exercises: string[] }[] = [];
  for (const lang of languageOrder) {
    for (const m of courses[lang]?.modules ?? [])
      for (const t of m.topics) list.push({ lang, id: t.id, exercises: t.exercises });
  }
  return list;
}

export function checkAchievements() {
  const ctx = { topics: topicsCtx(), now: new Date() };
  for (const a of ACHIEVEMENTS) {
    if (progress.achievements[a.id]) continue;
    let ok: boolean;
    try {
      ok = a.test(progress, ctx);
    } catch {
      ok = false;
    }
    if (!ok) continue;
    const before = unlockedNames();
    progress.achievements[a.id] = new Date().toISOString();
    emit('achievement:unlocked', { id: a.id });
    celebrations.push({
      kind: 'achievement',
      title: a.title,
      message: a.description,
      achievement: a,
      unlocks: describeUnlocks(before),
    });
  }
}

function bumpCounter(key: string, by = 1) {
  progress.counters[key] = (progress.counters[key] ?? 0) + by;
}

export function initEngine() {
  const offs = [
    on('code:ran', () => {
      bumpCounter('runs');
      if (!progress.achievements['hola-mundo']) checkAchievements();
    }),

    on('exercise:checked', (e) => {
      const rec = progress.langs[e.lang].exercises[e.id];
      if (!rec || !e.passed) return;
      const isChallenge = e.id.startsWith('desafio-');
      // Review queue: exercises that cost a lot come back later (spaced repetition).
      const review = progress.langs[e.lang].review[e.id];
      if (review && review.due <= dayKey()) {
        review.box = Math.min(review.box + 1, REVIEW_BOXES.length - 1);
        review.due = addDays(dayKey(), REVIEW_BOXES[review.box]);
        bumpCounter('reviews');
        award(5, `Repaso de "${e.title}"`);
      }
      if (rec.status === 'resuelto') return;

      rec.status = 'resuelto';
      rec.solvedAt = new Date().toISOString();
      rec.firstTry = rec.checks === 1;
      today().solved += 1;
      const hour = new Date().getHours();
      if (hour < 8 && hour >= 4) bumpCounter('early');
      if (hour < 4) bumpCounter('late');
      bumpCounter(`solved-${e.difficulty}`);
      if (rec.fails >= 3 && !isChallenge) {
        progress.langs[e.lang].review[e.id] = {
          box: 0,
          due: addDays(dayKey(), REVIEW_BOXES[0]),
          addedAt: dayKey(),
        };
      }

      refill(progress.help, dayKey());
      if (!rec.hintsUsed && regrow(progress.help, `${e.lang}:${e.id}`))
        emit('leaf:grown', { leaves: progress.help.leaves });

      const xp = XP_BY_DIFFICULTY[e.difficulty] + (rec.firstTry ? XP_FIRST_TRY_BONUS : 0);
      emit('exercise:solved', {
        id: e.id,
        lang: e.lang,
        title: e.title,
        difficulty: e.difficulty,
        firstTry: rec.firstTry,
        xp,
      });
      if (!isChallenge) award(xp, rec.firstTry ? `"${e.title}" a la primera` : `Resolviste "${e.title}"`);
      else checkAchievements();
    }),

    on('lesson:read', (e) => {
      const map = progress.langs[e.lang].lessons;
      if (map[e.id]) return;
      map[e.id] = dayKey();
      award(XP_LESSON, 'Lección leída', true);
    }),

    on('material:opened', () => bumpCounter('material')),

    on('game:finished', (e) => {
      if (e.score <= 0) return checkAchievements();
      const key = `games-xp-${dayKey()}`;
      const given = progress.counters[key] ?? 0;
      const xp = Math.min(Math.max(2, Math.round(e.score / 15)), 20, GAME_XP_PER_DAY - given);
      if (xp > 0) {
        progress.counters[key] = given + xp;
        award(xp, 'Minijuego');
      } else checkAchievements();
    }),

    on('challenge:finished', (e) => {
      const xp = [0, 20, 35, 50][e.stars] ?? 0;
      if (xp) award(xp, `Desafío con ${e.stars} estrella${e.stars === 1 ? '' : 's'}`);
      else checkAchievements();
    }),
  ];
  // Achievements that depend on data loaded before the engine started.
  setTimeout(checkAchievements, 1500);
  return () => offs.forEach((off) => off());
}

/** Exercises due for review today, oldest first. */
export function dueReviews(lang: LangId): string[] {
  const t = dayKey();
  return Object.entries(progress.langs[lang].review)
    .filter(([, r]) => r.due <= t)
    .sort((a, b) => a[1].due.localeCompare(b[1].due))
    .map(([id]) => id);
}
