import { describe, expect, it } from 'vitest';
import type { LangProgress } from './progress.svelte';
import { currentExercise, migrateExerciseKeys, migrateRenames } from './renames';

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
const solved = {
  status: 'resuelto' as const,
  checks: 1,
  fails: 0,
  hintsUsed: 0,
  firstTry: true,
  solvedAt: '2026-12-01',
  lastAt: '2026-12-01',
  bestMs: null,
};

describe('currentExercise', () => {
  it('follows a renamed challenge and an exercise that moved to a topic', () => {
    expect(currentExercise('java', 'desafio-certamen-2/nomina')).toBe('desafio-catedra-2/nomina');
    expect(currentExercise('java', 'desafio-certamen-global/liga')).toBe('desafio-examen/liga');
    expect(currentExercise('java', 'desafio-certamen-global/palabras')).toBe('archivos/vocabulario');
    expect(currentExercise('java', 'desafio-certamen-1/bodega')).toBe(
      'sobrecarga-y-arreglos-de-objetos/bodega-con-alertas',
    );
  });

  it('leaves every other exercise and world alone', () => {
    for (const id of ['clases/punto', 'desafio-catedra-2/nomina', 'desafio-certamen-20/x', 'playground'])
      expect(currentExercise('java', id)).toBe(id);
    expect(currentExercise('c', 'desafio-certamen-2/podio')).toBe('desafio-certamen-2/podio');
  });
});

describe('migrateRenames', () => {
  it('moves a challenge, its exercises, the review and the notes to the new name', () => {
    const java = lang({
      challenges: { 'certamen-2': result, 'control-1': result },
      exercises: {
        'desafio-certamen-2/nomina': solved,
        'clases/punto': solved,
        'desafio-certamen-1/tabla-del-torneo': solved,
      },
      review: { 'desafio-certamen-2/nomina': { box: 1, due: '2026-12-20', addedAt: '2026-12-01' } },
      lastExercise: 'desafio-certamen-2/nomina',
    });
    const c = lang({ challenges: { 'certamen-2': result } });
    const notes = { 'java:desafio-certamen-2/nomina': 'revisar el total', 'c:punteros/swap': 'ok' };
    migrateRenames({ java, c }, notes);
    expect(Object.keys(java.challenges).sort()).toEqual(['catedra-2', 'control-1']);
    expect(Object.keys(java.exercises).sort()).toEqual([
      'clases/punto',
      'desafio-catedra-2/nomina',
      'sobrecarga-y-arreglos-de-objetos/tabla-del-torneo',
    ]);
    expect(Object.keys(java.review)).toEqual(['desafio-catedra-2/nomina']);
    expect(java.lastExercise).toBe('desafio-catedra-2/nomina');
    expect(notes).toEqual({ 'java:desafio-catedra-2/nomina': 'revisar el total', 'c:punteros/swap': 'ok' });
    expect(Object.keys(c.challenges)).toEqual(['certamen-2']);
  });

  it('follows a lesson and its exercises to their new topic', () => {
    const java = lang({
      exercises: { 'herencia/batalla': solved, 'herencia/vehiculos': solved },
      lessons: { 'herencia/extends': '2026-12-01', 'herencia/polimorfismo': '2026-12-02' },
      lastLesson: { topicId: 'herencia', lessonId: 'herencia/polimorfismo' },
    });
    migrateRenames({ java });
    expect(Object.keys(java.exercises).sort()).toEqual([
      'herencia/vehiculos',
      'sobrescritura-y-polimorfismo/batalla',
    ]);
    expect(java.lessons).toEqual({
      'herencia/extends': '2026-12-01',
      'sobrescritura-y-polimorfismo/polimorfismo': '2026-12-02',
    });
    expect(java.lastLesson).toEqual({
      topicId: 'sobrescritura-y-polimorfismo',
      lessonId: 'sobrescritura-y-polimorfismo/polimorfismo',
    });

    const reading = { topicId: 'herencia', lessonId: 'herencia/extends' };
    const other = lang({ lastLesson: { ...reading } });
    migrateRenames({ java: other });
    expect(other.lastLesson).toEqual(reading);
  });

  it('keeps results already saved under the new name and runs twice without harm', () => {
    const better = { ...result, best: 3, stars: 3 };
    const java = lang({ challenges: { 'certamen-global': result, examen: better } });
    migrateRenames({ java });
    migrateRenames({ java });
    expect(java.challenges).toEqual({ examen: better });
  });

  it('ignores a world without saved progress', () => {
    expect(() => migrateRenames({}, {})).not.toThrow();
  });
});

describe('migrateExerciseKeys', () => {
  it('moves the code of an exercise and keeps the playgrounds', () => {
    const drafts = {
      'java:desafio-certamen-1/bodega': 'class A {}',
      'java:playground': 'class B {}',
      suelto: 'x',
    };
    migrateExerciseKeys(drafts);
    expect(drafts).toEqual({
      'java:sobrecarga-y-arreglos-de-objetos/bodega-con-alertas': 'class A {}',
      'java:playground': 'class B {}',
      suelto: 'x',
    });
  });
});
