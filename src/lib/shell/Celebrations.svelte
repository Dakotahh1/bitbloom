<script lang="ts">
  // Level ups, evolutions and achievements, one at a time, with a shower of the logo's petals.
  import { fade, scale } from 'svelte/transition';
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Pip from '$lib/companion/Pip.svelte';
  import { celebrations } from '$lib/gamification/engine.svelte';
  import { focusMode } from '$lib/state/focus.svelte';
  import { TIER_PETAL } from '$lib/gamification/achievements';
  import { settings } from '$lib/state/settings.svelte';
  import { sfx } from '$lib/ui/audio';
  import type { AccessoryId, BodyId, LeafId } from '$lib/companion/looks';

  const current = $derived(focusMode.exam ? undefined : celebrations[0]);
  let evolved = $state(false);

  const COLORS = ['lime', 'sky', 'sun', 'tangerine', 'pink', 'grape'];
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

  // The block behind the medal or Pip: the tier's petal, sky for a level, sun for an evolution.
  const family = $derived(
    current?.kind === 'achievement' && current.achievement
      ? `c-${TIER_PETAL[current.achievement.tier]}`
      : current?.kind === 'stage'
        ? 'c-sun'
        : 'c-sky',
  );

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
          style="left:{p.left}%; background: var(--{p.color}); animation-delay:{p.delay}s; animation-duration:{p.dur}s; --rot:{p.rot}deg"
        ></span>
      {/each}
    </div>
    <div
      class="card {family}"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      transition:scale={{ start: 0.8, duration: 260 }}
    >
      <div class="stage scallop-b">
        {#if current.kind === 'achievement' && current.achievement}
          <div class="medal"><Icon name={current.achievement.icon} size={46} /></div>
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
        {/if}
      </div>
      <div class="body">
        {#if current.kind === 'achievement' && current.achievement}
          <p class="kind">Logro de {current.achievement.tier} desbloqueado</p>
        {:else}
          <p class="kind">{current.kind === 'stage' ? 'Evolución' : 'Subiste de nivel'}</p>
        {/if}
        <h2>{current.title}</h2>
        <p class="msg">{current.message}</p>
        {#if current.unlocks?.length}
          <div class="unlocks">
            <p>Desbloqueaste</p>
            <ul>
              {#each current.unlocks as u (u)}<li><Icon name="gift" size={15} /> {u}</li>{/each}
            </ul>
          </div>
        {/if}
        <Button variant="primary" size="lg" onclick={next} iconRight="caret-right">
          {celebrations.length > 1 ? 'Siguiente' : 'Seguir'}
        </Button>
      </div>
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
    overflow: hidden;
    border-radius: var(--r-xl);
    background: var(--surface-1);
    box-shadow:
      0 0 0 var(--bw) var(--line),
      0 var(--base-lg) 0 var(--shadow-hard),
      var(--shadow-soft);
  }
  .stage {
    display: grid;
    place-items: center;
    padding: 26px 0 calc(22px + var(--scallop) * 2);
    background: var(--petal);
  }
  .body {
    display: grid;
    justify-items: center;
    text-align: center;
    gap: 10px;
    padding: 4px 26px 24px;
  }
  .kind {
    font: 800 var(--text-md) / 1.2 var(--font-display);
    color: var(--petal-text);
  }
  h2 {
    font-size: var(--text-3xl);
    font-weight: 900;
    letter-spacing: -0.02em;
  }
  .msg {
    color: var(--ink-2);
  }

  /* A big white petal standing on the tier's deep tone. */
  .medal {
    position: relative;
    width: 120px;
    height: 120px;
    display: grid;
    place-items: center;
    color: var(--petal-deep);
    isolation: isolate;
    animation: pop-in 0.6s var(--ease-spring);
  }
  .medal::before {
    content: '';
    position: absolute;
    inset: 13%;
    z-index: -1;
    border-radius: 30%;
    background: var(--surface-1);
    box-shadow: 0 7px 0 var(--petal-deep);
    transform: rotate(45deg);
  }
  .pip-stage {
    border-radius: 50%;
    padding: 8px;
    background: color-mix(in oklab, white 45%, transparent);
    transition: filter 0.3s;
  }
  .pip-stage.flash {
    animation: evolve 0.9s ease-out;
  }

  .unlocks {
    width: 100%;
    border-radius: 16px;
    padding: 10px 12px;
    background: var(--grape-soft);
  }
  .unlocks p {
    font: 800 var(--text-sm) / 1.2 var(--font-display);
    color: var(--grape-text);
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
  /* Petals (rounded diamonds), dots and little stems, in the logo's colors. */
  .piece {
    position: absolute;
    top: -20px;
    width: 13px;
    height: 13px;
    border-radius: 32%;
    animation: fall linear forwards;
  }
  .piece.s1 {
    border-radius: 50%;
    width: 9px;
    height: 9px;
  }
  .piece.s2 {
    width: 5px;
    height: 16px;
    border-radius: 3px;
  }
  @keyframes fall {
    from {
      transform: translateY(0) rotate(var(--rot));
    }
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
