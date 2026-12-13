// The color themes as the pickers show them: a name, three colors for the swatch and, for the
// themes that change on their own, one line on how they change. The colors themselves live in
// src/styles/themes.css.
import type { ThemeId } from '$lib/state/settings.svelte';

export interface ThemeInfo {
  id: ThemeId;
  name: string;
  colors: string[];
  note?: string;
}

export const THEMES: ThemeInfo[] = [
  { id: 'auto', name: 'Automático', colors: ['#17111e', '#ecf2f5', '#ff5c8a'] },
  { id: 'noche', name: 'Noche', colors: ['#17111e', '#2a2134', '#ff5c8a'] },
  { id: 'dia', name: 'Día', colors: ['#ecf2f5', '#ffffff', '#3cc8f5'] },
  { id: 'contraste', name: 'Alto contraste', colors: ['#000000', '#ffffff', '#ffe600'] },
  { id: 'neon', name: 'Neón', colors: ['#0a0612', '#ff3df2', '#3df2ff'] },
  { id: 'bosque', name: 'Bosque', colors: ['#0e1a14', '#7ed957', '#e8c26b'] },
  {
    id: 'floracion',
    name: 'Floración',
    colors: ['oklch(0.9 0.06 150)', 'oklch(0.91 0.06 70)', 'oklch(0.88 0.07 350)'],
    note: 'Floración pasa de brote a flor a medida que cumples tu meta del día: empieza en verde menta y termina en rosa.',
  },
  {
    id: 'cielo',
    name: 'Cielo',
    colors: ['oklch(0.25 0.06 268)', 'oklch(0.33 0.07 230)', 'oklch(0.32 0.08 10)'],
    note: 'Cielo toma el color del cielo de esta hora: añil de noche, rosa al amanecer, azul a mediodía y vino al atardecer.',
  },
  {
    id: 'aurora',
    name: 'Aurora',
    colors: ['oklch(0.17 0.03 200)', 'oklch(0.62 0.13 150)', 'oklch(0.58 0.15 330)'],
    note: 'Aurora va de verde a violeta y magenta, y vuelve, en diez minutos. Se detiene mientras escribes código.',
  },
];
