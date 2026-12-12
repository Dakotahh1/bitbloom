<script lang="ts">
  import { flip } from 'svelte/animate';
  import { fly } from 'svelte/transition';
  import { backOut } from 'svelte/easing';
  import { toasts, dismiss } from '$lib/ui/toast.svelte';
  import Icon from './Icon.svelte';
  import type { IconName } from '$lib/icons';

  const defaultIcon: Record<string, IconName> = {
    neutral: 'info',
    success: 'check-circle',
    danger: 'warning-circle',
    warning: 'warning',
    info: 'info',
    reward: 'medal',
  };
</script>

<div class="toaster" aria-live="polite">
  {#each toasts as t (t.id)}
    <div
      class="toast {t.tone}"
      animate:flip={{ duration: 240 }}
      in:fly={{ x: 40, duration: 320, easing: backOut }}
      out:fly={{ x: 40, duration: 200 }}
    >
      <span class="ic"><Icon name={t.icon ?? defaultIcon[t.tone]} size={20} /></span>
      <div class="txt">
        <strong>{t.title}</strong>
        {#if t.message}<p>{t.message}</p>{/if}
        {#if t.action}
          {@const action = t.action}
          <button
            class="act"
            onclick={() => {
              action.run();
              dismiss(t.id);
            }}
          >
            {action.label}
          </button>
        {/if}
      </div>
      <button class="x" onclick={() => dismiss(t.id)} aria-label="Cerrar aviso">
        <Icon name="x" size={14} />
      </button>
    </div>
  {/each}
</div>

<style>
  .toaster {
    position: fixed;
    top: calc(var(--topbar-h) + 12px);
    right: 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    z-index: var(--z-toast);
    width: min(360px, calc(100vw - 32px));
    pointer-events: none;
  }

  .toast {
    --t: var(--ink-2);
    pointer-events: auto;
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 12px 12px 12px 14px;
    border-radius: var(--r-lg);
    background: var(--surface-1);
    border: var(--bw) solid var(--outline);
    border-left: 6px solid var(--t);
    box-shadow:
      4px 4px 0 var(--shadow-hard),
      var(--shadow-soft);
  }

  .success {
    --t: var(--success);
  }
  .danger {
    --t: var(--danger);
  }
  .warning {
    --t: var(--warning);
  }
  .info {
    --t: var(--info);
  }
  .reward {
    --t: var(--sun);
  }

  .ic {
    color: var(--t);
    margin-top: 1px;
  }

  .txt {
    flex: 1;
    min-width: 0;
  }

  strong {
    display: block;
    font-family: var(--font-display);
    font-size: var(--text-md);
  }

  p {
    font-size: var(--text-sm);
    color: var(--ink-2);
  }

  .act {
    margin-top: 8px;
    padding: 5px 12px;
    border-radius: var(--r-sm);
    border: var(--bw) solid var(--t);
    background: color-mix(in srgb, var(--t) 14%, transparent);
    color: var(--ink);
    font-weight: 600;
    font-size: var(--text-sm);
  }

  .act:hover {
    background: color-mix(in srgb, var(--t) 26%, transparent);
  }

  .x {
    border: none;
    background: transparent;
    color: var(--ink-3);
    padding: 4px;
    border-radius: 6px;
  }

  .x:hover {
    color: var(--ink);
    background: var(--surface-2);
  }
</style>
