// Persistence helpers.
// - Small, synchronous data (settings, navigation) lives in localStorage so it is available
//   before the first paint (no theme flash, the app reopens exactly where you left it).
// - Larger data (progress, code drafts) lives in IndexedDB and is written with a debounce.
import { createStore, get, set, del } from 'idb-keyval';

const PREFIX = 'bitbloom:';
let idbStore: ReturnType<typeof createStore> | null = null;

function store() {
  if (!idbStore) idbStore = createStore('bitbloom', 'kv');
  return idbStore;
}

export function lsGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function lsSet(key: string, value: unknown) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* storage full or disabled: the app keeps working in memory */
  }
}

export function lsRemove(key: string) {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    /* ignore */
  }
}

export async function idbGet<T>(key: string, fallback: T): Promise<T> {
  try {
    const v = await get(key, store());
    return v === undefined ? fallback : (v as T);
  } catch {
    return fallback;
  }
}

const pending = new Map<string, { value: unknown; timer: ReturnType<typeof setTimeout> }>();

/** Debounced IndexedDB write. `value` must be a plain (cloneable) object. */
export function idbSave(key: string, value: unknown, delay = 400) {
  const prev = pending.get(key);
  if (prev) clearTimeout(prev.timer);
  const timer = setTimeout(() => {
    pending.delete(key);
    set(key, value, store()).catch(() => {});
  }, delay);
  pending.set(key, { value, timer });
}

export async function idbDelete(key: string) {
  try {
    await del(key, store());
  } catch {
    /* ignore */
  }
}

/** Writes every pending value immediately (used when the tab is hidden or closed). */
export function flushPending() {
  for (const [key, { value, timer }] of pending) {
    clearTimeout(timer);
    set(key, value, store()).catch(() => {});
  }
  pending.clear();
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', flushPending);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushPending();
  });
}

/** JSON-safe deep clone, also strips Svelte state proxies. */
export function plain<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}
