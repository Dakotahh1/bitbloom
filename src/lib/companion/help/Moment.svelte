<script module lang="ts">
  // The ideas Pip already said since the app opened: going back to a lesson does not repeat them.
  const said = new Set<string>();
  let count = 0;
</script>

<script lang="ts">
  // An important idea in a lesson. When you reach it, Pip leaves its corner, stands next to the
  // idea almost twice its size and says it. It goes back when you tell it to or when you scroll
  // on. The words are part of the text the whole time, with Pip or without it.
  import { untrack } from 'svelte';
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import type { MomentData } from '$lib/content/types';
  import { reducedMotion, settings } from '$lib/state/settings.svelte';
  import { companion, companionStage } from '../brain.svelte';
  import { BIG, type AccessoryId, type BodyId, type LeafId } from '../looks';
  import { actor, recall, visit } from '../motion.svelte';
  import Pip from '../Pip.svelte';
  import Choices from './Choices.svelte';
  import { help } from './help.svelte';

  interface Props {
    data: MomentData;
    /** Pip only walks where a whole lesson is read, not in the quick look at the material. */
    walk?: boolean;
  }
  let { data, walk = false }: Props = $props();

  const id = `moment-${++count}`;
  let root: HTMLElement;
  let seat = $state<HTMLElement>();
  let reached = $state(false);
  let asking = $state(false);
  let picked = $state<number[]>([]);
  let talking = $state(false);
  let been = $state(untrack(() => said.has(data.idea)));

  const coming = $derived(actor.seat === id);
  const here = $derived(coming && actor.action === 'seat');
  /** Without Pip the idea is one more note of the lesson. */
  const plain = $derived(!walk || !settings.companion.enabled || (been && !coming));
  const right = $derived(picked.includes(data.answer ?? -1));

  $effect(() => {
    if (!walk) return;
    const io = new IntersectionObserver(
      ([e]) => {
        reached = e.intersectionRatio >= 0.75;
        // Out of sight, Pip sprouts back in its corner.
        if (!e.isIntersecting && actor.seat === id) recall();
      },
      { threshold: [0, 0.75] },
    );
    io.observe(root);
    return () => {
      io.disconnect();
      if (actor.seat === id) recall();
    };
  });

  // Pip waits until you stop here and until it has nothing else to do.
  $effect(() => {
    if (!reached || plain || been || coming) return;
    const t = setInterval(() => {
      if (seat && !help.view && !companion.visible && !companion.menuOpen)
        visit(id, () => seat!.getBoundingClientRect());
    }, 350);
    return () => clearInterval(t);
  });

  $effect(() => {
    if (!here) return;
    been = true;
    said.add(data.idea);
    talking = true;
    const t = setTimeout(() => (talking = false), 1900);
    return () => {
      clearTimeout(t);
      talking = false;
    };
  });

  // The block is shorter once Pip leaves. In sight it closes smoothly; if you scrolled past it, it
  // keeps its height, so the text you are reading does not move.
  let before = 0;
  $effect.pre(() => {
    if (plain) before = untrack(() => root?.offsetHeight ?? 0);
  });
  $effect(() => {
    if (!plain || !before) return;
    const after = root.offsetHeight;
    const { bottom } = root.getBoundingClientRect();
    if (bottom < 0) root.style.minHeight = `${before}px`;
    else if (after < before && !reducedMotion())
      root.animate([{ height: `${before}px` }, { height: `${after}px` }], {
        duration: 260,
        easing: 'ease-out',
      });
  });
</script>

<aside class="moment" class:plain class:here bind:this={root} aria-label="Idea importante">
  {#if !plain}
    <div class="seat" bind:this={seat}>
      {#if coming}
        <button
          class:here
          onclick={() => (companion.menuOpen = true)}
          aria-label="{settings.companion.name}, tu compañero. Abrir opciones"
        >
          <Pip
            size={BIG}
            mood={asking && !right ? 'thinking' : 'happy'}
            {talking}
            stage={companionStage()}
            body={settings.companion.body as BodyId}
            leaf={settings.companion.leaf as LeafId}
            accessory={settings.companion.accessory as AccessoryId}
            title={settings.companion.name}
            busy
          />
        </button>
      {/if}
    </div>
  {/if}

  <div class="bubble">
    {#if plain}<p class="title">Lo importante</p>{/if}
    <p class="idea">{@html data.idea}</p>

    {#if asking && data.question && data.options}
      <p class="question">{data.question}</p>
      <Choices
        options={data.options}
        answer={data.answer ?? 0}
        {picked}
        onpick={(i) => (picked = [...picked, i])}
      />
      {#if right}
        <p class="reply" role="status"><strong>Eso es.</strong> {data.explain ?? ''}</p>
      {:else if picked.length}
        <p class="reply" role="status">No es esa. Vuelve a leer la idea y prueba con otra.</p>
      {/if}
    {/if}

    {#if (!plain && (!asking || right)) || (walk && data.question && !asking)}
      <div class="foot">
        {#if !plain}
          <Button size="sm" variant="primary" icon="check" disabled={!here} onclick={recall}>
            Entendido
          </Button>
        {/if}
        {#if data.question && !asking}
          <Button size="sm" icon="question" onclick={() => (asking = true)}>Hazme una pregunta</Button>
        {/if}
      </div>
    {/if}
  </div>
</aside>

<style>
  .moment {
    display: flex;
    align-items: flex-end;
    gap: 14px;
    margin-block: 1.6em;
  }
  .seat {
    flex: none;
    width: 136px;
    height: 150px;
  }
  .seat button {
    display: block;
    visibility: hidden;
    transform-origin: 50% 100%;
    filter: drop-shadow(0 6px 0 rgb(0 0 0 / 0.25));
  }
  .seat .here {
    visibility: visible;
    animation: land 0.42s var(--ease-out);
  }
  /* The squash of touching down, played here so it scrolls with the text. */
  @keyframes land {
    22% {
      transform: scale(1.14, 0.84);
    }
    58% {
      transform: scale(0.96, 1.05);
    }
  }

  .bubble {
    flex: 1;
    min-width: 0;
    display: grid;
    gap: 12px;
    margin-bottom: 26px;
    padding: 16px 20px 18px;
    border-radius: 22px 22px 22px 6px;
    background: var(--surface-1);
    box-shadow:
      0 0 0 var(--bw) var(--line),
      0 var(--base-md) 0 var(--shadow-hard),
      var(--shadow-soft);
    transform-origin: 0 100%;
  }
  .here .bubble {
    animation: speak 0.36s var(--ease-spring);
  }
  @keyframes speak {
    from {
      transform: scale(0.965);
    }
  }
  .idea {
    font-size: 1.2rem;
    line-height: 1.5;
    text-wrap: pretty;
  }
  .question {
    font-size: 1.1rem;
    font-weight: 700;
    line-height: 1.45;
    white-space: pre-wrap;
  }
  .reply {
    font-size: 1.05rem;
    line-height: 1.5;
    color: var(--ink-2);
  }
  .foot {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .plain {
    display: block;
  }
  .plain .bubble {
    margin: 0;
    padding: 14px 18px;
    gap: 8px;
    border-radius: 18px;
    background: var(--accent-soft);
    box-shadow: inset 0 0 0 var(--bw) color-mix(in oklab, var(--accent) 45%, var(--surface-1));
  }
  .plain .idea {
    font-size: 1.08rem;
  }
  .title {
    font: 800 var(--text-md) / 1.2 var(--font-display);
    color: var(--accent-text);
  }

  @media (max-width: 760px) {
    .moment {
      flex-direction: column;
      align-items: stretch;
      gap: 0;
    }
    .seat {
      width: 92px;
      height: 102px;
      margin: 0 0 -7px 10px;
    }
    .seat :global(svg) {
      width: 92px;
      height: auto;
    }
    .bubble {
      margin-bottom: 0;
      padding: 14px 16px 16px;
      border-radius: 22px;
    }
    .idea {
      font-size: 1.12rem;
    }
  }
</style>
