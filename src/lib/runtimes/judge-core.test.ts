import { describe, expect, it } from 'vitest';
import { compareOutput, normalize, stripPrompts } from './judge-core.js';

describe('normalize', () => {
  it('ignores CRLF, trailing spaces and trailing blank lines', () => {
    expect(normalize('a  \r\nb\t\n\n\n')).toBe('a\nb');
  });
});

describe('stripPrompts', () => {
  it('removes the text printed on the same line right before each read', () => {
    const out = 'a: b: 7\n';
    expect(stripPrompts(out, [3, 6])).toBe('7\n');
  });
  it('removes a full prompt line ending in a colon', () => {
    expect(stripPrompts('Ingrese n:\n10\n', [11])).toBe('10\n');
  });
  it('keeps real output printed before a read', () => {
    expect(stripPrompts('Total: 3\nOtro? ', [9, 15])).toBe('Total: 3\n');
  });
});

describe('compareOutput', () => {
  it('accepts exact output', () => {
    expect(compareOutput('7\n', '7').pass).toBe(true);
  });
  it('accepts output with prompts when read positions are known', () => {
    const r = compareOutput('Ingrese a: Ingrese b: 7\n', '7\n', { reads: [11, 22] });
    expect(r).toMatchObject({ pass: true, kind: 'ok-prompts' });
  });
  it('flags spacing problems as format errors', () => {
    expect(compareOutput('1 2  3\n', '1 2 3\n').kind).toBe('format');
    expect(compareOutput('1\n2\n3', '1 2 3').kind).toBe('format');
  });
  it('flags case differences', () => {
    expect(compareOutput('HOLA\n', 'hola\n').kind).toBe('case');
  });
  it('reports empty output', () => {
    expect(compareOutput('', '5\n').kind).toBe('empty');
  });
  it('compares numbers with tolerance in numbers mode', () => {
    expect(compareOutput('3.1415927\n', '3.14159270001\n', { mode: 'numbers' }).pass).toBe(true);
    expect(compareOutput('3.2\n', '3.1\n', { mode: 'numbers' }).pass).toBe(false);
  });
});
