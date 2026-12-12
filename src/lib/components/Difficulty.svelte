<script lang="ts">
  // Difficulty as one to three leaves, colored like its level (lima, sol, rosa).
  import type { Difficulty } from '$lib/content/types';
  import { DIFFICULTY } from '$lib/content/labels';

  interface Props {
    level: Difficulty;
    showLabel?: boolean;
  }

  let { level, showLabel = true }: Props = $props();
  const count = $derived(level === 'facil' ? 1 : level === 'media' ? 2 : 3);
  const info = $derived(DIFFICULTY[level]);
</script>

<span class="diff {level}" title="Dificultad: {info.label}">
  <svg viewBox="0 0 30 12" width="30" height="12" aria-hidden="true">
    {#each [0, 1, 2] as i (i)}
      <path
        class:on={i < count}
        transform="translate({i * 10 + 1} 1)"
        d="M0 10 C 0 4, 4 0, 8 0 C 8 6, 4 10, 0 10 Z"
      />
    {/each}
  </svg>
  {#if showLabel}<span>{info.label}</span>{:else}<span class="sr-only">{info.label}</span>{/if}
</span>

<style>
  .diff {
    --d: var(--lime);
    --d-text: var(--lime-text);
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: var(--text-xs);
    color: var(--d-text);
    white-space: nowrap;
  }
  .media {
    --d: var(--sun);
    --d-text: var(--sun-text);
  }
  .dificil {
    --d: var(--pink);
    --d-text: var(--pink-text);
  }
  path {
    fill: var(--surface-3);
    stroke: color-mix(in oklab, var(--ink) 25%, transparent);
    stroke-width: 1;
  }
  path.on {
    fill: var(--d);
    stroke: color-mix(in oklab, var(--d) 60%, black);
  }
</style>
