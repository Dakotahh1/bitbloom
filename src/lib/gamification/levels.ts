// Leveling curve and the five growth stages of the companion.
// XP needed to go from level n to n+1 grows linearly (40, 60, 80, ...), so early levels come
// fast and later ones reward sustained practice.

export function xpToReach(level: number): number {
  const n = Math.max(1, Math.floor(level)) - 1;
  return 40 * n + 10 * n * (n - 1);
}

export function levelFromXp(xp: number): number {
  let level = 1;
  while (xpToReach(level + 1) <= xp) level++;
  return level;
}

export interface LevelInfo {
  level: number;
  current: number;
  needed: number;
  progress: number;
}

export function levelInfo(xp: number): LevelInfo {
  const level = levelFromXp(xp);
  const base = xpToReach(level);
  const next = xpToReach(level + 1);
  return { level, current: xp - base, needed: next - base, progress: (xp - base) / (next - base) };
}

export interface Stage {
  index: number;
  name: string;
  fromLevel: number;
  description: string;
}

export const STAGES: Stage[] = [
  { index: 0, name: 'Semilla', fromLevel: 1, description: 'Todo gran programa empieza con un printf.' },
  {
    index: 1,
    name: 'Brote',
    fromLevel: 4,
    description: 'Ya asoman las primeras hojas: variables y decisiones.',
  },
  { index: 2, name: 'Retoño', fromLevel: 8, description: 'Los ciclos y las funciones ya no asustan.' },
  { index: 3, name: 'Capullo', fromLevel: 13, description: 'Arreglos, cadenas y estructuras en flor.' },
  { index: 4, name: 'Flor', fromLevel: 19, description: 'Floreciste. Ahora toca ayudar a otros a crecer.' },
];

export function stageForLevel(level: number): Stage {
  let s = STAGES[0];
  for (const st of STAGES) if (level >= st.fromLevel) s = st;
  return s;
}

export const XP_BY_DIFFICULTY = { facil: 10, media: 20, dificil: 35 } as const;
export const XP_LESSON = 5;
export const XP_FIRST_TRY_BONUS = 5;
