// Single source of truth for the Bitbloom mark: five "bit" petals (rounded squares)
// around a terminal prompt. Used to generate the favicon, PWA icons and README art.

const PETALS = [
  { angle: 0, fill: '#c6f24e', deep: '#86a92a' },
  { angle: 72, fill: '#3cc8f5', deep: '#1784ad' },
  { angle: 144, fill: '#ffc53d', deep: '#b98613' },
  { angle: 216, fill: '#ff8a3d', deep: '#b5561a' },
  { angle: 288, fill: '#ff5c8a', deep: '#b9325b' },
];

const INK = '#0b1015';

function petals({ cx, cy, dist, side, radius, color, offsetY = 0, stroke = 0 }) {
  return PETALS.map(
    (p) =>
      `<g transform="translate(${cx} ${cy + offsetY}) rotate(${p.angle})">` +
      `<rect x="${-side / 2}" y="${-dist - side / 2}" width="${side}" height="${side}" rx="${radius}" ` +
      `transform="rotate(45 0 ${-dist})" fill="${color === 'deep' ? p.deep : p.fill}"` +
      (stroke ? ` stroke="${INK}" stroke-width="${stroke}" stroke-linejoin="round"` : '') +
      `/></g>`,
  ).join('');
}

function shines({ cx, cy, dist, side }) {
  return PETALS.map(
    (p) =>
      `<g transform="translate(${cx} ${cy}) rotate(${p.angle})">` +
      `<ellipse cx="0" cy="${-dist - side * 0.36}" rx="${side * 0.17}" ry="${side * 0.075}" fill="#ffffff" fill-opacity="0.42"/>` +
      `</g>`,
  ).join('');
}

/** The flower mark, drawn inside a 512x512 box centered at (256, 256). */
export function flower({ scale = 1 } = {}) {
  const t = (256 * (1 - scale)).toFixed(2);
  return `<g transform="translate(${t} ${t}) scale(${scale})">
  ${petals({ cx: 256, cy: 250, dist: 116, side: 124, radius: 34, color: 'deep', offsetY: 15, stroke: 10 })}
  ${petals({ cx: 256, cy: 250, dist: 116, side: 124, radius: 34, color: 'fill', stroke: 10 })}
  ${shines({ cx: 256, cy: 250, dist: 116, side: 124 })}
  <circle cx="256" cy="265" r="76" fill="${INK}"/>
  <circle cx="256" cy="250" r="76" fill="#eef4f7" stroke="${INK}" stroke-width="10"/>
  <path d="M222 226 L250 250 L222 274" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M262 276 H294" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/>
</g>`;
}

function background({ rounded }) {
  const rx = rounded ? 116 : 0;
  return `<defs>
    <radialGradient id="bb-bg" cx="30%" cy="22%" r="85%">
      <stop offset="0" stop-color="#1d2c38"/>
      <stop offset="0.55" stop-color="#0f171e"/>
      <stop offset="1" stop-color="#0b1015"/>
    </radialGradient>
    <radialGradient id="bb-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#c6f24e" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#c6f24e" stop-opacity="0"/>
    </radialGradient>
    <pattern id="bb-dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="12" cy="12" r="1.6" fill="#ffffff" fill-opacity="0.07"/>
    </pattern>
  </defs>
  <rect width="512" height="512" rx="${rx}" fill="url(#bb-bg)"/>
  <rect width="512" height="512" rx="${rx}" fill="url(#bb-dots)"/>
  <circle cx="256" cy="252" r="230" fill="url(#bb-glow)"/>`;
}

/** App icon: rounded tile (favicon, apple-touch, regular PWA icon). */
export function appIcon() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${background({ rounded: true })}${flower({ scale: 0.96 })}</svg>`;
}

/** Maskable PWA icon: full-bleed tile with the mark inside the 80% safe zone. */
export function maskableIcon() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${background({ rounded: false })}${flower({ scale: 0.74 })}</svg>`;
}

/** Social preview (1280x640) used by the README and link cards. */
export function socialCard() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 640" width="1280" height="640">
  <defs>
    <radialGradient id="sc-bg" cx="20%" cy="10%" r="110%">
      <stop offset="0" stop-color="#1b2a35"/><stop offset="0.6" stop-color="#0e151c"/><stop offset="1" stop-color="#0b1015"/>
    </radialGradient>
    <pattern id="sc-dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="13" cy="13" r="1.7" fill="#fff" fill-opacity="0.06"/></pattern>
  </defs>
  <rect width="1280" height="640" fill="url(#sc-bg)"/>
  <rect width="1280" height="640" fill="url(#sc-dots)"/>
  <g transform="translate(90 110) scale(0.82)">${flower()}</g>
  <text x="590" y="300" font-family="Bricolage Grotesque, Segoe UI, sans-serif" font-size="128" font-weight="800" fill="#eaf1f5" letter-spacing="-4">bitbloom</text>
  <text x="596" y="372" font-family="Atkinson Hyperlegible Next, Segoe UI, sans-serif" font-size="38" fill="#aab9c4">Aprende C y Python, un bit a la vez.</text>
  <g font-family="JetBrains Mono, monospace" font-size="26" font-weight="700">
    <rect x="596" y="420" width="96" height="48" rx="12" fill="#3cc8f5"/><text x="644" y="453" text-anchor="middle" fill="#00222e">C</text>
    <rect x="708" y="420" width="148" height="48" rx="12" fill="#ffc53d"/><text x="782" y="453" text-anchor="middle" fill="#2b1d00">Python</text>
    <rect x="872" y="420" width="208" height="48" rx="12" fill="none" stroke="#3b4b58" stroke-width="3" stroke-dasharray="8 7"/><text x="976" y="453" text-anchor="middle" fill="#6f8392">y más...</text>
  </g>
</svg>`;
}
