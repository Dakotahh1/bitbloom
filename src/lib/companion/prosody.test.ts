import { describe, expect, it } from 'vitest';
import { melody, syllabify, typingTimes } from './prosody';

const parts = (text: string) => syllabify(text).map((s) => s.text);
const stressed = (text: string) =>
  syllabify(text)
    .filter((s) => s.stressed)
    .map((s) => s.text);

describe('syllabify', () => {
  it('splits common Spanish words', () => {
    expect(parts('hola')).toEqual(['ho', 'la']);
    expect(parts('programa')).toEqual(['pro', 'gra', 'ma']);
    expect(parts('instrucciones')).toEqual(['ins', 'truc', 'cio', 'nes']);
    expect(parts('guitarra')).toEqual(['gui', 'ta', 'rra']);
    expect(parts('pingüino')).toEqual(['pin', 'güi', 'no']);
    expect(parts('ayuda')).toEqual(['a', 'yu', 'da']);
    expect(parts('seguimos')).toEqual(['se', 'gui', 'mos']);
    expect(parts('distinguir')).toEqual(['dis', 'tin', 'guir']);
    expect(parts('quedamos')).toEqual(['que', 'da', 'mos']);
  });

  it('keeps diphthongs together and splits hiatus', () => {
    expect(parts('ciudad')).toEqual(['ciu', 'dad']);
    expect(parts('muy hoy')).toEqual(['muy', 'hoy']);
    expect(parts('país')).toEqual(['pa', 'ís']);
    expect(parts('poema')).toEqual(['po', 'e', 'ma']);
  });

  it('finds the stressed syllable', () => {
    expect(stressed('hola')).toEqual(['ho']);
    expect(stressed('canción')).toEqual(['ción']);
    expect(stressed('ciudad')).toEqual(['dad']);
    expect(stressed('el programa')).toEqual(['gra']);
  });

  it('keeps positions in the original text and counts sentences', () => {
    const text = '¡Hola, Dako! ¿Seguimos?';
    const syl = syllabify(text);
    expect(syl.map((s) => text.slice(s.start, s.end))).toEqual(['Ho', 'la', 'Da', 'ko', 'Se', 'gui', 'mos']);
    expect(syl.map((s) => s.sentence)).toEqual([0, 0, 0, 0, 1, 1, 1]);
  });

  it('gives each digit its own syllable', () => {
    expect(parts('C17')).toEqual(['c', '1', '7']);
  });
});

describe('typingTimes', () => {
  it('advances one step per character', () => {
    expect(typingTimes('ab', 10)).toEqual({ times: [0, 10], total: 20 });
  });

  it('holds after punctuation between words, not inside numbers or at the end', () => {
    expect(typingTimes('a. b', 10)).toEqual({ times: [0, 10, 60, 70], total: 80 });
    expect(typingTimes('a, b', 10).times[2]).toBe(40);
    expect(typingTimes('3.5', 10).total).toBe(30);
    expect(typingTimes('Hola.', 10).total).toBe(50);
  });
});

describe('melody', () => {
  it('is the same every time for the same line', () => {
    expect(melody('Hola de nuevo, Dako.', 60)).toEqual(melody('Hola de nuevo, Dako.', 60));
  });

  it('times every note inside the typing of the line', () => {
    const text = 'Buenas tardes, Dako. ¿Seguimos donde quedamos?';
    const { notes, total } = melody(text, 60);
    expect(notes.length).toBe(syllabify(text).length);
    for (let i = 1; i < notes.length; i++) expect(notes[i].at).toBeGreaterThan(notes[i - 1].at);
    expect(notes[notes.length - 1].at + notes[notes.length - 1].dur).toBeLessThanOrEqual(total);
    expect(total).toBeGreaterThanOrEqual(typingTimes(text, 60).total);
  });

  it('rises at the end of a question and falls at the end of a statement', () => {
    const q = melody('¿Vamos?', 60).notes.at(-1)!;
    const s = melody('Vamos.', 60).notes.at(-1)!;
    expect(q.semis).toBeGreaterThan(s.semis);
    expect(q.bendOut).toBeGreaterThan(0);
    expect(s.bendOut).toBeLessThan(0);
  });

  it('stays in a comfortable range for every personality and mood', () => {
    const text = '¡Listo! Cada vez que aprendes algo, yo crezco un poquito. ¿Vamos?';
    for (const p of ['entusiasta', 'tranquilo', 'bromista'] as const) {
      for (const m of ['idle', 'happy', 'celebrate', 'sad', 'sleep', 'thinking'] as const) {
        for (const n of melody(text, 62, p, m).notes) {
          expect(n.semis).toBeGreaterThanOrEqual(-8);
          expect(n.semis).toBeLessThanOrEqual(16);
          expect(n.dur).toBeGreaterThanOrEqual(45);
          expect(n.dur).toBeLessThanOrEqual(210);
        }
      }
    }
  });
});
