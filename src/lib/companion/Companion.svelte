<script lang="ts">
  // The companion dock: Pip in a corner, a speech bubble and a small help menu.
  import { onMount, untrack } from 'svelte';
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
    sayTip,
  } from './brain.svelte';
  import { typewriter } from './typing';
  import {
    actor,
    celebrate,
    consumeDrag,
    entrance,
    excursion,
    grab,
    homeNow,
    initMotion,
    isAway,
    pose,
    recall,
  } from './motion.svelte';
  import { reducedMotion, settings } from '$lib/state/settings.svelte';
  import { progress } from '$lib/state/progress.svelte';
  import { openGlobal } from '$lib/state/nav.svelte';
  import { openTour } from '$lib/tour/tour.svelte';
  import type { BodyId, LeafId, AccessoryId } from './looks';

  let shown = $state('');
  let poke = $state(false);

  // The line appears letter by letter.
  $effect(() => {
    const full = companion.text;
    void companion.line;
    if (!companion.visible) return;
    return typewriter(full, (s) => (shown = s));
  });

  const stage = $derived((void progress.xp, companionStage()));

  // ---- Pip on the move ----
  let slot = $state<HTMLDivElement>();
  onMount(() => {
    const stop = initMotion(() => slot?.getBoundingClientRect() ?? new DOMRect());
    entrance();
    return stop;
  });

  const away = $derived(isAway());
  // The bubble waits for Pip to land after a flip or to finish sprouting.
  const canTalk = $derived(!away && actor.action !== 'flip' && actor.action !== 'sprout');

  // Pip hurries home to talk or to open its menu.
  $effect(() => {
    if ((companion.visible || companion.menuOpen) && away) untrack(recall);
  });

  // Its corner moved, it changed size, or moving is off now: back home at once.
  let side = settings.companion.side;
  let mini = settings.companion.mini;
  $effect(() => {
    const moved = settings.companion.side !== side || settings.companion.mini !== mini;
    side = settings.companion.side;
    mini = settings.companion.mini;
    if (moved || reducedMotion()) untrack(homeNow);
  });
  $effect(() => {
    if (!settings.companion.roam) untrack(recall);
  });

  $effect(() => {
    if (companion.mood === 'celebrate') untrack(celebrate);
  });

  // Petal bursts and dust puffs, played where Pip is at that moment.
  type Fx = { id: number; kind: 'burst' | 'puff'; x: number; y: number };
  let fx = $state<Fx[]>([]);
  let fxId = 0;
  function spawn(kind: Fx['kind']) {
    if (!slot) return;
    const r = slot.getBoundingClientRect();
    const id = ++fxId;
    const x = r.left + r.width / 2 + pose.x;
    const y = (kind === 'puff' ? r.bottom - 4 : r.top + r.height * 0.45) + pose.y;
    fx = [...fx, { id, kind, x, y }];
    setTimeout(() => (fx = fx.filter((f) => f.id !== id)), 1200);
  }
  $effect(() => {
    if (actor.burst) untrack(() => spawn('burst'));
  });
  $effect(() => {
    if (actor.puff) untrack(() => spawn('puff'));
  });

  const PETALS = ['lime', 'sky', 'sun', 'tangerine', 'pink', 'grape'];
  const BURST = Array.from({ length: 14 }, (_, i) => {
    const a = (-170 + (i * 160) / 13 + ((i * 37) % 11) - 5) * (Math.PI / 180);
    const d = 58 + ((i * 53) % 40);
    return {
      dx: Math.round(Math.cos(a) * d),
      dy: Math.round(Math.sin(a) * d),
      r: ((i * 71) % 160) - 80,
      c: PETALS[i % PETALS.length],
      delay: (i % 4) * 25,
    };
  });
  const PUFF = [
    { dx: -30, dy: -6, s: 1 },
    { dx: -16, dy: -12, s: 0.7 },
    { dx: 16, dy: -11, s: 0.75 },
    { dx: 31, dy: -5, s: 1 },
    { dx: 0, dy: -14, s: 0.55 },
  ];

  function onPipClick() {
    if (consumeDrag()) return;
    togglePip();
  }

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
    {#if companion.visible && !companion.menuOpen && canTalk}
      <div class="bubble" role="status" transition:scale={{ start: 0.85, duration: 180 }}>
        <p class="who">{settings.companion.name}</p>
        <p class="text">{shown}<span class="ghost">{companion.text.slice(shown.length)}</span></p>
        <button class="x" onclick={hideBubble} aria-label="Cerrar mensaje">
          <Icon name="x" size={14} />
        </button>
      </div>
    {/if}

    {#if companion.menuOpen && !away}
      <div
        class="menu"
        transition:fly={{ y: 12, duration: 180 }}
        role="menu"
        aria-label="Opciones de {settings.companion.name}"
      >
        <p class="who">¿En qué te ayudo?</p>
        {#if companion.tip}
          <button role="menuitem" class="tip" onclick={() => act(sayTip)}>
            <Icon name="lightbulb" size={16} /> Tengo una idea para lo que te pasó
          </button>
        {/if}
        <button role="menuitem" onclick={() => act(explainCurrentSection)}>
          <Icon name="question" size={16} /> ¿Qué hago aquí?
        </button>
        <button role="menuitem" onclick={() => act(() => openTour())}>
          <Icon name="compass" size={16} /> Muéstrame cómo funciona todo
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
        {#if !reducedMotion()}
          <button role="menuitem" onclick={() => act(() => setTimeout(() => excursion(), 250))}>
            <Icon name="footprints" size={16} /> Da una vuelta
          </button>
        {/if}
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

    <div class="slot" bind:this={slot}>
      <div
        class="actor"
        class:away
        style="transform: translate3d({pose.x}px, {pose.y}px, 0) rotate({pose.rot}deg) scale({pose.sx}, {pose.sy})"
      >
        <div class="spin" style="transform: rotate({pose.spin}deg)">
          <button
            class="pip-btn"
            class:poke
            class:held={actor.action === 'drag'}
            onpointerdown={(e) => grab(e, e.currentTarget)}
            onclick={onPipClick}
            aria-label="{settings.companion.name}, tu compañero. Abrir opciones{companion.tip
              ? '. Tiene una idea para ti'
              : ''}"
            aria-expanded={companion.menuOpen}
          >
            {#if companion.tip && !companion.menuOpen && !away}
              <span class="bulb" transition:scale={{ start: 0.4, duration: 220 }} aria-hidden="true">
                <Icon name="lightbulb" size={settings.companion.mini ? 12 : 15} />
              </span>
            {/if}
            <Pip
              size={settings.companion.mini ? 46 : 74}
              mood={companion.mood}
              talking={companion.talking}
              {stage}
              body={settings.companion.body as BodyId}
              leaf={settings.companion.leaf as LeafId}
              accessory={settings.companion.accessory as AccessoryId}
              title={settings.companion.name}
              walking={actor.action === 'walk'}
              dangling={actor.action === 'drag'}
              busy={actor.action !== 'home'}
              fidget={actor.fidget}
              lookAt={actor.look}
            />
          </button>
        </div>
      </div>
    </div>
  </div>

  {#each fx as f (f.id)}
    <div class="fx {f.kind}" style="left: {f.x}px; top: {f.y}px" aria-hidden="true">
      {#if f.kind === 'burst'}
        {#each BURST as b, i (i)}
          <span
            class="bit"
            style="--dx: {b.dx}px; --dy: {b.dy}px; --r: {b.r}deg; --c: var(--{b.c}); --delay: {b.delay}ms"
          ></span>
        {/each}
      {:else}
        {#each PUFF as p, i (i)}
          <span class="dust" style="--dx: {p.dx}px; --dy: {p.dy}px; --s: {p.s}"></span>
        {/each}
      {/if}
    </div>
  {/each}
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
  .dock > .slot {
    position: relative;
    pointer-events: none;
  }
  .actor {
    transform-origin: 50% 100%;
    will-change: transform;
    pointer-events: auto;
  }
  .spin {
    transform-origin: 50% 55%;
  }
  .pip-btn {
    position: relative;
    display: block;
    border-radius: 50%;
    transition: transform var(--dur-2) var(--ease-spring);
    filter: drop-shadow(0 6px 0 rgb(0 0 0 / 0.25));
    touch-action: none;
    cursor: grab;
  }
  .pip-btn.held {
    cursor: grabbing;
  }
  .away .pip-btn,
  .away .pip-btn:hover {
    transform: none;
  }
  .pip-btn:hover {
    transform: translateY(-4px) rotate(-3deg);
  }
  .mini .pip-btn {
    opacity: 0.85;
    transform: translateY(14px);
  }
  .mini .pip-btn:hover,
  .mini .pip-btn:focus-visible,
  .mini .away .pip-btn {
    opacity: 1;
    transform: translateY(0);
  }
  /* A tip waiting to be asked for */
  .bulb {
    position: absolute;
    top: 2px;
    right: -4px;
    z-index: 1;
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    color: var(--sun-ink);
    background: var(--sun);
    box-shadow:
      0 0 0 2px var(--surface-1),
      0 3px 0 var(--sun-deep);
    animation: glow 2.4s ease-in-out infinite;
  }
  .mini .bulb {
    width: 20px;
    height: 20px;
    top: 14px;
    right: -6px;
  }
  @keyframes glow {
    50% {
      transform: translateY(-2px) rotate(-8deg);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    :global(:root:not([data-motion='full'])) .bulb {
      animation: none;
    }
  }
  :global(:root[data-motion='reduced']) .bulb {
    animation: none;
  }
  .menu .tip {
    background: var(--sun-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--sun-line);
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
    border-radius: 18px 18px 6px 18px;
    padding: 10px 34px 12px 14px;
    box-shadow:
      0 0 0 var(--bw) var(--line),
      0 var(--base-md) 0 var(--shadow-hard),
      var(--shadow-soft);
    transform-origin: bottom right;
  }
  .left .bubble,
  .left .menu {
    border-radius: 18px 18px 18px 6px;
    transform-origin: bottom left;
  }
  .who {
    font: 800 var(--text-xs) / 1 var(--font-display);
    color: var(--accent-text);
    margin-bottom: 4px;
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
  /* Petal confetti and landing dust */
  .fx {
    position: fixed;
    z-index: var(--z-companion, 60);
    width: 0;
    height: 0;
    pointer-events: none;
  }
  .bit {
    position: absolute;
    left: -5px;
    top: -5px;
    width: 10px;
    height: 10px;
    border-radius: 3px;
    background: var(--c);
    animation: bit 0.95s var(--ease-out) var(--delay) both;
  }
  .dust {
    position: absolute;
    left: -6px;
    top: -6px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: color-mix(in oklab, var(--ink-3) 40%, transparent);
    animation: dust 0.6s var(--ease-out) both;
  }
  @keyframes bit {
    0% {
      transform: translate(0, 0) rotate(45deg) scale(0.3);
    }
    60% {
      transform: translate(var(--dx), var(--dy)) rotate(calc(45deg + var(--r))) scale(1);
      opacity: 1;
    }
    100% {
      transform: translate(calc(var(--dx) * 1.1), calc(var(--dy) + 48px)) rotate(calc(45deg + var(--r) * 1.4))
        scale(0.8);
      opacity: 0;
    }
  }
  @keyframes dust {
    from {
      transform: translate(0, 0) scale(calc(var(--s) * 0.4));
      opacity: 0.9;
    }
    to {
      transform: translate(var(--dx), var(--dy)) scale(var(--s));
      opacity: 0;
    }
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
