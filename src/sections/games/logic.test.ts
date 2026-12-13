import { describe, expect, it } from 'vitest';
import type { GamePair } from '$lib/content/types';
import { migrateGameRecords } from '$lib/state/game-records';
import { asLevel, buildBoards, clock, ofLevel, sameOutput, shuffleOptions } from './logic';

const pair = (id: string, expr: string, value: string): GamePair => ({ id, expr, value, level: 1 });

describe('sameOutput', () => {
  it('ignores the ends of lines and repeated spaces', () => {
    expect(sameOutput('  3 4  5 ', '3 4 5')).toBe(true);
    expect(sameOutput('1\r\n2\n', '1\n2')).toBe(true);
  });
  it('keeps case and content', () => {
    expect(sameOutput('true', 'True')).toBe(false);
    expect(sameOutput('34', '3 4')).toBe(false);
    expect(sameOutput('', '0')).toBe(false);
  });
});

describe('levels', () => {
  it('treats content without a level as the first one', () => {
    const items = [{ level: 2 as const }, {}, { level: 1 as const }];
    expect(ofLevel(items, 1)).toHaveLength(2);
    expect(ofLevel(items, 2)).toHaveLength(1);
    expect(ofLevel(items, 3)).toHaveLength(0);
  });
  it('reads anything else as the first level', () => {
    expect(asLevel(3)).toBe(3);
    expect(asLevel('2')).toBe(1);
    expect(asLevel(undefined)).toBe(1);
  });
});

describe('buildBoards', () => {
  it('never repeats a value or an expression on a board', () => {
    const pool = [
      pair('a', '7 / 2', '3'),
      pair('b', '6 / 2', '3'),
      pair('c', '9 % 5', '4'),
      pair('d', '2 + 3', '5'),
      pair('e', '7 / 2', '3'),
      pair('f', '1 + 1', '2'),
    ];
    for (let i = 0; i < 50; i++) {
      for (const board of buildBoards(pool, 2, 4)) {
        expect(new Set(board.map((p) => p.value)).size).toBe(board.length);
        expect(new Set(board.map((p) => p.expr)).size).toBe(board.length);
      }
    }
  });
  it('uses each pair once and stops when the pool runs out', () => {
    const pool = Array.from({ length: 10 }, (_, i) => pair(`p${i}`, `${i} + 0`, String(i)));
    const boards = buildBoards(pool, 3, 4);
    expect(boards).toHaveLength(2);
    const ids = boards.flat().map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('shuffleOptions', () => {
  it('keeps the answer pointing at the same option', () => {
    const card = { options: ['3 1', '3.5 1', '3 0', '4 1'], answer: 0 };
    for (let i = 0; i < 20; i++) {
      const c = shuffleOptions(card);
      expect([...c.options].sort()).toEqual([...card.options].sort());
      expect(c.options[c.answer]).toBe('3 1');
    }
    expect(card.options[0]).toBe('3 1');
  });

  it('moves the answer around', () => {
    const card = { options: ['a', 'b', 'c', 'd'], answer: 0 };
    const seen = new Set(Array.from({ length: 200 }, () => shuffleOptions(card).answer));
    expect(seen.size).toBe(4);
  });

  it('leaves cards without options alone', () => {
    const card: { code: string; options?: string[] } = { code: 'x' };
    expect(shuffleOptions(card)).toBe(card);
  });
});

describe('clock', () => {
  it('shows minutes and seconds', () => {
    expect(clock(0)).toBe('0:00');
    expect(clock(65.9)).toBe('1:05');
    expect(clock(-3)).toBe('0:00');
  });
});

describe('migrateGameRecords', () => {
  const rec = (best: number) => ({ best, plays: 1, lastAt: '', history: [best] });
  it('moves records from before levels to the first level', () => {
    const out = migrateGameRecords({ 'c:outputRush': rec(90), 'python:bugHunt:2': rec(40) });
    expect(out).toEqual({ 'c:outputRush:1': rec(90), 'python:bugHunt:2': rec(40) });
  });
  it('keeps a first-level record that already exists', () => {
    const out = migrateGameRecords({ 'c:typing': rec(10), 'c:typing:1': rec(50) });
    expect(out).toEqual({ 'c:typing:1': rec(50) });
  });
  it('accepts a missing list', () => {
    expect(migrateGameRecords(undefined)).toEqual({});
  });
});
