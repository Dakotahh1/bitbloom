#!/usr/bin/env node
// Compiles /content into src/generated/<lang>/ (index.json, games.json, doubts.json, topics/*.json).
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCourse, LANGS } from './lib.mjs';

export function buildContent(root = fileURLToPath(new URL('../..', import.meta.url)), { quiet = false } = {}) {
  const outRoot = join(root, 'src', 'generated');
  const summary = [];
  for (const lang of LANGS) {
    const { index, bundles, games, doubts } = loadCourse(root, lang);
    const out = join(outRoot, lang);
    // On Windows this fails for a moment while the dev server is reading the old files.
    rmSync(out, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    mkdirSync(join(out, 'topics'), { recursive: true });
    writeFileSync(join(out, 'index.json'), JSON.stringify(index));
    writeFileSync(join(out, 'games.json'), JSON.stringify(games));
    writeFileSync(join(out, 'doubts.json'), JSON.stringify(doubts));
    for (const [topicId, bundle] of Object.entries(bundles)) {
      writeFileSync(join(out, 'topics', `${topicId}.json`), JSON.stringify(bundle));
    }
    summary.push(`${lang}: ${index.counts.lessons} lecciones, ${index.counts.exercises} ejercicios, ${index.counts.challenges} desafíos`);
  }
  if (!quiet) console.log(`[content] ${summary.join(' | ')}`);
  return summary;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    buildContent();
  } catch (e) {
    console.error(`[content] ${e.message}`);
    process.exit(1);
  }
}
