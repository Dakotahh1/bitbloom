<script lang="ts">
  // Juegos: one round of "what does it print?", with the clock stopping while you read.
  import { untrack } from 'svelte';
  import { highlightCode } from '$lib/editor/highlight';
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import { tourExample } from '../examples';
  import type { LangId } from '$lib/content/types';

  interface Props {
    lang: LangId;
    ondone: () => void;
  }
  let { lang, ondone }: Props = $props();

  const ex = $derived(tourExample('game', lang));
  const html = $derived(highlightCode(ex.code, lang));
  const LIMIT = 15;

  let left = $state(LIMIT);
  let picked = $state<number | null>(null);
  let timedOut = $state(false);
  let reported = false;
  const answered = $derived(picked !== null || timedOut);

  $effect(() => {
    if (answered) return;
    // Resume from the time left (after "Otra vez" it is the full round again).
    const started = performance.now() - (LIMIT - untrack(() => left)) * 1000;
    const t = setInterval(() => {
      left = Math.max(0, LIMIT - (performance.now() - started) / 1000);
      if (left === 0) {
        timedOut = true;
        report();
      }
    }, 100);
    return () => clearInterval(t);
  });

  function report() {
    if (reported) return;
    reported = true;
    ondone();
  }

  function pick(i: number) {
    if (answered) return;
    picked = i;
    report();
  }

  function again() {
    picked = null;
    timedOut = false;
    left = LIMIT;
  }
</script>

<div class="demo">
  <div class="bar-row">
    <span class="label">¿Qué imprime?</span>
    <span class="time" class:paused={answered}>
      <Icon name={answered ? 'pause' : 'timer'} size={14} />
      {answered ? 'En pausa' : `${Math.ceil(left)} s`}
    </span>
  </div>
  <div class="bar" aria-hidden="true"><span style:width="{(left / LIMIT) * 100}%"></span></div>

  <pre class="code"><code>{@html html}</code></pre>

  <div class="options">
    {#each ex.options as opt, i (opt)}
      <button
        class="opt"
        class:right={answered && i === ex.answer}
        class:wrong={picked === i && i !== ex.answer}
        disabled={answered}
        onclick={() => pick(i)}
      >
        <pre>{opt}</pre>
      </button>
    {/each}
  </div>

  {#if answered}
    <div class="explain" class:ok={picked === ex.answer} role="status">
      <p>
        <strong>
          {picked === ex.answer
            ? '¡Bien!'
            : timedOut
              ? 'Se acabó el tiempo.'
              : `Era ${ex.options[ex.answer]}.`}
        </strong>
        {ex.explain}
      </p>
      <p class="muted small">El reloj se detiene mientras lees la explicación.</p>
      <Button size="sm" icon="arrow-counter-clockwise" onclick={again}>Otra vez</Button>
    </div>
  {/if}
</div>

<style>
  .demo {
    display: grid;
    gap: 10px;
  }
  .bar-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .label {
    font: 800 var(--text-lg) / 1 var(--font-display);
  }
  .time {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 10px;
    border-radius: var(--r-pill);
    font: 750 var(--text-xs) / 1 var(--font-display);
    font-variant-numeric: tabular-nums;
    background: var(--pink-soft);
    color: var(--pink-text);
  }
  .time.paused {
    background: var(--surface-3);
    color: var(--ink-2);
  }
  .bar {
    height: 6px;
    border-radius: 6px;
    background: var(--surface-3);
    overflow: hidden;
  }
  .bar span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--pink);
  }
  .code {
    margin: 0;
    padding: 14px 16px;
    border-radius: 16px;
    background: var(--code-bg, var(--surface-2));
    box-shadow: inset 0 0 0 var(--bw) var(--line);
    font-family: var(--font-code);
    font-size: var(--code-size);
    line-height: var(--code-line-height);
    overflow-x: auto;
  }
  .options {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .opt {
    padding: 10px;
    border-radius: 14px;
    background: var(--surface-1);
    box-shadow:
      inset 0 0 0 var(--bw) var(--line),
      0 var(--base-sm) 0 var(--line);
    transition:
      transform var(--dur-1) var(--ease-out),
      box-shadow var(--dur-1),
      background-color var(--dur-2);
  }
  .opt:not(:disabled):hover {
    transform: translateY(-1px);
    box-shadow:
      inset 0 0 0 var(--bw) var(--pink-line),
      0 calc(var(--base-sm) + 1px) 0 var(--pink-line);
  }
  .opt:not(:disabled):active {
    transform: translateY(var(--base-sm));
    box-shadow: inset 0 0 0 var(--bw) var(--pink-line);
  }
  .opt pre {
    margin: 0;
    font: 700 var(--text-md) / 1.2 var(--font-code);
  }
  .opt.right {
    background: var(--lime);
    color: var(--lime-ink);
    box-shadow: 0 var(--base-sm) 0 var(--lime-deep);
  }
  .opt.wrong {
    background: var(--pink);
    color: var(--pink-ink);
    box-shadow: 0 var(--base-sm) 0 var(--pink-deep);
  }
  .opt:disabled {
    cursor: default;
  }
  .explain {
    display: grid;
    gap: 6px;
    justify-items: start;
    padding: 12px 14px;
    border-radius: 16px;
    background: var(--pink-soft);
    font-size: var(--text-sm);
  }
  .explain.ok {
    background: var(--lime-soft);
  }
  .small {
    font-size: var(--text-xs);
  }
</style>
