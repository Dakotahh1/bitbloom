<script lang="ts">
  // Practicar: fill the blank and let the tests check it, the way exercises work.
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import TourCode from '../TourCode.svelte';
  import TourConsole from '../TourConsole.svelte';
  import { tourExample } from '../examples';
  import { reducedMotion } from '$lib/state/settings.svelte';
  import type { LangId } from '$lib/content/types';

  interface Props {
    lang: LangId;
    ondone: () => void;
  }
  let { lang, ondone }: Props = $props();

  const ex = $derived(tourExample('practice', lang));
  let k = $state('');
  let checking = $state(false);
  let error = $state<string | null>(null);
  let results = $state<{ n: number; want: number; got: number; ok: boolean }[] | null>(null);
  let solved = $state(false);

  async function check() {
    checking = true;
    results = null;
    await new Promise((r) => setTimeout(r, reducedMotion() ? 0 : 500));
    checking = false;
    if (!k) {
      error = ex.error;
      return;
    }
    error = null;
    results = ex.tests.map(([n, want]) => ({ n, want, got: n * Number(k), ok: n * Number(k) === want }));
    if (results.every((r) => r.ok) && !solved) {
      solved = true;
      ondone();
    }
  }

  const passed = $derived(results?.filter((r) => r.ok).length ?? 0);
</script>

<div class="demo">
  <p class="statement"><strong>Doble.</strong> Lee un número entero y muestra su doble.</p>
  <TourCode
    code={ex.code}
    {lang}
    blank="k"
    bind:value={k}
    chars={2}
    label="Número que falta"
    onedit={() => (results = null)}
  />
  <div class="row">
    <Button variant="primary" icon="check-circle" loading={checking} onclick={check}>Revisar</Button>
    {#if results}
      <p class="sum" class:ok={passed === results.length} role="status">
        {passed === results.length
          ? 'Pasaste las 3 pruebas: +10 XP.'
          : `Pasaste ${passed} de ${results.length}. Mira ${results.length - passed === 1 ? 'la que falló' : 'las que fallaron'}.`}
      </p>
    {/if}
  </div>

  {#if error}
    <TourConsole {error} />
  {:else}
    <ul class="tests" aria-label="Pruebas">
      {#each ex.tests as [n, want], i (i)}
        {@const r = results?.[i]}
        <li class:ok={r?.ok} class:bad={r && !r.ok}>
          <span class="mark">
            {#if r?.ok}<Icon name="check" size={13} />{:else if r}<Icon name="x" size={13} />{:else}{i +
                1}{/if}
          </span>
          <span>Con <b>{n}</b> debe mostrar <b>{want}</b></span>
          {#if r && !r.ok}<span class="got">mostró {r.got}</span>{/if}
        </li>
      {/each}
    </ul>
  {/if}
</div>

<style>
  .demo {
    display: grid;
    gap: 12px;
  }
  .statement {
    font-size: var(--text-md);
  }
  .row {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }
  .sum {
    font-size: var(--text-sm);
    font-weight: 700;
    color: var(--pink-text);
  }
  .sum.ok {
    color: var(--lime-text);
  }
  .tests {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 6px;
  }
  .tests li {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 12px;
    border-radius: 12px;
    background: var(--surface-2);
    font-size: var(--text-sm);
    transition: background-color var(--dur-2);
  }
  .tests b {
    font-family: var(--font-code);
  }
  .mark {
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    flex: none;
    border-radius: 50%;
    font: 800 var(--text-xs) / 1 var(--font-display);
    color: var(--ink-3);
    background: var(--surface-3);
  }
  .tests li.ok {
    background: var(--lime-soft);
  }
  .tests li.ok .mark {
    background: var(--lime);
    color: var(--lime-ink);
  }
  .tests li.bad {
    background: var(--pink-soft);
  }
  .tests li.bad .mark {
    background: var(--pink);
    color: var(--pink-ink);
  }
  .got {
    margin-left: auto;
    font-weight: 700;
    color: var(--pink-text);
  }
</style>
