<script lang="ts">
  // Common frame for minigames: header with level, clock and score, and the results screen
  // with a review of the round. When you are in the ranking, each round is sent there too.
  import { untrack, type Snippet } from 'svelte';
  import { scale } from 'svelte/transition';
  import Icon from '$lib/components/Icon.svelte';
  import Star from '$lib/components/Star.svelte';
  import Button from '$lib/components/Button.svelte';
  import type { IconName } from '$lib/icons';
  import type { LangId } from '$lib/content/types';
  import RankLine from '$lib/ranking/RankLine.svelte';
  import { clearForRound } from '$lib/companion/brain.svelte';
  import {
    gameBoard,
    openRun,
    rankingMessage,
    rankingOn,
    submitGame,
    type Standings,
  } from '$lib/ranking/ranking.svelte';
  import { clock, levelName } from './logic';
  import type { GameId, GameLevel } from './record';

  interface Props {
    lang: LangId;
    game: GameId;
    title: string;
    icon: IconName;
    level: GameLevel;
    score: number;
    combo?: number;
    /** Seconds left, for games against the clock. */
    timeLeft?: number | null;
    totalTime?: number;
    /** Seconds played, for games that time you. */
    elapsed?: number | null;
    /** The clock is stopped while you read an answer. */
    holding?: boolean;
    progressLabel?: string;
    finished: boolean;
    /** Time played in this run, in ms. */
    ms: number;
    best: number;
    newBest: boolean;
    summary?: Snippet;
    review?: Snippet;
    children: Snippet;
    onquit: () => void;
    onrestart: () => void;
  }
  let {
    lang,
    game,
    title,
    icon,
    level,
    score,
    combo = 0,
    timeLeft = null,
    totalTime = 60,
    elapsed = null,
    holding = false,
    progressLabel,
    finished,
    ms,
    best,
    newBest,
    summary,
    review,
    children,
    onquit,
    onrestart,
  }: Props = $props();

  const low = $derived(timeLeft !== null && timeLeft <= 10 && !holding);

  const board = $derived(gameBoard(lang, game, level));
  let run: Promise<string> | null = null;
  let standing = $state<Standings | null>(null);
  let rankFailed = $state('');

  // A new round clears Pip's bubble off the board.
  $effect(() => {
    if (!finished) untrack(clearForRound);
  });

  // Starting a round opens a run in the ranking; finishing it sends the result.
  $effect(() => {
    const done = finished;
    untrack(() => {
      if (!done) {
        standing = null;
        rankFailed = '';
        run = rankingOn() ? openRun(board) : null;
        // A round you leave halfway never sends anything.
        run?.catch(() => {});
        return;
      }
      const pending = run;
      run = null;
      if (!pending || score <= 0) return;
      const result = { score, ms };
      pending
        .then((id) => submitGame(id, result.score, result.ms))
        .then((s) => (standing = s))
        .catch((e) => (rankFailed = rankingMessage(e)));
    });
  });
</script>

<div class="shell" data-pip-calm data-pip-hush={!finished || undefined}>
  <header class="bar">
    <button class="quit" onclick={onquit} aria-label="Salir del juego"><Icon name="x" size={18} /></button>
    <h2><Icon name={icon} size={20} /> {title}</h2>
    <span class="level">{levelName(level)}</span>
    {#if progressLabel && !finished}<span class="prog">{progressLabel}</span>{/if}
    <span class="grow"></span>
    {#if combo > 1 && !finished}
      {#key combo}<span class="combo" in:scale={{ start: 1.6, duration: 250 }}>×{combo}</span>{/key}
    {/if}
    <span class="score" aria-label="Puntaje: {score}"><Star on size={18} /> {score}</span>
    {#if !finished && holding}
      <span class="time held"><Icon name="pause" size={16} /> En pausa</span>
    {:else if timeLeft !== null && !finished}
      <span class="time" class:low><Icon name="timer" size={16} /> {Math.ceil(timeLeft)} s</span>
    {:else if elapsed !== null && !finished}
      <span class="time"><Icon name="timer" size={16} /> {clock(elapsed)}</span>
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
        <p class="big">{score} <span class="unit">{score === 1 ? 'punto' : 'puntos'}</span></p>
        <p class="muted">
          En {clock(ms / 1000)} de juego. Tu récord en {levelName(level)}: {Math.max(best, score)}.
        </p>
        <RankLine {standing} failed={rankFailed} {board} subtitle="{title}, nivel {levelName(level)}" />
        {#if summary}<div class="summary">{@render summary()}</div>{/if}
        <div class="actions">
          <Button variant="primary" size="lg" icon="arrow-clockwise" onclick={onrestart}>
            Jugar otra vez
          </Button>
          <Button variant="ghost" size="lg" onclick={onquit}>Cambiar nivel</Button>
        </div>
      </div>
      {#if review}
        <section class="review" aria-labelledby="review-title">
          <h3 id="review-title">Repasa la partida</h3>
          {@render review()}
        </section>
      {/if}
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
    gap: 10px;
    padding: 12px var(--sp-5);
    border-bottom: var(--bw) solid var(--line);
  }
  .quit {
    width: 34px;
    height: 34px;
    flex: none;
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
    white-space: nowrap;
  }
  h2 :global(svg) {
    color: var(--accent);
  }
  .level {
    padding: 4px 10px;
    border-radius: var(--r-pill);
    font: 700 var(--text-xs) / 1.2 var(--font-display);
    color: var(--ink-2);
    background: var(--surface-2);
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
    white-space: nowrap;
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
  .time.held {
    background: var(--surface-2);
    box-shadow: inset 0 0 0 var(--bw) var(--line);
    font-size: var(--text-sm);
  }
  .time.held :global(svg) {
    color: var(--ink-2);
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
    transition: transform 0.1s linear;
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
    display: flex;
    align-items: baseline;
    gap: 10px;
    font: 800 72px / 1 var(--font-display);
    color: var(--accent-text);
    font-variant-numeric: tabular-nums;
  }
  .unit {
    font-size: var(--text-lg);
    color: var(--ink-2);
  }
  .muted {
    text-wrap: balance;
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
  .review {
    max-width: 760px;
    margin: var(--sp-8) auto 0;
    display: grid;
    gap: 10px;
  }
  .review h3 {
    font-size: var(--text-lg);
  }
  @media (max-width: 640px) {
    .bar {
      flex-wrap: wrap;
      padding: 10px var(--sp-4);
    }
    h2 {
      font-size: var(--text-md);
    }
    .big {
      font-size: 56px;
    }
  }
</style>
