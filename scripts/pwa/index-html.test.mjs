// What the script in index.html does when something on the page fails to load.
import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';

const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
const [, code] = html.match(/<script>([\s\S]*?)<\/script>/);

/** Opens the page with the kind of visit the browser reports, and lets `target` fail to load. */
function visit(type, target = { type: 'module' }) {
  const message = { hidden: html.includes('id="failed" role="alert" hidden') };
  const reload = vi.fn();
  const listeners = [];
  new Function('addEventListener', 'performance', 'document', 'location', code)(
    (...args) => listeners.push(args),
    { getEntriesByType: () => (type ? [{ type }] : []) },
    { getElementById: (id) => (id === 'failed' ? message : null) },
    { reload },
  );
  expect(message.hidden).toBe(true);
  const [[event, run, capture]] = listeners;
  // The errors of an element do not bubble: they only reach the window while capturing.
  expect([event, capture]).toEqual(['error', true]);
  run({ target });
  return { reloads: reload.mock.calls.length, says: !message.hidden };
}

describe('when the main script does not load', () => {
  it.each(['navigate', 'back_forward', undefined])('reloads the page (visit: %s)', (type) => {
    expect(visit(type)).toEqual({ reloads: 1, says: false });
  });

  it('says so if reloading did not help, instead of trying forever', () => {
    expect(visit('reload')).toEqual({ reloads: 0, says: true });
  });
});

it('leaves the other failures alone', () => {
  const other = [
    {},
    { tagName: 'IMG' },
    { tagName: 'LINK', type: 'image/svg+xml' },
    { type: 'text/javascript' },
  ];
  for (const target of other) {
    expect(visit('navigate', target)).toEqual({ reloads: 0, says: false });
    expect(visit('reload', target)).toEqual({ reloads: 0, says: false });
  }
});
