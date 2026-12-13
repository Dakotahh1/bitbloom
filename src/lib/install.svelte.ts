// Installing Bitbloom as an app. Chromium browsers (Chrome, Edge, Brave, Samsung Internet) fire
// beforeinstallprompt once the app qualifies; the event is kept so a button can open the browser's
// own install dialog later. Safari and Firefox have no such event: the page explains their menus.

interface InstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const install = $state({
  /** The browser can open its install dialog right now. */
  available: false,
  /** The page runs as an installed app, in its own window. */
  installed: false,
});

let deferred: InstallPromptEvent | null = null;

export function initInstall() {
  install.installed =
    matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferred = e as InstallPromptEvent;
    install.available = true;
  });
  window.addEventListener('appinstalled', () => {
    deferred = null;
    install.available = false;
    install.installed = true;
  });
}

/** Opens the browser's install dialog. Resolves to true when the user accepts. */
export async function promptInstall(): Promise<boolean> {
  const e = deferred;
  if (!e) return false;
  deferred = null;
  install.available = false;
  await e.prompt();
  return (await e.userChoice).outcome === 'accepted';
}

/** iPhone and iPad install from Safari's share sheet ("Agregar a inicio"). */
export const isAppleMobile = () =>
  /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1);
