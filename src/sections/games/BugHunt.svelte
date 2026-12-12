<script lang="ts">
  // Caza el bug: each program has exactly one wrong line. Click it before time runs out.
  import { onDestroy } from 'svelte';
  import { fly } from 'svelte/transition';
  import Button from '$lib/components/Button.svelte';
  import type { GameSnippet, LangId } from '$lib/content/types';
  import { highlightCode } from '$lib/editor/highlight';
  import { progress } from '$lib/state/progress.svelte';
  import { sfx } from '$lib/ui/audio';
  import GameShell from './GameShell.svelte';
  import { recordGame, shuffle } from './record';

  interface Props {
    lang: LangId;
    items: GameSnippet[];
    paused?: boolean;
    onquit: () => void;
  }
  let { lang, items, paused = false, onquit }: Props = $props();

  const TOTAL = 90;
  let deck = $state<GameSnippet[]>([]);
  let index = $state(0);
  let score = $state(0);
  let found = $state(0);
  let timeLeft = $state(TOTAL);
  let finished = $state(false);
  let newBest = $state(false);
  let misses = $state<number[]>([]);
  let solved = $state(false);
  let gotIt = $state(false);
  let roundStart = 0;
  let timer: ReturnType<typeof setInterval> | undefined;

  const best = $derived(progress.games[`${lang}:bugHunt`]?.best ?? 0);
  const card = $derived(deck[index]);
  const lines = $derived(card ? highlightCode(card.code, lang).split('\n') : []);

  function start() {
    deck = shuffle(items);
    index = 0;
    score = 0;
    found = 0;
    misses = [];
    solved = false;
    gotIt = false;
    timeLeft = TOTAL;
    finished = false;
    newBest = false;
    roundStart = Date.now();
    clearInterval(timer);
    timer = setInterval(() => {
      if (solved || paused || document.hidden) return;
      timeLeft -= 0.25;
      if (timeLeft <= 0) end();
    }, 250);
  }

  function end() {
    clearInterval(timer);
    if (finished) return;
    finished = true;
    newBest = recordGame(lang, 'bugHunt', score).best;
  }

  function pick(line: number) {
    if (solved || finished || !card) return;
    if (line === card.bugLine) {
      solved = true;
      gotIt = true;
      found += 1;
      const fast = (Date.now() - roundStart) / 1000 < 12;
      score += 15 + (fast ? 5 : 0) - misses.length * 5;
      sfx('success');
    } else if (!misses.includes(line)) {
      misses = [...misses, line];
      sfx('fail');
      if (misses.length >= 2) {
        solved = true;
      }
    }
  }

  function next() {
    if (index + 1 >= deck.length) return end();
    index += 1;
    misses = [];
    solved = false;
    gotIt = false;
    roundStart = Date.now();
  }

  start();
  onDestroy(() => clearInterval(timer));
</script>

<GameShell
  title="Caza el bug"
  icon="bug"
  {score}
  {timeLeft}
  totalTime={TOTAL}
  progressLabel="{index + 1}/{deck.length}"
  {finished}
  {best}
  {newBest}
  {onquit}
  onrestart={start}
>
  {#snippet summary()}
    <p class="muted">Encontraste {found} de {Math.min(deck.length, index + 1)} bugs</p>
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
            <Button variant="primary" iconRight="arrow-right" onclick={next}>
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
    padding: 10px 0;
    border-radius: var(--r-lg);
    background: var(--code-bg, var(--surface-2));
    border: var(--bw) solid var(--line);
    overflow: auto;
  }
  .line {
    display: flex;
    gap: 14px;
    padding: 1px 16px 1px 0;
    text-align: left;
    font-family: var(--font-code);
    font-size: var(--code-size);
    line-height: var(--code-line-height);
    border-left: 3px solid transparent;
    white-space: pre;
  }
  .line:hover:not(:disabled) {
    background: color-mix(in oklab, var(--accent) 10%, transparent);
    border-left-color: var(--accent);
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
    background: color-mix(in oklab, var(--danger) 14%, transparent);
    border-left-color: var(--danger);
    animation: shake 0.3s;
  }
  .line.bug {
    background: color-mix(in oklab, var(--success) 18%, transparent);
    border-left-color: var(--success);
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
