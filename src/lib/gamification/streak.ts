import { daysBetween } from './dates';

export interface StreakState {
  current: number;
  best: number;
  lastDay: string | null;
  freezes: number;
}

export interface StreakUpdate {
  state: StreakState;
  extended: boolean;
  usedFreeze: boolean;
  earnedFreeze: boolean;
}

export const MAX_FREEZES = 2;

/**
 * Called when the daily goal is reached on `today`. A day missed in between can be covered
 * by a streak shield ("escudo"), earned every 7 consecutive days.
 */
export function registerGoalDay(prev: StreakState, today: string): StreakUpdate {
  const state = { ...prev };
  let usedFreeze = false;
  let earnedFreeze = false;

  if (state.lastDay === today) return { state, extended: false, usedFreeze, earnedFreeze };

  const gap = state.lastDay ? daysBetween(state.lastDay, today) : Infinity;
  if (gap === 1) state.current += 1;
  else if (gap === 2 && state.freezes > 0) {
    state.freezes -= 1;
    state.current += 1;
    usedFreeze = true;
  } else state.current = 1;

  state.lastDay = today;
  state.best = Math.max(state.best, state.current);
  if (state.current > 0 && state.current % 7 === 0 && state.freezes < MAX_FREEZES) {
    state.freezes += 1;
    earnedFreeze = true;
  }
  return { state, extended: true, usedFreeze, earnedFreeze };
}

/** The streak shown to the user: it is broken if the last goal day is too far in the past. */
export function visibleStreak(s: StreakState, today: string): number {
  if (!s.lastDay) return 0;
  const gap = daysBetween(s.lastDay, today);
  if (gap <= 1) return s.current;
  if (gap === 2 && s.freezes > 0) return s.current;
  return 0;
}
