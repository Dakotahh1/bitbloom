import { describe, expect, it } from 'vitest';
import {
  boardRules,
  checkChallenge,
  checkGame,
  cleanNickname,
  PENALTY_MS,
  weekKey,
  type GameRules,
} from './rules';

const rush = boardRules('game:c:outputRush:1') as GameRules;

describe('boards', () => {
  it('know every game level and challenge', () => {
    expect(rush).toMatchObject({ kind: 'game', maxMs: 60_000 });
    expect(boardRules('challenge:python:certamen-global')).toEqual({
      kind: 'challenge',
      exercises: 6,
      limitMs: 5_400_000,
    });
  });
  it('reject unknown boards, including inherited names', () => {
    expect(boardRules('game:c:chess:1')).toBeNull();
    expect(boardRules('toString')).toBeNull();
  });
});

describe('game results', () => {
  it('accept a plausible round', () => {
    expect(checkGame(rush, 120, 48_203, 65_000)).toEqual({ score: 120, timeMs: 48_203 });
  });
  it('accept a round that ran out of time, which reports a bit more than the clock', () => {
    expect(checkGame(rush, 120, 60_003, 75_000)).toEqual({ score: 120, timeMs: 60_000 });
    // A page that was frozen for a while can report much more.
    expect(checkGame(rush, 120, 340_000, 400_000)).toEqual({ score: 120, timeMs: 60_000 });
  });
  it('reject impossible scores and times', () => {
    expect(checkGame(rush, rush.maxScore + 1, 60_000, 75_000)).toBe('puntaje imposible');
    expect(checkGame(rush, -5, 60_000, 75_000)).toBe('puntaje imposible');
    expect(checkGame(rush, 50, 500, 75_000)).toBe('tiempo imposible');
    expect(checkGame(rush, 50.5, 30_000, 75_000)).toBe('datos inválidos');
    expect(checkGame(rush, '50', 30_000, 75_000)).toBe('datos inválidos');
  });
  it('reject a round that ended sooner than anyone could play it', () => {
    expect(checkGame(rush, 50, 30_000, 500)).toBe('la partida duró muy poco');
  });
  it('accept more time than the round took, as Parejas adds seconds per mistake', () => {
    expect(checkGame(rush, 50, 60_000, 20_000)).toEqual({ score: 50, timeMs: 60_000 });
  });
});

describe('challenge results', () => {
  const rules = { kind: 'challenge' as const, exercises: 3, limitMs: 90 * 60_000 };
  it('add the solve times and five minutes per failed check', () => {
    expect(checkChallenge(rules, [600_000, 1_200_000], [0, 2])).toEqual({
      solved: 2,
      timeMs: 1_800_000 + 2 * PENALTY_MS,
    });
    expect(checkChallenge(rules, [], [])).toEqual({ solved: 0, timeMs: 0 });
  });
  it('reject results that do not fit the challenge', () => {
    expect(checkChallenge(rules, [1, 2, 3, 4], [0, 0, 0, 0])).toBe('más ejercicios que los del desafío');
    expect(checkChallenge(rules, [rules.limitMs + 60_000], [0])).toBe('tiempo imposible');
    expect(checkChallenge(rules, [100_000], [0, 1])).toBe('datos inválidos');
    expect(checkChallenge(rules, [100_000], [-1])).toBe('datos inválidos');
  });
  it('count as the limit an exercise whose check ended just after it', () => {
    expect(checkChallenge(rules, [rules.limitMs + 800], [0])).toEqual({ solved: 1, timeMs: rules.limitMs });
  });
});

describe('weeks', () => {
  it('follow ISO weeks in Chile', () => {
    expect(weekKey(new Date('2026-12-13T15:00:00Z'))).toBe('2026-W50');
    expect(weekKey(new Date('2026-12-14T15:00:00Z'))).toBe('2026-W51');
    expect(weekKey(new Date('2021-01-03T15:00:00Z'))).toBe('2020-W53');
    expect(weekKey(new Date('2024-12-30T15:00:00Z'))).toBe('2025-W01');
  });
  it('change on Monday at midnight in Santiago, not in UTC', () => {
    // 2026-12-14 02:00 UTC is still Sunday the 13th in Santiago (UTC-3 in summer).
    expect(weekKey(new Date('2026-12-14T02:00:00Z'))).toBe('2026-W50');
    expect(weekKey(new Date('2026-12-14T04:00:00Z'))).toBe('2026-W51');
  });
});

describe('nicknames', () => {
  it('are trimmed and keep accents', () => {
    expect(cleanNickname('  Tomás   R ')).toEqual({ nickname: 'Tomás R' });
    expect(cleanNickname('ñandú_99')).toEqual({ nickname: 'ñandú_99' });
  });
  it('need 3 to 16 simple characters', () => {
    expect(cleanNickname('ab')).toHaveProperty('error');
    expect(cleanNickname('a'.repeat(17))).toHaveProperty('error');
    expect(cleanNickname('hola!')).toHaveProperty('error');
    expect(cleanNickname(42)).toHaveProperty('error');
  });
  it('block insults as whole words, without false alarms', () => {
    expect(cleanNickname('El W3on')).toHaveProperty('error');
    expect(cleanNickname('Admin')).toHaveProperty('error');
    expect(cleanNickname('Computador')).toEqual({ nickname: 'Computador' });
  });
});
