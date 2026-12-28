<script lang="ts">
  // "No sé por dónde empezar": the plan of the exercise in words, one step at a time.
  import { tick } from 'svelte';
  import Button from '$lib/components/Button.svelte';
  import type { ExerciseHelp } from '$lib/content/types';
  import { closeHelp, type Bench, type Page } from './help.svelte';

  interface Props {
    bench: Bench;
    page: Page;
    help: ExerciseHelp;
  }
  let { bench, page, help }: Props = $props();

  const total = $derived(help.steps.length);
  const shown = $derived(Math.min(total, Math.max(1, page.steps)));

  let foot = $state<HTMLElement>();
  function more() {
    page.steps = shown + 1;
    tick().then(() => foot?.scrollIntoView({ block: 'nearest' }));
  }

  function write() {
    closeHelp();
    bench.write();
  }
</script>

<p class="lead">
  {shown === 1 ? 'Parte por aquí:' : shown < total ? 'Vas así:' : 'Ese es el plan completo:'}
</p>
<ol aria-live="polite">
  {#each help.steps.slice(0, shown) as step, i (i)}
    <li class:last={i === shown - 1}>{@html step}</li>
  {/each}
</ol>
{#if shown === total}
  <p class="more">Escribe cada paso como un comentario en tu programa y, debajo, el código que lo hace.</p>
{:else}
  <p class="more">Intenta escribirlo antes de pedir el siguiente.</p>
{/if}
<div class="foot" bind:this={foot}>
  {#if shown < total}
    <Button icon="footprints" onclick={more}>Siguiente paso</Button>
  {/if}
  <Button variant="primary" icon="code" onclick={write}>A escribirlo</Button>
</div>

<style>
  ol {
    display: grid;
    gap: 10px;
    margin: 0;
    padding-left: 1.5em;
    font-size: 1.1rem;
    line-height: 1.45;
    color: var(--ink-2);
  }
  li::marker {
    font-weight: 800;
    color: var(--accent-text);
  }
  .last {
    color: var(--ink);
    font-weight: 600;
    animation: step var(--dur-3) var(--ease-out);
  }
  @keyframes step {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
  }
</style>
