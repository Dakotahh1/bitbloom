<script lang="ts">
  // A challenge in progress: one tab per exercise, a wall-clock countdown and exam mode
  // (no hints, no solutions). Workspaces stay mounted, so switching exercises loses nothing.
  import { onDestroy, onMount } from 'svelte';
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Modal from '$lib/components/Modal.svelte';
  import type { ChallengeMeta, ExerciseMeta, LangId } from '$lib/content/types';
  import { clearForRound, say } from '$lib/companion/brain.svelte';
  import { sfx } from '$lib/ui/audio';
  import { focusMode } from '$lib/state/focus.svelte';
  import Workspace from '$sections/practice/Workspace.svelte';
  import { formatClock, saveRun, type ChallengeRunState } from './run';

  interface Props {
    lang: LangId;
    challenge: ChallengeMeta;
    exercises: Record<string, ExerciseMeta>;
    run: ChallengeRunState;
    active: boolean;
    onfinish: (timedOut: boolean) => void;
  }
  let { lang, challenge, exercises, run = $bindable(), active, onfinish }: Props = $props();

  const KIND = { control: 'Control', certamen: 'Certamen', reto: 'Reto' } as const;

  let now = $state(Date.now());
  let confirmOpen = $state(false);
  let visited = $state<string[]>([run.current]);
  let warned5 = run.deadline - Date.now() <= 5 * 60_000;
  let warned1 = run.deadline - Date.now() <= 60_000;
  let ended = false;

  onMount(clearForRound);

  const left = $derived(run.deadline - now);
  const total = $derived(challenge.timeLimitMin * 60_000);
  const allSolved = $derived(challenge.exercises.every((id) => run.solved.includes(id)));

  const timer = setInterval(() => {
    now = Date.now();
    const ms = run.deadline - now;
    if (!warned5 && ms <= 5 * 60_000) {
      warned5 = true;
      say('Quedan 5 minutos. Asegura lo que ya funciona antes de seguir.', 'surprised', 4, 'moment');
    }
    if (!warned1 && ms <= 60_000) {
      warned1 = true;
      sfx('tick');
      say('¡Último minuto!', 'surprised', 5, 'moment');
    }
    if (ms <= 0) finish(true);
  }, 500);
  focusMode.exam = true;
  onDestroy(() => {
    clearInterval(timer);
    focusMode.exam = false;
  });

  function open(id: string) {
    if (!visited.includes(id)) visited = [...visited, id];
    run.current = id;
    saveRun(lang, run);
  }

  function checked(id: string, pass: boolean, compileError: boolean) {
    if (run.solved.includes(id)) return;
    if (!pass) {
      if (!compileError) {
        run.fails = { ...run.fails, [id]: (run.fails?.[id] ?? 0) + 1 };
        saveRun(lang, run);
      }
      return;
    }
    run.solved = [...run.solved, id];
    run.solvedAt = { ...run.solvedAt, [id]: Date.now() - run.startedAt };
    saveRun(lang, run);
    const rest = challenge.exercises.filter((x) => !run.solved.includes(x));
    if (rest.length === 0) say('¡Resolviste todo! Entrega cuando quieras.', 'celebrate', 4, 'moment');
    else say(`Listo uno. Te ${rest.length === 1 ? 'queda 1' : `quedan ${rest.length}`}.`, 'happy', 2);
  }

  function finish(timedOut: boolean) {
    if (ended) return;
    ended = true;
    clearInterval(timer);
    confirmOpen = false;
    onfinish(timedOut);
  }

  function title(id: string) {
    return exercises[id]?.title ?? id;
  }
</script>

<div class="run" data-pip-calm data-pip-hush>
  <header class="bar">
    <div class="name">
      <span class="kind">{KIND[challenge.kind]}</span>
      <strong>{challenge.title}</strong>
    </div>
    <!-- With many exercises, only the open one shows its title; the rest show their number. -->
    <nav class="tabs" class:compact={challenge.exercises.length > 4} aria-label="Ejercicios del desafío">
      {#each challenge.exercises as id, i (id)}
        <button
          class:on={run.current === id}
          class:done={run.solved.includes(id)}
          onclick={() => open(id)}
          title={title(id)}
          aria-label="{i + 1}. {title(id)}{run.solved.includes(id) ? ', resuelto' : ''}"
          aria-current={run.current === id ? 'step' : undefined}
        >
          <span class="n">
            {#if run.solved.includes(id)}<Icon name="check" size={12} />{:else}{i + 1}{/if}
          </span>
          <span class="t">{title(id)}</span>
        </button>
      {/each}
    </nav>
    <span
      class="clock"
      class:warn={left <= 5 * 60_000}
      class:crit={left <= 60_000}
      role="timer"
      aria-label="Tiempo restante"
    >
      <Icon name="timer" size={16} />
      {formatClock(left)}
    </span>
    <Button
      variant={allSolved ? 'primary' : 'secondary'}
      size="sm"
      icon="flag"
      onclick={() => (confirmOpen = true)}
    >
      Entregar
    </Button>
  </header>
  <div class="track">
    <span style="transform: scaleX({Math.max(0, Math.min(1, left / total))})" class:warn={left <= 5 * 60_000}
    ></span>
  </div>

  <div class="body">
    {#each challenge.exercises as id (id)}
      {#if visited.includes(id)}
        <div class="pane" hidden={run.current !== id}>
          <Workspace
            {lang}
            {id}
            active={active && run.current === id}
            exam
            onchecked={(p, compileError) => checked(id, p, compileError)}
          />
        </div>
      {/if}
    {/each}
  </div>
</div>

<Modal bind:open={confirmOpen} title="¿Entregar el desafío?" width="440px">
  <p>
    {#if allSolved}
      Resolviste los {challenge.exercises.length} ejercicios. Al entregar se calcula tu resultado.
    {:else}
      Llevas {run.solved.length} de {challenge.exercises.length} ejercicios resueltos y te quedan {formatClock(
        left,
      )}. Lo que no hayas resuelto cuenta como pendiente.
    {/if}
  </p>
  {#snippet footer()}
    <Button variant="ghost" onclick={() => (confirmOpen = false)}>Seguir trabajando</Button>
    <Button variant="primary" icon="flag" onclick={() => finish(false)}>Entregar</Button>
  {/snippet}
</Modal>

<style>
  .run {
    height: 100%;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }
  .bar {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 10px var(--sp-4);
    border-bottom: var(--bw) solid var(--line);
    background: var(--surface-1);
  }
  .name {
    display: grid;
    line-height: 1.15;
    flex: none;
  }
  .kind {
    font: 750 var(--text-sm) / 1 var(--font-display);
    color: var(--sun-text);
  }
  .name strong {
    font: 800 var(--text-md) / 1.2 var(--font-display);
  }
  .tabs {
    flex: 1;
    display: flex;
    gap: 6px;
    min-width: 0;
    overflow-x: auto;
  }
  .tabs button {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 12px 6px 6px;
    border-radius: var(--r-pill);
    border: var(--bw) solid var(--line);
    min-width: 0;
    max-width: 220px;
    color: var(--ink-2);
    font-weight: 600;
    font-size: var(--text-sm);
    transition:
      border-color var(--dur-1),
      background var(--dur-1);
  }
  .tabs button:hover {
    border-color: var(--line-strong);
  }
  .tabs button.on {
    border-color: var(--accent);
    background: var(--accent-soft);
    color: var(--ink);
  }
  .n {
    flex: none;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font: 800 var(--text-xs) / 1 var(--font-display);
    background: var(--surface-3);
  }
  .done .n {
    background: var(--lime);
    color: var(--lime-ink);
  }
  .t {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .compact button:not(.on) {
    flex: none;
    padding: 6px;
  }
  .compact button:not(.on) .t {
    display: none;
  }
  .clock {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 13px;
    border-radius: var(--r-pill);
    background: var(--surface-2);
    font: 800 var(--text-md) / 1 var(--font-display);
    font-variant-numeric: tabular-nums;
  }
  .clock.warn {
    color: var(--sun-ink);
    background: var(--sun);
  }
  .clock.crit {
    color: var(--pink-ink);
    background: var(--pink);
    animation: pulse 0.6s ease-in-out infinite alternate;
  }
  @keyframes pulse {
    to {
      transform: scale(1.06);
    }
  }
  .track {
    height: 3px;
    background: var(--surface-3);
  }
  .track span {
    display: block;
    height: 100%;
    background: var(--accent);
    transform-origin: left;
    transition: transform 0.5s linear;
  }
  .track span.warn {
    background: var(--sun);
  }
  .body {
    flex: 1;
    min-height: 0;
    position: relative;
  }
  .pane {
    position: absolute;
    inset: 0;
  }
  .pane[hidden] {
    display: none;
  }
  @media (max-width: 800px) {
    .bar {
      flex-wrap: wrap;
    }
    .tabs {
      order: 3;
      flex-basis: 100%;
    }
  }
</style>
