<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import type { IconName } from '$lib/icons';
  import Icon from './Icon.svelte';

  interface Props extends HTMLButtonAttributes {
    variant?: 'primary' | 'accent' | 'secondary' | 'ghost' | 'danger' | 'success';
    size?: 'sm' | 'md' | 'lg';
    icon?: IconName;
    iconRight?: IconName;
    loading?: boolean;
    block?: boolean;
    children?: Snippet;
  }

  let {
    variant = 'secondary',
    size = 'md',
    icon,
    iconRight,
    loading = false,
    block = false,
    children,
    class: cls = '',
    type = 'button',
    disabled,
    ...rest
  }: Props = $props();

  const iconSize = $derived(size === 'sm' ? 16 : size === 'lg' ? 22 : 18);
</script>

<button
  {...rest}
  {type}
  class="btn {variant} {size} {cls}"
  class:block
  class:loading
  class:icon-only={!children}
  disabled={disabled || loading}
  aria-busy={loading || undefined}
>
  {#if loading}
    <span class="spinner" aria-hidden="true"></span>
  {:else if icon}
    <Icon name={icon} size={iconSize} />
  {/if}
  {#if children}<span class="label">{@render children()}</span>{/if}
  {#if iconRight && !loading}<Icon name={iconRight} size={iconSize} />{/if}
</button>

<style>
  .btn {
    --b-bg: var(--surface-2);
    --b-fg: var(--ink);
    --b-depth: var(--shadow-hard);
    --b-border: var(--line-strong);
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5em;
    border: var(--bw) solid var(--b-border);
    border-radius: var(--r-md);
    background: var(--b-bg);
    color: var(--b-fg);
    font-family: var(--font-display);
    font-weight: 700;
    letter-spacing: 0.005em;
    white-space: nowrap;
    box-shadow: 0 4px 0 var(--b-depth);
    transform: translateY(0);
    transition:
      transform var(--dur-1) var(--ease-out),
      box-shadow var(--dur-1) var(--ease-out),
      background-color var(--dur-2) var(--ease-out),
      filter var(--dur-2);
    user-select: none;
    -webkit-tap-highlight-color: transparent;
  }

  .sm {
    height: 34px;
    padding: 0 0.85rem;
    font-size: var(--text-sm);
    border-radius: var(--r-sm);
    box-shadow: 0 3px 0 var(--b-depth);
  }
  .md {
    height: 42px;
    padding: 0 1.1rem;
    font-size: var(--text-md);
  }
  .lg {
    height: 52px;
    padding: 0 1.5rem;
    font-size: var(--text-lg);
    border-radius: var(--r-lg);
  }
  .icon-only.sm {
    width: 34px;
    padding: 0;
  }
  .icon-only.md {
    width: 42px;
    padding: 0;
  }
  .icon-only.lg {
    width: 52px;
    padding: 0;
  }
  .block {
    width: 100%;
  }

  .primary {
    --b-bg: var(--lime);
    --b-fg: var(--lime-ink);
    --b-depth: var(--lime-deep);
    --b-border: var(--lime-deep);
  }
  .accent {
    --b-bg: var(--accent);
    --b-fg: var(--accent-ink);
    --b-depth: var(--accent-deep);
    --b-border: var(--accent-deep);
  }
  .danger {
    --b-bg: var(--pink);
    --b-fg: #fff;
    --b-depth: var(--pink-deep);
    --b-border: var(--pink-deep);
  }
  .success {
    --b-bg: var(--success);
    --b-fg: #04210f;
    --b-depth: color-mix(in srgb, var(--success) 60%, black);
    --b-border: color-mix(in srgb, var(--success) 60%, black);
  }
  .ghost {
    --b-bg: transparent;
    --b-border: transparent;
    --b-depth: transparent;
    color: var(--ink-2);
  }
  .ghost:hover:not(:disabled) {
    --b-bg: var(--surface-2);
    color: var(--ink);
  }

  .btn:hover:not(:disabled) {
    filter: brightness(1.06);
  }

  .btn:active:not(:disabled) {
    transform: translateY(3px);
    box-shadow: 0 1px 0 var(--b-depth);
  }

  .ghost:active:not(:disabled) {
    transform: translateY(1px);
  }

  .btn:disabled {
    opacity: 0.5;
    box-shadow: 0 2px 0 var(--b-depth);
  }

  .loading:disabled {
    opacity: 0.85;
  }

  .label {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
  }

  .spinner {
    width: 1em;
    height: 1em;
    border-radius: 50%;
    border: 2.5px solid currentColor;
    border-right-color: transparent;
    animation: spin 0.7s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
</style>
