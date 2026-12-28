<script lang="ts">
  // How many leaves Pip has left today.
  import Icon from '$lib/components/Icon.svelte';
  import { leavesLeft } from './help.svelte';
  import { LEAVES_PER_DAY } from './leaves';

  const n = $derived(leavesLeft());
  const text = $derived(
    n === 0
      ? `Hoy ya no me quedan hojas. Mañana tengo ${LEAVES_PER_DAY} de nuevo, y si resuelves uno sin ayuda me crece una. Las pistas se siguen abriendo con tus intentos.`
      : n === LEAVES_PER_DAY
        ? `Tengo mis ${LEAVES_PER_DAY} hojas de hoy. Las ayudas marcadas gastan una.`
        : `Me ${n === 1 ? 'queda 1 hoja' : `quedan ${n} hojas`} hoy. Si resuelves uno sin ayuda, me crece otra.`,
  );
</script>

<div class="leaves">
  <span class="row" aria-hidden="true">
    {#each { length: LEAVES_PER_DAY }, i (i)}
      <span class:spent={i >= n}><Icon name="leaf" size={18} /></span>
    {/each}
  </span>
  <p>{text}</p>
</div>

<style>
  .leaves {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: var(--text-md);
    line-height: 1.4;
    color: var(--ink-2);
  }
  .row {
    display: inline-flex;
    flex: none;
    gap: 2px;
    color: var(--lime-text);
  }
  .spent {
    color: var(--line-strong);
  }
</style>
