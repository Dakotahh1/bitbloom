<script lang="ts">
  import Icon from '$lib/components/Icon.svelte';
  import ProgressRing from '$lib/components/ProgressRing.svelte';
  import { nav, world, go } from '$lib/state/nav.svelte';
  import { progress } from '$lib/state/progress.svelte';
  import { settings } from '$lib/state/settings.svelte';
  import { languages } from '$lib/languages/registry';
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

  const title = $derived(TITLES[nav.global ?? world().section]);
  const lang = $derived(languages[nav.lang]);
  const lvl = $derived(levelInfo(progress.xp));
  const stage = $derived(stageForLevel(lvl.level));
  const streak = $derived(visibleStreak(progress.streak, dayKey()));
  const todayXp = $derived(progress.activity[dayKey()]?.xp ?? 0);
  const goal = $derived(settings.learning.dailyGoal);
  const goalDone = $derived(todayXp >= goal);
</script>

<header class="topbar">
  <div class="where">
    {#if !nav.global}
      <span class="eyebrow">{lang.name} · {lang.course}</span>
    {:else}
      <span class="eyebrow">Bitbloom</span>
    {/if}
    {#key title}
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
      <ProgressRing
        value={todayXp}
        max={goal}
        size={34}
        stroke={5}
        color={goalDone ? 'var(--success)' : 'var(--accent)'}
      >
        <Icon name={goalDone ? 'check' : 'target'} size={14} />
      </ProgressRing>
      <span class="txt"><b>{Math.min(todayXp, goal)}/{goal}</b><small>meta de hoy</small></span>
    </button>

    <button
      class="stat streak"
      class:alive={streak > 0}
      onclick={() => go('progreso')}
      title="Racha de días cumpliendo la meta"
    >
      <span class="flame"><Icon name="fire" size={22} /></span>
      <span class="txt"><b>{streak}</b><small>{streak === 1 ? 'día' : 'días'}</small></span>
    </button>

    <button class="stat level" onclick={() => go('progreso')} title="Nivel {lvl.level} · {stage.name}">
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
    border-bottom: var(--bw) solid var(--line);
    background: color-mix(in srgb, var(--bg) 82%, transparent);
    backdrop-filter: blur(10px);
  }

  .where {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .title {
    font-size: var(--text-xl);
    animation: title-in var(--dur-3) var(--ease-out);
  }

  @keyframes title-in {
    from {
      opacity: 0;
      transform: translateY(6px);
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
    gap: 8px;
    height: 44px;
    padding: 0 12px 0 6px;
    border: var(--bw) solid var(--line);
    border-radius: var(--r-pill);
    background: var(--surface-1);
    color: var(--ink);
    transition:
      border-color var(--dur-2),
      transform var(--dur-1);
  }

  .stat:hover {
    border-color: var(--line-strong);
    transform: translateY(-1px);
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
  }

  .txt small {
    font-size: var(--text-2xs);
    color: var(--ink-3);
  }

  .goal.done {
    border-color: color-mix(in srgb, var(--success) 50%, transparent);
  }

  .flame {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    color: var(--ink-3);
    filter: grayscale(1);
  }

  .streak.alive .flame {
    color: var(--tangerine);
    filter: none;
    animation: flicker 2.4s ease-in-out infinite;
  }

  @keyframes flicker {
    0%,
    100% {
      transform: scale(1) rotate(0);
    }
    40% {
      transform: scale(1.08) rotate(-4deg);
    }
    70% {
      transform: scale(0.97) rotate(3deg);
    }
  }

  .lvl-badge {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--lime);
    color: var(--lime-ink);
    font-family: var(--font-display);
    font-weight: 800;
    border: 2px solid var(--lime-deep);
  }

  .bar {
    display: block;
    width: 72px;
    height: 6px;
    margin-top: 4px;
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
  }
</style>
