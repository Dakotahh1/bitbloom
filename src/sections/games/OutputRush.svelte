<script lang="ts">
  // Predice la salida: read the code and pick what it prints. 60 seconds of play: the clock
  // stops after each answer, and a miss waits until you have read why.
  import { onDestroy } from 'svelte';
  import { fly } from 'svelte/transition';
  import Button from '$lib/components/Button.svelte';
  import type { GameSnippet, LangId } from '$lib/content/types';
  import { highlightCode } from '$lib/editor/highlight';
  import { progress } from '$lib/state/progress.svelte';
  import { sfx } from '$lib/ui/audio';
  import GameShell from './GameShell.svelte';
  import ReviewItem from './ReviewItem.svelte';
  import { focusNow, ofLevel, shuffle, shuffleOptions, startTicker } from './logic';
  import { recordGame, recordKey, type GameLevel } from './record';

  interface Props {
    lang: LangId;
    level: GameLevel;
    items: GameSnippet[];
    paused?: boolean;
    onquit: () => void;
  }
  let { lang, level, items, paused = false, onquit }: Props = $props();

  const TOTAL = 60;
  type Answer = { card: GameSnippet; picked: number | null };

  let deck = $state<GameSnippet[]>([]);
  let index = $state(0);
  let score = $state(0);
  let combo = $state(0);
  let timeLeft = $state(TOTAL);
  let played = $state(0);
  let finished = $state(false);
  let newBest = $state(false);
  let picked = $state<number | null>(null);
  let answers = $state<Answer[]>([]);
  let stop: (() => void) | undefined;
  let advance: ReturnType<typeof setTimeout> | undefined;

  const best = $derived(progress.games[recordKey(lang, 'outputRush', level)]?.best ?? 0);
  const card = $derived(deck[index]);
  const html = $derived(card ? highlightCode(card.code, lang) : '');
  const missed = $derived(picked !== null && card && picked !== card.answer);
  const right = $derived(answers.filter((a) => a.picked === a.card.answer).length);
  const multiplier = $derived(Math.min(3, 1 + Math.floor(combo / 3)));

  function start() {
    deck = shuffle(ofLevel(items, level)).map(shuffleOptions);
    index = 0;
    score = 0;
    combo = 0;
    picked = null;
    answers = [];
    timeLeft = TOTAL;
    played = 0;
    finished = false;
    newBest = false;
    stop?.();
    clearTimeout(advance);
    stop = startTicker(
      (dt) => {
        timeLeft = Math.max(0, timeLeft - dt);
        played += dt;
        if (timeLeft <= 0) end();
      },
      () => paused || picked !== null || finished,
    );
  }

  function end() {
    stop?.();
    clearTimeout(advance);
    if (finished) return;
    // The program on screen when time ran out goes to the review too.
    if (card && picked === null) answers.push({ card, picked: null });
    finished = true;
    newBest = recordGame(lang, 'outputRush', level, score, played * 1000).best;
  }

  function choose(i: number) {
    if (picked !== null || finished || !card) return;
    picked = i;
    answers.push({ card, picked: i });
    if (i === card.answer) {
      combo += 1;
      score += 10 * multiplier;
      sfx('pop');
      advance = setTimeout(next, 650);
    } else {
      combo = 0;
      sfx('fail');
    }
  }

  function next() {
    clearTimeout(advance);
    picked = null;
    if (index + 1 >= deck.length) end();
    else index += 1;
  }

  function onkey(e: KeyboardEvent) {
    if (finished || !card || picked !== null) return;
    const n = Number(e.key);
    if (n >= 1 && n <= (card.options?.length ?? 0)) choose(n - 1);
  }

  start();
  onDestroy(() => {
    stop?.();
    clearTimeout(advance);
  });
</script>

<svelte:window onkeydown={onkey} />

<GameShell
  {lang}
  game="outputRush"
  title="Predice la salida"
  icon="eye"
  {level}
  {score}
  combo={multiplier}
  {timeLeft}
  totalTime={TOTAL}
  holding={picked !== null}
  progressLabel="{index + 1} de {deck.length}"
  {finished}
  ms={played * 1000}
  {best}
  {newBest}
  {onquit}
  onrestart={start}
>
  {#snippet summary()}
    <p class="muted">{right} de {answers.length} {answers.length === 1 ? 'correcta' : 'correctas'}.</p>
  {/snippet}
  {#snippet review()}
    {#each answers as a, i (i)}
      {@const ok = a.picked === a.card.answer}
      {@const want = a.card.options?.[a.card.answer ?? 0] ?? ''}
      <ReviewItem
        {lang}
        {ok}
        code={a.card.code}
        summary={ok
          ? `Programa ${i + 1}: imprime ${want}`
          : a.picked === null
            ? `Programa ${i + 1}: se acabó el tiempo`
            : `Programa ${i + 1}: elegiste ${a.card.options?.[a.picked]}`}
        rows={ok
          ? []
          : [
              ...(a.picked === null ? [] : [{ label: 'Elegiste', value: a.card.options?.[a.picked] ?? '' }]),
              { label: 'Imprime', value: want },
            ]}
        explain={a.card.explain}
      />
    {/each}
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
        {#if missed}
          <div class="explain" role="status">
            <p><b>Imprime</b> <code>{card.options?.[card.answer ?? 0]}</code></p>
            {#if card.explain}<p>{card.explain}</p>{/if}
            <p class="held">El reloj está detenido mientras lees.</p>
            <Button variant="primary" onclick={next} {@attach focusNow}>Siguiente</Button>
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
    display: grid;
    justify-items: start;
    gap: 8px;
    padding: 12px 16px;
    border-radius: 16px;
    background: var(--sky-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--sky-line);
    font-size: var(--text-sm);
    line-height: 1.5;
  }
  .explain code {
    font-family: var(--font-code);
    padding: 1px 6px;
    border-radius: 6px;
    background: var(--surface-1);
    white-space: pre-wrap;
  }
  .held {
    color: var(--ink-2);
    font-size: var(--text-xs);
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
