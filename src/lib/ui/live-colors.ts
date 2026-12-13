// The math behind the three themes whose colors change on their own (see docs/DESIGN.md, Temas):
// Floración follows the daily goal, Cielo the hour of the day and Aurora the passing minutes.
// Everything is in OKLCH, so moving the hue keeps the lightness, and with it the contrast, the same.
// live-themes.svelte.ts puts these numbers on the page as --live-l, --live-c and --live-h.

/** A tint in OKLCH: lightness, chroma and hue. */
export interface Tint {
  l: number;
  c: number;
  h: number;
}

/** How much of the daily goal is done, from 0 to 1. */
export function bloomOf(xp: number, goal: number): number {
  if (!(goal > 0) || !(xp > 0)) return 0;
  return Math.min(1, xp / goal);
}

/**
 * Floración goes from a fresh mint (nothing done today) through cream and peach to petal pink
 * (goal met). The hue can go below zero: CSS reads -10 as 350.
 */
export function bloomHue(bloom: number): number {
  return 150 - 160 * Math.min(1, Math.max(0, bloom));
}

/** The sky through the day, dark enough to sit behind light text. In between, it blends. */
const SKY: { hour: number; tint: Tint }[] = [
  { hour: 0, tint: { l: 0.165, c: 0.035, h: 268 } }, // night
  { hour: 5.5, tint: { l: 0.175, c: 0.04, h: 292 } }, // before dawn
  { hour: 7, tint: { l: 0.195, c: 0.045, h: 350 } }, // dawn
  { hour: 10, tint: { l: 0.21, c: 0.045, h: 242 } }, // morning
  { hour: 13.5, tint: { l: 0.22, c: 0.05, h: 230 } }, // noon
  { hour: 17.5, tint: { l: 0.21, c: 0.045, h: 214 } }, // afternoon
  { hour: 19.5, tint: { l: 0.195, c: 0.05, h: 18 } }, // sunset
  { hour: 21, tint: { l: 0.175, c: 0.04, h: 300 } }, // dusk
  { hour: 24, tint: { l: 0.165, c: 0.035, h: 268 } },
];

const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Blends two hues the short way around the circle. */
export function mixHue(a: number, b: number, t: number): number {
  const d = ((((b - a) % 360) + 540) % 360) - 180;
  return (((a + d * t) % 360) + 360) % 360;
}

/** The tint of Cielo at a given local time. */
export function skyAt(date: Date): Tint {
  const hour = date.getHours() + date.getMinutes() / 60;
  let i = 0;
  while (i < SKY.length - 2 && SKY[i + 1].hour <= hour) i++;
  const a = SKY[i];
  const b = SKY[i + 1];
  const t = ease((hour - a.hour) / (b.hour - a.hour));
  return {
    l: lerp(a.tint.l, b.tint.l, t),
    c: lerp(a.tint.c, b.tint.c, t),
    h: mixHue(a.tint.h, b.tint.h, t),
  };
}

/** One round of Aurora: from green to magenta and back. */
export const AURORA_MS = 10 * 60_000;

/** The hue of Aurora at a moment: it slows down at both ends, like a pendulum. */
export function auroraHue(now: number): number {
  const phase = (((now % AURORA_MS) + AURORA_MS) % AURORA_MS) / AURORA_MS;
  return 150 + 180 * ((1 - Math.cos(2 * Math.PI * phase)) / 2);
}
