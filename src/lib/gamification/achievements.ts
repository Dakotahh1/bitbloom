// Achievements: small goals that reward steady, varied practice (not grinding).
import type { LangId } from '$lib/content/types';
import type { IconName } from '$lib/icons';
import { runtimeOf } from '$lib/languages/registry';
import type { Progress } from '$lib/state/progress.svelte';
import { levelFromXp } from './levels';

export type Tier = 'bronce' | 'plata' | 'oro';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  tier: Tier;
  /** Hidden until unlocked (shows as "???"). */
  secret?: boolean;
  test: (p: Progress, ctx: Ctx) => boolean;
}

export interface Ctx {
  /** Every exercise id of each language that belongs to a regular topic, grouped by topic. */
  topics: { lang: LangId; id: string; exercises: string[] }[];
  now: Date;
}

const worlds = (p: Progress) => Object.values(p.langs);
const solved = (p: Progress) =>
  worlds(p)
    .flatMap((l) => Object.values(l.exercises))
    .filter((e) => e.status === 'resuelto');
const counter = (p: Progress, k: string) => p.counters[k] ?? 0;

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'hola-mundo',
    title: 'Hola, mundo',
    description: 'Ejecuta tu primer programa.',
    icon: 'terminal-window',
    tier: 'bronce',
    test: (p) => counter(p, 'runs') >= 1,
  },
  {
    id: 'primer-brote',
    title: 'Primer brote',
    description: 'Resuelve tu primer ejercicio.',
    icon: 'plant',
    tier: 'bronce',
    test: (p) => solved(p).length >= 1,
  },
  {
    id: 'jardinero',
    title: 'Jardinero',
    description: 'Resuelve 10 ejercicios.',
    icon: 'leaf',
    tier: 'plata',
    test: (p) => solved(p).length >= 10,
  },
  {
    id: 'bosque',
    title: 'Bosque',
    description: 'Resuelve 40 ejercicios.',
    icon: 'tree',
    tier: 'oro',
    test: (p) => solved(p).length >= 40,
  },
  {
    id: 'a-la-primera',
    title: 'A la primera',
    description: 'Resuelve un ejercicio en el primer intento.',
    icon: 'target',
    tier: 'bronce',
    test: (p) => solved(p).some((e) => e.firstTry),
  },
  {
    id: 'punteria',
    title: 'Puntería',
    description: 'Resuelve 10 ejercicios en el primer intento.',
    icon: 'crosshair',
    tier: 'plata',
    test: (p) => solved(p).filter((e) => e.firstTry).length >= 10,
  },
  {
    id: 'sin-miedo',
    title: 'Sin miedo',
    description: 'Resuelve un ejercicio difícil.',
    icon: 'lightning',
    tier: 'plata',
    test: (p) => counter(p, 'solved-dificil') >= 1,
  },
  {
    id: 'persistente',
    title: 'Persistente',
    description: 'Resuelve un ejercicio después de 5 intentos fallidos.',
    icon: 'repeat',
    tier: 'plata',
    test: (p) => solved(p).some((e) => e.fails >= 5),
  },
  {
    id: 'por-mi-cuenta',
    title: 'Por mi cuenta',
    description: 'Resuelve 10 ejercicios sin ver pistas.',
    icon: 'brain',
    tier: 'plata',
    test: (p) => solved(p).filter((e) => e.hintsUsed === 0).length >= 10,
  },
  {
    id: 'racha-3',
    title: 'Tres al hilo',
    description: 'Cumple tu meta diaria 3 días seguidos.',
    icon: 'fire',
    tier: 'bronce',
    test: (p) => p.streak.best >= 3,
  },
  {
    id: 'racha-7',
    title: 'Semana redonda',
    description: 'Cumple tu meta 7 días seguidos.',
    icon: 'fire',
    tier: 'plata',
    test: (p) => p.streak.best >= 7,
  },
  {
    id: 'racha-30',
    title: 'Imparable',
    description: 'Cumple tu meta 30 días seguidos.',
    icon: 'fire',
    tier: 'oro',
    test: (p) => p.streak.best >= 30,
  },
  {
    id: 'dia-cumplido',
    title: 'Día cumplido',
    description: 'Alcanza tu meta diaria por primera vez.',
    icon: 'flag',
    tier: 'bronce',
    test: (p) => p.streak.best >= 1,
  },
  {
    id: 'maraton',
    title: 'Maratón',
    description: 'Gana 150 XP en un solo día.',
    icon: 'rocket-launch',
    tier: 'plata',
    test: (p) => Object.values(p.activity).some((d) => d.xp >= 150),
  },
  {
    id: 'bilingue',
    title: 'Bilingüe',
    description: 'Resuelve ejercicios en dos lenguajes distintos.',
    icon: 'globe-hemisphere-west',
    tier: 'plata',
    // Two worlds that share a language (Python and Python para datos, C and Estructuras en C) count once.
    test: (p) =>
      new Set(
        (Object.keys(p.langs) as LangId[])
          .filter((l) => Object.values(p.langs[l].exercises).some((e) => e.status === 'resuelto'))
          .map(runtimeOf),
      ).size >= 2,
  },
  {
    id: 'lector',
    title: 'Lector',
    description: 'Lee 10 lecciones.',
    icon: 'books',
    tier: 'bronce',
    test: (p) => worlds(p).reduce((n, l) => n + Object.keys(l.lessons).length, 0) >= 10,
  },
  {
    id: 'tema-dominado',
    title: 'Tema dominado',
    description: 'Resuelve todos los ejercicios de un tema.',
    icon: 'seal-check',
    tier: 'plata',
    test: (p, c) =>
      c.topics.some(
        (t) =>
          t.exercises.length > 0 &&
          t.exercises.every((id) => p.langs[t.lang].exercises[id]?.status === 'resuelto'),
      ),
  },
  {
    id: 'recreo',
    title: 'Recreo',
    description: 'Juega un minijuego.',
    icon: 'game-controller',
    tier: 'bronce',
    test: (p) => Object.values(p.games).some((g) => g.plays > 0),
  },
  {
    id: 'ojo-de-halcon',
    title: 'Ojo de halcón',
    description: 'Consigue 120 puntos en Predice la salida.',
    icon: 'eye',
    tier: 'plata',
    test: (p) => Object.entries(p.games).some(([k, g]) => k.split(':')[1] === 'outputRush' && g.best >= 120),
  },
  {
    id: 'cazabichos',
    title: 'Cazabichos',
    description: 'Consigue 120 puntos en Caza el bug.',
    icon: 'bug',
    tier: 'plata',
    test: (p) => Object.entries(p.games).some(([k, g]) => k.split(':')[1] === 'bugHunt' && g.best >= 120),
  },
  {
    id: 'bajo-presion',
    title: 'Bajo presión',
    description: 'Termina un desafío con tiempo.',
    icon: 'timer',
    tier: 'bronce',
    test: (p) => worlds(p).some((l) => Object.values(l.challenges).length > 0),
  },
  {
    id: 'perfecto',
    title: 'Perfecto',
    description: 'Consigue 3 estrellas en un desafío.',
    icon: 'crown',
    tier: 'oro',
    test: (p) => worlds(p).some((l) => Object.values(l.challenges).some((c) => c.stars >= 3)),
  },
  {
    id: 'curioso',
    title: 'Curioso',
    description: 'Consulta el material desde un ejercicio 5 veces.',
    icon: 'magnifying-glass',
    tier: 'bronce',
    test: (p) => counter(p, 'material') >= 5,
  },
  {
    id: 'nivel-5',
    title: 'Nivel 5',
    description: 'Llega al nivel 5.',
    icon: 'star',
    tier: 'bronce',
    test: (p) => levelFromXp(p.xp) >= 5,
  },
  {
    id: 'nivel-10',
    title: 'Nivel 10',
    description: 'Llega al nivel 10.',
    icon: 'star',
    tier: 'plata',
    test: (p) => levelFromXp(p.xp) >= 10,
  },
  {
    id: 'nivel-20',
    title: 'Nivel 20',
    description: 'Llega al nivel 20.',
    icon: 'star',
    tier: 'oro',
    test: (p) => levelFromXp(p.xp) >= 20,
  },
  {
    id: 'madrugador',
    title: 'Madrugador',
    description: 'Resuelve un ejercicio antes de las 8 de la mañana.',
    icon: 'sun',
    tier: 'bronce',
    secret: true,
    test: (p) => counter(p, 'early') >= 1,
  },
  {
    id: 'buho',
    title: 'Búho',
    description: 'Resuelve un ejercicio después de medianoche.',
    icon: 'moon-stars',
    tier: 'bronce',
    secret: true,
    test: (p) => counter(p, 'late') >= 1,
  },
  {
    id: 'repaso',
    title: 'Memoria de elefante',
    description: 'Completa 5 repasos pendientes.',
    icon: 'arrows-clockwise',
    tier: 'plata',
    test: (p) => counter(p, 'reviews') >= 5,
  },
];

/** Petal family of each tier: bronze is tangerine, silver is sky and gold is sun. */
export const TIER_PETAL: Record<Tier, 'tangerine' | 'sky' | 'sun'> = {
  bronce: 'tangerine',
  plata: 'sky',
  oro: 'sun',
};
