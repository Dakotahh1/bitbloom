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
    --t-fill: var(--surface-3);
    --t-deep: var(--line-strong);
    --t-ink: var(--ink);
    --t-soft: var(--surface-1);
    pointer-events: auto;
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 12px 12px 12px 12px;
    border-radius: var(--r-lg);
    background: color-mix(in oklab, var(--t-soft) 55%, var(--surface-1));
    box-shadow:
      0 0 0 var(--bw) var(--line),
      var(--shadow-soft);
  }

  .success {
    --t: var(--lime-text);
    --t-fill: var(--lime);
    --t-deep: var(--lime-deep);
    --t-ink: var(--lime-ink);
    --t-soft: var(--lime-soft);
  }
  .danger {
    --t: var(--pink-text);
    --t-fill: var(--pink);
    --t-deep: var(--pink-deep);
    --t-ink: var(--pink-ink);
    --t-soft: var(--pink-soft);
  }
  .warning,
  .reward {
    --t: var(--sun-text);
    --t-fill: var(--sun);
    --t-deep: var(--sun-deep);
    --t-ink: var(--sun-ink);
    --t-soft: var(--sun-soft);
  }
  .info {
    --t: var(--sky-text);
    --t-fill: var(--sky);
    --t-deep: var(--sky-deep);
    --t-ink: var(--sky-ink);
    --t-soft: var(--sky-soft);
  }

  /* The icon sits on a petal of the toast's color. */
  .ic {
    position: relative;
    display: grid;
    place-items: center;
    flex: none;
    width: 34px;
    height: 34px;
    color: var(--t-ink);
    isolation: isolate;
  }
  .ic::before {
    content: '';
    position: absolute;
    inset: 13%;
    z-index: -1;
    border-radius: 32%;
    background: var(--t-fill);
    box-shadow: 0 2px 0 var(--t-deep);
    transform: rotate(45deg);
  }

  .txt {
    flex: 1;
    min-width: 0;
    padding-top: 2px;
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
    background: var(--t-fill);
    color: var(--t-ink);
    font-family: var(--font-display);
    font-weight: 700;
    font-size: var(--text-sm);
    box-shadow: 0 2px 0 var(--t-deep);
  }

  .act:active {
    transform: translateY(2px);
    box-shadow: none;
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
