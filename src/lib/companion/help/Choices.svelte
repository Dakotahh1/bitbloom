<script lang="ts">
  // The options of a question. A wrong one is crossed out and you keep trying, so the right one
  // is always reached by thinking and never shown.
  import Icon from '$lib/components/Icon.svelte';

  interface Props {
    options: string[];
    answer: number;
    /** What was already picked, right or wrong. */
    picked: number[];
    onpick: (i: number) => void;
  }
  let { options, answer, picked, onpick }: Props = $props();

  const right = $derived(picked.includes(answer));
</script>

<div class="options">
  {#each options as option, i (i)}
    {@const wrong = picked.includes(i) && i !== answer}
    <button
      class:right={right && i === answer}
      class:wrong
      disabled={right || wrong}
      onclick={() => onpick(i)}
    >
      <span>{option}</span>
      {#if right && i === answer}<Icon name="check" size={18} />{:else if wrong}<Icon
          name="x"
          size={18}
        />{/if}
    </button>
  {/each}
</div>

<style>
  .options {
    display: grid;
    gap: 8px;
  }
  button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 11px 14px;
    border-radius: var(--r-md);
    box-shadow: inset 0 0 0 var(--bw) var(--line-strong);
    background: var(--surface-1);
    font-size: 1.05rem;
    line-height: 1.4;
    text-align: left;
    white-space: pre-wrap;
  }
  button:hover:not(:disabled) {
    background: var(--accent-soft);
  }
  .right {
    background: var(--success-bg);
    box-shadow: inset 0 0 0 2px var(--success);
  }
  .wrong {
    background: var(--danger-bg);
    color: var(--ink-2);
  }
  .right :global(.icon) {
    color: var(--success);
  }
  .wrong :global(.icon) {
    color: var(--danger);
  }
</style>
