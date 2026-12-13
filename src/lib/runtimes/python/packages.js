// Libraries the data world uses that Pyodide does not ship. Each one is a pure Python wheel from
// PyPI, pinned by URL and checked against its SHA-256 before it is installed. Installing a wheel
// this way skips dependency resolution, so `needs` lists what it takes from Pyodide itself.
// Shared by the Python worker and the content validator, which runs Pyodide in Node.

/**
 * @typedef {{ file: string, url: string, sha256: string }} Wheel
 * @typedef {{ name: string, imports: string[], needs: string[], wheels: Wheel[] }} ExtraPackage
 */

/** @type {ExtraPackage[]} */
export const EXTRA_PACKAGES = [
  {
    name: 'plotnine',
    imports: ['plotnine', 'mizani'],
    needs: ['matplotlib', 'pandas', 'scipy', 'statsmodels', 'tzdata'],
    wheels: [
      {
        file: 'plotnine-0.15.9-py3-none-any.whl',
        url: 'https://files.pythonhosted.org/packages/c5/7a/0ffb626172083659f2d425a2bdd14815281c80890a116b4547fe7f5d76ec/plotnine-0.15.9-py3-none-any.whl',
        sha256: '36f4526235b3ddd9ea379dd677093ea2ee1b58ab98adec1bde891930283448cd',
      },
      {
        file: 'mizani-0.14.6-py3-none-any.whl',
        url: 'https://files.pythonhosted.org/packages/d9/a8/4463130becffe3e091feed0f459008aeebc806998dff53166cc12063f6b0/mizani-0.14.6-py3-none-any.whl',
        sha256: 'a3d3ec364018efaa0e259d530303576156bac7741faa66167c9b50aaf19c3d73',
      },
    ],
  },
];

/** Hosts the extra wheels come from (the service worker keeps them for offline use). */
export const EXTRA_HOSTS = ['files.pythonhosted.org'];

/**
 * The extra packages a program needs, given the modules it imports.
 * @param {string[]} imports
 * @returns {ExtraPackage[]}
 */
export function extraPackagesFor(imports) {
  return EXTRA_PACKAGES.filter((p) => p.imports.some((name) => imports.includes(name)));
}

/**
 * Downloads a wheel and checks it is exactly the pinned file.
 * @param {Wheel} wheel
 * @param {(url: string) => Promise<Response>} [get]
 * @returns {Promise<Uint8Array>}
 */
export async function fetchWheel(wheel, get = fetch) {
  const res = await get(wheel.url);
  if (!res.ok) throw new Error(`No se pudo descargar ${wheel.file} (${res.status})`);
  const bytes = new Uint8Array(await res.arrayBuffer());
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const hex = Array.from(digest, (b) => b.toString(16).padStart(2, '0')).join('');
  if (hex !== wheel.sha256) throw new Error(`${wheel.file} no coincide con el archivo esperado`);
  return bytes;
}

/**
 * Turns Pyodide's "Loading numpy, pandas, six" message into the names worth showing.
 * @param {string} message
 * @returns {string[]}
 */
export function loadingNames(message) {
  const m = /^Loading (.+)$/.exec(message.trim());
  if (!m) return [];
  const minor = new Set(['six', 'pytz', 'python-dateutil', 'packaging', 'pyparsing', 'cycler', 'kiwisolver']);
  return m[1]
    .split(/,\s*/)
    .map((s) => s.trim())
    .filter((s) => s && !minor.has(s) && !s.startsWith('emfs:'));
}
