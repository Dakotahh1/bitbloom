<script lang="ts">
  // Completa: a program with a gap and what it should print. Pick the piece that makes it
  // print exactly that; the content check makes sure only one option does. 60 seconds of
  // play, and the clock stops after each answer.
  import { onDestroy } from 'svelte';
  import { fly } from 'svelte/transition';
  import Button from '$lib/components/Button.svelte';
  import type { GameSnippet, LangId } from '$lib/content/types';
  import { escapeHtml, highlightCode } from '$lib/editor/highlight';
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
  const HOLE = '{{?}}';
  // An identifier both highlighters accept, swapped for the gap after highlighting.
  const MARK = 'HUECO_424242';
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

  const best = $derived(progress.games[recordKey(lang, 'fill', level)]?.best ?? 0);
  const card = $derived(deck[index]);
  const multiplier = $derived(Math.min(3, 1 + Math.floor(combo / 3)));
  const right = $derived(answers.filter((a) => a.picked === a.card.answer).length);
  const missed = $derived(picked !== null && card && picked !== card.answer);

  /** The code with the gap drawn in, empty or holding the chosen piece. */
  function withHole(code: string, fill: string | null, ok: boolean | null): string {
    const html = highlightCode(code.replace(HOLE, MARK), lang);
    const cls = ok === null ? '' : ok ? ' ok' : ' bad';
    const slot = `<span class="hole${cls}">${fill === null ? '?' : escapeHtml(fill)}</span>`;
    return html.replace(MARK, () => slot);
  }
  const filled = (c: GameSnippet) => c.code.replace(HOLE, () => c.options?.[c.answer ?? 0] ?? '');

  const html = $derived(
    card
      ? withHole(
          card.code,
          picked === null ? null : (card.options?.[picked] ?? ''),
          picked === null ? null : picked === card.answer,
        )
      : '',
  );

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
    if (card && picked === null) answers.push({ card, picked: null });
    finished = true;
    newBest = recordGame(lang, 'fill', level, score, played * 1000).best;
  }

  function choose(i: number) {
    if (picked !== null || finished || !card) return;
    picked = i;
    answers.push({ card, picked: i });
    if (i === card.answer) {
      combo += 1;
      score += 10 * multiplier;
      sfx('pop');
      advance = setTimeout(next, 750);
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
  game="fill"
  title="Completa"
  icon="pencil-simple"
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
        code={filled(a.card)}
        summary={ok
          ? `Hueco ${i + 1}: ${want}`
          : a.picked === null
            ? `Hueco ${i + 1}: se acabó el tiempo`
            : `Hueco ${i + 1}: elegiste ${a.card.options?.[a.picked]}`}
        rows={[
          ...(ok || a.picked === null
            ? []
            : [{ label: 'Elegiste', value: a.card.options?.[a.picked] ?? '' }]),
          { label: 'Va', value: want },
          { label: 'Imprime', value: a.card.output ?? '' },
        ]}
        explain={a.card.explain}
      />
    {/each}
  {/snippet}
  {#if card}
    {#key card.id}
      <div class="round" in:fly={{ x: 40, duration: 220 }}>
        <p class="ask">{card.prompt ?? '¿Qué va en el hueco para que el programa imprima esto?'}</p>
        <p class="want"><span>Debe imprimir</span><code>{card.output}</code></p>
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
              <code>{opt}</code>
            </button>
          {/each}
        </div>
        {#if missed}
          <div class="explain" role="status">
            <p><b>Va</b> <code>{card.options?.[card.answer ?? 0]}</code></p>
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
    font: 700 var(--text-lg) / 1.3 var(--font-display);
  }
  .want {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }
  .want span {
    font-weight: 700;
    color: var(--ink-2);
  }
  .want code {
    padding: 6px 12px;
    border-radius: var(--r-md);
    background: var(--grape-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--grape-line);
    font: 600 var(--code-size) / 1.4 var(--font-code);
    white-space: pre-wrap;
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
  .code :global(.hole) {
    display: inline-block;
    min-width: 2.2ch;
    padding: 0 6px;
    border-radius: 7px;
    text-align: center;
    color: var(--ink);
    background: var(--sun-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--sun-line);
  }
  .code :global(.hole.ok) {
    background: var(--lime-soft);
    box-shadow: inset 0 0 0 2px var(--lime);
  }
  .code :global(.hole.bad) {
    background: var(--pink-soft);
    box-shadow: inset 0 0 0 2px var(--pink);
  }
  .options {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 10px;
  }
  .opt {
    display: flex;
    align-items: center;
    gap: 10px;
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
      inset 0 0 0 var(--bw) var(--grape-line),
      0 calc(var(--base-sm) + 2px) 0 var(--grape-line);
  }
  .opt code {
    font: 600 var(--code-size) / 1.3 var(--font-code);
    min-width: 0;
    overflow-wrap: anywhere;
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
  }
  .held {
    color: var(--ink-2);
    font-size: var(--text-xs);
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
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
</style>
