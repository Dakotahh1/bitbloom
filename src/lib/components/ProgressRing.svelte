<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    value: number;
    max?: number;
    size?: number;
    stroke?: number;
    color?: string;
    children?: Snippet;
  }

  let { value, max = 1, size = 64, stroke = 8, color = 'var(--accent)', children }: Props = $props();
  const r = $derived((size - stroke) / 2);
  const c = $derived(2 * Math.PI * r);
  const pct = $derived(max > 0 ? Math.max(0, Math.min(1, value / max)) : 0);
</script>

<div class="ring" style:width="{size}px" style:height="{size}px">
  <svg viewBox="0 0 {size} {size}" width={size} height={size} aria-hidden="true">
    <circle
      cx={size / 2}
      cy={size / 2}
      {r}
      fill="none"
      stroke="var(--surface-3)"
      class="track"
      stroke-width={stroke}
    />
    <circle
      class="arc"
      cx={size / 2}
      cy={size / 2}
      {r}
      fill="none"
      stroke={color}
      stroke-width={stroke}
      stroke-linecap="round"
      stroke-dasharray={c}
      stroke-dashoffset={c * (1 - pct)}
      transform="rotate(-90 {size / 2} {size / 2})"
    />
  </svg>
  {#if children}<div class="center">{@render children()}</div>{/if}
</div>

<style>
  .ring {
    position: relative;
    flex: none;
  }

  .arc {
    transition: stroke-dashoffset var(--dur-4) var(--ease-spring);
  }

  .center {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    text-align: center;
    font-family: var(--font-display);
    font-weight: 800;
  }
</style>
