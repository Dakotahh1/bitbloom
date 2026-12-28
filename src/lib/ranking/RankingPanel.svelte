<script lang="ts">
  // The top ten of one board, this week or of all time, and where you stand.
  import Modal from '$lib/components/Modal.svelte';
  import Segmented from '$lib/components/Segmented.svelte';
  import NicknameForm from './NicknameForm.svelte';
  import {
    fetchBoard,
    ranking,
    rankTime,
    type BoardEntry,
    type BoardPage,
    type Period,
  } from './ranking.svelte';

  interface Props {
    open: boolean;
    board: string;
    /** What the board is, like "Predice la salida, nivel Fácil". */
    subtitle: string;
    /** Exercises in the challenge; games leave it out. */
    exercises?: number;
  }
  let { open = $bindable(), board, subtitle, exercises }: Props = $props();

  const challenge = $derived(exercises !== undefined);
  let period = $state<Period>('week');
  let page = $state.raw<BoardPage | null>(null);
  let error = $state('');
  let loading = $state(false);
  let ticket = 0;

  async function load(b: string, p: Period) {
    const mine = ++ticket;
    loading = true;
    error = '';
    try {
      const res = await fetchBoard(b, p);
      if (mine === ticket) page = res;
    } catch (e) {
      if (mine === ticket) {
        page = null;
        error = e instanceof Error ? e.message : 'No se pudo cargar el ranking.';
      }
    } finally {
      if (mine === ticket) loading = false;
    }
  }

  $effect(() => {
    // Reload when the panel opens, when the period changes and after joining.
    void ranking.me;
    if (open) load(board, period);
  });
</script>

{#snippet row(e: BoardEntry)}
  <tr class:me={e.me}>
    <td class="pos"><span class="medal r{e.rank}">{e.rank}</span></td>
    <td class="nick">
      {e.nickname}{#if e.me}<span class="you">(tú)</span>{/if}
    </td>
    <td class="num">{challenge ? `${e.score} de ${exercises}` : e.score}</td>
    <td class="num">{rankTime(e.timeMs)}</td>
  </tr>
{/snippet}

<Modal bind:open title="Ranking" width="480px">
  <div class="panel" aria-busy={loading}>
    <div class="head">
      <p class="sub">{subtitle}</p>
      <Segmented
        size="sm"
        label="Período"
        bind:value={period}
        options={[
          { value: 'week', label: 'Esta semana' },
          { value: 'all', label: 'Histórico' },
        ]}
      />
    </div>

    {#if error}
      <p class="state">{error}</p>
    {:else if page && page.entries.length === 0}
      <p class="state">
        {period === 'week'
          ? 'El tablero semanal empieza de cero cada lunes y todavía nadie ha entrado.'
          : 'Todavía nadie ha entrado a este ranking.'}
        {ranking.me
          ? challenge
            ? 'Ríndelo y queda en el primer lugar.'
            : 'Juega y queda en el primer lugar.'
          : ''}
      </p>
    {:else if page}
      <table>
        <thead>
          <tr>
            <th scope="col" class="pos">Puesto</th>
            <th scope="col">Apodo</th>
            <th scope="col" class="num">{challenge ? 'Resueltos' : 'Puntos'}</th>
            <th scope="col" class="num">Tiempo</th>
          </tr>
        </thead>
        <tbody>
          {#each page.entries as e, i (i)}{@render row(e)}{/each}
          {#if page.around.length}
            {@const last = page.entries[page.entries.length - 1]}
            {#if !last || page.around[0].rank > last.rank + 1}
              <tr class="gap" aria-hidden="true"><td colspan="4"></td></tr>
            {/if}
            {#each page.around as e, i (i)}{@render row(e)}{/each}
          {/if}
        </tbody>
      </table>
      {#if page.me}
        <p class="mine">Tu puesto: <b>{page.me.rank}</b> de {page.total}.</p>
      {/if}
    {:else}
      <p class="state">Cargando…</p>
    {/if}

    <p class="rule">
      {challenge
        ? 'Cuenta tu mejor intento. Gana quien resuelve más. Si empatan, el menor tiempo: la suma de los minutos en que resolviste cada ejercicio, más 5 por cada comprobación fallida antes de resolverlo.'
        : 'Cuenta tu mejor partida. Gana el puntaje más alto. Si empatan, quien jugó menos tiempo.'}
    </p>

    {#if !ranking.me}
      <div class="join">
        <p>
          Para aparecer aquí, elige un apodo antes de {challenge ? 'empezar' : 'jugar'}. Solo se guardan tu
          apodo y tus mejores resultados.
        </p>
        <NicknameForm />
      </div>
    {/if}
  </div>
</Modal>

<style>
  .panel {
    display: grid;
    gap: var(--sp-4);
    /* Results screens center their text; the board reads from the left. */
    text-align: start;
  }
  .head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }
  .sub {
    font-weight: 600;
    color: var(--ink-2);
  }
  .state {
    padding: var(--sp-5) var(--sp-4);
    border-radius: var(--r-md);
    background: var(--surface-2);
    color: var(--ink-2);
    text-align: center;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
  }
  th {
    font-size: var(--text-sm);
    font-weight: 600;
    color: var(--ink-3);
    text-align: left;
    padding: 0 8px 6px;
  }
  td {
    padding: 5px 8px;
    border-top: var(--bw) solid var(--line);
  }
  .num {
    text-align: right;
    white-space: nowrap;
  }
  .pos {
    width: 1%;
    white-space: nowrap;
  }
  .nick {
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .you {
    margin-left: 0.35em;
    font-weight: 400;
    color: var(--ink-3);
  }
  tr.me td {
    background: var(--accent-soft);
  }
  tr.me td:first-child {
    border-radius: var(--r-sm) 0 0 var(--r-sm);
  }
  tr.me td:last-child {
    border-radius: 0 var(--r-sm) var(--r-sm) 0;
  }
  .medal {
    display: inline-grid;
    place-items: center;
    min-width: 24px;
    height: 24px;
    padding: 0 6px;
    border-radius: 12px;
    font-weight: 700;
    color: var(--ink-2);
  }
  .medal.r1 {
    background: var(--sun-soft);
    color: var(--sun-text);
  }
  .medal.r2 {
    background: var(--sky-soft);
    color: var(--sky-text);
  }
  .medal.r3 {
    background: var(--tangerine-soft);
    color: var(--tangerine-text);
  }
  .gap td {
    height: 10px;
    padding: 0;
    border-top: var(--bw) dashed var(--line);
  }
  .gap + tr td {
    border-top: none;
  }
  .mine {
    color: var(--ink-2);
  }
  .rule {
    font-size: var(--text-sm);
    color: var(--ink-3);
  }
  .join {
    display: grid;
    gap: var(--sp-3);
    padding-top: var(--sp-4);
    border-top: var(--bw) solid var(--line);
  }
  .join p {
    color: var(--ink-2);
  }
</style>
