<script lang="ts">
  // Predice la salida: read the code, pick what it prints. 60 seconds, combos for streaks.
  import { onDestroy } from 'svelte';
  import { fly } from 'svelte/transition';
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

  const TOTAL = 60;
  let deck = $state<GameSnippet[]>([]);
  let index = $state(0);
  let score = $state(0);
  let combo = $state(0);
  let right = $state(0);
  let wrong = $state(0);
  let timeLeft = $state(TOTAL);
  let finished = $state(false);
  let newBest = $state(false);
  let picked = $state<number | null>(null);
  let timer: ReturnType<typeof setInterval> | undefined;

  const best = $derived(progress.games[`${lang}:outputRush`]?.best ?? 0);
  const card = $derived(deck[index]);
  const html = $derived(card ? highlightCode(card.code, lang) : '');

  function start() {
    deck = shuffle(items);
    index = 0;
    score = 0;
    combo = 0;
    right = 0;
    wrong = 0;
    picked = null;
    timeLeft = TOTAL;
    finished = false;
    newBest = false;
    clearInterval(timer);
    timer = setInterval(() => {
      if (paused || document.hidden) return;
      timeLeft -= 0.25;
      if (timeLeft <= 0) end();
    }, 250);
  }

  function end() {
    clearInterval(timer);
    if (finished) return;
    finished = true;
    newBest = recordGame(lang, 'outputRush', score).best;
  }

  function choose(i: number) {
    if (picked !== null || finished || !card) return;
    picked = i;
    const ok = i === card.answer;
    if (ok) {
      combo += 1;
      right += 1;
      score += 10 * Math.min(3, 1 + Math.floor(combo / 3));
      sfx('pop');
    } else {
      combo = 0;
      wrong += 1;
      sfx('fail');
    }
    setTimeout(
      () => {
        picked = null;
        if (index + 1 >= deck.length) end();
        else index += 1;
      },
      ok ? 550 : 1700,
    );
  }

  function onkey(e: KeyboardEvent) {
    if (finished || !card) return;
    const n = Number(e.key);
    if (n >= 1 && n <= (card.options?.length ?? 0)) choose(n - 1);
  }

  start();
  onDestroy(() => clearInterval(timer));
</script>

<svelte:window onkeydown={onkey} />

<GameShell
  title="Predice la salida"
  icon="eye"
  {score}
  combo={Math.min(3, 1 + Math.floor(combo / 3))}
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
    <p class="muted">{right} correctas y {wrong} incorrectas</p>
  {/snippet}
  {#if card}
    {#key card.id}
      <div class="round" in:fly={{ x: 40, duration: 220 }}>
        <p class="ask">¿Qué imprime este programa?</p>
        <pre class="code"><code>{@html html}</code></pre>
        <div class="options">
          {#each card.options ?? [] as opt, i (i)}
            <button
              class="opt"
              class:right={picked !== null && i === card.answer}
              class:wrong={picked === i && i !== card.answer}
              disabled={picked !== null}
              onclick={() => choose(i)}
            >
              <span class="k">{i + 1}</span>
              <pre>{opt}</pre>
            </button>
          {/each}
        </div>
        {#if picked !== null && picked !== card.answer && card.explain}
          <p class="explain">{card.explain}</p>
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
    font: 700 var(--text-lg) / 1.2 var(--font-display);
  }
  .code {
    margin: 0;
    padding: 16px 18px;
    border-radius: var(--r-lg);
    background: var(--code-bg, var(--surface-2));
    border: var(--bw) solid var(--line);
    font-family: var(--font-code);
    font-size: var(--code-size);
    line-height: var(--code-line-height);
    overflow: auto;
  }
  .options {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .opt {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 12px 14px;
    border-radius: 16px;
    background: var(--surface-1);
    text-align: left;
    box-shadow:
      inset 0 0 0 var(--bw) var(--line),
      0 var(--base-sm) 0 var(--line);
    transition:
      transform var(--dur-1) var(--ease-out),
      box-shadow var(--dur-1);
  }
  .opt:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow:
      inset 0 0 0 var(--bw) var(--sky-line),
      0 calc(var(--base-sm) + 2px) 0 var(--sky-line);
  }
  .opt pre {
    margin: 0;
    font-family: var(--font-code);
    font-size: var(--text-sm);
    white-space: pre-wrap;
    min-width: 0;
  }
  .k {
    flex: none;
    width: 24px;
    height: 24px;
    border-radius: 7px;
    display: grid;
    place-items: center;
    font: 800 var(--text-xs) / 1 var(--font-display);
    background: var(--surface-3);
  }
  .opt.right {
    background: var(--lime-soft);
    box-shadow:
      inset 0 0 0 2px var(--lime),
      0 var(--base-sm) 0 var(--lime-deep);
    animation: bump 0.3s var(--ease-spring);
  }
  .opt.wrong {
    background: var(--pink-soft);
    box-shadow:
      inset 0 0 0 2px var(--pink),
      0 var(--base-sm) 0 var(--pink-deep);
    animation: shake 0.35s;
  }
  .explain {
    padding: 10px 14px;
    border-radius: 14px;
    background: var(--sky-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--sky-line);
    font-size: var(--text-sm);
  }
  @keyframes bump {
    50% {
      transform: scale(1.03);
    }
  }
  @keyframes shake {
    25% {
      transform: translateX(-5px);
    }
    75% {
      transform: translateX(5px);
    }
  }
  @media (max-width: 700px) {
    .options {
      grid-template-columns: 1fr;
    }
  }
</style>
