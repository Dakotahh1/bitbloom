<script lang="ts">
  // Parejas: match each expression with the value it prints. Three boards of six pairs; every
  // wrong match adds three seconds. Points for the pairs, minus mistakes, plus time left over.
  import { onDestroy } from 'svelte';
  import { fly } from 'svelte/transition';
  import Icon from '$lib/components/Icon.svelte';
  import type { GamePair, LangId } from '$lib/content/types';
  import { highlightCode } from '$lib/editor/highlight';
  import { runtimeOf } from '$lib/languages/registry';
  import { progress } from '$lib/state/progress.svelte';
  import { sfx } from '$lib/ui/audio';
  import GameShell from './GameShell.svelte';
  import { buildBoards, clock, ofLevel, shuffle, startTicker } from './logic';
  import { recordGame, recordKey, type GameLevel } from './record';

  interface Props {
    lang: LangId;
    level: GameLevel;
    items: GamePair[];
    /** Code the expressions of this level use, shown above the board. */
    context?: string;
    paused?: boolean;
    onquit: () => void;
  }
  let { lang, level, items, context, paused = false, onquit }: Props = $props();

  const BOARDS = 3;
  const SIZE = 6;
  const PENALTY = 3;

  let boards = $state<GamePair[][]>([]);
  let board = $state(0);
  let left = $state<GamePair[]>([]);
  let right = $state<GamePair[]>([]);
  let matched = $state<string[]>([]);
  let pick = $state<{ side: 'expr' | 'value'; id: string } | null>(null);
  let wrong = $state<string[]>([]);
  let slipped = $state<string[]>([]);
  let mistakes = $state(0);
  let played = $state(0);
  let finished = $state(false);
  let newBest = $state(false);
  let score = $state(0);
  let stop: (() => void) | undefined;
  let clearWrong: ReturnType<typeof setTimeout> | undefined;

  const best = $derived(progress.games[recordKey(lang, 'pairs', level)]?.best ?? 0);
  const total = $derived(boards.reduce((n, b) => n + b.length, 0));
  const seconds = $derived(played + mistakes * PENALTY);

  function setBoard() {
    const b = boards[board] ?? [];
    left = shuffle(b);
    right = shuffle(b);
    matched = [];
    pick = null;
    wrong = [];
  }

  function start() {
    boards = buildBoards(ofLevel(items, level), BOARDS, SIZE);
    board = 0;
    mistakes = 0;
    slipped = [];
    played = 0;
    score = 0;
    finished = false;
    newBest = false;
    setBoard();
    stop?.();
    stop = startTicker(
      (dt) => (played += dt),
      () => paused || finished,
    );
  }

  function finish() {
    stop?.();
    finished = true;
    const pairs = total * 10;
    score = Math.max(0, pairs - mistakes * 5) + Math.max(0, Math.round(120 - seconds));
    newBest = recordGame(lang, 'pairs', level, score, seconds * 1000).best;
  }

  function choose(side: 'expr' | 'value', p: GamePair) {
    if (finished || matched.includes(p.id)) return;
    if (!pick || pick.side === side) {
      pick = pick?.id === p.id && pick.side === side ? null : { side, id: p.id };
      sfx('tick');
      return;
    }
    const other = pick.id;
    pick = null;
    if (other === p.id) {
      matched = [...matched, p.id];
      sfx('pop');
      if (matched.length === boards[board].length) {
        if (board + 1 >= boards.length) finish();
        else {
          board += 1;
          setTimeout(setBoard, 250);
        }
      }
    } else {
      mistakes += 1;
      const exprId = side === 'expr' ? p.id : other;
      if (!slipped.includes(exprId)) slipped = [...slipped, exprId];
      wrong = [other, p.id];
      clearTimeout(clearWrong);
      clearWrong = setTimeout(() => (wrong = []), 450);
      sfx('fail');
    }
  }

  start();
  onDestroy(() => {
    stop?.();
    clearTimeout(clearWrong);
  });

  const exprHtml = (p: GamePair) => highlightCode(p.expr, lang);
  const contextHtml = $derived(context ? highlightCode(context, lang) : '');
</script>

<GameShell
  {lang}
  game="pairs"
  title="Parejas"
  icon="equals"
  {level}
  {score}
  elapsed={seconds}
  progressLabel="Tablero {board + 1} de {boards.length}"
  {finished}
  ms={seconds * 1000}
  {best}
  {newBest}
  {onquit}
  onrestart={start}
>
  {#snippet summary()}
    <p class="muted">
      {total} parejas en {clock(seconds)}, con {mistakes}
      {mistakes === 1 ? 'error' : 'errores'} (cada uno suma {PENALTY} s).
    </p>
  {/snippet}
  {#snippet review()}
    {#if context}<pre class="context"><code>{@html contextHtml}</code></pre>{/if}
    {@const all = boards.flat()}
    {@const sorted = [
      ...all.filter((p) => slipped.includes(p.id)),
      ...all.filter((p) => !slipped.includes(p.id)),
    ]}
    <ul class="pairs-review">
      {#each sorted as p (p.id)}
        <li class:slip={slipped.includes(p.id)}>
          <code>{@html exprHtml(p)}</code>
          {#if p.fmt}<span class="fmt">{p.fmt}</span>{/if}
          <Icon name="equals" size={14} />
          <code class="val">{p.value}</code>
          {#if slipped.includes(p.id)}<span class="tag">Te costó</span>{/if}
        </li>
      {/each}
    </ul>
  {/snippet}
  {#if boards.length === 0}
    <p class="muted">Todavía no hay parejas para este nivel.</p>
  {:else}
    {#key board}
      <div class="round" in:fly={{ x: 40, duration: 220 }}>
        <p class="ask">
          {runtimeOf(lang) === 'c'
            ? 'Une cada expresión con lo que imprime printf. Si la tarjeta no indica otro formato, es %d.'
            : runtimeOf(lang) === 'java'
              ? 'Une cada expresión con lo que muestra System.out.println.'
              : 'Une cada expresión con lo que muestra print.'}
        </p>
        {#if context}
          <pre class="context" aria-label="Código que usan las expresiones"><code>{@html contextHtml}</code
            ></pre>
        {/if}
        <div class="cols">
          <ul class="col" aria-label="Expresiones">
            {#each left as p (p.id)}
              <li>
                <button
                  class="card expr"
                  class:sel={pick?.side === 'expr' && pick.id === p.id}
                  class:done={matched.includes(p.id)}
                  class:bad={wrong.includes(p.id)}
                  disabled={matched.includes(p.id)}
                  aria-pressed={pick?.side === 'expr' && pick.id === p.id}
                  onclick={() => choose('expr', p)}
                >
                  <code>{@html exprHtml(p)}</code>
                  {#if p.fmt}<span class="fmt">{p.fmt}</span>{/if}
                </button>
              </li>
            {/each}
          </ul>
          <ul class="col" aria-label="Valores">
            {#each right as p (p.id)}
              <li>
                <button
                  class="card value"
                  class:sel={pick?.side === 'value' && pick.id === p.id}
                  class:done={matched.includes(p.id)}
                  class:bad={wrong.includes(p.id)}
                  disabled={matched.includes(p.id)}
                  aria-pressed={pick?.side === 'value' && pick.id === p.id}
                  onclick={() => choose('value', p)}
                >
                  <code>{p.value}</code>
                </button>
              </li>
            {/each}
          </ul>
        </div>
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
  .context {
    margin: 0;
    padding: 12px 16px;
    border-radius: var(--r-md);
    background: var(--code-bg, var(--surface-2));
    border: var(--bw) solid var(--line);
    font-family: var(--font-code);
    font-size: calc(var(--code-size) * 0.93);
    line-height: var(--code-line-height);
    overflow-x: auto;
  }
  .cols {
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
    gap: var(--sp-4);
  }
  .col {
    display: grid;
    gap: 10px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .card {
    width: 100%;
    min-height: 52px;
    display: flex;
    align-items: center;
    padding: 10px 14px;
    border-radius: 14px;
    text-align: left;
    background: var(--surface-1);
    box-shadow:
      inset 0 0 0 var(--bw) var(--line),
      0 var(--base-sm) 0 var(--line);
    transition:
      transform var(--dur-1) var(--ease-out),
      box-shadow var(--dur-1),
      opacity var(--dur-2);
  }
  .card code {
    font: 600 var(--code-size) / 1.35 var(--font-code);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
  .expr {
    justify-content: space-between;
    gap: 8px;
  }
  .value {
    justify-content: center;
  }
  .fmt {
    flex: none;
    padding: 2px 7px;
    border-radius: var(--r-pill);
    font: 700 var(--text-2xs) / 1.3 var(--font-code);
    color: var(--ink-2);
    background: var(--surface-2);
    box-shadow: inset 0 0 0 var(--bw) var(--line);
  }
  .card:hover:not(:disabled) {
    transform: translateY(-2px);
  }
  .card.sel {
    background: var(--sky-soft);
    box-shadow:
      inset 0 0 0 2px var(--sky),
      0 var(--base-sm) 0 var(--sky-deep);
  }
  .card.bad {
    background: var(--pink-soft);
    box-shadow:
      inset 0 0 0 2px var(--pink),
      0 var(--base-sm) 0 var(--pink-deep);
    animation: shake 0.35s;
  }
  .card.done {
    opacity: 0.45;
    background: var(--lime-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--lime-line);
  }
  .pairs-review {
    display: grid;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .pairs-review li {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    padding: 10px 14px;
    border-radius: var(--r-md);
    background: var(--surface-1);
    box-shadow: inset 0 0 0 var(--bw) var(--line);
  }
  .pairs-review li.slip {
    background: var(--pink-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--pink-line);
  }
  .pairs-review code {
    font: 600 var(--code-size) / 1.35 var(--font-code);
  }
  .pairs-review :global(svg) {
    color: var(--ink-3);
  }
  .tag {
    margin-left: auto;
    font-size: var(--text-xs);
    font-weight: 700;
    color: var(--pink-text);
  }
  @keyframes shake {
    25% {
      transform: translateX(-5px);
    }
    75% {
      transform: translateX(5px);
    }
  }
  @media (max-width: 560px) {
    .cols {
      grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
      gap: 10px;
    }
    .card {
      padding: 8px 10px;
    }
  }
</style>
