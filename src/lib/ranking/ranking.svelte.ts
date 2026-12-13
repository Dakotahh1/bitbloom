// Global ranking, optional. It exists only when the build knows the ranking server
// (VITE_RANKING_URL), and it counts you only after you choose a nickname. From then on, the
// best result of each game level and challenge goes to the server under that nickname.
// Nothing else about you leaves the browser. The server lives in /ranking.
import type { LangId } from '$lib/content/types';
import { lsGet, lsSet } from '$lib/state/persist';

const BASE = (import.meta.env.VITE_RANKING_URL ?? '').replace(/\/+$/, '');

/** False when this build has no ranking server: every ranking control stays hidden. */
export const rankingAvailable = BASE !== '';

export interface RankingIdentity {
  /** Random id chosen by this browser. */
  player: string;
  /** Secret that proves the id is yours. Only its hash is on the server. */
  key: string;
  nickname: string;
}

export interface Standing {
  rank: number;
  total: number;
  score: number;
  timeMs: number;
}

/** Where a result left you this week and of all time. Null when it did not enter. */
export interface Standings {
  week: Standing | null;
  all: Standing | null;
}

export interface BoardEntry {
  rank: number;
  nickname: string;
  score: number;
  timeMs: number;
  me: boolean;
}

export interface BoardPage {
  total: number;
  entries: BoardEntry[];
  /** Your place when you are not in the list. */
  me: Standing | null;
  /** Whoever is just above you, you, and whoever is just below, when you are not in the list. */
  around: BoardEntry[];
}

export type Period = 'week' | 'all';

const STORE = 'ranking';

export const ranking = $state<{ me: RankingIdentity | null }>({
  me: lsGet<RankingIdentity | null>(STORE, null),
});

export const rankingOn = () => rankingAvailable && ranking.me !== null;

export const gameBoard = (lang: LangId, game: string, level: number) => `game:${lang}:${game}:${level}`;
export const challengeBoard = (lang: LangId, id: string) => `challenge:${lang}:${id}`;

export class RankingError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

async function request<T>(method: string, path: string, body?: object): Promise<T> {
  let res: Response;
  try {
    res = await fetch(BASE + path, {
      method,
      headers: body ? { 'content-type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    throw new RankingError(0, 'No hay conexión con el ranking.');
  }
  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => null);
  if (!res.ok)
    throw new RankingError(res.status, data?.error ?? 'El ranking no respondió. Prueba más tarde.');
  return data as T;
}

function randomHex(bytes: number) {
  return [...crypto.getRandomValues(new Uint8Array(bytes))]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function remember(me: RankingIdentity | null) {
  ranking.me = me;
  lsSet(STORE, me);
}

/** Joins the ranking with a nickname, or changes it. Throws a RankingError with a message to show. */
export async function saveNickname(nickname: string): Promise<void> {
  const me = ranking.me ?? { player: crypto.randomUUID(), key: randomHex(32), nickname: '' };
  const res = await request<{ nickname: string }>('POST', '/v1/players', {
    player: me.player,
    key: me.key,
    nickname,
  });
  remember({ ...me, nickname: res.nickname });
}

/** Deletes your nickname and every result of yours from the server, then forgets them here. */
export async function leaveRanking(): Promise<void> {
  if (!ranking.me) return;
  try {
    await asMe('DELETE', '/v1/players', {});
  } catch (e) {
    // 401: the server no longer knows this player, so there is nothing left to delete.
    if (!(e instanceof RankingError && e.status === 401)) throw e;
  }
  remember(null);
}

/** A call made as you. If the server no longer knows you, this browser forgets the nickname too. */
async function asMe<T>(method: string, path: string, body: Record<string, unknown>): Promise<T> {
  const me = ranking.me;
  if (!rankingAvailable || !me) throw new RankingError(401, 'No estás en el ranking.');
  try {
    return await request<T>(method, path, { player: me.player, key: me.key, ...body });
  } catch (e) {
    if (e instanceof RankingError && e.status === 401 && ranking.me === me) remember(null);
    throw e;
  }
}

/** Tells the server a game or challenge started, and returns the id that will carry its result. */
export async function openRun(board: string): Promise<string> {
  const res = await asMe<{ run: string }>('POST', '/v1/runs', { board });
  return res.run;
}

export const submitGame = (run: string, score: number, timeMs: number) =>
  asMe<Standings>('POST', '/v1/scores', { run, score, timeMs: Math.round(timeMs) });

/** For each solved exercise: when it was solved (ms since the start) and the failed checks before. */
export const submitChallenge = (run: string, solvedAt: number[], fails: number[]) =>
  asMe<Standings>('POST', '/v1/scores', { run, solvedAt: solvedAt.map(Math.round), fails });

/** What to tell you when a result could not reach the ranking. */
export function rankingMessage(e: unknown): string {
  const status = e instanceof RankingError ? e.status : -1;
  if (status === 0) return 'Sin conexión con el ranking: este resultado no se envió.';
  if (status === 400) return 'El ranking no aceptó este resultado.';
  if (status === 401) return 'Tu apodo ya no está en el ranking. Puedes elegir otro en Ajustes.';
  if (status === 429) return 'Demasiadas partidas seguidas: este resultado no se envió.';
  return 'El ranking no respondió: este resultado no se envió.';
}

export async function fetchBoard(board: string, period: Period): Promise<BoardPage> {
  const q = new URLSearchParams({ board, period });
  if (ranking.me) q.set('player', ranking.me.player);
  return request<BoardPage>('GET', `/v1/boards?${q}`);
}

/** For the progress backup, so the nickname and its results move with you to another computer. */
export function rankingBackup(): RankingIdentity | undefined {
  return ranking.me ?? undefined;
}

export function restoreRanking(data: unknown) {
  const d = data as Partial<RankingIdentity> | null | undefined;
  if (d && typeof d.player === 'string' && typeof d.key === 'string' && typeof d.nickname === 'string') {
    remember({ player: d.player, key: d.key, nickname: d.nickname });
  }
}

/** 1:05 for games; 1:12:30 once a challenge time passes the hour. */
export function rankTime(ms: number): string {
  const s = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
}
