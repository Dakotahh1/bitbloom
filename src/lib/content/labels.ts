import type { Difficulty } from './types';

type Tone = 'success' | 'sun' | 'pink';

export const DIFFICULTY: Record<Difficulty, { label: string; tone: Tone; color: string }> = {
  facil: { label: 'Fácil', tone: 'success', color: 'var(--lime)' },
  media: { label: 'Media', tone: 'sun', color: 'var(--sun)' },
  dificil: { label: 'Difícil', tone: 'pink', color: 'var(--pink)' },
};

/** Modules take the logo's petals in turn, in Learn and in Practice alike. */
export const MODULE_COLORS = ['c-lime', 'c-sky', 'c-sun', 'c-tangerine', 'c-pink', 'c-grape'] as const;
export const moduleColor = (index: number) => MODULE_COLORS[index % MODULE_COLORS.length];
