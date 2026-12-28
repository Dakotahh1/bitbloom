// The ranking Worker from end to end, over a real SQLite database with its schema.
import { randomBytes, randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import worker from '../../ranking/src/index.ts';

const SCHEMA = readFileSync(new URL('../../ranking/schema.sql', import.meta.url), 'utf8');
const MINUTE = 60_000;

/** The part of Cloudflare D1 the Worker uses. */
function database() {
  const db = new DatabaseSync(':memory:');
  db.exec(SCHEMA);
  const prepare = (sql, values = []) => ({
    bind: (...next) => prepare(sql, next),
    first: async () => db.prepare(sql).get(...values) ?? null,
    all: async () => ({ success: true, results: db.prepare(sql).all(...values) }),
    run: async () => {
      db.prepare(sql).run(...values);
      return { success: true, results: [] };
    },
  });
  return { prepare, batch: (list) => Promise.all(list.map((s) => s.run())) };
}

let env;

async function call(method, path, body, ip = '192.0.2.1') {
  const res = await worker.fetch(
    new Request(`https://ranking.test${path}`, {
      method,
      headers: { 'content-type': 'application/json', 'cf-connecting-ip': ip },
      body: body && JSON.stringify(body),
    }),
    env,
  );
  return { status: res.status, data: res.status === 204 ? null : await res.json() };
}

async function join(nickname, ip) {
  const me = { player: randomUUID(), key: randomBytes(32).toString('hex') };
  return { me, ...(await call('POST', '/v1/players', { ...me, nickname }, ip)) };
}

/** Opens a run, lets `lasts` go by and sends its result. */
async function play(me, board, result, lasts = MINUTE) {
  const { data } = await call('POST', '/v1/runs', { ...me, board });
  vi.setSystemTime(Date.now() + lasts);
  return call('POST', '/v1/scores', { ...me, run: data.run, ...result });
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-16T15:00:00Z') });
  env = { DB: database(), ALLOWED_ORIGINS: '' };
});
afterEach(() => vi.useRealTimers());

describe('results that enter the ranking', () => {
  it('keep a round the clock ended, reported a little late', async () => {
    const { me } = await join('Ana');
    const res = await play(me, 'game:c:fill:1', { score: 45, timeMs: 60_003 });
    expect(res.status).toBe(200);
    expect(res.data.week).toEqual({ rank: 1, total: 1, score: 45, timeMs: 60_000 });
  });

  it.each(['outputRush', 'fill', 'bugHunt', 'trace', 'parsons', 'pairs', 'typing'])(
    'keep a round of %s that is far from perfect',
    async (game) => {
      const { me } = await join('Ana');
      const res = await play(me, `game:python:${game}:1`, { score: 10, timeMs: 48_250 });
      expect(res.data.week).toEqual({ rank: 1, total: 1, score: 10, timeMs: 48_250 });
    },
  );

  it('keep a challenge with one exercise solved', async () => {
    const { me } = await join('Ana');
    const res = await play(me, 'challenge:c:control-1', { solvedAt: [2 * MINUTE], fails: [1] }, 30 * MINUTE);
    expect(res.data.all).toEqual({ rank: 1, total: 1, score: 1, timeMs: 7 * MINUTE });
  });

  it('are only replaced by a better one', async () => {
    const { me } = await join('Ana');
    await play(me, 'game:c:fill:1', { score: 90, timeMs: 40_000 });
    const worse = await play(me, 'game:c:fill:1', { score: 60, timeMs: 20_000 });
    expect(worse.data.week).toMatchObject({ score: 90, timeMs: 40_000 });
    const better = await play(me, 'game:c:fill:1', { score: 90, timeMs: 35_000 });
    expect(better.data.week).toMatchObject({ score: 90, timeMs: 35_000 });
  });
});

describe('new players', () => {
  it('fit several classes on the same network, up to a limit each hour', async () => {
    for (let i = 0; i < 200; i++) expect((await join(`Alumno ${i}`)).status).toBe(200);
    expect((await join('Uno más')).status).toBe(429);
    expect((await join('Otra red', '192.0.2.2')).status).toBe(200);
    vi.setSystemTime(Date.now() + 61 * MINUTE);
    expect((await join('Uno más')).status).toBe(200);
  });

  it('do not use up a place by trying a nickname that is taken', async () => {
    await join('Ana');
    for (let i = 0; i < 250; i++) expect((await join('ána')).status).toBe(409);
    expect((await join('Beto')).status).toBe(200);
  });

  it('can change their nickname later without counting again', async () => {
    const { me } = await join('Ana');
    for (let i = 0; i < 250; i++) await call('POST', '/v1/players', { ...me, nickname: `Ana ${i}` });
    expect((await join('Beto')).status).toBe(200);
  });
});
