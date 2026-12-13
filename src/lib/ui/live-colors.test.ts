import { describe, expect, it } from 'vitest';
import { AURORA_MS, auroraHue, bloomHue, bloomOf, mixHue, skyAt } from './live-colors';

const at = (h: number, m = 0) => new Date(2026, 11, 13, h, m);

describe('Floración', () => {
  it('measures the daily goal from 0 to 1', () => {
    expect(bloomOf(0, 40)).toBe(0);
    expect(bloomOf(10, 40)).toBe(0.25);
    expect(bloomOf(90, 40)).toBe(1);
    expect(bloomOf(10, 0)).toBe(0);
    expect(bloomOf(-5, 40)).toBe(0);
  });

  it('goes from mint to pink through the warm side', () => {
    expect(bloomHue(0)).toBe(150);
    expect(bloomHue(0.5)).toBe(70);
    expect(bloomHue(1)).toBe(-10);
    expect(bloomHue(3)).toBe(-10);
  });
});

describe('Cielo', () => {
  it('blends hues the short way around', () => {
    expect(mixHue(350, 10, 0.5)).toBeCloseTo(0);
    expect(mixHue(10, 350, 0.5)).toBeCloseTo(0);
    expect(mixHue(100, 200, 0.25)).toBeCloseTo(125);
  });

  it('is indigo at night, blue at noon and warm at sunset', () => {
    expect(skyAt(at(0)).h).toBeCloseTo(268);
    expect(skyAt(at(13, 30)).h).toBeCloseTo(230);
    expect(skyAt(at(19, 30)).h).toBeCloseTo(18);
    expect(skyAt(at(13, 30)).l).toBeGreaterThan(skyAt(at(0)).l);
  });

  it('changes a little from one minute to the next', () => {
    for (let m = 0; m < 24 * 60; m++) {
      const a = skyAt(at(0, m));
      const b = skyAt(at(0, m + 1));
      expect(Math.abs(((b.h - a.h + 540) % 360) - 180)).toBeLessThan(3);
      expect(Math.abs(a.l - b.l)).toBeLessThan(0.002);
      expect(a.l).toBeGreaterThanOrEqual(0.165);
      expect(a.l).toBeLessThanOrEqual(0.22);
    }
  });
});

describe('Aurora', () => {
  it('swings between green and magenta', () => {
    expect(auroraHue(0)).toBeCloseTo(150);
    expect(auroraHue(AURORA_MS / 2)).toBeCloseTo(330);
    expect(auroraHue(AURORA_MS)).toBeCloseTo(150);
    expect(auroraHue(-AURORA_MS / 2)).toBeCloseTo(330);
  });

  it('moves less than four degrees between two updates', () => {
    for (let t = 0; t < AURORA_MS; t += 2000) {
      expect(Math.abs(auroraHue(t + 2000) - auroraHue(t))).toBeLessThan(4);
    }
  });
});
