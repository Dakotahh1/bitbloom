import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

const src = (path: string) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

// Relative base so the same build works on GitHub Pages (/bitbloom/), a custom domain
// or a desktop wrapper without rebuilding.
export default defineConfig({
  base: './',
  plugins: [svelte()],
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
    include: ['src/**/*.test.ts', 'scripts/**/*.test.mjs'],
    environment: 'node',
  },
});
