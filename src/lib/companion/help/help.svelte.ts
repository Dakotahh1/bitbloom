// What Pip is helping with. The exercise on screen leaves its state here (the bench), and the
// card next to Pip shows one kind of help at a time. In a timed challenge there is no help.
import { untrack } from 'svelte';
import type { Exercise, LangId } from '$lib/content/types';
import type { CheckReport } from '$lib/runtimes/judge';
import { dayKey } from '$lib/gamification/dates';
import { focusMode } from '$lib/state/focus.svelte';
import { progress } from '$lib/state/progress.svelte';
import { companion, hideBubble } from '../brain.svelte';
import { isPaid, LEAVES_PER_DAY, pay, refill, type PaidHelp } from './leaves';

export type HelpView = 'menu' | 'case' | 'steps' | 'result' | 'doubts';

export interface Bench {
  lang: LangId;
  exercise: Exercise;
  solved: boolean;
  checking: boolean;
  report: CheckReport | null;
  /** The program changed after that check. */
  changed: boolean;
  check: () => void;
  /** Leaves the card and goes back to the program. */
  write: () => void;
  goToLine: (line: number) => void;
  /** Shows a lesson next to the exercise. */
  openLesson: (lessonId: string, section?: string) => void;
}

/** How far you got with the help of an exercise, so closing the card loses nothing. */
export interface Page {
  typed: string;
  tries: number;
  done: boolean;
  /** Wrong options already picked, when the case is a question. */
  picked: number[];
  /** Steps of the plan already shown. */
  steps: number;
}

export const help = $state({ view: null as HelpView | null });

let bench = $state.raw<Bench | null>(null);
const pages = $state<Record<string, Page>>({});

const keyOf = (b: Bench) => `${b.lang}:${b.exercise.id}`;

/**
 * The key of that exercise. A plain variable on purpose: while an effect cleans up, Svelte reads
 * the state from before the change, so the exercise you leave would clear the one you go to.
 */
let onScreen = '';

/** The exercise on screen, or null when there is none that Pip can help with. */
export const currentBench = () => bench;
export const benchPage = () => (bench ? pages[keyOf(bench)] : undefined);

/** The workspace on screen calls this every time something changes. */
export function setBench(b: Bench) {
  const key = keyOf(b);
  untrack(() => {
    if (key !== onScreen) closeExerciseHelp();
    pages[key] ??= { typed: '', tries: 0, done: false, picked: [], steps: 0 };
  });
  onScreen = key;
  bench = b;
}

export function clearBench(lang: LangId, id: string) {
  if (onScreen !== `${lang}:${id}`) return;
  onScreen = '';
  bench = null;
  closeExerciseHelp();
}

/** The card is about one exercise. A doubt about the material stays open wherever you go. */
function closeExerciseHelp() {
  if (help.view && help.view !== 'doubts') closeHelp();
}

/** Pip does not help while a timed challenge is running, wherever you are. */
export const canHelp = () => !focusMode.exam;

let opener: HTMLElement | null = null;

export function openHelp(view: HelpView = 'menu') {
  if (!canHelp() || (view !== 'doubts' && !bench)) return;
  if (!help.view) opener = document.activeElement as HTMLElement | null;
  companion.menuOpen = false;
  companion.tip = '';
  hideBubble();
  help.view = view;
}

export function closeHelp() {
  help.view = null;
  companion.mood = 'idle';
  if (opener?.isConnected) opener.focus({ preventScroll: true });
  opener = null;
}

// ---------- the daily leaves ----------

export function leavesLeft(): number {
  return progress.help.day === dayKey() ? progress.help.leaves : LEAVES_PER_DAY;
}

/** Already open for this exercise. Once it is solved, going over it again is free. */
export function paid(kind: PaidHelp): boolean {
  return !!bench && (bench.solved || isPaid(progress.help, keyOf(bench), kind));
}

/** True when this help is already open, or there is a leaf to open it. */
export const affordable = (kind: PaidHelp) => paid(kind) || (!!bench && leavesLeft() > 0);

/** Spends a leaf the first time. False when there are none left. */
export function spend(kind: PaidHelp): boolean {
  if (!bench) return false;
  if (paid(kind)) return true;
  refill(progress.help, dayKey());
  return pay(progress.help, keyOf(bench), kind);
}
