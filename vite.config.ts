import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { contentPlugin } from './scripts/content/vite-plugin.mjs';
import { pwaPlugin } from './scripts/pwa/vite-plugin.mjs';
import pkg from './package.json' with { type: 'json' };

const src = (path: string) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

// Relative base so the same build works on GitHub Pages (/bitbloom/), a custom domain
// or a desktop wrapper without rebuilding.
export default defineConfig({
  base: './',
  plugins: [contentPlugin(), svelte(), pwaPlugin()],
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
  },
  resolve: {
    alias: {
      $lib: src('lib'),
      $sections: src('sections'),
      $generated: src('generated'),
    },
  },
  worker: {
    format: 'es',
  },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 700,
  },
  server: {
    port: 5173,
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'node',
          include: ['src/**/*.test.ts', 'scripts/**/*.test.mjs', 'ranking/src/**/*.test.ts'],
          exclude: ['src/**/*.svelte.test.ts'],
          environment: 'node',
        },
      },
      {
        // Tests that need Svelte's effects to run.
        extends: true,
        resolve: { conditions: ['browser'] },
        test: {
          name: 'svelte',
          include: ['src/**/*.svelte.test.ts'],
          environment: './scripts/test/svelte-client.mjs',
        },
      },
    ],
  },
});
