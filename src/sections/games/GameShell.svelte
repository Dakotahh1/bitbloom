<script lang="ts">
  // Common frame for minigames: header with timer and score, and the results screen.
  import type { Snippet } from 'svelte';
  import { scale } from 'svelte/transition';
  import Icon from '$lib/components/Icon.svelte';
  import Star from '$lib/components/Star.svelte';
  import Button from '$lib/components/Button.svelte';
  import type { IconName } from '$lib/icons';

  interface Props {
    title: string;
    icon: IconName;
    score: number;
    combo?: number;
    timeLeft?: number | null;
    totalTime?: number;
    progressLabel?: string;
    finished: boolean;
    best: number;
    newBest: boolean;
    summary?: Snippet;
    children: Snippet;
    onquit: () => void;
    onrestart: () => void;
  }
  let {
    title,
    icon,
    score,
    combo = 0,
    timeLeft = null,
    totalTime = 60,
    progressLabel,
    finished,
    best,
    newBest,
    summary,
    children,
    onquit,
    onrestart,
  }: Props = $props();

  const low = $derived(timeLeft !== null && timeLeft <= 10);
</script>

<div class="shell" data-pip-calm>
  <header class="bar">
    <button class="quit" onclick={onquit} aria-label="Salir del juego"><Icon name="x" size={18} /></button>
    <h2><Icon name={icon} size={20} /> {title}</h2>
    {#if progressLabel && !finished}<span class="prog">{progressLabel}</span>{/if}
    <span class="grow"></span>
    {#if combo > 1 && !finished}
      {#key combo}<span class="combo" in:scale={{ start: 1.6, duration: 250 }}>×{combo}</span>{/key}
    {/if}
    <span class="score"><Star on size={18} /> {score}</span>
    {#if timeLeft !== null && !finished}
      <span class="time" class:low><Icon name="timer" size={16} /> {Math.ceil(timeLeft)}s</span>
    {/if}
  </header>
  {#if timeLeft !== null && !finished}
    <div class="timebar">
      <span class:low style="transform: scaleX({Math.max(0, timeLeft / totalTime)})"></span>
    </div>
  {/if}

  <div class="body">
    {#if finished}
      <div class="results" in:scale={{ start: 0.9, duration: 250 }}>
        {#if newBest}<p class="record"><Icon name="trophy" size={18} /> ¡Nuevo récord!</p>{/if}
        <p class="eyebrow">Puntaje</p>
        <p class="big">{score}</p>
        <p class="muted">Tu mejor marca: {Math.max(best, score)}</p>
        {#if summary}<div class="summary">{@render summary()}</div>{/if}
        <div class="actions">
          <Button variant="primary" size="lg" icon="arrow-clockwise" onclick={onrestart}>
            Jugar otra vez
          </Button>
          <Button variant="ghost" size="lg" onclick={onquit}>Volver a los juegos</Button>
        </div>
      </div>
    {:else}
      {@render children()}
    {/if}
  </div>
</div>

<style>
  .shell {
    height: 100%;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }
  .bar {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px var(--sp-5);
    border-bottom: var(--bw) solid var(--line);
  }
  .quit {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--surface-2);
    color: var(--ink-2);
    transition:
      background var(--dur-1),
      color var(--dur-1);
  }
  .quit:hover {
    color: var(--ink);
    background: var(--surface-3);
  }
  h2 {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: var(--text-lg);
  }
  h2 :global(svg) {
    color: var(--accent);
  }
  .prog {
    font: 700 var(--text-xs) / 1 var(--font-display);
    color: var(--ink-3);
    font-variant-numeric: tabular-nums;
  }
  .grow {
    flex: 1;
  }
  .combo {
    font: 800 var(--text-lg) / 1 var(--font-display);
    color: var(--tangerine-text);
  }
  .score,
  .time {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 12px;
    border-radius: var(--r-pill);
    font: 800 var(--text-md) / 1 var(--font-display);
    font-variant-numeric: tabular-nums;
  }
  .score {
    background: var(--sun-soft);
    color: var(--ink);
    box-shadow: inset 0 0 0 var(--bw) var(--sun-line);
  }
  .time {
    background: var(--sky-soft);
    color: var(--ink);
    box-shadow: inset 0 0 0 var(--bw) var(--sky-line);
  }
  .time :global(svg) {
    color: var(--sky-text);
  }
  .time.low :global(svg) {
    color: inherit;
  }
  .time.low {
    background: var(--pink);
    color: var(--pink-ink);
    box-shadow: inset 0 -3px 0 var(--pink-deep);
    animation: pulse 0.5s ease-in-out infinite alternate;
  }
  @keyframes pulse {
    to {
      transform: scale(1.06);
    }
  }
  .timebar {
    height: 4px;
    background: var(--surface-3);
  }
  .timebar span {
    display: block;
    height: 100%;
    background: var(--accent);
    transform-origin: left;
    transition: transform 0.25s linear;
  }
  .timebar span.low {
    background: var(--pink);
  }
  .body {
    flex: 1;
    min-height: 0;
    overflow: auto;
    padding: var(--sp-6) var(--sp-5) var(--sp-12);
  }
  .results {
    max-width: 480px;
    margin: 4vh auto 0;
    display: grid;
    justify-items: center;
    text-align: center;
    gap: 8px;
    padding: var(--sp-6);
    border-radius: var(--r-xl);
    background: var(--surface-1);
    box-shadow:
      0 0 0 var(--bw) var(--line),
      0 var(--base-lg) 0 var(--shadow-hard);
  }
  .record {
    display: flex;
    align-items: center;
    gap: 6px;
    font-weight: 800;
    color: var(--sun-text);
  }
  .big {
    font: 800 72px / 1 var(--font-display);
    color: var(--accent-text);
  }
  .summary {
    width: 100%;
    margin-top: 8px;
  }
  .actions {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    justify-content: center;
    margin-top: 12px;
  }
</style>
