<script lang="ts" generics="T extends string | number">
  import type { IconName } from '$lib/icons';
  import Icon from './Icon.svelte';

  interface Option {
    value: T;
    label: string;
    icon?: IconName;
    disabled?: boolean;
    title?: string;
  }

  interface Props {
    value: T;
    options: Option[];
    label?: string;
    size?: 'sm' | 'md';
    onchange?: (value: T) => void;
  }

  let { value = $bindable(), options, label, size = 'md', onchange }: Props = $props();

  function pick(v: T) {
    value = v;
    onchange?.(v);
  }
</script>

<div class="seg {size}" role="radiogroup" aria-label={label}>
  {#each options as opt (opt.value)}
    <button
      role="radio"
      aria-checked={value === opt.value}
      class:active={value === opt.value}
      disabled={opt.disabled}
      title={opt.title}
      onclick={() => pick(opt.value)}
    >
      {#if opt.icon}<Icon name={opt.icon} size={size === 'sm' ? 14 : 16} />{/if}
      <span>{opt.label}</span>
    </button>
  {/each}
</div>

<style>
  .seg {
    display: inline-flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 4px;
    border-radius: var(--r-md);
    background: var(--surface-3);
    border: 1.5px solid var(--line);
  }

  button {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    border: none;
    border-radius: calc(var(--r-md) - 4px);
    background: transparent;
    color: var(--ink-2);
    font-weight: 700;
    transition:
      background-color var(--dur-2) var(--ease-out),
      color var(--dur-2),
      transform var(--dur-1);
  }

  .md button {
    height: 34px;
    padding: 0 0.85rem;
    font-size: var(--text-sm);
  }

  .sm button {
    height: 28px;
    padding: 0 0.65rem;
    font-size: var(--text-xs);
  }

  button:hover:not(:disabled):not(.active) {
    color: var(--ink);
    background: var(--surface-2);
  }

  button.active {
    background: var(--surface-1);
    color: var(--ink);
    box-shadow:
      0 0 0 1.5px var(--line-strong),
      0 2px 0 var(--shadow-hard);
  }

  button:active:not(:disabled) {
    transform: scale(0.97);
  }

  button:disabled {
    opacity: 0.45;
  }
</style>
