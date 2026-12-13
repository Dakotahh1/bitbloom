<script lang="ts">
  // Progress drawn as the logo's flower: five petals that fill one after another,
  // from the center outwards. When the goal is reached the flower pops open.
  import type { Snippet } from 'svelte';

  interface Props {
    value: number;
    max?: number;
    size?: number;
    label?: string;
    children?: Snippet;
  }

  let { value, max = 1, size = 64, label, children }: Props = $props();

  // Same order and colors as the logo, clockwise from the top.
  const PETALS = ['lime', 'sky', 'sun', 'tangerine', 'pink'] as const;
  // Inner and outer tip of a petal along its axis (viewBox units), used by the fill.
  const TIP_IN = 9;
  const TIP_OUT = 43;

  const pct = $derived(max > 0 ? Math.max(0, Math.min(1, value / max)) : 0);
  const fills = $derived(PETALS.map((_, i) => Math.max(0, Math.min(1, pct * 5 - i))));
  const full = $derived(pct >= 1);
  const uid = `bl${Math.random().toString(36).slice(2, 8)}`;
</script>

<div
  class="bloom"
  class:full
  style:width="{size}px"
  style:height="{size}px"
  role="progressbar"
  aria-label={label}
  aria-valuemin={0}
  aria-valuemax={max}
  aria-valuenow={Math.min(value, max)}
>
  <svg viewBox="-50 -50 100 100" width={size} height={size} aria-hidden="true">
    <defs>
      {#each fills as f, i (i)}
        <clipPath id="{uid}-{i}">
          <rect
            x="-20"
            y={-TIP_IN - f * (TIP_OUT - TIP_IN)}
            width="40"
            height={f * (TIP_OUT - TIP_IN) + 0.01}
          />
        </clipPath>
      {/each}
    </defs>
    {#each PETALS as p, i (p)}
      <g class="petal" style="--i: {i}; --a: {i * 72}deg">
        <g transform="translate(0 3) rotate({i * 72})">
          <rect
            class="deep"
            class:on={fills[i] > 0}
            style="--c: var(--{p}-deep)"
            x="-12"
            y="-38"
            width="24"
            height="24"
            rx="7"
            transform="rotate(45 0 -26)"
          />
        </g>
        <g transform="rotate({i * 72})">
          <rect class="empty" x="-12" y="-38" width="24" height="24" rx="7" transform="rotate(45 0 -26)" />
          <g clip-path="url(#{uid}-{i})">
            <rect
              class="fill"
              style="--c: var(--{p})"
              x="-12"
              y="-38"
              width="24"
              height="24"
              rx="7"
              transform="rotate(45 0 -26)"
            />
          </g>
          <rect class="line" x="-12" y="-38" width="24" height="24" rx="7" transform="rotate(45 0 -26)" />
        </g>
      </g>
    {/each}
    <circle class="center" r="12.5" />
  </svg>
  {#if children}<div class="inner">{@render children()}</div>{/if}
</div>

<style>
  .bloom {
    position: relative;
    flex: none;
    --stroke: #0b1015;
    --empty: var(--surface-3);
  }
  /* On dark themes the outline is darker than the page, so empty petals need a lighter fill to read. */
  :global([data-theme='noche']) .bloom,
  :global([data-theme='neon']) .bloom,
  :global([data-theme='bosque']) .bloom {
    --empty: var(--line-strong);
  }

  svg {
    overflow: visible;
  }

  .deep {
    fill: var(--empty);
  }
  .deep.on {
    fill: var(--c);
  }
  .empty {
    fill: var(--empty);
  }
  .fill {
    fill: var(--c);
  }
  .line {
    fill: none;
    stroke: var(--stroke);
    stroke-width: 2.6;
  }
  :global([data-theme='noche']) .line,
  :global([data-theme='neon']) .line,
  :global([data-theme='bosque']) .line {
    stroke: color-mix(in srgb, var(--bg) 70%, black);
  }
  :global([data-theme='contraste']) .line {
    stroke: var(--ink-3);
  }

  .center {
    fill: var(--surface-1);
    stroke: var(--stroke);
    stroke-width: 2.6;
  }
  :global([data-theme='noche']) .center,
  :global([data-theme='neon']) .center,
  :global([data-theme='bosque']) .center {
    stroke: color-mix(in srgb, var(--bg) 70%, black);
  }

  .petal {
    transform-origin: 0 0;
    transform-box: view-box;
  }

  .full .petal {
    animation: open 620ms var(--ease-spring) both;
    animation-delay: calc(var(--i) * 60ms);
  }

  @keyframes open {
    0% {
      transform: scale(1);
    }
    45% {
      transform: scale(1.13) rotate(6deg);
    }
    100% {
      transform: scale(1);
    }
  }

  .inner {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    text-align: center;
    font-family: var(--font-display);
    font-weight: 800;
    line-height: 1;
  }
</style>
