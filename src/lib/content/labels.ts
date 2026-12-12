import type { Difficulty } from './types';

type Tone = 'success' | 'sun' | 'pink';

export const DIFFICULTY: Record<Difficulty, { label: string; tone: Tone; color: string }> = {
  facil: { label: 'Fácil', tone: 'success', color: 'var(--lime)' },
  media: { label: 'Media', tone: 'sun', color: 'var(--sun)' },
  dificil: { label: 'Difícil', tone: 'pink', color: 'var(--pink)' },
};
