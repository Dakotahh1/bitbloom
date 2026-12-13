<script lang="ts">
  // Teclado veloz: type real code exactly. Indentation after Enter is filled in for you.
  import { onDestroy, tick } from 'svelte';
  import type { GameSnippet, LangId } from '$lib/content/types';
  import { progress } from '$lib/state/progress.svelte';
  import { sfx } from '$lib/ui/audio';
  import GameShell from './GameShell.svelte';
  import { ofLevel, shuffle } from './logic';
  import { recordGame, recordKey, type GameLevel } from './record';

  interface Props {
    lang: LangId;
    level: GameLevel;
    items: GameSnippet[];
    paused?: boolean;
    onquit: () => void;
  }
  let { lang, level, items, paused = false, onquit }: Props = $props();

  let target = $state('');
  let typed = $state('');
  let errors = $state(0);
  let startedAt = $state<number | null>(null);
  let now = $state(Date.now());
  let finished = $state(false);
  let newBest = $state(false);
  let score = $state(0);
  let input = $state<HTMLTextAreaElement>();
  let clock: ReturnType<typeof setInterval> | undefined;

  const best = $derived(progress.games[recordKey(lang, 'typing', level)]?.best ?? 0);
  const ms = $derived(startedAt ? now - startedAt : 0);
  const elapsedMin = $derived(startedAt ? Math.max(1 / 60, (now - startedAt) / 60000) : 0);
  const correctChars = $derived([...typed].filter((ch, i) => ch === target[i]).length);
  const wpm = $derived(startedAt ? Math.round(correctChars / 5 / elapsedMin) : 0);
  const accuracy = $derived(
    typed.length + errors > 0 ? Math.max(0, (typed.length - countWrong()) / (typed.length + errors)) : 1,
  );

  function countWrong() {
    let n = 0;
    for (let i = 0; i < typed.length; i++) if (typed[i] !== target[i]) n++;
    return n;
  }

  async function start() {
    const pick = shuffle(ofLevel(items, level))[0];
    target = (pick?.code ?? '').replace(/\t/g, '    ').replace(/\s+$/, '');
    typed = '';
    errors = 0;
    startedAt = null;
    finished = false;
    newBest = false;
    score = 0;
    clearInterval(clock);
    clock = setInterval(() => (now = Date.now()), 250);
    await tick();
    input?.focus();
  }

  // Characters can arrive one by one or in a chunk (paste, IME, fast typing), so the new text
  // is processed character by character.
  function oninput(e: Event) {
    const el = e.currentTarget as HTMLTextAreaElement;
    const raw = el.value;
    if (!startedAt && raw.length) startedAt = Date.now();
    if (raw.length <= typed.length || !raw.startsWith(typed)) {
      // Deleting (or editing in the middle): accept the text as it is.
      typed = raw.slice(0, target.length);
      el.value = typed;
      return;
    }
    let next = typed;
    let missed = false;
    for (const ch of raw.slice(typed.length)) {
      if (next.length >= target.length) break;
      const lineSoFar = next.slice(next.lastIndexOf('\n') + 1);
      // Extra spaces in the indentation zone are ignored: the indentation is filled in for you.
      if (ch === ' ' && target[next.length] !== ' ' && /^ *$/.test(lineSoFar)) continue;
      next += ch;
      if (ch !== target[next.length - 1]) {
        errors += 1;
        missed = true;
      }
      // After a correct newline, insert the indentation the next line expects.
      if (ch === '\n' && target[next.length - 1] === '\n')
        next += /^ */.exec(target.slice(next.length))?.[0] ?? '';
    }
    if (missed) sfx('tick');
    typed = next;
    el.value = typed;
    if (typed === target) done();
  }

  function done() {
    clearInterval(clock);
    now = Date.now();
    finished = true;
    score = Math.round(wpm * accuracy);
    newBest = recordGame(lang, 'typing', level, score, ms).best;
  }

  function onkeydown(e: KeyboardEvent) {
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.currentTarget as HTMLTextAreaElement;
      el.value = typed + '    ';
      el.dispatchEvent(new Event('input'));
    }
  }

  // Time spent away from the section does not count against your speed.
  let pausedAt: number | null = null;
  $effect(() => {
    if (paused && startedAt && !finished) pausedAt = Date.now();
    else if (!paused && pausedAt !== null) {
      if (startedAt) startedAt += Date.now() - pausedAt;
      pausedAt = null;
      input?.focus();
    }
  });

  start();
  onDestroy(() => clearInterval(clock));
</script>

<GameShell
  {lang}
  game="typing"
  title="Teclado veloz"
  icon="keyboard"
  {level}
  {score}
  {finished}
  {ms}
  {best}
  {newBest}
  {onquit}
  onrestart={start}
>
  {#snippet summary()}
    <div class="stats">
      <span><b>{wpm}</b> palabras por minuto</span>
      <span><b>{Math.round(accuracy * 100)}%</b> de precisión</span>
    </div>
    <p class="muted small">Puntaje = palabras por minuto × precisión.</p>
  {/snippet}
  <div class="round">
    <div class="live">
      <span><b>{wpm}</b> ppm</span>
      <span><b>{Math.round(accuracy * 100)}%</b> precisión</span>
      <span class="muted">
        {startedAt ? 'Escribe el código tal cual' : 'Empieza a escribir para iniciar el cronómetro'}
      </span>
    </div>
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="board" onclick={() => input?.focus()}>
      <pre class="text">{#each [...target] as ch, i (i)}<span
            class:ok={i < typed.length && typed[i] === ch}
            class:bad={i < typed.length && typed[i] !== ch}
            class:cursor={i === typed.length}
            class:nl={ch === '\n'}>{ch === '\n' ? '↵\n' : ch}</span
          >{/each}</pre>
      <textarea
        bind:this={input}
        class="hidden-input"
        {oninput}
        {onkeydown}
        onpaste={(e) => e.preventDefault()}
        ondrop={(e) => e.preventDefault()}
        spellcheck="false"
        autocomplete="off"
        autocapitalize="off"
        aria-label="Escribe el código"></textarea>
    </div>
  </div>
</GameShell>

<style>
  .round {
    max-width: 860px;
    margin: 0 auto;
    display: grid;
    gap: var(--sp-4);
  }
  .live {
    display: flex;
    gap: 18px;
    align-items: baseline;
    font-size: var(--text-sm);
  }
  .live b {
    font: 800 var(--text-xl) / 1 var(--font-display);
  }
  .board {
    position: relative;
    padding: 20px 22px;
    border-radius: var(--r-lg);
    background: var(--code-bg, var(--surface-2));
    border: var(--bw) solid var(--line);
    cursor: text;
  }
  .board:focus-within {
    border-color: var(--accent);
  }
  .text {
    margin: 0;
    font-family: var(--font-code);
    font-size: calc(var(--code-size) + 2px);
    line-height: 1.7;
    white-space: pre-wrap;
    color: var(--ink-3);
  }
  .text span.ok {
    color: var(--ink);
  }
  .text span.bad {
    color: var(--danger);
    background: color-mix(in oklab, var(--danger) 20%, transparent);
    border-radius: 2px;
  }
  .text span.nl {
    color: color-mix(in oklab, var(--ink-3) 50%, transparent);
  }
  .text span.cursor {
    box-shadow: inset 2px 0 0 var(--accent);
    animation: blink 1s steps(1) infinite;
  }
  .hidden-input {
    position: absolute;
    opacity: 0;
    inset: 0;
    resize: none;
    cursor: text;
  }
  .stats {
    display: flex;
    justify-content: center;
    gap: 20px;
  }
  .stats b {
    font: 800 var(--text-2xl) / 1 var(--font-display);
    display: block;
  }
  .small {
    font-size: var(--text-xs);
    margin-top: 6px;
  }
  @keyframes blink {
    50% {
      box-shadow: none;
    }
  }
</style>
