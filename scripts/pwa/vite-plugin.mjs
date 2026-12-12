// Emits sw.js at build time: the template in ./sw.js gets the list of files to precache and a
// version derived from them and from the template, so an unchanged build never triggers an update.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const TEMPLATE = fileURLToPath(new URL('./sw.js', import.meta.url));

// Served normally but left out of the offline copy: files for crawlers and people reading the
// source, and font subsets for alphabets the course never uses.
const SKIP = [
  /\.map$/,
  /^social-card\.png$/,
  /^humans\.txt$/,
  /^robots\.txt$/,
  /LICENSE/i,
  /-(cyrillic|greek|vietnamese)(-ext)?-/,
];

function walk(dir, base = dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full, base) : [relative(base, full).split(sep).join('/')];
  });
}

export function pwaPlugin() {
  let publicDir = '';
  return {
    name: 'bitbloom-pwa',
    apply: 'build',
    enforce: 'post',
    configResolved(config) {
      publicDir = config.publicDir;
    },
    generateBundle(_options, bundle) {
      const template = readFileSync(TEMPLATE, 'utf8');
      // The worker's own code counts too: changing it must also start a fresh cache.
      const hash = createHash('sha256').update(template);
      const files = [];
      const add = (name, content) => {
        if (SKIP.some((re) => re.test(name))) return;
        files.push(name);
        hash.update(name).update(content);
      };
      for (const [name, item] of Object.entries(bundle))
        add(name, item.type === 'chunk' ? item.code : item.source);
      for (const name of walk(publicDir)) add(name, readFileSync(join(publicDir, name)));

      const urls = ['./', ...files.filter((f) => f !== 'index.html').sort()];
      const source = template
        .replace('__VERSION__', JSON.stringify(hash.digest('hex').slice(0, 12)))
        .replace('__PRECACHE__', JSON.stringify(urls));
      this.emitFile({ type: 'asset', fileName: 'sw.js', source });
    },
  };
}
