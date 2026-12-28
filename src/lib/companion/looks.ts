// Pip's customizable parts. Colors are fixed (not theme variables) so Pip keeps its
// identity on every theme.
export const BODIES = {
  lima: { base: '#c6f24e', light: '#e6fbaa', deep: '#86b318' },
  cielo: { base: '#3cc8f5', light: '#aeeafc', deep: '#1689b8' },
  sol: { base: '#ffc53d', light: '#ffe6a3', deep: '#d18f05' },
  coral: { base: '#ff7a8a', light: '#ffc6cd', deep: '#d4415a' },
  menta: { base: '#5ee6b8', light: '#bdf6e2', deep: '#1fa97c' },
  mandarina: { base: '#ff8a3d', light: '#ffc9a1', deep: '#d45c0c' },
  tinta: { base: '#7b8bff', light: '#c3cbff', deep: '#4152d9' },
} as const;

export type BodyId = keyof typeof BODIES;
export type LeafId = 'hoja' | 'trebol' | 'antena' | 'flor';
export type AccessoryId = 'ninguno' | 'lentes' | 'audifonos' | 'gorro' | 'birrete' | 'corona' | 'bufanda';
export type Mood = 'idle' | 'happy' | 'thinking' | 'sad' | 'surprised' | 'sleep' | 'celebrate' | 'wave';

export const INK = '#0b1015';

/** How wide Pip is while it helps, almost twice its usual size. */
export const BIG = 136;
