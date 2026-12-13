import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { rankingRules, RULES_FILE } from './rules.mjs';

describe('ranking rules', () => {
  it('match the content (run node scripts/ranking/rules.mjs after changing games or challenges)', () => {
    expect(JSON.parse(readFileSync(RULES_FILE, 'utf8'))).toEqual(rankingRules());
  });
});
