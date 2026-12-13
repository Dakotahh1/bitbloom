// Things you unlock by playing: themes, backgrounds and looks for Pip. No shop, no currency:
// rewards come from levels and achievements only. The more striking ones come later.
import type { Progress } from '$lib/state/progress.svelte';
import { levelFromXp } from './levels';

export interface Unlock {
  kind: 'theme' | 'backdrop' | 'body' | 'leaf' | 'accessory';
  id: string;
  name: string;
  /** Human description of how to get it. */
  how: string;
  test: (p: Progress) => boolean;
}

const lvl = (n: number) => (p: Progress) => levelFromXp(p.xp) >= n;
const ach = (id: string) => (p: Progress) => !!p.achievements[id];

export const UNLOCKS: Unlock[] = [
  { kind: 'theme', id: 'neon', name: 'Neón', how: 'Llega al nivel 5', test: lvl(5) },
  { kind: 'theme', id: 'bosque', name: 'Bosque', how: 'Logro Jardinero', test: ach('jardinero') },
  { kind: 'theme', id: 'floracion', name: 'Floración', how: 'Llega al nivel 7', test: lvl(7) },
  { kind: 'theme', id: 'cielo', name: 'Cielo', how: 'Llega al nivel 11', test: lvl(11) },
  { kind: 'theme', id: 'aurora', name: 'Aurora', how: 'Llega al nivel 15', test: lvl(15) },

  { kind: 'backdrop', id: 'liso', name: 'Liso', how: 'Desde el inicio', test: () => true },
  { kind: 'backdrop', id: 'petalos', name: 'Pétalos', how: 'Desde el inicio', test: () => true },
  { kind: 'backdrop', id: 'simbolos', name: 'Símbolos', how: 'Llega al nivel 3', test: lvl(3) },
  { kind: 'backdrop', id: 'hojas', name: 'Hojas', how: 'Llega al nivel 6', test: lvl(6) },
  { kind: 'backdrop', id: 'bits', name: 'Bits en flor', how: 'Llega al nivel 9', test: lvl(9) },
  { kind: 'backdrop', id: 'viento', name: 'Pétalos al viento', how: 'Llega al nivel 13', test: lvl(13) },
  { kind: 'backdrop', id: 'jardin', name: 'Jardín', how: 'Llega al nivel 17', test: lvl(17) },

  { kind: 'body', id: 'lima', name: 'Lima', how: 'Desde el inicio', test: () => true },
  { kind: 'body', id: 'cielo', name: 'Cielo', how: 'Desde el inicio', test: () => true },
  { kind: 'body', id: 'sol', name: 'Sol', how: 'Llega al nivel 2', test: lvl(2) },
  { kind: 'body', id: 'coral', name: 'Coral', how: 'Llega al nivel 4', test: lvl(4) },
  { kind: 'body', id: 'menta', name: 'Menta', how: 'Logro Semana redonda', test: ach('racha-7') },
  { kind: 'body', id: 'mandarina', name: 'Mandarina', how: 'Logro Sin miedo', test: ach('sin-miedo') },
  { kind: 'body', id: 'tinta', name: 'Tinta', how: 'Llega al nivel 12', test: lvl(12) },

  { kind: 'leaf', id: 'hoja', name: 'Hoja', how: 'Desde el inicio', test: () => true },
  { kind: 'leaf', id: 'trebol', name: 'Trébol', how: 'Logro A la primera', test: ach('a-la-primera') },
  { kind: 'leaf', id: 'antena', name: 'Antena', how: 'Logro Hola, mundo', test: ach('hola-mundo') },
  { kind: 'leaf', id: 'flor', name: 'Flor', how: 'Llega a la etapa Flor (nivel 19)', test: lvl(19) },

  { kind: 'accessory', id: 'ninguno', name: 'Ninguno', how: 'Desde el inicio', test: () => true },
  { kind: 'accessory', id: 'lentes', name: 'Lentes', how: 'Llega al nivel 3', test: lvl(3) },
  { kind: 'accessory', id: 'audifonos', name: 'Audífonos', how: 'Logro Recreo', test: ach('recreo') },
  { kind: 'accessory', id: 'gorro', name: 'Gorro de lana', how: 'Logro Tres al hilo', test: ach('racha-3') },
  {
    kind: 'accessory',
    id: 'birrete',
    name: 'Birrete',
    how: 'Logro Tema dominado',
    test: ach('tema-dominado'),
  },
  { kind: 'accessory', id: 'corona', name: 'Corona', how: 'Logro Perfecto', test: ach('perfecto') },
  { kind: 'accessory', id: 'bufanda', name: 'Bufanda', how: 'Llega al nivel 8', test: lvl(8) },
];

export function isUnlocked(p: Progress, kind: Unlock['kind'], id: string): boolean {
  const u = UNLOCKS.find((x) => x.kind === kind && x.id === id);
  if (!u) return kind === 'theme';
  return u.test(p);
}
