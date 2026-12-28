// Offline support and updates. The service worker (scripts/pwa/sw.js) keeps a full copy of the
// app; when a deploy brings a new one, the user decides when to switch. Development builds skip
// it so it never gets in the way of hot reloading.
import { toast } from '$lib/ui/toast.svelte';
import { flushPending } from '$lib/state/persist';

export function initPwa() {
  watchConnection();
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;

  let controlled = !!navigator.serviceWorker.controller;
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    // The first install only takes control of the page; any later change is a new version.
    if (!controlled) {
      controlled = true;
      return;
    }
    if (reloading) return;
    reloading = true;
    location.reload();
  });

  const register = () => navigator.serviceWorker.register('./sw.js').then(watchUpdates, () => {});
  if (document.readyState === 'complete') register();
  else window.addEventListener('load', register, { once: true });

  // Installed apps get storage the browser will not clear under pressure, which protects progress.
  if (matchMedia('(display-mode: standalone)').matches) navigator.storage?.persist?.().catch(() => {});
}

export function watchUpdates(reg: ServiceWorkerRegistration) {
  // A new version waits for the one in charge to leave. The first install has nobody to replace,
  // and Safari can tell that it finished when it is already the one in charge.
  const offerIfNew = (worker: ServiceWorker) => {
    const current = reg.active;
    if (navigator.serviceWorker.controller && current && current !== worker) offerUpdate(worker);
  };
  if (reg.waiting) offerIfNew(reg.waiting);
  reg.addEventListener('updatefound', () => {
    const next = reg.installing;
    next?.addEventListener('statechange', () => {
      if (next.state === 'installed') offerIfNew(next);
    });
  });
  // Long study sessions still find out about new versions.
  setInterval(() => reg.update().catch(() => {}), 60 * 60 * 1000);
}

let offered = false;
function offerUpdate(worker: ServiceWorker) {
  if (offered) return;
  offered = true;
  toast({
    title: 'Hay una versión nueva',
    message: 'Se aplica al recargar. Tu progreso y tu código quedan guardados.',
    tone: 'info',
    icon: 'arrows-clockwise',
    duration: 0,
    action: {
      label: 'Actualizar ahora',
      run: () => {
        flushPending();
        worker.postMessage('skip-waiting');
      },
    },
  });
}

function watchConnection() {
  window.addEventListener('offline', () =>
    toast({
      title: 'Sin conexión',
      message:
        'Puedes seguir estudiando. Para ejecutar código, el compilador tiene que haberse descargado antes.',
      tone: 'warning',
      icon: 'wifi-slash',
      duration: 7000,
    }),
  );
  window.addEventListener('online', () => toast({ title: 'Conexión recuperada', tone: 'success' }));
}
