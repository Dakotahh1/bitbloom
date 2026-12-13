import { describe, expect, it } from 'vitest';
import { UNLOCKS } from '$lib/gamification/rewards';
import { BACKDROP_IDS } from './backdrops';
import { THEMES } from './themes';

describe('themes and backgrounds', () => {
  it('lists every theme once', () => {
    const ids = THEMES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('shows every unlockable theme in the pickers', () => {
    for (const u of UNLOCKS.filter((u) => u.kind === 'theme')) {
      expect(THEMES.some((t) => t.id === u.id)).toBe(true);
    }
  });

  it('explains the themes that change on their own', () => {
    for (const id of ['floracion', 'cielo', 'aurora']) {
      expect(THEMES.find((t) => t.id === id)?.note).toBeTruthy();
    }
  });

  it('gives every background a name and a way to unlock it', () => {
    const backdrops = UNLOCKS.filter((u) => u.kind === 'backdrop').map((u) => u.id);
    expect(backdrops).toEqual([...BACKDROP_IDS]);
  });

  it('never repeats an unlock', () => {
    const keys = UNLOCKS.map((u) => `${u.kind}:${u.id}`);
    expect(new Set(keys).size).toBe(keys.length);
  });
});
