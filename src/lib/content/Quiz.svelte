<script lang="ts">
  import Icon from '$lib/components/Icon.svelte';
  import { emit } from '$lib/events';

  interface Props {
    question: string;
    options: string[];
    answer: number;
    explain?: string;
  }
  let { question, options, answer, explain }: Props = $props();
  let picked = $state<number | null>(null);

  function pick(i: number) {
    if (picked !== null) return;
    picked = i;
    emit('quiz:answered', { correct: i === answer });
  }
</script>

<div class="quiz-box">
  <p class="eyebrow">Pregunta rápida</p>
  <p class="q">{question}</p>
  <div class="opts">
    {#each options as opt, i (i)}
      <button
        class="opt"
        class:right={picked !== null && i === answer}
        class:wrong={picked === i && i !== answer}
        disabled={picked !== null}
        onclick={() => pick(i)}
      >
        <span class="letter">{String.fromCharCode(65 + i)}</span>
        <span>{opt}</span>
        {#if picked !== null && i === answer}<Icon name="check" size={16} />{/if}
      </button>
    {/each}
  </div>
  {#if picked !== null}
    <p class="feedback" class:ok={picked === answer}>
      <strong>{picked === answer ? 'Correcto.' : 'No exactamente.'}</strong>
      {explain ?? ''}
    </p>
    {#if picked !== answer}
      <button class="retry" onclick={() => (picked = null)}>Intentar de nuevo</button>
    {/if}
  {/if}
</div>

<style>
  .quiz-box {
    border: var(--bw) solid var(--line-strong);
    border-radius: var(--r-md);
    padding: 14px 16px;
    background: var(--surface-2);
    display: grid;
    gap: 10px;
  }
  .q {
    font-weight: 700;
    font-family: var(--font-display);
    font-size: var(--text-md);
  }
  .opts {
    display: grid;
    gap: 6px;
  }
  .opt {
    display: flex;
    align-items: center;
    gap: 10px;
    text-align: left;
    padding: 9px 12px;
    border-radius: var(--r-sm);
    border: var(--bw) solid var(--line);
    background: var(--surface-1);
    transition:
      border-color var(--dur-1),
      transform var(--dur-1);
  }
  .opt:hover:not(:disabled) {
    border-color: var(--accent);
    transform: translateX(3px);
  }
  .opt.right {
    border-color: var(--success);
    background: var(--success-bg);
  }
  .opt.wrong {
    border-color: var(--danger);
    background: var(--danger-bg);
    animation: shake 0.35s;
  }
  .letter {
    font: 800 var(--text-xs) / 1 var(--font-display);
    width: 24px;
    height: 24px;
    display: grid;
    place-items: center;
    border-radius: 6px;
    background: var(--surface-3);
  }
  .feedback {
    font-size: var(--text-sm);
    color: var(--danger);
  }
  .feedback.ok {
    color: var(--success);
  }
  .feedback strong {
    margin-right: 4px;
  }
  .retry {
    justify-self: start;
    font-size: var(--text-xs);
    font-weight: 700;
    color: var(--accent-text);
    text-decoration: underline;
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
