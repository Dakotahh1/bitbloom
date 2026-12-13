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
  /*
   * Toy-like keys: a colored face standing on a darker base of the same color,
   * the way the logo's petals do. Pressing pushes the face down onto its base.
   */
  .btn {
    --b-bg: var(--surface-1);
    --b-fg: var(--ink);
    --b-deep: var(--shadow-hard);
    --b-ring: var(--line);
    --b-shine: rgb(255 255 255 / 0);
    --b-base: var(--base-md);
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5em;
    border: none;
    border-radius: var(--r-md);
    background: var(--b-bg);
    color: var(--b-fg);
    font-family: var(--font-display);
    font-weight: 750;
    white-space: nowrap;
    box-shadow:
      inset 0 0 0 var(--bw) var(--b-ring),
      inset 0 2px 0 var(--b-shine),
      0 var(--b-base) 0 var(--b-deep);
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
    --b-base: var(--base-sm);
    height: 34px;
    padding: 0 0.9rem;
    font-size: var(--text-sm);
    border-radius: var(--r-sm);
  }
  .md {
    height: 42px;
    padding: 0 1.15rem;
    font-size: var(--text-md);
  }
  .lg {
    --b-base: var(--base-lg);
    height: 52px;
    padding: 0 1.6rem;
    font-size: var(--text-lg);
    border-radius: 18px;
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

  .primary,
  .accent {
    --b-bg: var(--accent);
    --b-fg: var(--accent-ink);
    --b-deep: var(--accent-deep);
    --b-ring: transparent;
    --b-shine: rgb(255 255 255 / 0.32);
  }
  .danger {
    --b-bg: var(--pink);
    --b-fg: var(--pink-ink);
    --b-deep: var(--pink-deep);
    --b-ring: transparent;
    --b-shine: rgb(255 255 255 / 0.3);
  }
  .success {
    --b-bg: var(--lime);
    --b-fg: var(--lime-ink);
    --b-deep: var(--lime-deep);
    --b-ring: transparent;
    --b-shine: rgb(255 255 255 / 0.35);
  }
  .ghost {
    --b-bg: transparent;
    --b-ring: transparent;
    --b-deep: transparent;
    --b-base: 0px;
    color: var(--ink-2);
  }
  .ghost:hover:not(:disabled) {
    --b-bg: var(--surface-2);
    color: var(--ink);
  }

  .btn:hover:not(:disabled):not(.ghost) {
    transform: translateY(-1px);
    box-shadow:
      inset 0 0 0 var(--bw) var(--b-ring),
      inset 0 2px 0 var(--b-shine),
      0 calc(var(--b-base) + 1px) 0 var(--b-deep);
  }

  .btn:active:not(:disabled) {
    transform: translateY(var(--b-base));
    box-shadow:
      inset 0 0 0 var(--bw) var(--b-ring),
      inset 0 2px 0 var(--b-shine),
      0 0 0 var(--b-deep);
  }

  .ghost:active:not(:disabled) {
    transform: translateY(1px);
  }

  .btn:disabled {
    opacity: 0.5;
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
