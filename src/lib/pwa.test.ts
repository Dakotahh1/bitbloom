import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const toast = vi.hoisted(() => vi.fn());
vi.mock('$lib/ui/toast.svelte', () => ({ toast }));
vi.mock('$lib/state/persist', () => ({ flushPending: vi.fn() }));

/** The part of a service worker and its registration that the app looks at. */
class FakeWorker extends EventTarget {
  state = 'installing';
  postMessage = vi.fn();
  become(state: string) {
    this.state = state;
    this.dispatchEvent(new Event('statechange'));
  }
}
class FakeRegistration extends EventTarget {
  installing: FakeWorker | null = null;
  waiting: FakeWorker | null = null;
  active: FakeWorker | null = null;
  update = () => Promise.resolve();
}

let reg: FakeRegistration;
const browser: { serviceWorker: { controller: FakeWorker | null } } = { serviceWorker: { controller: null } };
/** Each test gets the module as if the page had just opened. */
const open = async () => {
  vi.resetModules();
  const { watchUpdates } = await import('./pwa');
  watchUpdates(reg as unknown as ServiceWorkerRegistration);
};
const find = () => {
  const worker = (reg.installing = new FakeWorker());
  reg.dispatchEvent(new Event('updatefound'));
  return worker;
};

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('navigator', browser);
  toast.mockClear();
  reg = new FakeRegistration();
  browser.serviceWorker.controller = null;
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('new version notice', () => {
  it('says nothing on the first visit', async () => {
    await open();
    const first = find();
    first.become('installed');
    reg.active = browser.serviceWorker.controller = first;
    first.become('activated');
    expect(toast).not.toHaveBeenCalled();
  });

  it('says nothing if the first copy is already in charge when it tells it was installed', async () => {
    await open();
    const first = find();
    reg.active = browser.serviceWorker.controller = first;
    first.become('installed');
    expect(toast).not.toHaveBeenCalled();
  });

  it('offers a version found while the page is open, only once', async () => {
    reg.active = browser.serviceWorker.controller = new FakeWorker();
    await open();
    const next = find();
    next.become('installed');
    expect(toast).toHaveBeenCalledTimes(1);
    toast.mock.calls[0][0].action.run();
    expect(next.postMessage).toHaveBeenCalledWith('skip-waiting');
    find().become('installed');
    expect(toast).toHaveBeenCalledTimes(1);
  });

  it('offers a version that was already waiting', async () => {
    reg.active = browser.serviceWorker.controller = new FakeWorker();
    reg.waiting = new FakeWorker();
    await open();
    expect(toast).toHaveBeenCalledTimes(1);
  });
});
