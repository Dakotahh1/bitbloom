<script lang="ts">
  // Activity calendar in the style of a contribution graph: one cell per day, colored by XP.
  import { progress } from '$lib/state/progress.svelte';
  import { settings } from '$lib/state/settings.svelte';
  import { addDays, dayKey, parseDay } from '$lib/gamification/dates';

  interface Props {
    weeks?: number;
  }
  let { weeks = 20 }: Props = $props();

  const today = dayKey();
  // Start on the Monday `weeks` weeks ago so columns are calendar weeks.
  const start = $derived.by(() => {
    const d = parseDay(today);
    const dow = (d.getDay() + 6) % 7;
    return addDays(today, -dow - (weeks - 1) * 7);
  });

  const goal = $derived(settings.learning.dailyGoal);

  function level(xp: number): number {
    if (xp <= 0) return 0;
    if (xp < goal * 0.35) return 1;
    if (xp < goal * 0.7) return 2;
    if (xp < goal) return 3;
    return 4;
  }

  const columns = $derived(
    Array.from({ length: weeks }, (_, w) =>
      Array.from({ length: 7 }, (_, d) => {
        const k = addDays(start, w * 7 + d);
        const xp = progress.activity[k]?.xp ?? 0;
        return { k, xp, lvl: level(xp), future: k > today, isToday: k === today };
      }),
    ),
  );

  // Month names above the first week of each month, skipped when too close to the previous one.
  const months = $derived.by(() => {
    let last = -3;
    return columns.map((col, i) => {
      const first = parseDay(col[0].k);
      const prev = i > 0 ? parseDay(columns[i - 1][0].k) : null;
      const starts = !prev || prev.getMonth() !== first.getMonth();
      if (!starts || i - last < 3) return '';
      last = i;
      return first.toLocaleDateString('es-CL', { month: 'short' }).replace('.', '');
    });
  });

  const activeDays = $derived(Object.values(progress.activity).filter((a) => a.xp > 0).length);

  function label(c: { k: string; xp: number }) {
    const d = parseDay(c.k).toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' });
    return `${d}: ${c.xp} XP`;
  }
</script>

<div class="heat">
  <div class="wrap">
    <div class="days" aria-hidden="true">
      <span>L</span><span></span><span>M</span><span></span><span>V</span><span></span><span></span>
    </div>
    <div class="cols">
      <div class="months" aria-hidden="true">
        {#each months as m, i (i)}<span>{m}</span>{/each}
      </div>
      <div
        class="grid"
        role="img"
        aria-label="Actividad de las últimas {weeks} semanas: {activeDays} días con práctica"
      >
        {#each columns as col, w (w)}
          <div class="col">
            {#each col as c (c.k)}
              <span
                class="cell l{c.lvl}"
                class:future={c.future}
                class:today={c.isToday}
                title={c.future ? '' : label(c)}
              ></span>
            {/each}
          </div>
        {/each}
      </div>
    </div>
  </div>
  <div class="legend">
    <span class="muted">{activeDays} {activeDays === 1 ? 'día' : 'días'} con práctica</span>
    <span class="scale">
      Menos <span class="cell l0"></span><span class="cell l1"></span><span class="cell l2"></span><span
        class="cell l3"
      ></span><span class="cell l4"></span> Meta
    </span>
  </div>
</div>

<style>
  .heat {
    display: grid;
    gap: 10px;
    overflow-x: auto;
  }
  .wrap {
    display: flex;
    gap: 6px;
  }
  .days {
    display: grid;
    grid-template-rows: 16px repeat(7, 14px);
    row-gap: 4px;
    font: 700 var(--text-2xs) / 14px var(--font-display);
    color: var(--ink-3);
  }
  .days span:first-child {
    grid-row: 2;
  }
  .cols {
    display: grid;
    gap: 4px;
  }
  .months {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: 14px;
    column-gap: 4px;
    height: 12px;
    font: 700 var(--text-2xs) / 12px var(--font-display);
    color: var(--ink-3);
    white-space: nowrap;
  }
  .grid {
    display: flex;
    gap: 4px;
  }
  .col {
    display: grid;
    grid-template-rows: repeat(7, 14px);
    gap: 4px;
  }
  .cell {
    display: inline-block;
    width: 14px;
    height: 14px;
    border-radius: 4px;
    background: var(--surface-3);
    border: 1px solid color-mix(in oklab, var(--line) 70%, transparent);
  }
  .cell.l1 {
    background: color-mix(in oklab, var(--accent) 28%, var(--surface-3));
  }
  .cell.l2 {
    background: color-mix(in oklab, var(--accent) 52%, var(--surface-3));
  }
  .cell.l3 {
    background: color-mix(in oklab, var(--accent) 76%, var(--surface-3));
  }
  .cell.l4 {
    background: var(--accent);
    box-shadow: inset 0 -2px 0 var(--accent-deep);
  }
  .cell.future {
    opacity: 0.25;
  }
  .cell.today {
    outline: 2px solid var(--ink);
    outline-offset: 1px;
  }
  .legend {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: var(--text-xs);
    gap: 10px;
    flex-wrap: wrap;
  }
  .scale {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    color: var(--ink-3);
    font-family: var(--font-display);
  }
</style>
