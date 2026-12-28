// The daily limit of Pip's help. Pip has a few leaves a day: showing the plan of an exercise or
// reading your output costs one, once per exercise, and solving an exercise without help grows
// one back. Understanding the statement and asking about the material are always free.

export const LEAVES_PER_DAY = 5;

/** The two kinds of help that cost a leaf. */
export type PaidHelp = 'steps' | 'result';

export interface HelpState {
  /** The day the leaves belong to. */
  day: string;
  leaves: number;
  /** What was already paid for, by exercise ("c:vectores/dados"). It stays open for good. */
  paid: Record<string, PaidHelp[]>;
}

export const emptyHelp = (): HelpState => ({ day: '', leaves: LEAVES_PER_DAY, paid: {} });

/** A new day starts with all the leaves. The ones left from the day before do not add up. */
export function refill(h: HelpState, day: string) {
  if (h.day === day) return;
  h.day = day;
  h.leaves = LEAVES_PER_DAY;
}

export const isPaid = (h: HelpState, key: string, kind: PaidHelp) => !!h.paid[key]?.includes(kind);

/** Pays for a kind of help. False when there are no leaves left for something new. */
export function pay(h: HelpState, key: string, kind: PaidHelp): boolean {
  if (isPaid(h, key, kind)) return true;
  if (h.leaves < 1) return false;
  h.leaves -= 1;
  h.paid[key] = [...(h.paid[key] ?? []), kind];
  return true;
}

/** Solving an exercise without any help grows a leaf back. False when Pip has them all. */
export function regrow(h: HelpState, key: string): boolean {
  if (h.paid[key]?.length || h.leaves >= LEAVES_PER_DAY) return false;
  h.leaves += 1;
  return true;
}
