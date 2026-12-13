<svelte:options namespace="svg" />

<script lang="ts">
  // The shapes of each background, drawn in one tile (see Backdrop.svelte, which repeats it).
  import { STRIP, type BackdropId } from './backdrops';

  let { id }: { id: BackdropId } = $props();

  type Petal = 'lime' | 'sky' | 'sun' | 'tangerine' | 'pink' | 'grape';

  // Code symbols drawn with round strokes, centered on (x, y).
  const GLYPHS: {
    x: number;
    y: number;
    r: number;
    c: Petal;
    d: string;
    dot?: number[];
    rings?: number[][];
  }[] = [
    {
      x: 34,
      y: 40,
      r: -12,
      c: 'sky',
      d: 'M-3 -8C-5.5 -8 -6 -6.8 -6 -5V-2.5C-6 -1 -7 0 -9 0C-7 0 -6 1 -6 2.5V5C-6 6.8 -5.5 8 -3 8M3 -8C5.5 -8 6 -6.8 6 -5V-2.5C6 -1 7 0 9 0C7 0 6 1 6 2.5V5C6 6.8 5.5 8 3 8',
    },
    { x: 150, y: 20, r: 0, c: 'pink', d: 'M0.5 2V3.6Q0.5 6.2 -1.5 7.6', dot: [0, -4] },
    { x: 208, y: 70, r: 10, c: 'sun', d: 'M-2 -7L-4 7M4 -7L2 7M-6.5 -2.5H6.5M-7 2.5H6' },
    { x: 86, y: 98, r: 8, c: 'tangerine', d: 'M-3.5 -8Q-8 0 -3.5 8M3.5 -8Q8 0 3.5 8' },
    { x: 162, y: 150, r: -6, c: 'lime', d: 'M-6 -5L-11 0L-6 5M2 -8L-2 8M6 -5L11 0L6 5' },
    { x: 40, y: 152, r: 20, c: 'grape', d: 'M0 -6V6M-5.2 -3L5.2 3M-5.2 3L5.2 -3' },
    { x: 108, y: 212, r: -4, c: 'pink', d: 'M-4 -8H-7V8H-4M4 -8H7V8H4' },
    { x: 212, y: 206, r: -10, c: 'sun', d: 'M-7 0H6M2 -4L6 0L2 4' },
    {
      x: 124,
      y: 62,
      r: 12,
      c: 'sky',
      d: 'M5 -7L-5 7',
      rings: [
        [-4, -4.5],
        [4, 4.5],
      ],
    },
  ];

  const LEAF = 'M-10 0C-5 -6.5 5 -6.5 10 0C5 6.5 -5 6.5 -10 0Z';
  const LEAVES: { x: number; y: number; r: number; s: number; c: Petal }[] = [
    { x: 36, y: 40, r: -35, s: 1, c: 'lime' },
    { x: 132, y: 30, r: 20, s: 0.8, c: 'sun' },
    { x: 196, y: 84, r: 75, s: 1.1, c: 'lime' },
    { x: 84, y: 110, r: 140, s: 0.9, c: 'tangerine' },
    { x: 160, y: 154, r: -60, s: 1, c: 'lime' },
    { x: 40, y: 182, r: 30, s: 1.1, c: 'lime' },
    { x: 118, y: 202, r: -15, s: 0.75, c: 'pink' },
    { x: 200, y: 204, r: 110, s: 0.85, c: 'sun' },
  ];

  // Pixel flowers: one character per 3 px square. p is the petal color, y the center, l the stem.
  const SPRITES: Record<string, string[]> = {
    cruz: ['.p.', 'pyp', '.p.', '.l.', 'll.', '.l.'],
    tulipan: ['p.p', 'ppp', 'ppp', '.l.', '.ll', '.l.'],
    flor: ['.ppp.', 'ppypp', 'pyyyp', 'ppypp', '.ppp.', '..l..', '.ll..', '..l..'],
    brote: ['l...l', 'll.ll', '.lll.', '..l..', '..l..'],
    bit: ['p'],
  };
  const BITS: { s: string; x: number; y: number; p: Petal }[] = [
    { s: 'cruz', x: 18, y: 20, p: 'pink' },
    { s: 'tulipan', x: 120, y: 14, p: 'tangerine' },
    { s: 'flor', x: 66, y: 72, p: 'grape' },
    { s: 'brote', x: 150, y: 100, p: 'lime' },
    { s: 'cruz', x: 24, y: 128, p: 'sky' },
    { s: 'tulipan', x: 108, y: 144, p: 'pink' },
    { s: 'bit', x: 93, y: 33, p: 'sky' },
    { s: 'bit', x: 159, y: 60, p: 'sun' },
    { s: 'bit', x: 45, y: 99, p: 'pink' },
    { s: 'bit', x: 156, y: 162, p: 'lime' },
    { s: 'bit', x: 9, y: 93, p: 'tangerine' },
  ];
  const PIXEL: Record<string, Petal | null> = { y: 'sun', l: 'lime' };
  const pixels = BITS.flatMap((b) =>
    SPRITES[b.s].flatMap((row, j) =>
      [...row].flatMap((ch, i) =>
        ch === '.' ? [] : [{ x: b.x + i * 3, y: b.y + j * 3, c: PIXEL[ch] ?? b.p }],
      ),
    ),
  );

  // Petals in the wind: almond petals tumbling at different angles, and a few of the rounded
  // squares of the logo. s scales an almond, w is the side of a square.
  const DRIFT: { x: number; y: number; r: number; c: Petal; s?: number; w?: number }[] = [
    { x: 30, y: 34, r: 30, c: 'pink', s: 0.8 },
    { x: 122, y: 22, r: 45, c: 'sun', w: 9 },
    { x: 190, y: 64, r: -40, c: 'sky', s: 0.7 },
    { x: 74, y: 92, r: 75, c: 'lime', s: 0.85 },
    { x: 162, y: 126, r: 20, c: 'tangerine', w: 10 },
    { x: 98, y: 156, r: 45, c: 'sky', w: 7 },
    { x: 30, y: 160, r: 120, c: 'grape', s: 0.75 },
    { x: 126, y: 198, r: -15, c: 'pink', s: 0.8 },
    { x: 200, y: 188, r: 60, c: 'sun', w: 9 },
  ];

  // The garden: flowers like the logo (five petals around a center), buds, sprouts and grass.
  const FLOWERS: { x: number; top: number; c: Petal | 'logo'; core: Petal; leaf?: number[] }[] = [
    { x: 40, top: 58, c: 'pink', core: 'sun', leaf: [45, 88, -35] },
    { x: 118, top: 40, c: 'sky', core: 'sun', leaf: [113, 78, -145] },
    { x: 168, top: 62, c: 'logo', core: 'sun', leaf: [173, 90, -30] },
    { x: 226, top: 50, c: 'sun', core: 'tangerine', leaf: [221, 84, -150] },
    { x: 278, top: 80, c: 'tangerine', core: 'sun' },
  ];
  const LOGO: Petal[] = ['lime', 'sky', 'sun', 'tangerine', 'pink'];
  const BUDS: { x: number; top: number; c: Petal }[] = [
    { x: 144, top: 80, c: 'grape' },
    { x: 252, top: 88, c: 'pink' },
  ];
  const SPROUTS = [78, 200];
  const GRASS = [4, 58, 92, 186, 286];
  const stem = (x: number, top: number) => {
    const h = STRIP - top;
    return `M${x} ${STRIP}C${x} ${STRIP - h * 0.4} ${x + 3} ${top + h * 0.4} ${x} ${top + 4}`;
  };
  const grass = (x: number) =>
    `M${x} ${STRIP}Q${x + 1} 101 ${x - 2} 94M${x + 4} ${STRIP}Q${x + 4} 99 ${x + 7} 92M${x + 8} ${STRIP}Q${x + 10} 103 ${x + 13} 99`;
</script>

{#if id === 'petalos'}
  <rect class="lime" x="22" y="26" width="8" height="8" rx="2.5" transform="rotate(45 26 30)" />
  <rect class="sky" x="112" y="14" width="7" height="7" rx="2.2" transform="rotate(45 115.5 17.5)" />
  <rect class="sun" x="150" y="96" width="8" height="8" rx="2.5" transform="rotate(45 154 100)" />
  <rect class="tangerine" x="70" y="118" width="7" height="7" rx="2.2" transform="rotate(45 73.5 121.5)" />
  <rect class="pink" x="16" y="150" width="8" height="8" rx="2.5" transform="rotate(45 20 154)" />
{:else if id === 'simbolos'}
  {#each GLYPHS as g, i (i)}
    <g class="glyph {g.c}" transform="translate({g.x} {g.y}) rotate({g.r})">
      <path d={g.d} />
      {#if g.dot}<circle class="dot" cx={g.dot[0]} cy={g.dot[1]} r="1.5" />{/if}
      {#each g.rings ?? [] as [cx, cy], k (k)}<circle {cx} {cy} r="2" />{/each}
    </g>
  {/each}
{:else if id === 'hojas'}
  {#each LEAVES as l, i (i)}
    <g class={l.c} transform="translate({l.x} {l.y}) rotate({l.r}) scale({l.s})">
      <path d={LEAF} />
      <path class="vein" d="M-6.5 0H6.5" />
    </g>
  {/each}
{:else if id === 'bits'}
  <g shape-rendering="crispEdges">
    {#each pixels as px, i (i)}
      <rect class={px.c} x={px.x} y={px.y} width="3" height="3" />
    {/each}
  </g>
{:else if id === 'viento'}
  {#each DRIFT as p, i (i)}
    {#if p.w}
      <rect
        class={p.c}
        x={p.x - p.w / 2}
        y={p.y - p.w / 2}
        width={p.w}
        height={p.w}
        rx={p.w * 0.3}
        transform="rotate({p.r} {p.x} {p.y})"
      />
    {:else}
      <path class={p.c} d={LEAF} transform="translate({p.x} {p.y}) rotate({p.r}) scale({p.s})" />
    {/if}
  {/each}
{:else if id === 'jardin'}
  <g class="stems lime">
    {#each GRASS as x, i (i)}<path d={grass(x)} />{/each}
    {#each FLOWERS as f, i (i)}<path d={stem(f.x, f.top)} />{/each}
    {#each BUDS as b, i (i)}<path d={stem(b.x, b.top)} />{/each}
    {#each SPROUTS as x, i (i)}<path d="M{x} {STRIP}V100" />{/each}
  </g>
  {#each FLOWERS as f, i (i)}
    {#if f.leaf}
      <path
        class="lime"
        d={LEAF}
        transform="translate({f.leaf[0]} {f.leaf[1]}) rotate({f.leaf[2]}) scale(0.7)"
      />
    {/if}
    <g transform="translate({f.x} {f.top})">
      {#each LOGO as petal, j (j)}
        <rect
          class={f.c === 'logo' ? petal : f.c}
          x="-3.5"
          y="-10"
          width="7"
          height="7"
          rx="1.9"
          transform="rotate({j * 72}) rotate(45 0 -6.5)"
        />
      {/each}
      <circle class={f.core} r="2.6" />
    </g>
  {/each}
  {#each BUDS as b, i (i)}
    <ellipse class={b.c} cx={b.x} cy={b.top} rx="3.5" ry="5.5" />
  {/each}
  {#each SPROUTS as x, i (i)}
    <path class="lime" d={LEAF} transform="translate({x - 5} 98) rotate(-150) scale(0.55)" />
    <path class="lime" d={LEAF} transform="translate({x + 5} 97) rotate(-30) scale(0.55)" />
  {/each}
{/if}

<style>
  .lime {
    color: var(--bd-lime, var(--lime));
  }
  .sky {
    color: var(--bd-sky, var(--sky));
  }
  .sun {
    color: var(--bd-sun, var(--sun));
  }
  .tangerine {
    color: var(--bd-tangerine, var(--tangerine));
  }
  .pink {
    color: var(--bd-pink, var(--pink));
  }
  .grape {
    color: var(--bd-grape, var(--grape));
  }
  rect,
  circle,
  ellipse,
  path {
    fill: currentColor;
  }
  .glyph path,
  .glyph circle:not(.dot),
  .stems path {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .stems path {
    stroke-width: 2;
  }
  .vein {
    fill: none;
    stroke: var(--bg);
    stroke-width: 1.1;
    stroke-linecap: round;
  }
</style>
