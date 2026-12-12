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
    border: 1.5px solid color-mix(in srgb, var(--c) 45%, transparent);
    background: var(--c-bg);
    color: var(--c);
    border-radius: var(--r-pill);
    font-weight: 700;
    white-space: nowrap;
    line-height: 1;
  }

  .md {
    padding: 0.38em 0.72em;
    font-size: var(--text-xs);
  }

  .sm {
    padding: 0.3em 0.55em;
    font-size: var(--text-2xs);
  }

  .accent {
    --c: var(--accent);
    --c-bg: var(--accent-soft);
  }
  .success {
    --c: var(--success);
    --c-bg: var(--success-bg);
  }
  .danger {
    --c: var(--danger);
    --c-bg: var(--danger-bg);
  }
  .warning {
    --c: var(--warning);
    --c-bg: var(--warning-bg);
  }
  .info {
    --c: var(--info);
    --c-bg: var(--info-bg);
  }
  .pink {
    --c: var(--pink);
    --c-bg: color-mix(in srgb, var(--pink) 14%, transparent);
  }
  .sun {
    --c: var(--sun);
    --c-bg: color-mix(in srgb, var(--sun) 14%, transparent);
  }
  .sky {
    --c: var(--sky);
    --c-bg: color-mix(in srgb, var(--sky) 14%, transparent);
  }
  .lime {
    --c: var(--lime);
    --c-bg: color-mix(in srgb, var(--lime) 14%, transparent);
  }

  :global([data-theme='dia']) .chip.lime {
    --c: var(--lime-deep);
  }
  :global([data-theme='dia']) .chip.sun {
    --c: var(--sun-deep);
  }
  :global([data-theme='dia']) .chip.sky {
    --c: var(--sky-deep);
  }
</style>
