// Bitbloom ranking: a Cloudflare Worker with a D1 database. It keeps, for every board, the
// best result of each player this week and of all time. Players are a random id plus a
// nickname; nothing else about them is stored. See ranking/README.md.
import type { D1Database } from './d1';
import { boardRules, checkChallenge, checkGame, cleanNickname, RUN_TTL_MS, weekKey } from './rules';

export interface Env {
  DB: D1Database;
  /** Comma-separated origins allowed to call the API. */
  ALLOWED_ORIGINS: string;
}

const MAX_BODY = 4_096;
const TOP = 10;
const RUNS_PER_HOUR = 120;
/** Per connection. A university or a school goes out through one address, so it has to fit several classes. */
const NEW_PLAYERS_PER_HOUR = 200;

class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

const json = (data: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', ...headers },
  });

async function readBody(request: Request): Promise<Record<string, unknown>> {
  const text = await request.text();
  if (text.length > MAX_BODY) throw new HttpError(413, 'mensaje demasiado grande');
  try {
    const data = JSON.parse(text);
    if (data && typeof data === 'object' && !Array.isArray(data)) return data;
  } catch {
    // falls through
  }
  throw new HttpError(400, 'datos inválidos');
}

async function sha256(text: string): Promise<string> {
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const KEY = /^[0-9a-f]{64}$/;

/** Folds a nickname so "Ána" and "ana" count as the same one. */
const nickKey = (nickname: string) => nickname.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

async function authenticate(env: Env, body: Record<string, unknown>) {
  const { player, key } = body;
  if (typeof player !== 'string' || !UUID.test(player) || typeof key !== 'string' || !KEY.test(key)) {
    throw new HttpError(401, 'jugador inválido');
  }
  const row = await env.DB.prepare('SELECT id, nickname, key_hash FROM players WHERE id = ?')
    .bind(player)
    .first<{ id: string; nickname: string; key_hash: string }>();
  if (!row || row.key_hash !== (await sha256(key))) throw new HttpError(401, 'jugador inválido');
  return row;
}

/** New players per connection are limited; the address is kept only as a hash, for an hour. */
async function countSignup(request: Request, env: Env, now: number) {
  const ip = await sha256(`${request.headers.get('cf-connecting-ip') ?? ''}:bitbloom`);
  await env.DB.prepare('DELETE FROM signups WHERE at < ?')
    .bind(now - 3_600_000)
    .run();
  const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM signups WHERE ip = ?')
    .bind(ip)
    .first<{ n: number }>();
  if ((recent?.n ?? 0) >= NEW_PLAYERS_PER_HOUR)
    throw new HttpError(429, 'Se unieron muchas personas desde esta red. Prueba en una hora.');
  await env.DB.prepare('INSERT INTO signups (ip, at) VALUES (?, ?)').bind(ip, now).run();
}

/** Saves the nickname, creating the player the first time. */
async function savePlayer(request: Request, env: Env) {
  const body = await readBody(request);
  const clean = cleanNickname(body.nickname);
  if ('error' in clean) throw new HttpError(400, clean.error);
  const { player, key } = body;
  if (typeof player !== 'string' || !UUID.test(player) || typeof key !== 'string' || !KEY.test(key)) {
    throw new HttpError(400, 'jugador inválido');
  }
  const now = Date.now();
  const existing = await env.DB.prepare('SELECT key_hash FROM players WHERE id = ?')
    .bind(player)
    .first<{ key_hash: string }>();
  if (existing && existing.key_hash !== (await sha256(key))) throw new HttpError(401, 'jugador inválido');
  const taken = await env.DB.prepare('SELECT id FROM players WHERE nick_key = ? AND id != ?')
    .bind(nickKey(clean.nickname), player)
    .first();
  if (taken) throw new HttpError(409, 'Ese apodo ya está en uso.');
  if (!existing) await countSignup(request, env, now);
  await env.DB.prepare(
    `INSERT INTO players (id, key_hash, nickname, nick_key, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT (id) DO UPDATE SET nickname = excluded.nickname, nick_key = excluded.nick_key, updated_at = excluded.updated_at`,
  )
    .bind(player, await sha256(key), clean.nickname, nickKey(clean.nickname), now, now)
    .run();
  return json({ nickname: clean.nickname });
}

/** Removes the player and every result of theirs. */
async function deletePlayer(request: Request, env: Env) {
  const me = await authenticate(env, await readBody(request));
  await env.DB.batch([
    env.DB.prepare('DELETE FROM scores WHERE player_id = ?').bind(me.id),
    env.DB.prepare('DELETE FROM runs WHERE player_id = ?').bind(me.id),
    env.DB.prepare('DELETE FROM players WHERE id = ?').bind(me.id),
  ]);
  return new Response(null, { status: 204 });
}

/** Opens a run: the server notes when the game or challenge started. */
async function startRun(request: Request, env: Env) {
  const body = await readBody(request);
  const me = await authenticate(env, body);
  const board = body.board;
  if (typeof board !== 'string' || !boardRules(board)) throw new HttpError(400, 'tablero desconocido');
  const now = Date.now();
  await env.DB.prepare('DELETE FROM runs WHERE started_at < ?')
    .bind(now - RUN_TTL_MS)
    .run();
  const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM runs WHERE player_id = ? AND started_at > ?')
    .bind(me.id, now - 3_600_000)
    .first<{ n: number }>();
  if ((recent?.n ?? 0) >= RUNS_PER_HOUR) throw new HttpError(429, 'Demasiadas partidas seguidas.');
  const run = crypto.randomUUID();
  await env.DB.prepare('INSERT INTO runs (id, player_id, board, started_at) VALUES (?, ?, ?, ?)')
    .bind(run, me.id, board, now)
    .run();
  return json({ run, startedAt: now });
}

type Standing = { rank: number; total: number; score: number; timeMs: number };
type Row = { player_id: string; nickname: string; score: number; time_ms: number };
type Entry = { rank: number; nickname: string; score: number; timeMs: number; me: boolean };

const SELECT_ROW =
  'SELECT s.player_id, p.nickname, s.score, s.time_ms FROM scores s JOIN players p ON p.id = s.player_id';

/** A tie shares the place: one more than the results that are strictly better. */
async function rankOf(
  env: Env,
  board: string,
  period: string,
  score: number,
  timeMs: number,
): Promise<number> {
  const row = await env.DB.prepare(
    'SELECT COUNT(*) AS n FROM scores WHERE board = ? AND period = ? AND (score > ? OR (score = ? AND time_ms < ?))',
  )
    .bind(board, period, score, score, timeMs)
    .first<{ n: number }>();
  return (row?.n ?? 0) + 1;
}

async function standing(env: Env, board: string, period: string, player: string): Promise<Standing | null> {
  const row = await env.DB.prepare(
    `SELECT s.score, s.time_ms,
       (SELECT COUNT(*) FROM scores o WHERE o.board = s.board AND o.period = s.period
          AND (o.score > s.score OR (o.score = s.score AND o.time_ms < s.time_ms))) + 1 AS rank,
       (SELECT COUNT(*) FROM scores o WHERE o.board = s.board AND o.period = s.period) AS total
     FROM scores s WHERE s.board = ? AND s.period = ? AND s.player_id = ?`,
  )
    .bind(board, period, player)
    .first<{ score: number; time_ms: number; rank: number; total: number }>();
  return row ? { rank: row.rank, total: row.total, score: row.score, timeMs: row.time_ms } : null;
}

/** Closes a run with its result and keeps it if it beats the player's best. */
async function submitScore(request: Request, env: Env) {
  const body = await readBody(request);
  const me = await authenticate(env, body);
  if (typeof body.run !== 'string' || !UUID.test(body.run)) throw new HttpError(400, 'partida desconocida');
  const run = await env.DB.prepare('SELECT board, started_at FROM runs WHERE id = ? AND player_id = ?')
    .bind(body.run, me.id)
    .first<{ board: string; started_at: number }>();
  if (!run) throw new HttpError(400, 'partida desconocida');
  // A run counts once.
  await env.DB.prepare('DELETE FROM runs WHERE id = ?').bind(body.run).run();

  const rules = boardRules(run.board);
  if (!rules) throw new HttpError(400, 'tablero desconocido');
  const now = Date.now();
  const wall = now - run.started_at;
  if (wall > RUN_TTL_MS) throw new HttpError(400, 'la partida expiró');

  let score: number;
  let timeMs: number;
  if (rules.kind === 'game') {
    const result = checkGame(rules, body.score, body.timeMs, wall);
    if (typeof result === 'string') throw new HttpError(400, result);
    ({ score, timeMs } = result);
  } else {
    const result = checkChallenge(rules, body.solvedAt, body.fails);
    if (typeof result === 'string') throw new HttpError(400, result);
    score = result.solved;
    timeMs = result.timeMs;
  }
  if (score <= 0) return json({ week: null, all: null });

  const periods = ['all', weekKey(new Date(now))];
  await env.DB.batch(
    periods.map((period) =>
      env.DB.prepare(
        `INSERT INTO scores (board, period, player_id, score, time_ms, at) VALUES (?, ?, ?, ?, ?, ?)
         ON CONFLICT (board, period, player_id) DO UPDATE SET score = excluded.score, time_ms = excluded.time_ms, at = excluded.at
         WHERE excluded.score > scores.score OR (excluded.score = scores.score AND excluded.time_ms < scores.time_ms)`,
      ).bind(run.board, period, me.id, score, timeMs, now),
    ),
  );
  const [all, week] = await Promise.all(periods.map((p) => standing(env, run.board, p, me.id)));
  return json({ week, all });
}

/** The top of a board for this week or all time, plus where the player stands. */
/**
 * Whoever is just above and just below you, when you are not in the top. Comparing with the
 * people near you motivates more, and weighs less, than only seeing the very best.
 */
async function around(
  env: Env,
  board: string,
  period: string,
  player: string,
  mine: Standing,
  top: Set<string>,
) {
  const [above, below, self] = await Promise.all([
    env.DB.prepare(
      `${SELECT_ROW} WHERE s.board = ? AND s.period = ? AND (s.score > ? OR (s.score = ? AND s.time_ms < ?))
       ORDER BY s.score ASC, s.time_ms DESC, s.at DESC LIMIT 1`,
    )
      .bind(board, period, mine.score, mine.score, mine.timeMs)
      .first<Row>(),
    env.DB.prepare(
      `${SELECT_ROW} WHERE s.board = ? AND s.period = ? AND (s.score < ? OR (s.score = ? AND s.time_ms > ?))
       ORDER BY s.score DESC, s.time_ms ASC, s.at ASC LIMIT 1`,
    )
      .bind(board, period, mine.score, mine.score, mine.timeMs)
      .first<Row>(),
    env.DB.prepare('SELECT nickname FROM players WHERE id = ?').bind(player).first<{ nickname: string }>(),
  ]);
  const entry = async (r: Row): Promise<Entry> => ({
    rank: await rankOf(env, board, period, r.score, r.time_ms),
    nickname: r.nickname,
    score: r.score,
    timeMs: r.time_ms,
    me: false,
  });
  const list: Entry[] = [];
  if (above && !top.has(above.player_id)) list.push(await entry(above));
  list.push({
    rank: mine.rank,
    nickname: self?.nickname ?? '',
    score: mine.score,
    timeMs: mine.timeMs,
    me: true,
  });
  if (below) list.push(await entry(below));
  return list;
}

async function getBoard(url: URL, env: Env) {
  const board = url.searchParams.get('board') ?? '';
  if (!boardRules(board)) throw new HttpError(400, 'tablero desconocido');
  const period = url.searchParams.get('period') === 'all' ? 'all' : weekKey(new Date());
  const player = url.searchParams.get('player') ?? '';
  const { results } = await env.DB.prepare(
    `${SELECT_ROW} WHERE s.board = ? AND s.period = ? ORDER BY s.score DESC, s.time_ms ASC, s.at ASC LIMIT ?`,
  )
    .bind(board, period, TOP)
    .all<Row>();
  const count = await env.DB.prepare('SELECT COUNT(*) AS n FROM scores WHERE board = ? AND period = ?')
    .bind(board, period)
    .first<{ n: number }>();
  const entries: Entry[] = [];
  results.forEach((r, i) => {
    const prev = results[i - 1];
    const rank = prev && prev.score === r.score && prev.time_ms === r.time_ms ? entries[i - 1].rank : i + 1;
    entries.push({
      rank,
      nickname: r.nickname,
      score: r.score,
      timeMs: r.time_ms,
      me: r.player_id === player,
    });
  });
  const me =
    UUID.test(player) && !entries.some((e) => e.me) ? await standing(env, board, period, player) : null;
  const near = me
    ? await around(env, board, period, player, me, new Set(results.map((r) => r.player_id)))
    : [];
  // Never cached: a board must show the result you just sent.
  return json({ board, period, total: count?.n ?? 0, entries, me, around: near }, 200, {
    'cache-control': 'no-store',
  });
}

async function route(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '');
  if (request.method === 'GET' && path === '/v1/boards') return getBoard(url, env);
  if (request.method === 'POST' && path === '/v1/players') return savePlayer(request, env);
  if (request.method === 'DELETE' && path === '/v1/players') return deletePlayer(request, env);
  if (request.method === 'POST' && path === '/v1/runs') return startRun(request, env);
  if (request.method === 'POST' && path === '/v1/scores') return submitScore(request, env);
  if (request.method === 'GET' && path === '') return json({ name: 'bitbloom-ranking', ok: true });
  throw new HttpError(404, 'no existe');
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get('origin') ?? '';
    const allowed = env.ALLOWED_ORIGINS.split(',').map((o) => o.trim());
    const cors: Record<string, string> = allowed.includes(origin)
      ? { 'access-control-allow-origin': origin, vary: 'origin' }
      : {};
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          ...cors,
          'access-control-allow-methods': 'GET, POST, DELETE',
          'access-control-allow-headers': 'content-type',
          'access-control-max-age': '86400',
        },
      });
    }
    let response: Response;
    try {
      response = await route(request, env);
    } catch (e) {
      response =
        e instanceof HttpError
          ? json({ error: e.message }, e.status)
          : json({ error: 'error del servidor' }, 500);
      if (!(e instanceof HttpError)) console.error(e);
    }
    for (const [k, v] of Object.entries(cors)) response.headers.set(k, v);
    return response;
  },
};
