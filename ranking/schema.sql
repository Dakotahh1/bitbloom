-- Bitbloom ranking. Apply with:
--   npx wrangler d1 execute bitbloom-ranking --remote --file=schema.sql

-- A player is a random id chosen by the browser, the hash of a secret only that browser
-- knows, and a nickname. Nothing else.
CREATE TABLE IF NOT EXISTS players (
  id TEXT PRIMARY KEY,
  key_hash TEXT NOT NULL,
  nickname TEXT NOT NULL,
  nick_key TEXT NOT NULL UNIQUE,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

-- The best result of each player per board, for all time ('all') and per ISO week ('2026-W50').
-- Higher score wins; on a tie, the lower time.
CREATE TABLE IF NOT EXISTS scores (
  board TEXT NOT NULL,
  period TEXT NOT NULL,
  player_id TEXT NOT NULL REFERENCES players (id),
  score INTEGER NOT NULL,
  time_ms INTEGER NOT NULL,
  at INTEGER NOT NULL,
  PRIMARY KEY (board, period, player_id)
);
CREATE INDEX IF NOT EXISTS scores_by_rank ON scores (board, period, score DESC, time_ms ASC);

-- Games and challenges in progress. Each one can close with a result once.
CREATE TABLE IF NOT EXISTS runs (
  id TEXT PRIMARY KEY,
  player_id TEXT NOT NULL,
  board TEXT NOT NULL,
  started_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS runs_by_player ON runs (player_id, started_at);

-- New players per connection in the last hour, as a hash of the address.
CREATE TABLE IF NOT EXISTS signups (
  ip TEXT NOT NULL,
  at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS signups_by_ip ON signups (ip, at);
