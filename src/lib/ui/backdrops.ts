// Backgrounds you can choose in Ajustes. Backdrop.svelte draws them; their names and how to
// unlock them live in gamification/rewards.ts, with everything else you unlock.
export const BACKDROP_IDS = ['liso', 'petalos', 'simbolos', 'hojas', 'bits', 'viento', 'jardin'] as const;
export type BackdropId = (typeof BACKDROP_IDS)[number];

export const isBackdrop = (id: unknown): id is BackdropId => BACKDROP_IDS.includes(id as BackdropId);

/** Size of the tile each background repeats. */
export const TILE: Record<Exclude<BackdropId, 'liso'>, number> = {
  petalos: 180,
  simbolos: 240,
  hojas: 220,
  bits: 180,
  viento: 220,
  jardin: 300,
};

/** Height of the Jardín strip, which repeats only sideways. */
export const STRIP = 110;
