<script lang="ts">
  // Desafíos: start a timed run, mark what you solved, hand it in and get stars.
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Star from '$lib/components/Star.svelte';

  interface Props {
    ondone: () => void;
  }
  let { ondone }: Props = $props();

  const LIMIT = 90 * 60;
  const EXERCISES = ['Promedio de notas', 'El mayor de tres', 'Tabla de multiplicar'];

  let phase = $state<'ready' | 'running' | 'done'>('ready');
  let left = $state(LIMIT);
  let solved = $state([false, false, false]);
  let timer: ReturnType<typeof setInterval> | undefined;

  const count = $derived(solved.filter(Boolean).length);
  const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  function start() {
    phase = 'running';
    left = LIMIT;
    solved = [false, false, false];
    timer = setInterval(() => (left = Math.max(0, left - 1)), 1000);
  }

  function handIn() {
    clearInterval(timer);
    phase = 'done';
    ondone();
  }

  $effect(() => () => clearInterval(timer));
</script>

<div class="demo">
  {#if phase === 'ready'}
    <div class="card">
      <span class="petal c-sun"><Icon name="timer" size={22} /></span>
      <div class="info">
        <h3>Certamen de práctica</h3>
        <p class="muted">
          Tres ejercicios en 90 minutos, sin pistas. El reloj sigue aunque cambies de sección.
        </p>
      </div>
      <Button variant="primary" icon="play" onclick={start}>Empezar</Button>
    </div>
  {:else if phase === 'running'}
    <div class="run">
      <div class="clock" role="timer" aria-label="Tiempo restante {clock(left)}">
        <Icon name="timer" size={18} />
        <b>{clock(left)}</b>
      </div>
      <ul class="list">
        {#each EXERCISES as title, i (title)}
          <li>
            <span class="n">{i + 1}</span>
            <span class="t">{title}</span>
            <button
              class="mark"
              class:on={solved[i]}
              aria-pressed={solved[i]}
              onclick={() => (solved[i] = !solved[i])}
            >
              <Icon name={solved[i] ? 'check-circle' : 'circle'} size={18} />
              {solved[i] ? 'Resuelto' : 'Marcar resuelto'}
            </button>
          </li>
        {/each}
      </ul>
      <Button variant="primary" icon="paper-plane-tilt" onclick={handIn}>Entregar</Button>
    </div>
  {:else}
    <div class="result" role="status">
      <div class="stars" aria-label="{count} de 3 estrellas">
        {#each [0, 1, 2] as i (i)}<Star on={i < count} size={40} />{/each}
      </div>
      <p class="big">{count} de 3 resueltos en {clock(LIMIT - left)}</p>
      <p class="muted">
        {count === 3
          ? 'Tres estrellas. Tu mejor tiempo queda guardado para intentar superarlo.'
          : 'Cada ejercicio resuelto es una estrella. Con los tres tienes las tres.'}
      </p>
      <Button size="sm" icon="arrow-counter-clockwise" onclick={start}>Otra vez</Button>
    </div>
  {/if}
</div>

<style>
  .demo {
    display: grid;
  }
  .card {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 14px;
    align-items: center;
    padding: 18px;
    border-radius: 20px;
    background: var(--sun-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--sun-line);
  }
  .card .petal {
    width: 50px;
    height: 50px;
  }
  .card :global(.btn) {
    grid-column: 1 / -1;
    justify-self: start;
  }
  h3 {
    font-size: var(--text-xl);
    font-weight: 800;
  }
  .info .muted {
    font-size: var(--text-sm);
  }
  .run {
    display: grid;
    gap: 12px;
  }
  .run > :global(.btn) {
    justify-self: start;
  }
  .clock {
    justify-self: start;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    border-radius: var(--r-pill);
    background: var(--sun);
    color: var(--sun-ink);
    box-shadow: inset 0 -3px 0 var(--sun-deep);
  }
  .clock b {
    font: 800 var(--text-lg) / 1 var(--font-display);
    font-variant-numeric: tabular-nums;
  }
  .list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 6px;
  }
  .list li {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 8px 8px 12px;
    border-radius: 14px;
    background: var(--surface-2);
  }
  .n {
    font: 800 var(--text-sm) / 1 var(--font-display);
    color: var(--ink-3);
    width: 1.2em;
  }
  .t {
    flex: 1;
    font-weight: 650;
  }
  .mark {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 10px;
    border-radius: var(--r-pill);
    font-size: var(--text-xs);
    font-weight: 700;
    color: var(--ink-2);
    background: var(--surface-1);
    box-shadow: inset 0 0 0 var(--bw) var(--line);
  }
  .mark.on {
    color: var(--lime-ink);
    background: var(--lime);
    box-shadow: inset 0 -2px 0 var(--lime-deep);
  }
  .result {
    display: grid;
    justify-items: center;
    gap: 6px;
    text-align: center;
    padding: 18px 12px;
    border-radius: 20px;
    background: var(--sun-soft);
  }
  .stars {
    display: flex;
    gap: 4px;
  }
  .big {
    font: 800 var(--text-xl) / 1.2 var(--font-display);
  }
  .result .muted {
    font-size: var(--text-sm);
    max-width: 38ch;
    margin-bottom: 6px;
  }
</style>
