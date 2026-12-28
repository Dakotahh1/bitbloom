<script lang="ts">
  // "Mi salida no coincide": reads the last check with you. It says what changes and asks where
  // to look, but not what to write.
  import { untrack } from 'svelte';
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import { companion } from '../brain.svelte';
  import { costsLeaf, diagnose } from './diagnose';
  import { closeHelp, openHelp, spend, type Bench } from './help.svelte';
  import Leaves from './Leaves.svelte';

  interface Props {
    bench: Bench;
  }
  let { bench }: Props = $props();

  const found = $derived(diagnose(bench.lang, bench.exercise, bench.report, bench.changed));
  let denied = $state(false);
  $effect(() => {
    if (costsLeaf(found)) denied = !untrack(() => spend('result'));
  });
  $effect(() => {
    companion.mood = found.kind === 'passed' ? 'happy' : 'thinking';
  });

  const watch = $derived(bench.exercise.help?.watch);

  function goTo(line: number) {
    closeHelp();
    bench.goToLine(line);
  }

  function write() {
    closeHelp();
    bench.write();
  }
</script>

{#if bench.checking}
  <p class="lead">Estoy mirando las pruebas…</p>
{:else if denied && costsLeaf(found)}
  <p class="lead">Para leer tu salida contigo necesito una hoja.</p>
  <Leaves />
  <p class="more">
    Mientras, abre la pestaña Pruebas: ahí está lo que se espera junto a lo que sale. Haz ese caso a mano y
    busca dónde se separan.
  </p>
{:else if found.kind === 'unchecked'}
  <p class="lead">Todavía no he visto tu programa funcionar. Compruébalo y miramos juntos lo que sale.</p>
  {@render again('Comprobar')}
{:else if found.kind === 'changed'}
  <p class="lead">Cambiaste el programa desde la última vez. Compruébalo de nuevo y lo miro.</p>
  {@render again('Comprobar otra vez')}
{:else if found.kind === 'passed'}
  <p class="lead">Tu salida coincide en todas las pruebas. Este ya está.</p>
  <div class="foot"><Button variant="primary" icon="check" onclick={closeHelp}>Listo</Button></div>
{:else if found.kind === 'compile'}
  <p class="lead">Todavía no hay salida que mirar: el programa no compila.</p>
  <div class="note">
    <Icon name="warning-circle" size={20} />
    <div>
      <p>{found.line ? `Línea ${found.line}: ` : ''}{found.message}</p>
      {#if found.tip}<p>{found.tip}</p>{/if}
    </div>
  </div>
  <p class="more">Arregla ese primero. Los que siguen muchas veces vienen de ahí.</p>
  {#if found.line}{@render line(found.line)}{/if}
{:else if found.kind === 'stopped'}
  <p class="lead">Tu programa se detuvo en {found.test} antes de terminar.</p>
  <div class="note">
    <Icon name="warning-circle" size={20} />
    <div>
      <p><strong>{found.title}.</strong></p>
      {#if found.detail}<p>{found.detail}</p>{/if}
    </div>
  </div>
  {#if found.line}{@render line(found.line)}{/if}
{:else if found.kind === 'restriction'}
  <p class="lead">La salida está bien: pasan todas las pruebas. Lo que falta es otra cosa.</p>
  <div class="note">
    <Icon name="books" size={20} />
    <p>{found.text}</p>
  </div>
  <p class="more">¿Cómo lo harías solo con lo que el curso ya enseñó?</p>
{:else if found.kind === 'files'}
  <p class="lead">Lo que muestra está bien, pero en {found.test} falta algo más.</p>
  {#each found.issues as issue (issue)}
    <div class="note">
      <Icon name="file-code" size={20} />
      <p>{issue}</p>
    </div>
  {/each}
{:else if found.kind === 'hidden'}
  <p class="lead">
    Los casos que ves están bien, pero {found.count === 1
      ? 'falla uno oculto'
      : `fallan ${found.count} ocultos`}. Casi siempre es un detalle del enunciado que esos casos no muestran.
  </p>
  {#if watch}
    <div class="note">
      <Icon name="magnifying-glass" size={20} />
      <p>{@html watch}</p>
    </div>
  {/if}
  <p class="more">Escribe en la consola una entrada que pruebe ese detalle y mira qué hace tu programa.</p>
{:else if found.kind === 'output'}
  {@const r = found.reading}
  <p class="lead">Miremos {found.test}. {r.good} {r.what}</p>
  {#if r.pair}
    <dl class="pair">
      <dt>Se espera</dt>
      <dd>{r.pair.expected || ' '}</dd>
      <dt>Sale</dt>
      <dd>{r.pair.actual || ' '}</dd>
    </dl>
  {/if}
  <p class="lead ask">{r.look}</p>
  {#if r.logic && watch}
    <div class="note">
      <Icon name="magnifying-glass" size={20} />
      <p>{@html watch}</p>
    </div>
  {/if}
  <div class="foot">
    <Button variant="primary" icon="code" onclick={write}>A corregirlo</Button>
    {#if r.logic && bench.exercise.help?.case !== undefined}
      <Button icon="magnifying-glass" onclick={() => openHelp('case')}>Hacer un caso a mano</Button>
    {/if}
  </div>
{/if}

{#snippet again(text: string)}
  <div class="foot"><Button variant="primary" icon="check-circle" onclick={bench.check}>{text}</Button></div>
{/snippet}

{#snippet line(n: number)}
  <div class="foot">
    <Button variant="primary" icon="code" onclick={() => goTo(n)}>Ir a la línea {n}</Button>
  </div>
{/snippet}

<style>
  .ask {
    font-weight: 650;
  }
  .pair {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 4px 14px;
    margin: 0;
    padding: 10px 14px;
    border-radius: var(--r-md);
    background: var(--code-bg);
  }
  dt {
    font-size: var(--text-sm);
    font-weight: 700;
    line-height: 1.55rem;
    color: var(--ink-3);
  }
  dd {
    margin: 0;
    font: 500 1rem / 1.55 var(--font-mono);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
  .note p + p {
    margin-top: 6px;
  }
</style>
