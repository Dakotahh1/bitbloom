import { flushSync } from 'svelte';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { Exercise } from '$lib/content/types';
import { benchPage, clearBench, closeHelp, currentBench, help, openHelp, setBench } from './help.svelte';

const bench = (id: string) => ({
  lang: 'python' as const,
  exercise: { id } as Exercise,
  solved: false,
  checking: false,
  report: null,
  changed: false,
  check: () => {},
  write: () => {},
  goToLine: () => {},
  openLesson: () => {},
});

describe('the exercise on screen', () => {
  const open = ['listas/a', 'listas/b'];
  let screen = $state('');
  let stop: () => void;

  const show = (id: string) => {
    screen = id;
    flushSync();
  };

  // Every open exercise stays mounted and only one is active, as in the workspace.
  beforeEach(() => {
    screen = '';
    stop = $effect.root(() => {
      for (const id of open) {
        const active = $derived(screen === id);
        $effect(() => {
          if (active) setBench(bench(id));
        });
        $effect(() => {
          if (active) return () => clearBench('python', id);
        });
      }
    });
    flushSync();
  });
  afterEach(() => {
    stop();
    closeHelp();
  });

  it('is the one you go to, in both directions', () => {
    show('listas/a');
    expect(currentBench()?.exercise.id).toBe('listas/a');
    show('listas/b');
    expect(currentBench()?.exercise.id).toBe('listas/b');
    show('listas/a');
    expect(currentBench()?.exercise.id).toBe('listas/a');
  });

  it('is none when you leave the exercises', () => {
    show('listas/b');
    show('');
    expect(currentBench()).toBeNull();
    openHelp('steps');
    expect(help.view).toBeNull();
  });

  it('closes the card of the exercise you leave, so its steps are not shown for another', () => {
    show('listas/b');
    openHelp('steps');
    expect(help.view).toBe('steps');
    show('listas/a');
    expect(help.view).toBeNull();
    openHelp('case');
    show('listas/b');
    expect(help.view).toBeNull();
  });

  it('keeps a doubt about the material open wherever you go', () => {
    show('listas/a');
    openHelp('doubts');
    show('listas/b');
    expect(help.view).toBe('doubts');
    show('');
    expect(help.view).toBe('doubts');
  });

  it('remembers how far you got in each exercise', () => {
    show('listas/a');
    benchPage()!.steps = 3;
    show('listas/b');
    expect(benchPage()!.steps).toBe(0);
    show('listas/a');
    expect(benchPage()!.steps).toBe(3);
  });
});
