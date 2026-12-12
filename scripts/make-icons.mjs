// Renders the brand SVGs into the PNG sizes browsers and app stores expect.
// Run with `npm run icons` after changing scripts/brand/logo.mjs.
import { mkdirSync, writeFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';
import { appIcon, maskableIcon, socialCard } from './brand/logo.mjs';

const out = 'public/icons';
mkdirSync(out, { recursive: true });

function png(svg, width, file) {
  const r = new Resvg(svg, { fitTo: { mode: 'width', value: width }, font: { loadSystemFonts: true } });
  writeFileSync(file, r.render().asPng());
  console.log('wrote', file);
}

writeFileSync('public/favicon.svg', appIcon());
writeFileSync(`${out}/icon.svg`, appIcon());
png(appIcon(), 32, `${out}/favicon-32.png`);
png(appIcon(), 180, `${out}/apple-touch-icon.png`);
png(appIcon(), 192, `${out}/icon-192.png`);
png(appIcon(), 512, `${out}/icon-512.png`);
png(maskableIcon(), 512, `${out}/maskable-512.png`);
mkdirSync('docs/assets', { recursive: true });
png(appIcon(), 256, 'docs/assets/logo-256.png');
png(socialCard(), 1280, 'docs/assets/social-card.png');
