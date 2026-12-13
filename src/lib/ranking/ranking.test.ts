import { describe, expect, it } from 'vitest';
import { challengeBoard, gameBoard, RankingError, rankingMessage, rankTime } from './ranking.svelte';

describe('ranking helpers', () => {
  it('name boards the way the server expects', () => {
    expect(gameBoard('c', 'trace', 2)).toBe('game:c:trace:2');
    expect(challengeBoard('python', 'certamen-global')).toBe('challenge:python:certamen-global');
  });
  it('show times with hours only when needed', () => {
    expect(rankTime(65_000)).toBe('1:05');
    expect(rankTime(4_350_000)).toBe('1:12:30');
    expect(rankTime(0)).toBe('0:00');
  });
  it('explain why a result was not sent', () => {
    expect(rankingMessage(new RankingError(0, ''))).toMatch(/Sin conexión/);
    expect(rankingMessage(new RankingError(400, 'puntaje imposible'))).toBe(
      'El ranking no aceptó este resultado.',
    );
    expect(rankingMessage(new Error('x'))).toMatch(/no respondió/);
  });
});
