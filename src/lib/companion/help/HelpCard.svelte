<script lang="ts">
  // The card Pip helps from, one thing at a time and in larger letters. What each help says is
  // written with the course (docs/CONTENT_GUIDE.md) or comes from comparing outputs.
  import { tick } from 'svelte';
  import Icon from '$lib/components/Icon.svelte';
  import type { IconName } from '$lib/icons';
  import { nav } from '$lib/state/nav.svelte';
  import { settings } from '$lib/state/settings.svelte';
  import { companion } from '../brain.svelte';
  import CaseHelp from './CaseHelp.svelte';
  import DoubtsHelp from './DoubtsHelp.svelte';
  import Leaves from './Leaves.svelte';
  import ResultHelp from './ResultHelp.svelte';
  import StepsHelp from './StepsHelp.svelte';
  import {
    affordable,
    benchPage,
    closeHelp,
    currentBench,
    help,
    openHelp,
    paid,
    spend,
    type HelpView,
  } from './help.svelte';
  import type { PaidHelp } from './leaves';

  let card: HTMLElement;
  let body = $state<HTMLElement>();

  const bench = $derived(currentBench());
  const page = $derived(benchPage());
  const written = $derived(bench?.exercise.help);

  interface Choice {
    view: HelpView;
    icon: IconName;
    text: string;
    costs?: PaidHelp;
  }
  const choices = $derived<Choice[]>([
    ...(written
      ? ([
          { view: 'case', icon: 'magnifying-glass', text: 'No entiendo lo que me piden' },
          { view: 'steps', icon: 'path', text: 'No sé por dónde empezar', costs: 'steps' },
        ] as Choice[])
      : []),
    ...(bench && !bench.solved
      ? ([
          { view: 'result', icon: 'puzzle-piece', text: 'Mi salida no coincide', costs: 'result' },
        ] as Choice[])
      : []),
    { view: 'doubts', icon: 'question', text: 'Tengo una duda de la materia' },
  ]);

  function choose(c: Choice) {
    // The plan is paid for here. An output, once there is one to read.
    if (c.costs === 'steps' && !spend('steps')) return;
    openHelp(c.view);
  }

  // Every view starts at the top, with the keyboard inside the card. The case and the output
  // choose Pip's face themselves.
  $effect(() => {
    if (help.view !== 'case' && help.view !== 'result') companion.mood = 'idle';
    tick().then(() => {
      body?.scrollTo({ top: 0 });
      if (!card?.contains(document.activeElement)) card?.focus({ preventScroll: true });
    });
  });

  function key(e: KeyboardEvent) {
    if (e.key !== 'Escape') return;
    e.stopPropagation();
    closeHelp();
  }

  /** The option you just picked may be gone or disabled, and the focus with it. */
  function strayKey(e: KeyboardEvent) {
    if (document.activeElement === document.body) key(e);
  }
</script>

<svelte:window onkeydown={strayKey} />

<div
  class="card"
  data-lang={nav.lang}
  data-pip-calm
  data-pip-hush
  bind:this={card}
  tabindex="-1"
  role="dialog"
  aria-label="Ayuda de {settings.companion.name}"
  onkeydown={key}
>
  <header>
    {#if help.view !== 'menu' && bench}
      <button class="top" onclick={() => openHelp('menu')}>
        <Icon name="arrow-left" size={15} /> Otra ayuda
      </button>
    {:else}
      <p class="who">{settings.companion.name}</p>
    {/if}
    <button class="top x" onclick={closeHelp} aria-label="Cerrar la ayuda">
      <Icon name="x" size={18} />
    </button>
  </header>

  <div class="body scroll-area" bind:this={body}>
    {#if help.view === 'doubts'}
      <DoubtsHelp {bench} />
    {:else if bench && page && help.view === 'case' && written}
      <CaseHelp {bench} {page} help={written} />
    {:else if bench && page && help.view === 'steps' && written}
      <StepsHelp {bench} {page} help={written} />
    {:else if bench && help.view === 'result'}
      <ResultHelp {bench} />
    {:else}
      <p class="lead">
        {bench?.solved ? 'Este ya lo resolviste. ¿Qué quieres repasar?' : '¿Dónde te quedaste?'}
      </p>
      <div class="choices">
        {#each choices as c (c.view)}
          <button disabled={c.costs && !affordable(c.costs)} onclick={() => choose(c)}>
            <Icon name={c.icon} size={20} />
            <span>{c.text}</span>
            {#if c.costs && !paid(c.costs)}
              <span class="cost" title="Gasta una hoja">
                <Icon name="leaf" size={16} label="Gasta una hoja" />
              </span>
            {/if}
          </button>
        {/each}
      </div>
      {#if !bench?.solved}<Leaves />{/if}
    {/if}
  </div>
</div>

<style>
  .card {
    /* The dock around it lets clicks through. */
    pointer-events: auto;
    display: flex;
    flex-direction: column;
    width: 440px;
    max-width: 100%;
    max-height: min(660px, calc(100dvh - 90px));
    margin-bottom: 30px;
    background: var(--surface-1);
    color: var(--ink);
    border-radius: 22px 22px 6px 22px;
    box-shadow:
      0 0 0 var(--bw) var(--line),
      0 var(--base-md) 0 var(--shadow-hard),
      var(--shadow-soft);
    outline: none;
  }
  :global(.left) > .card {
    border-radius: 22px 22px 22px 6px;
  }
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 34px;
    padding: 12px 12px 0 20px;
  }
  .who {
    font: 800 var(--text-sm) / 1 var(--font-display);
    color: var(--accent-text);
  }
  .top {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-left: -8px;
    padding: 6px 8px;
    border-radius: var(--r-sm);
    font-size: var(--text-sm);
    font-weight: 700;
    color: var(--ink-2);
  }
  .top:hover {
    background: var(--surface-3);
    color: var(--ink);
  }
  .top.x {
    margin: 0;
  }
  .body {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
    padding: 6px 20px 20px;
    overflow: auto;
    overscroll-behavior: contain;
  }

  /* What every help is made of. */
  .card :global(.lead) {
    font-size: 1.2rem;
    line-height: 1.45;
    text-wrap: pretty;
  }
  .card :global(.more) {
    font-size: 1.05rem;
    line-height: 1.5;
    color: var(--ink-2);
    text-wrap: pretty;
  }
  .card :global(:is(input, textarea)) {
    scroll-margin: 14px;
  }
  .card :global(.data) {
    margin: 0;
    padding: 10px 14px;
    border-radius: var(--r-md);
    background: var(--code-bg);
    color: var(--code-ink, var(--ink));
    font: 500 1rem / 1.55 var(--font-mono);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
  .card :global(.note) {
    display: flex;
    gap: 10px;
    padding: 12px 14px;
    border-radius: var(--r-md);
    background: var(--sun-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--sun-line);
    font-size: 1.05rem;
    line-height: 1.45;
  }
  .card :global(.note > .icon) {
    margin-top: 3px;
    color: var(--sun-text);
  }
  .card :global(.note.good) {
    background: var(--lime-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--lime-line);
  }
  .card :global(.note.good > .icon) {
    color: var(--lime-text);
  }
  .card :global(.foot) {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }
  .card :global(:not(pre) > code) {
    padding: 0.08em 0.35em;
    border-radius: 6px;
    background: var(--surface-3);
    font-family: var(--font-mono);
    font-size: 0.92em;
  }

  .choices {
    display: grid;
    gap: 10px;
  }
  .choices button {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    border-radius: var(--r-md);
    background: var(--surface-1);
    box-shadow:
      inset 0 0 0 var(--bw) var(--line-strong),
      0 var(--base-sm) 0 var(--line-strong);
    font-size: 1.05rem;
    font-weight: 650;
    text-align: left;
    transition:
      transform var(--dur-1),
      box-shadow var(--dur-1),
      background var(--dur-1);
  }
  .choices button > span:nth-child(2) {
    flex: 1;
  }
  .choices button > :global(.icon) {
    color: var(--accent-text);
  }
  .choices button:hover:not(:disabled) {
    background: var(--accent-soft);
  }
  .choices button:active:not(:disabled) {
    transform: translateY(var(--base-sm));
    box-shadow: inset 0 0 0 var(--bw) var(--line-strong);
  }
  .choices button:disabled {
    opacity: 0.55;
  }
  .cost {
    display: inline-flex;
    color: var(--lime-text);
  }

  @media (max-width: 760px) {
    .card,
    :global(.left) > .card {
      width: 100%;
      max-height: min(560px, 62dvh);
      margin-bottom: 0;
      border-radius: 22px;
    }
    :global(.typing) > .card {
      max-height: calc(100dvh - var(--keyboard) - 20px);
    }
    .card :global(.lead) {
      font-size: 1.12rem;
    }
  }
</style>
