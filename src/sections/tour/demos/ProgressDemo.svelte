<script lang="ts">
  // Progreso: mark today and watch the streak grow; the agenda reminds you of tests.
  import Icon from '$lib/components/Icon.svelte';

  interface Props {
    ondone: () => void;
  }
  let { ondone }: Props = $props();

  // The last seven days, today last. The two days before today are done, so the streak is 2.
  const DONE_BEFORE = [true, false, true, true, false, true, true];
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return {
      label: d.toLocaleDateString('es-CL', { weekday: 'short' }).replace('.', ''),
      day: d.getDate(),
      today: i === 6,
    };
  });
  const inThree = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return { day: d.getDate(), month: d.toLocaleDateString('es-CL', { month: 'short' }).replace('.', '') };
  })();

  let todayDone = $state(false);
  const streak = $derived(todayDone ? 3 : 2);

  function markToday() {
    if (todayDone) return;
    todayDone = true;
    ondone();
  }
</script>

<div class="demo">
  <div class="week">
    <div class="head">
      <span class="flame" class:up={todayDone}><Icon name="fire" size={18} /></span>
      <p role="status">
        <strong>{streak} días</strong> de racha.
        {todayDone ? 'Cumpliste hoy: la racha sube.' : 'Si cumples la meta hoy, sube a 3.'}
      </p>
    </div>
    <div class="days">
      {#each days as d, i (i)}
        {#if d.today}
          <button
            class="day today"
            class:on={todayDone}
            aria-pressed={todayDone}
            aria-label="Hoy, {d.day}: {todayDone ? 'meta cumplida' : 'marcar meta cumplida'}"
            onclick={markToday}
          >
            <span class="cell">
              {#if todayDone}<Icon name="check" size={14} />{/if}
            </span>
            <span class="dl">hoy</span>
          </button>
        {:else}
          <div class="day" class:on={DONE_BEFORE[i]}>
            <span class="cell"></span>
            <span class="dl">{d.label}</span>
          </div>
        {/if}
      {/each}
    </div>
  </div>

  <div class="agenda">
    <span class="date"><b>{inThree.day}</b><small>{inThree.month}</small></span>
    <span class="et">
      <strong>Control de práctica</strong>
      <span class="muted">Anota tus pruebas en la agenda y Bitbloom te avisa cuando se acercan.</span>
    </span>
    <span class="when">En 3 días</span>
  </div>
</div>

<style>
  .demo {
    display: grid;
    gap: 12px;
  }
  .week {
    display: grid;
    gap: 14px;
    padding: 16px;
    border-radius: 20px;
    background: var(--lime-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--lime-line);
  }
  .head {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: var(--text-sm);
  }
  .flame {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    flex: none;
    border-radius: 50%;
    color: var(--tangerine-ink);
    background: var(--tangerine);
    box-shadow: inset 0 -3px 0 var(--tangerine-deep);
  }
  .flame.up {
    animation: pop 520ms var(--ease-spring);
  }
  @keyframes pop {
    40% {
      transform: scale(1.25) rotate(-8deg);
    }
  }
  .days {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 6px;
  }
  .day {
    display: grid;
    justify-items: center;
    gap: 4px;
  }
  .cell {
    display: grid;
    place-items: center;
    width: 100%;
    max-width: 44px;
    aspect-ratio: 1;
    border-radius: 10px;
    background: var(--surface-1);
    box-shadow: inset 0 0 0 var(--bw) var(--line);
    color: var(--lime-ink);
  }
  .day.on .cell {
    background: var(--lime);
    box-shadow: inset 0 -3px 0 var(--lime-deep);
  }
  .day.today .cell {
    box-shadow:
      inset 0 0 0 var(--bw) var(--lime-deep),
      0 0 0 3px color-mix(in oklab, var(--lime) 40%, transparent);
  }
  .day.today.on .cell {
    box-shadow: inset 0 -3px 0 var(--lime-deep);
  }
  .day.today {
    border-radius: 12px;
  }
  .dl {
    font-size: var(--text-2xs);
    font-weight: 650;
    color: var(--ink-3);
  }
  .today .dl {
    color: var(--lime-text);
    font-weight: 800;
  }
  .agenda {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    border-radius: 18px;
    background: var(--surface-2);
  }
  .date {
    width: 46px;
    flex: none;
    display: grid;
    justify-items: center;
    padding: 6px 0 5px;
    border-radius: 12px;
    background: var(--sun);
    color: var(--sun-ink);
    box-shadow: inset 0 -3px 0 var(--sun-deep);
    line-height: 1;
  }
  .date b {
    font: 800 var(--text-lg) / 1 var(--font-display);
  }
  .date small {
    font-size: var(--text-2xs);
    font-weight: 700;
  }
  .et {
    flex: 1;
    display: grid;
    gap: 2px;
    min-width: 0;
  }
  .et .muted {
    font-size: var(--text-xs);
  }
  .when {
    font: 750 var(--text-xs) / 1 var(--font-display);
    color: var(--sun-text);
    white-space: nowrap;
  }
  @media (prefers-reduced-motion: reduce) {
    :global(:root:not([data-motion='full'])) .flame.up {
      animation: none;
    }
  }
  :global(:root[data-motion='reduced']) .flame.up {
    animation: none;
  }
</style>
