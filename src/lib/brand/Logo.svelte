<script lang="ts">
  // Inline version of the Bitbloom mark (see scripts/brand/logo.mjs for the icon renderer).
  interface Props {
    size?: number;
    animated?: boolean;
    tile?: boolean;
    title?: string;
  }

  let { size = 40, animated = false, tile = false, title = 'Bitbloom' }: Props = $props();

  const PETALS = [
    { angle: 0, fill: '#c6f24e', deep: '#86a92a' },
    { angle: 72, fill: '#3cc8f5', deep: '#1784ad' },
    { angle: 144, fill: '#ffc53d', deep: '#b98613' },
    { angle: 216, fill: '#ff8a3d', deep: '#b5561a' },
    { angle: 288, fill: '#ff5c8a', deep: '#b9325b' },
  ];
  const INK = '#0b1015';
  const uid = Math.random().toString(36).slice(2, 8);
</script>

<svg
  class="logo"
  class:animated
  viewBox="0 0 512 512"
  width={size}
  height={size}
  role="img"
  aria-label={title}
>
  {#if tile}
    <defs>
      <radialGradient id="lg-{uid}" cx="30%" cy="22%" r="85%">
        <stop offset="0" stop-color="#1d2c38" />
        <stop offset="0.55" stop-color="#0f171e" />
        <stop offset="1" stop-color="#0b1015" />
      </radialGradient>
    </defs>
    <rect width="512" height="512" rx="116" fill="url(#lg-{uid})" />
  {/if}
  <g transform={tile ? 'translate(10 10) scale(0.96)' : 'translate(-6 -2) scale(1.02)'}>
    {#each PETALS as p, i (p.angle)}
      <g class="petal" style="--i: {i}; --a: {p.angle}deg">
        <g transform="translate(256 265) rotate({p.angle})">
          <rect
            x="-62"
            y="-178"
            width="124"
            height="124"
            rx="34"
            transform="rotate(45 0 -116)"
            fill={p.deep}
            stroke={INK}
            stroke-width="10"
          />
        </g>
        <g transform="translate(256 250) rotate({p.angle})">
          <rect
            x="-62"
            y="-178"
            width="124"
            height="124"
            rx="34"
            transform="rotate(45 0 -116)"
            fill={p.fill}
            stroke={INK}
            stroke-width="10"
          />
          <ellipse cx="0" cy="-160.6" rx="21" ry="9.3" fill="#fff" fill-opacity="0.42" />
        </g>
      </g>
    {/each}
    <circle cx="256" cy="265" r="76" fill={INK} />
    <circle cx="256" cy="250" r="76" fill="#eef4f7" stroke={INK} stroke-width="10" />
    <path
      d="M222 226 L250 250 L222 274"
      fill="none"
      stroke={INK}
      stroke-width="17"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      class="cursor"
      d="M262 276 H294"
      fill="none"
      stroke={INK}
      stroke-width="17"
      stroke-linecap="round"
    />
  </g>
</svg>

<style>
  .logo {
    flex: none;
    overflow: visible;
  }

  .petal {
    transform-origin: 256px 250px;
    transform-box: view-box;
  }

  .animated .petal {
    animation: bloom 620ms var(--ease-spring) both;
    animation-delay: calc(var(--i) * 70ms);
  }

  .animated .cursor {
    animation: blink 1.1s steps(1) infinite 700ms;
  }

  @keyframes bloom {
    from {
      transform: scale(0.2) rotate(-40deg);
      opacity: 0;
    }
    to {
      transform: scale(1) rotate(0);
      opacity: 1;
    }
  }

  @keyframes blink {
    50% {
      opacity: 0;
    }
  }
</style>
