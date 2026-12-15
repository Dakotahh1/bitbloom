// Bitbloom service worker. The build fills in VERSION and PRECACHE (see vite-plugin.mjs), so each
// deploy installs a complete copy of the app next to the previous one and swaps it when the user
// accepts the update.
const VERSION = __VERSION__;
const PRECACHE = __PRECACHE__;

const APP_CACHE = `bitbloom-app-${VERSION}`;
// The compilers are large and their URLs carry the version, so they get a cache of their own
// that survives app updates. Settings can clear it: it looks for "runtime" in the name.
const RUNTIME_CACHE = 'bitbloom-runtime-v1';
// files.pythonhosted.org serves the few Python wheels Pyodide does not ship (pinned by hash).
const RUNTIME_HOSTS = new Set(['cdn.jsdelivr.net', 'files.pythonhosted.org']);

const scope = new URL(self.registration.scope);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(APP_CACHE)
      .then((cache) => cache.addAll(PRECACHE.map((url) => new Request(url, { cache: 'reload' })))),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const old = (await caches.keys()).filter((key) => key.startsWith('bitbloom-app-') && key !== APP_CACHE);
      await Promise.all(old.map((key) => caches.delete(key)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin === self.location.origin) event.respondWith(fromApp(request, url));
  else if (RUNTIME_HOSTS.has(url.hostname)) event.respondWith(cacheFirst(RUNTIME_CACHE, request));
});

async function fromApp(request, url) {
  // Single-page app: opening the root, with any hash or query, gets the cached shell.
  const isShell = url.pathname === scope.pathname || url.pathname === `${scope.pathname}index.html`;
  if (request.mode === 'navigate' && isShell) {
    const shell = await caches.match('./', { cacheName: APP_CACHE, ignoreVary: true });
    if (shell) return shell;
  }
  return cacheFirst(APP_CACHE, request);
}

// Everything cached here is immutable: hashed build files or versioned CDN files. Vary is ignored
// because some servers send "Vary: Origin" and module scripts are requested with an Origin header
// that the precache requests did not have.
async function cacheFirst(cacheName, request) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request, { ignoreVary: true });
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok && (response.type === 'basic' || response.type === 'cors')) {
    // Running out of quota only means this file is not kept offline.
    cache.put(request, response.clone()).catch(() => {});
  }
  return response;
}
