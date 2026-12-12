<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { IconName } from '$lib/icons';
  import Icon from './Icon.svelte';

  interface Props {
    tone?: 'neutral' | 'accent' | 'success' | 'danger' | 'warning' | 'info' | 'pink' | 'sun' | 'sky' | 'lime';
    icon?: IconName;
    size?: 'sm' | 'md';
    title?: string;
    children?: Snippet;
  }

  let { tone = 'neutral', icon, size = 'md', title, children }: Props = $props();
</script>

<span class="chip {tone} {size}" {title}>
  {#if icon}<Icon name={icon} size={size === 'sm' ? 13 : 15} />{/if}
  {#if children}{@render children()}{/if}
</span>

<style>
  .chip {
    --c: var(--ink-2);
    --c-bg: var(--surface-2);
    display: inline-flex;
    align-items: center;
    gap: 0.35em;
    background: var(--c-bg);
    color: var(--c);
    border-radius: var(--r-pill);
    font-family: var(--font-display);
    font-weight: 700;
    white-space: nowrap;
    line-height: 1;
  }

  .md {
    padding: 0.42em 0.8em;
    font-size: var(--text-xs);
  }

  .sm {
    padding: 0.34em 0.62em;
    font-size: var(--text-2xs);
  }

  .neutral {
    box-shadow: inset 0 0 0 1px var(--line);
  }
  .accent {
    --c: var(--accent-text);
    --c-bg: var(--accent-soft);
  }
  .success,
  .lime {
    --c: var(--lime-text);
    --c-bg: var(--lime-soft);
  }
  .danger,
  .pink {
    --c: var(--pink-text);
    --c-bg: var(--pink-soft);
  }
  .warning,
  .sun {
    --c: var(--sun-text);
    --c-bg: var(--sun-soft);
  }
  .info,
  .sky {
    --c: var(--sky-text);
    --c-bg: var(--sky-soft);
  }
</style>
