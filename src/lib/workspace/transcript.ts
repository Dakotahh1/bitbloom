import type { Echo } from '$lib/runtimes/types';

export interface Segment {
  kind: 'out' | 'in';
  text: string;
}

/** Interleaves the program output with the input lines it read, like a terminal shows them. */
export function buildTranscript(stdout: string, echoes: Echo[], cutAt = -1): Segment[] {
  const limit = cutAt >= 0 ? Math.min(cutAt, stdout.length) : stdout.length;
  const segs: Segment[] = [];
  let pos = 0;
  for (const e of echoes) {
    if (e.at > limit) break;
    if (e.at > pos) segs.push({ kind: 'out', text: stdout.slice(pos, e.at) });
    segs.push({ kind: 'in', text: e.text.endsWith('\n') ? e.text : `${e.text}\n` });
    pos = Math.max(pos, e.at);
  }
  if (limit > pos) segs.push({ kind: 'out', text: stdout.slice(pos, limit) });
  return segs;
}
