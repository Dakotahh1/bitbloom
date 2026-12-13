// Keeps Floración, Cielo and Aurora moving: it writes their tint on the root element as
// --live-l, --live-c and --live-h, which themes.css turns into colors. The math is in
// live-colors.ts.
import { resolvedTheme, settings, syncThemeColor, type ThemeId } from '$lib/state/settings.svelte';
import { progress } from '$lib/state/progress.svelte';
import { dayKey } from '$lib/gamification/dates';
import { auroraHue, bloomHue, bloomOf, skyAt } from './live-colors';

/** Themes whose colors change on their own, and how often they look again. */
const EVERY: Partial<Record<ThemeId, number>> = {
  floracion: 60_000,
  cielo: 60_000,
  aurora: 2_000,
};

// Nothing changes on screen while someone types code (see docs/DESIGN.md, Principios).
const typing = () => document.activeElement?.closest('.cm-editor') != null;

/** Starts the clock of the live themes. Call once from the root component. */
export function initLiveThemes() {
  let now = $state(Date.now());

  $effect(() => {
    const every = EVERY[resolvedTheme(settings.theme)];
    if (!every) return;
    now = Date.now();
    const id = setInterval(() => {
      if (!document.hidden && !typing()) now = Date.now();
    }, every);
    return () => clearInterval(id);
  });

  $effect(() => {
    const theme = resolvedTheme(settings.theme);
    const style = document.documentElement.style;
    if (theme === 'floracion') {
      const xp = progress.activity[dayKey(new Date(now))]?.xp ?? 0;
      style.setProperty('--live-h', bloomHue(bloomOf(xp, settings.learning.dailyGoal)).toFixed(1));
    } else if (theme === 'cielo') {
      const sky = skyAt(new Date(now));
      style.setProperty('--live-l', sky.l.toFixed(4));
      style.setProperty('--live-c', sky.c.toFixed(4));
      style.setProperty('--live-h', sky.h.toFixed(1));
    } else if (theme === 'aurora') {
      style.setProperty('--live-h', auroraHue(now).toFixed(1));
    } else return;
    syncThemeColor();
    return () => {
      for (const p of ['--live-l', '--live-c', '--live-h']) style.removeProperty(p);
    };
  });
}
