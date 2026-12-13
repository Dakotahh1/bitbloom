// The guided tour: an optional short presentation, then one example to try per section.
import { settings } from '$lib/state/settings.svelte';

export const tour = $state({ open: false, intro: false });

// Whatever had the focus when the tour opened gets it back when it closes.
let opener: HTMLElement | null = null;

export function openTour(opts: { intro?: boolean } = {}) {
  opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  tour.intro = opts.intro ?? false;
  tour.open = true;
}

/** `restore: false` when closing also moves to another screen. */
export function closeTour({ restore = true } = {}) {
  tour.open = false;
  settings.profile.toured = true;
  const el = opener;
  opener = null;
  if (restore && el) requestAnimationFrame(() => el.isConnected && el.focus());
}
