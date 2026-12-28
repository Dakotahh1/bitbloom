<script lang="ts">
  // "No entiendo lo que me piden": solve a case by hand. Whoever knows what should come out has
  // understood the statement; whoever does not finds out before writing any code.
  import { onMount } from 'svelte';
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import type { ExerciseHelp } from '$lib/content/types';
  import { companion } from '../brain.svelte';
  import { checkCase, type CaseCheck } from './explain';
  import { affordable, closeHelp, openHelp, paid, spend, type Bench, type Page } from './help.svelte';

  interface Props {
    bench: Bench;
    page: Page;
    help: ExerciseHelp;
  }
  let { bench, page, help }: Props = $props();

  const test = $derived(help.case !== undefined ? bench.exercise.tests[help.case] : undefined);
  const quiz = $derived(help.quiz);
  const right = $derived(quiz ? page.picked.includes(quiz.answer) : page.done);

  let result = $state<CaseCheck | null>(null);
  let revealed = $state(false);
  let field = $state<HTMLTextAreaElement>();

  $effect(() => {
    companion.mood = right ? 'happy' : 'thinking';
  });

  onMount(() => {
    // On a phone the keyboard would cover the case before you read it.
    if (matchMedia('(pointer: fine)').matches) field?.focus({ preventScroll: true });
  });

  function review() {
    if (!test) return;
    result = checkCase(test.expected, page.typed);
    if (result.ok) page.done = true;
    else if (page.typed.trim()) page.tries += 1;
  }

  function pick(i: number) {
    if (!right && !page.picked.includes(i)) page.picked.push(i);
  }

  function plan() {
    if (spend('steps')) openHelp('steps');
  }

  function write() {
    closeHelp();
    bench.write();
  }

  const rows = $derived(Math.min(9, Math.max(2, page.typed.split('\n').length)));
</script>

{#if test}
  <p class="lead">
    {test.input.trim()
      ? 'Hagamos un caso a mano. Con esta entrada, ¿qué debería mostrar tu programa?'
      : 'Hagámoslo a mano. Este programa no recibe datos: ¿qué debería mostrar?'}
  </p>
  {#if test.input.trim()}<pre class="data">{test.input.replace(/\n+$/, '')}</pre>{/if}
  <label class="answer">
    <span>Tu respuesta</span>
    <textarea
      bind:this={field}
      bind:value={page.typed}
      {rows}
      readonly={page.done}
      spellcheck="false"
      autocapitalize="off"
      autocomplete="off"
      onkeydown={(e) => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) review();
      }}></textarea>
  </label>
{:else if quiz}
  <p class="lead">{quiz.question}</p>
  <div class="options">
    {#each quiz.options as option, i (i)}
      {@const wrong = page.picked.includes(i) && i !== quiz.answer}
      <button
        class:right={right && i === quiz.answer}
        class:wrong
        disabled={right || wrong}
        onclick={() => pick(i)}
      >
        <span>{option}</span>
        {#if right && i === quiz.answer}<Icon name="check" size={18} />{:else if wrong}<Icon
            name="x"
            size={18}
          />{/if}
      </button>
    {/each}
  </div>
{/if}

<div class="reply" aria-live="polite">
  {#if right}
    <div class="note good">
      <Icon name="check-circle" size={20} />
      <div>
        <p><strong>Eso es.</strong> {quiz ? (quiz.explain ?? '') : (result?.note ?? '')}</p>
        {#if test}
          <p>Fíjate en lo que hiciste para llegar: eso mismo tiene que hacer tu programa.</p>
        {/if}
      </div>
    </div>
  {:else if result && !result.ok}
    <div class="note">
      <Icon name="magnifying-glass" size={20} />
      <p>
        {result.where}
        {#if page.tries > 0}{@html help.watch}{/if}
      </p>
    </div>
  {:else if page.picked.length}
    <div class="note">
      <Icon name="magnifying-glass" size={20} />
      <p>No es esa. {@html help.watch}</p>
    </div>
  {/if}
  {#if revealed && test && !right}
    <p class="more">
      Esto es lo que debería salir. Compáralo con lo tuyo: ¿qué parte del enunciado explica la diferencia?
    </p>
    <pre class="data">{test.expected.replace(/\n+$/, '')}</pre>
  {/if}
</div>

<div class="foot">
  {#if right}
    {#if !bench.solved && affordable('steps')}
      <Button icon="path" onclick={plan}>
        Ver los pasos{#if !paid('steps')}<span class="cost" title="Gasta una hoja">
            <Icon name="leaf" size={15} label="Gasta una hoja" />
          </span>{/if}
      </Button>
    {/if}
    <Button variant="primary" icon="code" onclick={write}>
      {bench.solved ? 'Volver al ejercicio' : 'A escribirlo'}
    </Button>
  {:else if test}
    <Button variant="primary" icon="check" onclick={review}>Revisar</Button>
    {#if page.tries >= 2 && !revealed}
      <Button icon="eye" onclick={() => (revealed = true)}>Ver qué sale</Button>
    {/if}
  {/if}
</div>

<style>
  .answer {
    display: grid;
    gap: 6px;
    font-size: var(--text-md);
    font-weight: 700;
    color: var(--ink-2);
  }
  textarea {
    width: 100%;
    resize: none;
    padding: 10px 14px;
    border: 0;
    border-radius: var(--r-md);
    box-shadow: inset 0 0 0 var(--bw) var(--line-strong);
    background: var(--surface-2);
    color: var(--ink);
    font: 500 1rem / 1.55 var(--font-mono);
  }
  textarea:focus {
    outline: none;
    box-shadow: inset 0 0 0 2px var(--accent);
  }
  .options {
    display: grid;
    gap: 8px;
  }
  .options button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 11px 14px;
    border-radius: var(--r-md);
    box-shadow: inset 0 0 0 var(--bw) var(--line-strong);
    background: var(--surface-1);
    font-size: 1.05rem;
    text-align: left;
    white-space: pre-wrap;
  }
  .options button:hover:not(:disabled) {
    background: var(--accent-soft);
  }
  .options .right {
    background: var(--success-bg);
    box-shadow: inset 0 0 0 2px var(--success);
  }
  .options .wrong {
    background: var(--danger-bg);
    color: var(--ink-2);
  }
  .options .right :global(.icon) {
    color: var(--success);
  }
  .options .wrong :global(.icon) {
    color: var(--danger);
  }
  .reply {
    display: grid;
    gap: 10px;
  }
  .reply:empty {
    display: none;
  }
  .note p + p {
    margin-top: 6px;
  }
  .cost {
    display: inline-flex;
    margin-left: 8px;
    vertical-align: -2px;
    color: var(--lime-text);
  }
</style>
