import { describe, expect, it } from 'vitest';
import type { LangProgress } from './progress.svelte';
import { migrateRenamedChallenges } from './renames';

const lang = (over: Partial<LangProgress> = {}): LangProgress => ({
  exercises: {},
  lessons: {},
  challenges: {},
  review: {},
  lastExercise: null,
  lastLesson: null,
  ...over,
});
const result = { best: 2, stars: 2, attempts: 1, bestTimeS: 600, lastAt: '2026-12-01' };
const solved = { status: 'resuelto' as const, checks: 1, solvedAt: '2026-12-01' };

describe('migrateRenamedChallenges', () => {
  it('moves a challenge, its exercises, the review and the notes to the new name', () => {
    const java = lang({
      challenges: { 'certamen-2': result, 'control-1': result },
      exercises: { 'desafio-certamen-2/nomina': solved, 'clases/punto': solved },
      review: { 'desafio-certamen-2/nomina': { box: 1, due: '2026-12-20', addedAt: '2026-12-01' } },
      lastExercise: 'desafio-certamen-2/nomina',
    });
    const notes = { 'java:desafio-certamen-2/nomina': 'revisar el total', 'c:punteros/swap': 'ok' };
    migrateRenamedChallenges({ java }, notes, { java: { 'certamen-2': 'catedra-2' } });
    expect(Object.keys(java.challenges).sort()).toEqual(['catedra-2', 'control-1']);
    expect(Object.keys(java.exercises).sort()).toEqual(['clases/punto', 'desafio-catedra-2/nomina']);
    expect(Object.keys(java.review)).toEqual(['desafio-catedra-2/nomina']);
    expect(java.lastExercise).toBe('desafio-catedra-2/nomina');
    expect(notes).toEqual({ 'java:desafio-catedra-2/nomina': 'revisar el total', 'c:punteros/swap': 'ok' });
  });

  it('keeps results already saved under the new name and runs twice without harm', () => {
    const better = { ...result, best: 3, stars: 3 };
    const java = lang({ challenges: { 'certamen-global': result, examen: better } });
    migrateRenamedChallenges({ java }, {}, { java: { 'certamen-global': 'examen' } });
    migrateRenamedChallenges({ java }, {}, { java: { 'certamen-global': 'examen' } });
    expect(java.challenges).toEqual({ examen: better });
  });

  it('ignores a world without saved progress', () => {
    expect(() => migrateRenamedChallenges({}, {})).not.toThrow();
  });
});
