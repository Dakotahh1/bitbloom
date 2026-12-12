<script lang="ts">
  import type { Snippet } from 'svelte';
  import { fly, fade } from 'svelte/transition';
  import { backOut } from 'svelte/easing';
  import Icon from './Icon.svelte';

  interface Props {
    open: boolean;
    title?: string;
    width?: string;
    onclose?: () => void;
    children?: Snippet;
    footer?: Snippet;
    dismissible?: boolean;
  }

  let {
    open = $bindable(),
    title,
    width = '520px',
    onclose,
    children,
    footer,
    dismissible = true,
  }: Props = $props();

  function close() {
    if (!dismissible) return;
    open = false;
    onclose?.();
  }

  function onkeydown(e: KeyboardEvent) {
    if (open && e.key === 'Escape') close();
  }

  let dialogEl = $state<HTMLDivElement>();
  $effect(() => {
    if (open && dialogEl) {
      // Prefer an explicit autofocus, then the first field, then any button.
      const first =
        dialogEl.querySelector<HTMLElement>('[autofocus]') ??
        dialogEl.querySelector<HTMLElement>('input, select, textarea') ??
        dialogEl.querySelector<HTMLElement>('button');
      first?.focus();
    }
  });
</script>

<svelte:window {onkeydown} />

{#if open}
  <div class="backdrop" transition:fade={{ duration: 160 }} onclick={close} role="presentation"></div>
  <div class="wrap" role="presentation">
    <div
      bind:this={dialogEl}
      class="dialog"
      style:max-width={width}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      transition:fly={{ y: 24, duration: 260, easing: backOut }}
    >
      {#if title}
        <header>
          <h2>{title}</h2>
          {#if dismissible}
            <button class="close" onclick={close} aria-label="Cerrar"><Icon name="x" size={18} /></button>
          {/if}
        </header>
      {/if}
      <div class="body">{@render children?.()}</div>
      {#if footer}<footer>{@render footer()}</footer>{/if}
    </div>
  </div>
{/if}

<style>
  .backdrop {
    position: fixed;
    inset: 0;
    background: var(--overlay);
    backdrop-filter: blur(3px);
    z-index: var(--z-modal);
  }

  .wrap {
    position: fixed;
    inset: 0;
    display: grid;
    place-items: center;
    padding: var(--sp-4);
    z-index: calc(var(--z-modal) + 1);
    pointer-events: none;
  }

  .dialog {
    pointer-events: auto;
    width: 100%;
    max-height: min(86dvh, 860px);
    display: flex;
    flex-direction: column;
    background: var(--surface-1);
    border: var(--bw) solid var(--outline);
    border-radius: var(--r-xl);
    box-shadow:
      6px 6px 0 var(--shadow-hard),
      var(--shadow-soft);
    overflow: hidden;
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--sp-4);
    padding: var(--sp-5) var(--sp-6) var(--sp-3);
  }

  h2 {
    font-size: var(--text-xl);
  }

  .close {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: var(--r-sm);
    border: none;
    background: var(--surface-2);
    color: var(--ink-2);
  }

  .close:hover {
    color: var(--ink);
    background: var(--surface-3);
  }

  .body {
    padding: var(--sp-3) var(--sp-6) var(--sp-6);
    overflow: auto;
  }

  footer {
    display: flex;
    justify-content: flex-end;
    gap: var(--sp-3);
    padding: var(--sp-4) var(--sp-6);
    border-top: 1px solid var(--line);
    background: var(--surface-2);
  }
</style>
