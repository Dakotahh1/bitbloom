<script lang="ts">
  // Aprender: a lesson example you run, then change and run again.
  import { untrack } from 'svelte';
  import Button from '$lib/components/Button.svelte';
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

  const ex = $derived(tourExample('learn', lang));
  let value = $state(untrack(() => tourExample('learn', lang).sample));
  let output = $state<string | null>(null);
  let error = $state<string | null>(null);
  let running = $state(false);
  let runs = $state(0);
  let lastRun = $state('');

  async function run() {
    running = true;
    await new Promise((r) => setTimeout(r, reducedMotion() ? 0 : 450));
    running = false;
    if (!value) {
      error = ex.error;
      output = null;
      return;
    }
    error = null;
    output = ex.output.replace('{{v}}', value);
    if (runs === 0) ondone();
    if (value !== lastRun) runs += 1;
    lastRun = value;
  }

  const note = $derived(
    error
      ? 'Sin un valor el programa no es válido, y el error lo dice. Escribe un número.'
      : runs === 0
        ? null
        : runs === 1
          ? 'Ahora cambia el número y vuelve a ejecutar.'
          : 'Así se prueba una idea: cambias algo, ejecutas y miras qué pasa.',
  );
</script>

<div class="demo">
  <p class="lesson">
    Una <strong>variable</strong> guarda un dato para usarlo después. Aquí, <code>edad</code> guarda un número entero.
  </p>
  <TourCode code={ex.code} {lang} blank="v" bind:value chars={3} label="Valor de edad" />
  <div class="row">
    <Button variant="primary" icon="play" loading={running} onclick={run}>Ejecutar</Button>
    {#if note}<p class="note" role="status">{note}</p>{/if}
  </div>
  <TourConsole {output} {error} {running} placeholder="Presiona Ejecutar para ver qué muestra." />
</div>

<style>
  .demo {
    display: grid;
    gap: 12px;
  }
  .lesson {
    font-size: var(--text-md);
    line-height: 1.55;
    text-wrap: pretty;
  }
  .lesson code {
    font-family: var(--font-code);
    font-size: 0.92em;
    padding: 1px 6px;
    border-radius: 6px;
    background: var(--surface-3);
  }
  .row {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }
  .note {
    flex: 1;
    min-width: 180px;
    font-size: var(--text-sm);
    color: var(--petal-text, var(--ink-2));
    font-weight: 650;
  }
</style>
