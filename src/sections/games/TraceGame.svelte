<script lang="ts">
  // Traza: follow the program in your head and type exactly what it prints. No options to lean
  // on. Six programs per round; the clock times you and stops while you read each answer.
  import { onDestroy } from 'svelte';
  import { fly } from 'svelte/transition';
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import type { GameSnippet, LangId } from '$lib/content/types';
  import { highlightCode } from '$lib/editor/highlight';
  import { progress } from '$lib/state/progress.svelte';
  import { sfx } from '$lib/ui/audio';
  import GameShell from './GameShell.svelte';
  import ReviewItem from './ReviewItem.svelte';
  import { focusNow, ofLevel, sameOutput, shuffle, startTicker } from './logic';
  import { recordGame, recordKey, type GameLevel } from './record';

  interface Props {
    lang: LangId;
    level: GameLevel;
    items: GameSnippet[];
    paused?: boolean;
    onquit: () => void;
  }
  let { lang, level, items, paused = false, onquit }: Props = $props();

  const ROUND = 6;
  type Answer = { card: GameSnippet; typed: string; ok: boolean };

  let deck = $state<GameSnippet[]>([]);
  let index = $state(0);
  let score = $state(0);
  let typed = $state('');
  let checked = $state<Answer | null>(null);
  let answers = $state<Answer[]>([]);
  let played = $state(0);
  let finished = $state(false);
  let newBest = $state(false);
  let roundStart = 0;
  let stop: (() => void) | undefined;

  const best = $derived(progress.games[recordKey(lang, 'trace', level)]?.best ?? 0);
  const card = $derived(deck[index]);
  const html = $derived(card ? highlightCode(card.code, lang) : '');
  const right = $derived(answers.filter((a) => a.ok).length);

  function start() {
    deck = shuffle(ofLevel(items, level)).slice(0, ROUND);
    index = 0;
    score = 0;
    typed = '';
    checked = null;
    answers = [];
    played = 0;
    roundStart = 0;
    finished = false;
    newBest = false;
    stop?.();
    stop = startTicker(
      (dt) => (played += dt),
      () => checked !== null || paused || finished,
    );
  }

  function check(e?: SubmitEvent) {
    e?.preventDefault();
    if (!card || checked || !typed.trim()) return;
    const ok = sameOutput(typed, card.output ?? '');
    // Up to 10 extra points for answering fast: one less every 5 seconds.
    const bonus = Math.max(0, 10 - Math.floor((played - roundStart) / 5));
    if (ok) score += 20 + bonus;
    checked = { card, typed, ok };
    answers.push(checked);
    sfx(ok ? 'success' : 'fail');
  }

  function next() {
    checked = null;
    typed = '';
    if (index + 1 >= deck.length) {
      stop?.();
      finished = true;
      newBest = recordGame(lang, 'trace', level, score, played * 1000).best;
      return;
    }
    index += 1;
    roundStart = played;
  }

  start();
  onDestroy(() => stop?.());
</script>

<GameShell
  {lang}
  game="trace"
  title="Traza"
  icon="path"
  {level}
  {score}
  elapsed={played}
  holding={checked !== null}
  progressLabel="{index + 1} de {deck.length}"
  {finished}
  ms={played * 1000}
  {best}
  {newBest}
  {onquit}
  onrestart={start}
>
  {#snippet summary()}
    <p class="muted">{right} de {answers.length} exactas.</p>
  {/snippet}
  {#snippet review()}
    {#each answers as a, i (i)}
      <ReviewItem
        {lang}
        ok={a.ok}
        code={a.card.code}
        summary={a.ok
          ? `Programa ${i + 1}: imprime ${a.card.output}`
          : `Programa ${i + 1}: escribiste ${a.typed}`}
        rows={a.ok
          ? []
          : [
              { label: 'Escribiste', value: a.typed },
              { label: 'Imprime', value: a.card.output ?? '' },
            ]}
        explain={a.card.explain}
      />
    {/each}
  {/snippet}
  {#if card}
    {#key card.id}
      <div class="round" in:fly={{ x: 40, duration: 220 }}>
        <p class="ask">{card.prompt ?? 'Sigue el programa y escribe exactamente lo que imprime.'}</p>
        <pre class="code"><code>{@html html}</code></pre>
        <form class="answer" onsubmit={check}>
          <label for="trace-out">Salida</label>
          <input
            id="trace-out"
            class:ok={checked?.ok}
            class:bad={checked && !checked.ok}
            bind:value={typed}
            readonly={checked !== null}
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            placeholder="Lo que aparece en la consola…"
            {@attach focusNow}
          />
          {#if !checked}
            <Button type="submit" variant="primary" icon="check" disabled={!typed.trim()}>Revisar</Button>
          {/if}
        </form>
        {#if checked}
          <div class="feedback" class:ok={checked.ok} role="status" in:fly={{ y: 10, duration: 200 }}>
            <div class="msg">
              <p>
                <span class="st"><Icon name={checked.ok ? 'check' : 'x'} size={14} /></span>
                {#if checked.ok}<b>¡Exacto!</b>{:else}<b>Imprime</b> <code>{card.output}</code>{/if}
              </p>
              {#if card.explain}<p>{card.explain}</p>{/if}
            </div>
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
  .answer {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }
  .answer label {
    font-weight: 700;
    color: var(--ink-2);
  }
  .answer input {
    flex: 1;
    min-width: 200px;
    padding: 12px 14px;
    border-radius: var(--r-md);
    border: 0;
    background: var(--surface-1);
    box-shadow: inset 0 0 0 var(--bw) var(--line-strong);
    font: 500 var(--code-size) / 1.4 var(--font-code);
    color: var(--ink);
  }
  .answer input:focus-visible {
    outline: none;
    box-shadow: inset 0 0 0 2px var(--accent);
  }
  .answer input.ok {
    background: var(--lime-soft);
    box-shadow: inset 0 0 0 2px var(--lime);
  }
  .answer input.bad {
    background: var(--pink-soft);
    box-shadow: inset 0 0 0 2px var(--pink);
  }
  .feedback {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    flex-wrap: wrap;
    padding: 12px 16px;
    border-radius: var(--r-md);
    background: var(--pink-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--pink-line);
    line-height: 1.5;
  }
  .feedback.ok {
    background: var(--lime-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--lime-line);
  }
  .msg {
    flex: 1;
    min-width: 240px;
    display: grid;
    gap: 4px;
  }
  .feedback code {
    font-family: var(--font-code);
    padding: 1px 6px;
    border-radius: 6px;
    background: var(--surface-1);
  }
  .st {
    display: inline-grid;
    place-items: center;
    width: 22px;
    height: 22px;
    margin-right: 4px;
    vertical-align: -5px;
    border-radius: 50%;
    background: var(--pink);
    color: var(--pink-ink);
  }
  .feedback.ok .st {
    background: var(--lime);
    color: var(--lime-ink);
  }
</style>
