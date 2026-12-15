import { describe, expect, it } from 'vitest';
import { buildTranscript, toBlocks } from './transcript';

const fig = (at: number) => ({ at, src: 'data:image/png;base64,', width: 10, height: 10 });

describe('buildTranscript', () => {
  it('puts each line read where the program read it', () => {
    const segs = buildTranscript('Nombre: Hola, Ana\n', [{ at: 8, text: 'Ana\n' }]);
    expect(segs).toEqual([
      { kind: 'out', text: 'Nombre: ' },
      { kind: 'in', text: 'Ana\n' },
      { kind: 'out', text: 'Hola, Ana\n' },
    ]);
  });

  it('puts each chart where the program showed it', () => {
    const segs = buildTranscript('antes\ndespués\n', [], -1, [fig(6)]);
    expect(segs.map((s) => s.kind)).toEqual(['out', 'fig', 'out']);
    expect(toBlocks(segs).map((b) => b.kind)).toEqual(['text', 'fig', 'text']);
  });

  it('keeps a chart shown after the last line', () => {
    const blocks = toBlocks(buildTranscript('total\n', [], -1, [fig(6), fig(6)]));
    expect(blocks.map((b) => b.kind)).toEqual(['text', 'fig', 'fig']);
  });

  it('stops at the point where the program waits for input', () => {
    const segs = buildTranscript('a\nb\n', [], 2, [fig(4)]);
    expect(segs).toEqual([{ kind: 'out', text: 'a\n' }]);
  });
});
