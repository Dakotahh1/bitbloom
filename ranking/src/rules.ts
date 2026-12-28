// What the ranking accepts for each board. The Worker cannot replay a game or rerun a
// challenge, so it trusts the browser for the result and only keeps out what is impossible and
// would help: a score above the best any round of that board can give, or a round that ended
// sooner than anyone could play it. Too much time is never a reason to reject a result: it only
// ranks lower, and honest rounds report it all the time (see checkGame).
import RULES from './rules.json';

/** Each failed check on an exercise you later solved adds this much to a challenge time. */
export const PENALTY_MS = 5 * 60_000;
/** A check that was running when the time of a challenge ran out may end this much later. */
const SLACK_MS = 5_000;
/** A round measured by the Worker may look this much shorter than in the browser. */
const EARLY_MS = 1_000;

export interface GameRules {
  kind: 'game';
  maxScore: number;
  minMs: number;
  maxMs: number;
}
export interface ChallengeRules {
  kind: 'challenge';
  exercises: number;
  limitMs: number;
}
export type BoardRules = GameRules | ChallengeRules;

const boards = RULES.boards as Record<string, BoardRules>;

/** Boards look like game:c:trace:2 or challenge:python:certamen-1b. */
export function boardRules(board: string): BoardRules | null {
  return Object.hasOwn(boards, board) ? boards[board] : null;
}

/**
 * How long a run waits for its result. Long enough for a game left paused or a challenge whose
 * time ran out while the app was closed; the times in a result are checked on their own.
 */
export const RUN_TTL_MS = 6 * 3_600_000;

const isInt = (x: unknown): x is number => typeof x === 'number' && Number.isInteger(x);

export interface GameResult {
  score: number;
  timeMs: number;
}

/**
 * Returns the result to keep, or why it is rejected. The browser counts the clock in steps of a
 * tenth of a second, so a round that runs out of time reports a little more than the clock has:
 * 60,003 ms in a game of 60 seconds. It counts as the whole clock.
 */
export function checkGame(
  rules: GameRules,
  score: unknown,
  timeMs: unknown,
  wallMs: number,
): GameResult | string {
  if (!isInt(score) || !isInt(timeMs)) return 'datos inválidos';
  if (score < 0 || score > rules.maxScore) return 'puntaje imposible';
  if (timeMs < rules.minMs) return 'tiempo imposible';
  if (wallMs + EARLY_MS < rules.minMs) return 'la partida duró muy poco';
  return { score, timeMs: Math.min(timeMs, rules.maxMs) };
}

export interface ChallengeResult {
  solved: number;
  timeMs: number;
}

/**
 * ICPC-style result: exercises solved, then the sum of the moments each one was solved plus a
 * penalty for every failed check before solving it. Returns an error message when implausible.
 */
export function checkChallenge(
  rules: ChallengeRules,
  solvedAt: unknown,
  fails: unknown,
): ChallengeResult | string {
  if (!Array.isArray(solvedAt) || !Array.isArray(fails) || solvedAt.length !== fails.length)
    return 'datos inválidos';
  if (solvedAt.length > rules.exercises) return 'más ejercicios que los del desafío';
  let timeMs = 0;
  for (let i = 0; i < solvedAt.length; i++) {
    const at = solvedAt[i];
    const failed = fails[i];
    if (!isInt(at) || !isInt(failed) || at < 0 || failed < 0 || failed > 200) return 'datos inválidos';
    if (at > rules.limitMs + SLACK_MS) return 'tiempo imposible';
    timeMs += Math.min(at, rules.limitMs) + failed * PENALTY_MS;
  }
  return { solved: solvedAt.length, timeMs };
}

/** The ISO week of a moment as seen in Chile, like 2026-W50. Weekly boards restart on Monday. */
export function weekKey(at: Date, timeZone = 'America/Santiago'): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
    .formatToParts(at)
    .reduce<Record<string, string>>((acc, p) => ((acc[p.type] = p.value), acc), {});
  const day = new Date(Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day)));
  // ISO weeks start on Monday and belong to the year of their Thursday.
  day.setUTCDate(day.getUTCDate() + 4 - (day.getUTCDay() || 7));
  const yearStart = Date.UTC(day.getUTCFullYear(), 0, 1);
  const week = Math.ceil(((day.getTime() - yearStart) / 86_400_000 + 1) / 7);
  return `${day.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
}

// Words a nickname can not start a word with, compared without accents, case or common digit
// swaps. Whole words only, so "computador" is fine even though it contains one of them.
const BLOCKED = [
  'weon',
  'hueon',
  'culiao',
  'ctm',
  'conchetumare',
  'csm',
  'puta',
  'puto',
  'mierda',
  'maricon',
  'nazi',
  'hitler',
  'admin',
  'bitbloom',
];

const words = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/0/g, 'o')
    .replace(/1/g, 'i')
    .replace(/3/g, 'e')
    .replace(/4/g, 'a')
    .replace(/5/g, 's')
    .split(/[^a-z]+/)
    .filter(Boolean);

/** Trims and checks a nickname: 3 to 16 letters, digits, spaces, _ or -. */
export function cleanNickname(raw: unknown): { nickname: string } | { error: string } {
  if (typeof raw !== 'string') return { error: 'Escribe un apodo.' };
  const nickname = raw.normalize('NFC').trim().replace(/\s+/g, ' ');
  if (nickname.length < 3 || nickname.length > 16)
    return { error: 'El apodo debe tener entre 3 y 16 caracteres.' };
  if (!/^[\p{L}\p{N} _-]+$/u.test(nickname)) return { error: 'Usa solo letras, números, espacios, _ o -.' };
  if (words(nickname).some((w) => BLOCKED.some((b) => w.startsWith(b))))
    return { error: 'Elige otro apodo.' };
  return { nickname };
}
