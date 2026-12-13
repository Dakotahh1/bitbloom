<script lang="ts">
  // Caza el bug: each program has exactly one wrong line. Click it before time runs out.
  // The clock stops while the fix is on screen.
  import { onDestroy } from 'svelte';
  import { fly } from 'svelte/transition';
  import Button from '$lib/components/Button.svelte';
  import type { GameSnippet, LangId } from '$lib/content/types';
  import { highlightCode } from '$lib/editor/highlight';
  import { progress } from '$lib/state/progress.svelte';
  import { sfx } from '$lib/ui/audio';
  import GameShell from './GameShell.svelte';
  import ReviewItem from './ReviewItem.svelte';
  import { focusNow, ofLevel, shuffle, startTicker } from './logic';
  import { recordGame, recordKey, type GameLevel } from './record';

  interface Props {
    lang: LangId;
    level: GameLevel;
    items: GameSnippet[];
    paused?: boolean;
    onquit: () => void;
  }
  let { lang, level, items, paused = false, onquit }: Props = $props();

  const TOTAL = 90;
  type Round = { card: GameSnippet; found: boolean; misses: number };

  let deck = $state<GameSnippet[]>([]);
  let index = $state(0);
  let score = $state(0);
  let timeLeft = $state(TOTAL);
  let played = $state(0);
  let finished = $state(false);
  let newBest = $state(false);
  let misses = $state<number[]>([]);
  let solved = $state(false);
  let gotIt = $state(false);
  let rounds = $state<Round[]>([]);
  let roundStart = 0;
  let stop: (() => void) | undefined;

  const best = $derived(progress.games[recordKey(lang, 'bugHunt', level)]?.best ?? 0);
  const card = $derived(deck[index]);
  const lines = $derived(card ? highlightCode(card.code, lang).split('\n') : []);
  const found = $derived(rounds.filter((r) => r.found).length);

  function start() {
    deck = shuffle(ofLevel(items, level));
    index = 0;
    score = 0;
    misses = [];
    solved = false;
    gotIt = false;
    rounds = [];
    timeLeft = TOTAL;
    played = 0;
    roundStart = 0;
    finished = false;
    newBest = false;
    stop?.();
    stop = startTicker(
      (dt) => {
        timeLeft = Math.max(0, timeLeft - dt);
        played += dt;
        if (timeLeft <= 0) end();
      },
      () => solved || paused || finished,
    );
  }

  function end() {
    stop?.();
    if (finished) return;
    if (card && !solved) rounds.push({ card, found: false, misses: misses.length });
    finished = true;
    newBest = recordGame(lang, 'bugHunt', level, score, played * 1000).best;
  }

  function pick(line: number) {
    if (solved || finished || !card) return;
    if (line === card.bugLine) {
      solved = true;
      gotIt = true;
      const fast = played - roundStart < 12;
      score += Math.max(5, 15 + (fast ? 5 : 0) - misses.length * 5);
      rounds.push({ card, found: true, misses: misses.length });
      sfx('success');
    } else if (!misses.includes(line)) {
      misses = [...misses, line];
      sfx('fail');
      if (misses.length >= 2) {
        solved = true;
        rounds.push({ card, found: false, misses: misses.length });
      }
    }
  }

  function next() {
    if (index + 1 >= deck.length) return end();
    index += 1;
    misses = [];
    solved = false;
    gotIt = false;
    roundStart = played;
  }

  start();
  onDestroy(() => stop?.());
</script>

<GameShell
  {lang}
  game="bugHunt"
  title="Caza el bug"
  icon="bug"
  {level}
  {score}
  {timeLeft}
  totalTime={TOTAL}
  holding={solved}
  progressLabel="{index + 1} de {deck.length}"
  {finished}
  ms={played * 1000}
  {best}
  {newBest}
  {onquit}
  onrestart={start}
>
  {#snippet summary()}
    <p class="muted">Encontraste {found} de {rounds.length} {rounds.length === 1 ? 'error' : 'errores'}.</p>
  {/snippet}
  {#snippet review()}
    {#each rounds as r, i (i)}
      <ReviewItem
        {lang}
        ok={r.found}
        code={r.card.code}
        mark={r.card.bugLine}
        summary={r.found
          ? `Programa ${i + 1}: lo encontraste en la línea ${r.card.bugLine}`
          : `Programa ${i + 1}: el error estaba en la línea ${r.card.bugLine}`}
        rows={r.card.fix ? [{ label: 'Corrección', value: r.card.fix.trim() }] : []}
        explain={r.card.explain}
      />
    {/each}
  {/snippet}
  {#if card}
    {#key card.id}
      <div class="round" in:fly={{ x: 40, duration: 220 }}>
        <p class="ask">{card.prompt ?? 'Este programa tiene un error. Haz clic en la línea que lo causa.'}</p>
        <div class="code" role="group" aria-label="Código del programa">
          {#each lines as l, i (i)}
            {@const n = i + 1}
            <button
              class="line"
              class:miss={misses.includes(n)}
              class:bug={solved && n === card.bugLine}
              disabled={solved}
              onclick={() => pick(n)}
              aria-label="Línea {n}"
            >
              <span class="ln">{n}</span><code>{@html l || ' '}</code>
            </button>
          {/each}
        </div>
        {#if solved}
          <div class="reveal" in:fly={{ y: 10, duration: 200 }}>
            <p>
              <strong>{gotIt ? `¡Bien! Línea ${card.bugLine}.` : `Era la línea ${card.bugLine}.`}</strong>
              {card.explain}
              {#if card.fix}
                <span class="fix">Corrección: <code>{@html highlightCode(card.fix.trim(), lang)}</code></span>
              {/if}
            </p>
            <Button variant="primary" onclick={next} {@attach focusNow}>
              {index + 1 >= deck.length ? 'Ver resultado' : 'Siguiente'}
            </Button>
          </div>
        {/if}
      </div>
    {/key}
  {/if}
</GameShell>

<style>
  .round {
    max-width: 820px;
    margin: 0 auto;
    display: grid;
    gap: var(--sp-4);
  }
  .ask {
    font: 700 var(--text-lg) / 1.3 var(--font-display);
  }
  .code {
    display: grid;
    padding: 10px 8px;
    border-radius: var(--r-lg);
    background: var(--code-bg, var(--surface-2));
    border: var(--bw) solid var(--line);
    overflow: auto;
  }
  .line {
    display: flex;
    gap: 14px;
    padding: 1px 16px 1px 0;
    border-radius: 8px;
    text-align: left;
    font-family: var(--font-code);
    font-size: var(--code-size);
    line-height: var(--code-line-height);
    white-space: pre;
  }
  .line:hover:not(:disabled) {
    background: color-mix(in oklab, var(--accent) 12%, transparent);
    cursor: crosshair;
  }
  .ln {
    width: 40px;
    text-align: right;
    color: var(--ink-3);
    user-select: none;
    flex: none;
  }
  .line.miss {
    background: var(--pink-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--pink-line);
    animation: shake 0.3s;
  }
  .line.bug {
    background: var(--lime-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--lime-line);
  }
  .reveal {
    display: flex;
    gap: 14px;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-radius: var(--r-md);
    background: var(--surface-1);
    border: var(--bw) solid var(--line-strong);
    flex-wrap: wrap;
  }
  .reveal p {
    flex: 1;
    min-width: 240px;
  }
  .fix {
    display: block;
    margin-top: 6px;
    font-size: var(--text-sm);
    color: var(--ink-2);
  }
  .fix code {
    font-family: var(--font-code);
    padding: 2px 6px;
    border-radius: 6px;
    background: var(--code-bg, var(--surface-2));
  }
  @keyframes shake {
    25% {
      transform: translateX(-4px);
    }
    75% {
      transform: translateX(4px);
    }
  }
</style>
