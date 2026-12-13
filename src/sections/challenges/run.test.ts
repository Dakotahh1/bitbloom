import { describe, expect, it } from 'vitest';
import { rankResult, type ChallengeRunState } from './run';

const base: ChallengeRunState = {
  id: 'control-3',
  startedAt: 1_000,
  deadline: 1_000 + 90 * 60_000,
  solved: [],
  current: 'a',
};

describe('rankResult', () => {
  it('lists the solved exercises in challenge order, with their times and failed checks', () => {
    const run = {
      ...base,
      solved: ['c', 'a'],
      solvedAt: { a: 300_000, c: 900_000 },
      fails: { a: 2, b: 5 },
    };
    expect(rankResult(run, ['a', 'b', 'c'])).toEqual({ solvedAt: [300_000, 900_000], fails: [2, 0] });
  });
  it('ignores failed checks on exercises that were never solved', () => {
    expect(rankResult({ ...base, fails: { a: 3 } }, ['a', 'b'])).toEqual({ solvedAt: [], fails: [] });
  });
  it('counts the whole time when an older run has no solve times', () => {
    expect(rankResult({ ...base, solved: ['a'] }, ['a'])).toEqual({ solvedAt: [90 * 60_000], fails: [0] });
  });
});
