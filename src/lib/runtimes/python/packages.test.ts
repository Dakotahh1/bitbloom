import { describe, expect, it } from 'vitest';
import { extraPackagesFor, fetchWheel, loadingNames } from './packages.js';

describe('loadingNames', () => {
  it('keeps the libraries worth naming', () => {
    expect(loadingNames('Loading numpy, pandas, python-dateutil, six, pytz')).toEqual(['numpy', 'pandas']);
  });

  it('ignores other messages and local wheels', () => {
    expect(loadingNames('Loaded numpy')).toEqual([]);
    expect(loadingNames('Loading emfs:/tmp/x.whl')).toEqual([]);
  });
});

describe('extraPackagesFor', () => {
  it('finds plotnine by any of its imports', () => {
    expect(extraPackagesFor(['pandas', 'plotnine']).map((p) => p.name)).toEqual(['plotnine']);
    expect(extraPackagesFor(['mizani']).map((p) => p.name)).toEqual(['plotnine']);
    expect(extraPackagesFor(['numpy'])).toEqual([]);
  });
});

describe('fetchWheel', () => {
  const wheel = {
    file: 'hola.whl',
    url: 'https://example.invalid/hola.whl',
    // SHA-256 of the bytes of "hola"
    sha256: 'b221d9dbb083a7f33428d7c2a3c3198ae925614d70210e28716ccaa7cd4ddb79',
  };
  const serve =
    (body: string, status = 200) =>
    async () =>
      new Response(body, { status });

  it('returns the file when it matches its hash', async () => {
    const bytes = await fetchWheel(wheel, serve('hola'));
    expect(new TextDecoder().decode(bytes)).toBe('hola');
  });

  it('rejects a file that changed', async () => {
    await expect(fetchWheel(wheel, serve('chao'))).rejects.toThrow('no coincide');
  });

  it('rejects a failed download', async () => {
    await expect(fetchWheel(wheel, serve('', 404))).rejects.toThrow('404');
  });
});
