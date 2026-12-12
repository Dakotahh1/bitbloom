<script lang="ts">
  // Level ups, evolutions and achievements, one at a time, with confetti.
  import { fade, scale } from 'svelte/transition';
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Pip from '$lib/companion/Pip.svelte';
  import { celebrations } from '$lib/gamification/engine.svelte';
  import { focusMode } from '$lib/state/focus.svelte';
  import { TIER_COLOR } from '$lib/gamification/achievements';
  import { settings } from '$lib/state/settings.svelte';
  import { sfx } from '$lib/ui/audio';
  import type { AccessoryId, BodyId, LeafId } from '$lib/companion/looks';

  const current = $derived(focusMode.exam ? undefined : celebrations[0]);
  let evolved = $state(false);

  const COLORS = ['#c6f24e', '#3cc8f5', '#ffc53d', '#ff8a3d', '#ff5c8a'];
  const pieces = Array.from({ length: 42 }, (_, i) => ({
    left: Math.random() * 100,
    delay: Math.random() * 0.6,
    dur: 1.8 + Math.random() * 1.4,
    color: COLORS[i % COLORS.length],
    rot: Math.random() * 360,
    shape: i % 3,
  }));

  $effect(() => {
    const c = current;
    if (!c) return;
    sfx(c.kind === 'achievement' ? 'achievement' : 'level');
    evolved = false;
    if (c.kind === 'stage') {
      const t = setTimeout(() => (evolved = true), 900);
      return () => clearTimeout(t);
    }
  });

  function next() {
    celebrations.shift();
  }

  function key(e: KeyboardEvent) {
    if (current && (e.key === 'Escape' || e.key === 'Enter')) next();
  }
</script>

<svelte:window onkeydown={key} />

{#if current}
  <div class="overlay" transition:fade={{ duration: 180 }}>
    <div class="confetti" aria-hidden="true">
      {#each pieces as p, i (i)}
        <span
          class="piece s{p.shape}"
          style="left:{p.left}%; background:{p.color}; animation-delay:{p.delay}s; animation-duration:{p.dur}s; --rot:{p.rot}deg"
        ></span>
      {/each}
    </div>
    <div
      class="card"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      transition:scale={{ start: 0.8, duration: 260 }}
    >
      {#if current.kind === 'achievement' && current.achievement}
        <div class="medal" style="--tier: {TIER_COLOR[current.achievement.tier]}">
          <Icon name={current.achievement.icon} size={44} />
        </div>
        <p class="eyebrow">Logro desbloqueado · {current.achievement.tier}</p>
      {:else}
        <div class="pip-stage" class:flash={current.kind === 'stage' && evolved}>
          <Pip
            size={140}
            mood="celebrate"
            stage={current.kind === 'stage' && !evolved
              ? Math.max(0, (current.stage ?? 1) - 1)
              : (current.stage ?? undefined)}
            body={settings.companion.body as BodyId}
            leaf={settings.companion.leaf as LeafId}
            accessory={settings.companion.accessory as AccessoryId}
            track={false}
          />
        </div>
        <p class="eyebrow">{current.kind === 'stage' ? 'Evolución' : 'Subiste de nivel'}</p>
      {/if}
      <h2>{current.title}</h2>
      <p class="msg">{current.message}</p>
      {#if current.unlocks?.length}
        <div class="unlocks">
          <p class="eyebrow">Desbloqueaste</p>
          <ul>
            {#each current.unlocks as u (u)}<li><Icon name="gift" size={15} /> {u}</li>{/each}
          </ul>
        </div>
      {/if}
      <Button variant="primary" size="lg" onclick={next} iconRight="arrow-right">
        {celebrations.length > 1 ? 'Siguiente' : 'Seguir'}
      </Button>
    </div>
  </div>
{/if}

<style>
  .overlay {
    position: fixed;
    inset: 0;
    z-index: var(--z-modal, 80);
    background: var(--overlay);
    display: grid;
    place-items: center;
    padding: 20px;
    overflow: hidden;
  }
  .card {
    position: relative;
    width: min(420px, 100%);
    background: var(--surface-1);
    border: var(--bw) solid var(--outline);
    border-radius: var(--r-xl);
    padding: 26px 26px 22px;
    display: grid;
    justify-items: center;
    text-align: center;
    gap: 10px;
    box-shadow: 0 8px 0 var(--shadow-hard);
  }
  h2 {
    font-size: var(--text-3xl);
  }
  .msg {
    color: var(--ink-2);
  }
  .medal {
    width: 96px;
    height: 96px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    color: #0b1015;
    background: var(--tier);
    border: 4px solid var(--outline);
    box-shadow:
      0 6px 0 var(--shadow-hard),
      inset 0 -8px 0 rgb(0 0 0 / 0.15);
    animation: pop-in 0.6s var(--ease-spring);
  }
  .pip-stage {
    border-radius: 50%;
    padding: 6px;
    transition: filter 0.3s;
  }
  .pip-stage.flash {
    animation: evolve 0.9s ease-out;
  }
  .unlocks {
    width: 100%;
    border: 2px dashed var(--line-strong);
    border-radius: var(--r-md);
    padding: 10px 12px;
  }
  .unlocks ul {
    list-style: none;
    padding: 0;
    display: grid;
    gap: 4px;
    margin-top: 6px;
  }
  .unlocks li {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    font-weight: 700;
  }
  .confetti {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .piece {
    position: absolute;
    top: -20px;
    width: 10px;
    height: 14px;
    border: 2px solid #0b1015;
    animation: fall linear forwards;
  }
  .piece.s1 {
    border-radius: 50%;
    width: 12px;
    height: 12px;
  }
  .piece.s2 {
    width: 6px;
    height: 18px;
  }
  @keyframes fall {
    to {
      transform: translateY(110vh) rotate(calc(var(--rot) + 540deg));
    }
  }
  @keyframes pop-in {
    0% {
      transform: scale(0.3) rotate(-30deg);
    }
    100% {
      transform: scale(1) rotate(0);
    }
  }
  @keyframes evolve {
    0% {
      filter: brightness(1);
      transform: scale(1);
    }
    30% {
      filter: brightness(3) saturate(0);
      transform: scale(1.15);
    }
    100% {
      filter: brightness(1);
      transform: scale(1);
    }
  }
  :global([data-motion='reduced']) .confetti {
    display: none;
  }
</style>
