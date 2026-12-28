<script lang="ts">
  import Icon from '$lib/components/Icon.svelte';
  import Bloom from '$lib/components/Bloom.svelte';
  import type { IconName } from '$lib/icons';
  import { nav, world, go } from '$lib/state/nav.svelte';
  import { progress } from '$lib/state/progress.svelte';
  import { settings } from '$lib/state/settings.svelte';
  import { levelInfo, stageForLevel } from '$lib/gamification/levels';
  import { visibleStreak } from '$lib/gamification/streak';
  import { dayKey } from '$lib/gamification/dates';

  const TITLES: Record<string, string> = {
    inicio: 'Inicio',
    aprender: 'Aprender',
    practicar: 'Practicar',
    desafios: 'Desafíos',
    juegos: 'Juegos',
    progreso: 'Progreso',
    ajustes: 'Ajustes',
    acerca: 'Acerca de Bitbloom',
  };

  const ICONS: Record<string, IconName> = {
    inicio: 'house',
    aprender: 'book-open-text',
    practicar: 'code',
    desafios: 'timer',
    juegos: 'game-controller',
    progreso: 'chart-line-up',
    ajustes: 'sliders',
    acerca: 'info',
  };

  const key = $derived(nav.global ?? world().section);
  const title = $derived(TITLES[key]);
  const icon = $derived(ICONS[key]);
  const lvl = $derived(levelInfo(progress.xp));
  const stage = $derived(stageForLevel(lvl.level));
  const streak = $derived(visibleStreak(progress.streak, dayKey()));
  const todayXp = $derived(progress.activity[dayKey()]?.xp ?? 0);
  const goal = $derived(settings.learning.dailyGoal);
  const goalDone = $derived(todayXp >= goal);
</script>

<header class="topbar">
  <div class="where">
    {#key title}
      <span class="petal c-accent sec-icon"><Icon name={icon} size={18} /></span>
      <h1 class="title">{title}</h1>
    {/key}
  </div>

  <div class="stats">
    <button
      class="stat goal"
      class:done={goalDone}
      onclick={() => go('progreso')}
      title="Meta de hoy: {todayXp} de {goal} XP"
      aria-label="Meta de hoy: {Math.min(todayXp, goal)} de {goal} XP. Ver progreso"
    >
      <Bloom value={todayXp} max={goal} size={30} label="Meta de hoy">
        {#if goalDone}<Icon name="check" size={11} />{/if}
      </Bloom>
      <b class="num">{Math.min(todayXp, goal)}<small>/{goal}</small></b>
    </button>

    <button
      class="stat streak"
      class:alive={streak > 0}
      onclick={() => go('progreso')}
      title="Racha: {streak} {streak === 1 ? 'día' : 'días'} cumpliendo la meta"
      aria-label="Racha de {streak} {streak === 1 ? 'día' : 'días'}. Ver progreso"
    >
      <span class="flame"><Icon name="fire" size={17} /></span>
      <b class="num">{streak}</b>
    </button>

    <button
      class="stat level"
      onclick={() => go('progreso')}
      title="Nivel {lvl.level}, {stage.name}: {Math.round(lvl.progress * 100)}% para el siguiente"
      aria-label="Nivel {lvl.level}, etapa {stage.name}. Ver progreso"
      style:--p={lvl.progress}
    >
      <span class="lvl-badge">{lvl.level}</span>
    </button>
  </div>
</header>

<style>
  .topbar {
    position: relative;
    z-index: var(--z-topbar);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--sp-4);
    height: var(--topbar-h);
    padding: 0 var(--sp-6);
  }

  .where {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  .sec-icon {
    width: 36px;
    height: 36px;
    animation: petal-in var(--dur-4) var(--ease-spring);
  }

  .title {
    font-size: var(--text-2xl);
    font-weight: 850;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    animation: title-in var(--dur-3) var(--ease-out);
  }

  @keyframes petal-in {
    from {
      transform: scale(0.4) rotate(-50deg);
      opacity: 0;
    }
  }

  @keyframes title-in {
    from {
      opacity: 0;
      transform: translateX(-6px);
    }
  }

  .stats {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .stat {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 40px;
    padding: 0 12px 0 5px;
    border-radius: var(--r-pill);
    background: var(--surface-1);
    color: var(--ink);
    box-shadow:
      inset 0 0 0 var(--bw) var(--line),
      0 var(--base-sm) 0 var(--shadow-hard);
    transition:
      transform var(--dur-1) var(--ease-out),
      box-shadow var(--dur-1);
  }

  .stat:hover {
    transform: translateY(-1px);
    box-shadow:
      inset 0 0 0 var(--bw) var(--line-strong),
      0 calc(var(--base-sm) + 1px) 0 var(--shadow-hard);
  }

  .stat:active {
    transform: translateY(var(--base-sm));
    box-shadow: inset 0 0 0 var(--bw) var(--line-strong);
  }

  .num {
    font: 800 var(--text-md) / 1 var(--font-display);
    font-variant-numeric: tabular-nums;
  }

  .num small {
    font-size: var(--text-xs);
    font-weight: 700;
    color: var(--ink-3);
  }

  .goal :global(.inner) {
    color: var(--ink);
  }

  .flame {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    color: var(--ink-3);
    background: var(--surface-3);
  }

  .streak.alive .flame {
    color: var(--tangerine-ink);
    background: var(--tangerine);
    box-shadow: inset 0 -3px 0 var(--tangerine-deep);
  }

  /* The level number inside a ring that fills up with the XP to the next level. */
  .level {
    padding: 0 5px;
  }

  .lvl-badge {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background:
      radial-gradient(closest-side, var(--lime) 74%, transparent 76%),
      conic-gradient(var(--lime-deep) calc(var(--p) * 1turn), var(--surface-3) 0);
    color: var(--lime-ink);
    font: 800 var(--text-sm) / 1 var(--font-display);
  }

  @media (max-width: 760px) {
    .topbar {
      padding: 0 var(--sp-4);
    }
    .title {
      font-size: var(--text-xl);
    }
    .num small {
      display: none;
    }
  }

  /* The narrowest phones: the name of the section still fits whole. */
  @media (max-width: 380px) {
    .topbar {
      gap: var(--sp-2);
      padding: 0 var(--sp-3);
    }
    .where {
      gap: 8px;
    }
    .stat {
      gap: 5px;
      padding-right: 9px;
    }
    .level {
      padding: 0 5px;
    }
  }
  @media (max-width: 340px) {
    .sec-icon {
      display: none;
    }
  }
</style>
