<script lang="ts">
  // The companion dock: Pip in a corner, a speech bubble and a small help menu.
  import { fly, scale } from 'svelte/transition';
  import Icon from '$lib/components/Icon.svelte';
  import Pip from './Pip.svelte';
  import {
    companion,
    companionStage,
    explainCurrentSection,
    giveTip,
    hideBubble,
    sayJoke,
    sayMotivation,
  } from './brain.svelte';
  import { charDelay } from './voice';
  import { settings } from '$lib/state/settings.svelte';
  import { progress } from '$lib/state/progress.svelte';
  import { openGlobal } from '$lib/state/nav.svelte';
  import type { BodyId, LeafId, AccessoryId } from './looks';

  let shown = $state('');
  let poke = $state(false);

  // Typewriter effect in sync with the voice.
  $effect(() => {
    const full = companion.text;
    if (!companion.visible) return;
    shown = '';
    let i = 0;
    const step = Math.max(12, charDelay());
    const t = setInterval(() => {
      i += 1;
      shown = full.slice(0, i);
      if (i >= full.length) clearInterval(t);
    }, step);
    return () => clearInterval(t);
  });

  const stage = $derived((void progress.xp, companionStage()));

  function togglePip() {
    poke = true;
    setTimeout(() => (poke = false), 500);
    companion.menuOpen = !companion.menuOpen;
    if (companion.menuOpen) hideBubble();
  }

  function act(fn: () => void) {
    companion.menuOpen = false;
    fn();
  }
</script>

{#if settings.companion.enabled}
  <div class="dock" class:left={settings.companion.side === 'left'} class:mini={settings.companion.mini}>
    {#if companion.visible && !companion.menuOpen}
      <div class="bubble" role="status" transition:scale={{ start: 0.85, duration: 180 }}>
        <p class="who">{settings.companion.name}</p>
        <p class="text">{shown}<span class="ghost">{companion.text.slice(shown.length)}</span></p>
        <button class="x" onclick={hideBubble} aria-label="Cerrar mensaje">
          <Icon name="x" size={14} />
        </button>
      </div>
    {/if}

    {#if companion.menuOpen}
      <div
        class="menu"
        transition:fly={{ y: 12, duration: 180 }}
        role="menu"
        aria-label="Opciones de {settings.companion.name}"
      >
        <p class="who">¿En qué te ayudo?</p>
        <button role="menuitem" onclick={() => act(explainCurrentSection)}>
          <Icon name="question" size={16} /> ¿Qué hago aquí?
        </button>
        <button role="menuitem" onclick={() => act(giveTip)}>
          <Icon name="lightbulb" size={16} /> Dame un consejo
        </button>
        <button role="menuitem" onclick={() => act(sayJoke)}>
          <Icon name="smiley" size={16} /> Cuéntame un chiste
        </button>
        <button role="menuitem" onclick={() => act(sayMotivation)}>
          <Icon name="heart" size={16} /> Ánimo
        </button>
        <button
          role="menuitem"
          onclick={() => act(() => (settings.companion.voice = !settings.companion.voice))}
        >
          <Icon name={settings.companion.voice ? 'speaker-slash' : 'speaker-high'} size={16} />
          {settings.companion.voice ? 'Silenciar mi voz' : 'Activar mi voz'}
        </button>
        <button
          role="menuitem"
          onclick={() => act(() => (settings.companion.mini = !settings.companion.mini))}
        >
          <Icon name={settings.companion.mini ? 'arrows-out' : 'arrows-in'} size={16} />
          {settings.companion.mini ? 'Volver a mi tamaño' : 'Hacerme pequeño'}
        </button>
        <button role="menuitem" onclick={() => act(() => openGlobal('ajustes'))}>
          <Icon name="paint-brush" size={16} /> Cambiar mi aspecto
        </button>
      </div>
    {/if}

    <button
      class="pip-btn"
      class:poke
      onclick={togglePip}
      aria-label="{settings.companion.name}, tu compañero. Abrir opciones"
      aria-expanded={companion.menuOpen}
    >
      <Pip
        size={settings.companion.mini ? 46 : 74}
        mood={companion.mood}
        talking={companion.talking}
        {stage}
        body={settings.companion.body as BodyId}
        leaf={settings.companion.leaf as LeafId}
        accessory={settings.companion.accessory as AccessoryId}
        title={settings.companion.name}
      />
    </button>
  </div>
{/if}

<style>
  .dock {
    position: fixed;
    right: 18px;
    bottom: 14px;
    z-index: var(--z-companion, 50);
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 8px;
    pointer-events: none;
  }
  .dock.left {
    right: auto;
    left: calc(var(--rail-current, var(--rail-w)) + 18px);
    align-items: flex-start;
  }
  .dock > * {
    pointer-events: auto;
  }
  .pip-btn {
    border-radius: 50%;
    transition: transform var(--dur-2) var(--ease-spring);
    filter: drop-shadow(0 6px 0 rgb(0 0 0 / 0.25));
  }
  .pip-btn:hover {
    transform: translateY(-4px) rotate(-3deg);
  }
  .mini .pip-btn {
    opacity: 0.85;
    transform: translateY(14px);
  }
  .mini .pip-btn:hover,
  .mini .pip-btn:focus-visible {
    opacity: 1;
    transform: translateY(0);
  }
  .pip-btn.poke {
    animation: poke 0.45s var(--ease-spring);
  }
  .bubble,
  .menu {
    position: relative;
    max-width: min(340px, calc(100vw - 40px));
    background: var(--surface-1);
    color: var(--ink);
    border: var(--bw) solid var(--outline);
    border-radius: 18px 18px 6px 18px;
    padding: 10px 34px 12px 14px;
    box-shadow: 0 5px 0 var(--shadow-hard);
    transform-origin: bottom right;
  }
  .left .bubble,
  .left .menu {
    border-radius: 18px 18px 18px 6px;
    transform-origin: bottom left;
  }
  .who {
    font: 800 var(--text-2xs) / 1 var(--font-mono);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 5px;
  }
  .text {
    font-size: var(--text-sm);
    line-height: 1.5;
  }
  .ghost {
    color: transparent;
  }
  .x {
    position: absolute;
    top: 8px;
    right: 8px;
    color: var(--ink-3);
    padding: 2px;
    border-radius: 6px;
  }
  .x:hover {
    color: var(--ink);
    background: var(--surface-3);
  }
  .menu {
    padding: 12px;
    display: grid;
    gap: 2px;
    min-width: 230px;
  }
  .menu button {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: var(--r-sm);
    font-size: var(--text-sm);
    font-weight: 600;
    text-align: left;
  }
  .menu button:hover,
  .menu button:focus-visible {
    background: var(--accent-soft);
  }
  @keyframes poke {
    30% {
      transform: scale(0.88, 1.08);
    }
    60% {
      transform: scale(1.08, 0.92);
    }
  }
  @media (max-width: 760px) {
    .dock {
      bottom: calc(var(--mobile-nav-h, 64px) + 10px);
      right: 10px;
    }
    .dock.left {
      left: 10px;
    }
  }
</style>
