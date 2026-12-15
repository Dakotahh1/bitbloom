import type { Echo, Figure } from '$lib/runtimes/types';

export type Segment = { kind: 'out' | 'in'; text: string } | { kind: 'fig'; figure: Figure };

/** A run of text shown in one block, or a chart between two of them. */
export type Block = { kind: 'text'; segments: Segment[] } | { kind: 'fig'; figure: Figure };

/**
 * Interleaves the program output with the input lines it read and the charts it showed, the way
 * a terminal (and a notebook, for the charts) shows them.
 */
export function buildTranscript(
  stdout: string,
  echoes: Echo[],
  cutAt = -1,
  figures: Figure[] = [],
): Segment[] {
  const limit = cutAt >= 0 ? Math.min(cutAt, stdout.length) : stdout.length;
  // At the same position, the line read comes before the chart drawn after it.
  const events = [
    ...echoes.map((e, i) => ({ at: e.at, order: i, echo: e })),
    ...figures.map((f, i) => ({ at: f.at, order: echoes.length + i, figure: f })),
  ].sort((a, b) => a.at - b.at || a.order - b.order);
  const segs: Segment[] = [];
  let pos = 0;
  for (const e of events) {
    if (e.at > limit) break;
    if (e.at > pos) segs.push({ kind: 'out', text: stdout.slice(pos, e.at) });
    if ('echo' in e && e.echo) {
      const text = e.echo.text;
      segs.push({ kind: 'in', text: text.endsWith('\n') ? text : `${text}\n` });
    } else if ('figure' in e && e.figure) segs.push({ kind: 'fig', figure: e.figure });
    pos = Math.max(pos, e.at);
  }
  if (limit > pos) segs.push({ kind: 'out', text: stdout.slice(pos, limit) });
  return segs;
}

/** Groups the segments into text blocks separated by charts. */
export function toBlocks(segments: Segment[]): Block[] {
  const blocks: Block[] = [];
  for (const s of segments) {
    if (s.kind === 'fig') blocks.push({ kind: 'fig', figure: s.figure });
    else {
      const last = blocks.at(-1);
      if (last?.kind === 'text') last.segments.push(s);
      else blocks.push({ kind: 'text', segments: [s] });
    }
  }
  return blocks;
}
