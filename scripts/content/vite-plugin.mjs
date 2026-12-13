// Builds the course content before Vite starts and rebuilds it while editing /content.
import { fileURLToPath } from 'node:url';
import { buildContent } from './build.mjs';

export function contentPlugin() {
  const root = fileURLToPath(new URL('../..', import.meta.url));
  let timer;
  return {
    name: 'bitbloom-content',
    buildStart() {
      buildContent(root);
    },
    configureServer(server) {
      server.watcher.add(`${root}/content`);
      const rebuild = (file) => {
        if (!file.replace(/\\/g, '/').includes('/content/')) return;
        clearTimeout(timer);
        timer = setTimeout(() => {
          try {
            buildContent(root);
            // The build replaces src/generated wholesale, which the file watcher can miss on
            // Windows: drop every cached module so the reload serves the new content.
            server.moduleGraph.invalidateAll();
            server.ws.send({ type: 'full-reload' });
          } catch (e) {
            server.config.logger.error(`[content] ${e.message}`);
          }
        }, 150);
      };
      server.watcher.on('change', rebuild);
      server.watcher.on('add', rebuild);
      server.watcher.on('unlink', rebuild);
    },
  };
}
