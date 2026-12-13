<script lang="ts">
  // Ordena el código (Parsons problems): put the shuffled lines back in order.
  // Click a line to move it between the bank and the answer; arrows reorder it. The clock
  // times the round and stops while a solved program is on screen.
  import { onDestroy } from 'svelte';
  import { flip } from 'svelte/animate';
  import { fly } from 'svelte/transition';
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import type { GameSnippet, LangId } from '$lib/content/types';
  import { highlightCode } from '$lib/editor/highlight';
  import { progress } from '$lib/state/progress.svelte';
  import { sfx } from '$lib/ui/audio';
  import GameShell from './GameShell.svelte';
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

  const ROUND = 5;
  type Piece = { id: number; text: string; html: string };

  let deck = $state<GameSnippet[]>([]);
  let index = $state(0);
  let score = $state(0);
  let bank = $state<Piece[]>([]);
  let answer = $state<Piece[]>([]);
  let tries = $state(0);
  let wrongAt = $state<number[]>([]);
  let solved = $state(false);
  let finished = $state(false);
  let newBest = $state(false);
  let perfect = $state(0);
  let played = $state(0);
  let stop: (() => void) | undefined;

  const best = $derived(progress.games[recordKey(lang, 'parsons', level)]?.best ?? 0);
  const card = $derived(deck[index]);

  function setup() {
    const c = deck[index];
    if (!c) return;
    const lines = c.lines ?? c.code.split('\n');
    const pieces = lines.map((text, id) => ({ id, text, html: highlightCode(text, lang) || ' ' }));
    let mixed = shuffle(pieces);
    // Never start already solved.
    if (mixed.every((p, i) => p.id === i) && mixed.length > 1) mixed = [...mixed.slice(1), mixed[0]];
    bank = mixed;
    answer = [];
    tries = 0;
    wrongAt = [];
    solved = false;
  }

  function start() {
    deck = shuffle(ofLevel(items, level)).slice(0, ROUND);
    index = 0;
    score = 0;
    perfect = 0;
    played = 0;
    finished = false;
    newBest = false;
    setup();
    stop?.();
    stop = startTicker(
      (dt) => (played += dt),
      () => solved || paused || finished,
    );
  }

  function toAnswer(p: Piece) {
    if (solved) return;
    bank = bank.filter((x) => x.id !== p.id);
    answer = [...answer, p];
    wrongAt = [];
    sfx('tick');
  }

  function toBank(p: Piece) {
    if (solved) return;
    answer = answer.filter((x) => x.id !== p.id);
    bank = [...bank, p];
    wrongAt = [];
  }

  function move(i: number, d: -1 | 1) {
    const j = i + d;
    if (solved || j < 0 || j >= answer.length) return;
    const a = [...answer];
    [a[i], a[j]] = [a[j], a[i]];
    answer = a;
    wrongAt = [];
  }

  // A line is in place when its text matches the solution (identical lines are interchangeable)
  // or when it belongs to the same swap group as the solution line at that position.
  function inPlace(p: Piece, i: number, lines: string[]): boolean {
    if (p.text === lines[i]) return true;
    return (card.swap ?? []).some((g) => g.includes(i + 1) && g.includes(p.id + 1));
  }

  function isCorrect(): boolean {
    const lines = card.lines ?? card.code.split('\n');
    return answer.length === lines.length && answer.every((p, i) => inPlace(p, i, lines));
  }

  function check() {
    if (!card || bank.length > 0) return;
    tries += 1;
    if (isCorrect()) {
      solved = true;
      const pts = Math.max(5, 25 - (tries - 1) * 5);
      score += pts;
      if (tries === 1) perfect += 1;
      sfx('success');
    } else {
      const lines = card.lines ?? card.code.split('\n');
      wrongAt = answer.map((p, i) => (inPlace(p, i, lines) ? -1 : i)).filter((i) => i >= 0);
      sfx('fail');
    }
  }

  function next() {
    if (index + 1 >= deck.length) {
      stop?.();
      finished = true;
      newBest = recordGame(lang, 'parsons', level, score, played * 1000).best;
      return;
    }
    index += 1;
    setup();
  }

  start();
  onDestroy(() => stop?.());
</script>

<GameShell
  {lang}
  game="parsons"
  title="Ordena el código"
  icon="puzzle-piece"
  {level}
  {score}
  elapsed={played}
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
    <p class="muted">{perfect} de {deck.length} ordenados al primer intento.</p>
  {/snippet}
  {#if card}
    {#key card.id}
      <div class="round" in:fly={{ x: 40, duration: 220 }}>
        <p class="ask">{card.prompt ?? 'Ordena las líneas para que el programa funcione.'}</p>
        <div class="cols">
          <section class="zone">
            <h3>Líneas disponibles</h3>
            <ul class="bank">
              {#each bank as p (p.id)}
                <li animate:flip={{ duration: 200 }}>
                  <button class="piece" onclick={() => toAnswer(p)}><code>{@html p.html}</code></button>
                </li>
              {/each}
              {#if bank.length === 0}<li class="empty">Todas las líneas están en tu respuesta.</li>{/if}
            </ul>
          </section>
          <section class="zone answer" class:solved>
            <h3>Tu programa</h3>
            <ol class="ans">
              {#each answer as p, i (p.id)}
                <li animate:flip={{ duration: 200 }} class:wrong={wrongAt.includes(i)}>
                  <span class="ln">{i + 1}</span>
                  <button class="piece" onclick={() => toBank(p)} title="Devolver a las disponibles">
                    <code>{@html p.html}</code>
                  </button>
                  {#if !solved}
                    <span class="arrows">
                      <button onclick={() => move(i, -1)} aria-label="Subir línea" disabled={i === 0}>
                        <Icon name="caret-up" size={14} />
                      </button>
                      <button
                        onclick={() => move(i, 1)}
                        aria-label="Bajar línea"
                        disabled={i === answer.length - 1}
                      >
                        <Icon name="caret-down" size={14} />
                      </button>
                    </span>
                  {/if}
                </li>
              {/each}
              {#if answer.length === 0}<li class="empty">
                  Haz clic en las líneas de la izquierda, en orden.
                </li>{/if}
            </ol>
          </section>
        </div>
        <div class="foot">
          {#if solved}
            <p class="ok">
              <Icon name="check-circle" size={18} /> ¡Correcto{tries === 1 ? ' al primer intento' : ''}!
            </p>
            <Button variant="primary" onclick={next} {@attach focusNow}>
              {index + 1 >= deck.length ? 'Ver resultado' : 'Siguiente'}
            </Button>
          {:else}
            {#if wrongAt.length}<p class="bad">
                Hay {wrongAt.length}
                {wrongAt.length === 1 ? 'línea' : 'líneas'} fuera de lugar.
              </p>{/if}
            <span class="grow"></span>
            <Button variant="primary" icon="check" disabled={bank.length > 0} onclick={check}>
              Comprobar
            </Button>
          {/if}
        </div>
      </div>
    {/key}
  {/if}
</GameShell>

<style>
  .round {
    max-width: 1100px;
    margin: 0 auto;
    display: grid;
    gap: var(--sp-4);
  }
  .ask {
    font: 700 var(--text-lg) / 1.3 var(--font-display);
  }
  .cols {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--sp-4);
    align-items: start;
  }
  .zone {
    padding: 12px;
    border-radius: var(--r-lg);
    border: 2px dashed var(--line-strong);
    min-height: 200px;
  }
  .zone.answer {
    border-style: solid;
    background: var(--code-bg, var(--surface-2));
  }
  .zone.solved {
    border-color: var(--success);
  }
  h3 {
    font: 800 var(--text-sm) / 1 var(--font-display);
    color: var(--ink-2);
    margin-bottom: 10px;
  }
  .bank,
  .ans {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 6px;
  }
  .ans li {
    display: flex;
    align-items: center;
    gap: 8px;
    border-radius: var(--r-sm);
  }
  .ans li.wrong .piece {
    background: var(--pink-soft);
    box-shadow:
      inset 0 0 0 2px var(--pink),
      0 3px 0 var(--pink-deep);
  }
  .ln {
    width: 22px;
    text-align: right;
    font: 600 var(--text-xs) / 1 var(--font-mono);
    color: var(--ink-3);
  }
  .piece {
    flex: 1;
    width: 100%;
    text-align: left;
    padding: 7px 10px;
    border-radius: 10px;
    background: var(--surface-1);
    font-family: var(--font-code);
    font-size: var(--text-sm);
    white-space: pre;
    overflow: hidden;
    box-shadow:
      inset 0 0 0 var(--bw) var(--line),
      0 3px 0 var(--line);
    transition:
      transform var(--dur-1) var(--ease-out),
      box-shadow var(--dur-1);
  }
  .piece:hover {
    transform: translateY(-1px);
    box-shadow:
      inset 0 0 0 var(--bw) var(--line-strong),
      0 4px 0 var(--line-strong);
  }
  .arrows {
    display: flex;
    flex-direction: column;
  }
  .arrows button {
    width: 24px;
    height: 16px;
    display: grid;
    place-items: center;
    color: var(--ink-3);
    border-radius: 4px;
  }
  .arrows button:hover:not(:disabled) {
    color: var(--ink);
    background: var(--surface-3);
  }
  .arrows button:disabled {
    opacity: 0.3;
  }
  .empty {
    padding: 14px;
    text-align: center;
    color: var(--ink-3);
    font-size: var(--text-sm);
  }
  .foot {
    display: flex;
    align-items: center;
    gap: 12px;
    justify-content: space-between;
  }
  .grow {
    flex: 1;
  }
  .ok {
    display: flex;
    align-items: center;
    gap: 6px;
    font-weight: 800;
    color: var(--success);
  }
  .bad {
    color: var(--danger);
    font-weight: 700;
  }
  @media (max-width: 800px) {
    .cols {
      grid-template-columns: 1fr;
    }
  }
</style>
