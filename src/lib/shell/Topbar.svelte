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
      title="Meta diaria: {todayXp} de {goal} XP"
    >
      <Bloom value={todayXp} max={goal} size={38} label="Meta de hoy">
        {#if goalDone}<Icon name="check" size={12} />{/if}
      </Bloom>
      <span class="txt"><b>{Math.min(todayXp, goal)} de {goal}</b><small>XP de hoy</small></span>
    </button>

    <button
      class="stat streak"
      class:alive={streak > 0}
      onclick={() => go('progreso')}
      title="Racha de días cumpliendo la meta"
    >
      <span class="flame"><Icon name="fire" size={20} /></span>
      <span class="txt"><b>{streak}</b><small>{streak === 1 ? 'día' : 'días'}</small></span>
    </button>

    <button class="stat level" onclick={() => go('progreso')} title="Nivel {lvl.level}, etapa {stage.name}">
      <span class="lvl-badge">{lvl.level}</span>
      <span class="txt">
        <b>{stage.name}</b>
        <span class="bar"><span style:width="{Math.round(lvl.progress * 100)}%"></span></span>
      </span>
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
    gap: 8px;
  }

  .stat {
    display: flex;
    align-items: center;
    gap: 9px;
    height: 46px;
    padding: 0 14px 0 5px;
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

  .txt {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    line-height: 1.05;
  }

  .txt b {
    font-family: var(--font-display);
    font-size: var(--text-md);
    font-weight: 800;
  }

  .txt small {
    font-size: var(--text-2xs);
    color: var(--ink-3);
  }

  .goal :global(.inner) {
    color: var(--ink);
  }

  .flame {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    color: var(--ink-3);
    background: var(--surface-3);
  }

  .streak.alive .flame {
    color: var(--tangerine-ink);
    background: var(--tangerine);
    box-shadow: inset 0 -3px 0 var(--tangerine-deep);
  }

  .streak.alive .flame :global(svg) {
    animation: flicker 2.4s ease-in-out infinite;
  }

  @keyframes flicker {
    0%,
    100% {
      transform: scale(1) rotate(0);
    }
    40% {
      transform: scale(1.1) rotate(-5deg);
    }
    70% {
      transform: scale(0.96) rotate(4deg);
    }
  }

  .lvl-badge {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: var(--lime);
    color: var(--lime-ink);
    font-family: var(--font-display);
    font-weight: 900;
    box-shadow: inset 0 -3px 0 var(--lime-deep);
  }

  .bar {
    display: block;
    width: 74px;
    height: 6px;
    margin-top: 5px;
    border-radius: 6px;
    background: var(--surface-3);
    overflow: hidden;
  }

  .bar span {
    display: block;
    height: 100%;
    background: var(--lime);
    border-radius: inherit;
    transition: width var(--dur-4) var(--ease-spring);
  }

  :global([data-theme='dia']) .bar span {
    background: var(--lime-deep);
  }

  @media (max-width: 980px) {
    .txt small,
    .goal .txt {
      display: none;
    }
  }

  @media (max-width: 760px) {
    .topbar {
      padding: 0 var(--sp-4);
    }
    .level .txt {
      display: none;
    }
    .title {
      font-size: var(--text-xl);
    }
  }
</style>
