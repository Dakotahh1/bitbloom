#!/usr/bin/env node
// Writes ranking/src/rules.json: the limits the ranking Worker accepts for every board,
// taken from the content (rounds per level, exercises and time of each challenge).
// Run it after changing games or challenges, and deploy the Worker again.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCourse, LANGS } from '../content/lib.mjs';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const HOUR = 3_600_000;

// Best score one round can give, how many rounds a game takes from its level, and the clock.
// These mirror the scoring in src/sections/games/*.svelte.
const GAMES = {
  outputRush: { perRound: 30, rounds: (n) => n, minMs: 3_000, maxMs: 60_000 },
  fill: { perRound: 30, rounds: (n) => n, minMs: 3_000, maxMs: 60_000 },
  bugHunt: { perRound: 20, rounds: (n) => n, minMs: 3_000, maxMs: 90_000 },
  trace: { perRound: 30, rounds: (n) => Math.min(6, n), minMs: 6_000, maxMs: HOUR },
  parsons: { perRound: 25, rounds: (n) => Math.min(5, n), minMs: 5_000, maxMs: HOUR },
  // Parejas adds 3 s per mistake to its time, so its time may pass the hour.
  pairs: { fixed: 18 * 10 + 120, minMs: 4_000, maxMs: 2 * HOUR },
  typing: { fixed: 300, minMs: 3_000, maxMs: HOUR },
};

export function rankingRules(root = ROOT) {
  const boards = {};
  for (const lang of LANGS) {
    const { index, games } = loadCourse(root, lang);
    for (const [game, rule] of Object.entries(GAMES)) {
      for (const level of [1, 2, 3]) {
        const n = (games[game] ?? []).filter((g) => (g.level ?? 1) === level).length;
        if (!n) continue;
        boards[`game:${lang}:${game}:${level}`] = {
          kind: 'game',
          maxScore: rule.fixed ?? rule.perRound * rule.rounds(n),
          minMs: rule.minMs,
          maxMs: rule.maxMs,
        };
      }
    }
    for (const c of index.challenges) {
      boards[`challenge:${lang}:${c.id}`] = {
        kind: 'challenge',
        exercises: c.exercises.length,
        limitMs: c.timeLimitMin * 60_000,
      };
    }
  }
  return { boards };
}

export const RULES_FILE = join(ROOT, 'ranking', 'src', 'rules.json');

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const rules = rankingRules();
  writeFileSync(RULES_FILE, JSON.stringify(rules, null, 2) + '\n');
  console.log(`[ranking] ${Object.keys(rules.boards).length} tableros en ranking/src/rules.json`);
}
