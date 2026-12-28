import { describe, expect, it } from 'vitest';
import { importProgress, progress } from './progress.svelte';

describe('importProgress', () => {
  it('fills in what an older backup did not have', () => {
    const old = { xp: 120, langs: { c: { exercises: {}, lessons: {} } }, games: {} };
    expect(importProgress(JSON.stringify({ app: 'bitbloom', progress: old }))).toBe(true);
    expect(progress.xp).toBe(120);
    expect(progress.langs.algoritmos.exercises).toEqual({});
    expect(progress.help.leaves).toBe(5);
  });

  it('rejects a file that is not a backup', () => {
    expect(importProgress('{"app":"otra"}')).toBe(false);
  });
});
