<script lang="ts">
  import Icon from '$lib/components/Icon.svelte';
  import Difficulty from '$lib/components/Difficulty.svelte';
  import Ticket from '$lib/components/Ticket.svelte';
  import Segmented from '$lib/components/Segmented.svelte';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import type { CourseIndex, ExerciseMeta, LangId } from '$lib/content/types';
  import { moduleColor } from '$lib/content/labels';
  import { nav, openExercise } from '$lib/state/nav.svelte';
  import { exerciseState, progress, solvedCount } from '$lib/state/progress.svelte';
  import type { IconName } from '$lib/icons';

  interface Props {
    lang: LangId;
    course: CourseIndex;
  }
  let { lang, course }: Props = $props();

  const p = $derived(nav.worlds[lang].practice);
  let query = $state('');

  const total = $derived(Object.keys(course.exercises).filter((id) => !id.startsWith('desafio-')).length);
  const solved = $derived(
    solvedCount(
      lang,
      Object.keys(course.exercises).filter((id) => !id.startsWith('desafio-')),
    ),
  );

  function status(id: string): 'resuelto' | 'intentado' | 'nuevo' {
    return exerciseState(lang, id)?.status ?? 'nuevo';
  }

  function matches(ex: ExerciseMeta) {
    if (p.difficulty && ex.difficulty !== p.difficulty) return false;
    if (p.status === 'pendientes' && status(ex.id) === 'resuelto') return false;
    if (p.status === 'resueltos' && status(ex.id) !== 'resuelto') return false;
    const q = query.trim().toLowerCase();
    if (q && !`${ex.title} ${ex.summary} ${ex.tags.join(' ')}`.toLowerCase().includes(q)) return false;
    return true;
  }

  const groups = $derived(
    course.modules
      .map((m, index) => ({
        module: m,
        index,
        topics: m.topics
          .filter((t) => !p.topic || t.id === p.topic)
          .map((t) => ({
            topic: t,
            items: t.exercises.map((id) => course.exercises[id]).filter((e) => e && matches(e)),
          }))
          .filter((t) => t.items.length > 0),
      }))
      .filter((g) => g.topics.length > 0),
  );

  const resume = $derived.by(() => {
    const last = progress.langs[lang].lastExercise;
    if (!last || !course.exercises[last] || status(last) === 'resuelto') return null;
    return course.exercises[last];
  });

  const ICON: Record<string, IconName> = {
    resuelto: 'check',
    intentado: 'circle',
    nuevo: 'dot-outline',
  };
</script>

<div class="browser">
  <header class="head">
    <div>
      <h1>Ejercicios</h1>
      <p class="muted">Cada ejercicio se corrige solo, con pruebas. Si fallas, ves exactamente en qué.</p>
    </div>
    <div class="overall">
      <span><strong>{solved}</strong> de {total} resueltos</span>
      <ProgressBar value={solved} max={Math.max(1, total)} />
    </div>
  </header>

  {#if resume}
    <Ticket
      icon="code"
      kind="Continuar donde quedaste"
      title={resume.title}
      onclick={() => openExercise(resume.id, lang)}
    >
      <Difficulty level={resume.difficulty} />
      <span>{resume.minutes} min</span>
    </Ticket>
  {/if}

  <div class="filters">
    <label class="search">
      <Icon name="magnifying-glass" size={16} />
      <input bind:value={query} placeholder="Buscar por nombre o tema" aria-label="Buscar ejercicios" />
    </label>
    <Segmented
      size="sm"
      label="Dificultad"
      value={p.difficulty ?? ''}
      onchange={(v) => (p.difficulty = v || null)}
      options={[
        { value: '', label: 'Todas' },
        { value: 'facil', label: 'Fácil' },
        { value: 'media', label: 'Media' },
        { value: 'dificil', label: 'Difícil' },
      ]}
    />
    <Segmented
      size="sm"
      label="Estado"
      value={p.status ?? ''}
      onchange={(v) => (p.status = v || null)}
      options={[
        { value: '', label: 'Todos' },
        { value: 'pendientes', label: 'Pendientes' },
        { value: 'resueltos', label: 'Resueltos' },
      ]}
    />
    <select
      class="topic"
      value={p.topic ?? ''}
      onchange={(e) => (p.topic = e.currentTarget.value || null)}
      aria-label="Tema"
    >
      <option value="">Todos los temas</option>
      {#each course.modules as m (m.id)}
        <optgroup label={m.title}>
          {#each m.topics as t (t.id)}<option value={t.id}>{t.title}</option>{/each}
        </optgroup>
      {/each}
    </select>
  </div>

  {#if groups.length === 0}
    <p class="empty">No hay ejercicios con esos filtros.</p>
  {/if}

  {#each groups as g (g.module.id)}
    <section class="module {moduleColor(g.index)}">
      <h2>{g.module.title}</h2>
      {#each g.topics as t (t.topic.id)}
        <div class="topic-block">
          <h3>
            <span class="petal"><Icon name={t.topic.icon as IconName} size={16} /></span>
            {t.topic.title}
            <span class="count">{solvedCount(lang, t.topic.exercises)} de {t.topic.exercises.length}</span>
          </h3>
          <div class="grid">
            {#each t.items as ex (ex.id)}
              {@const st = status(ex.id)}
              <button class="card {st}" onclick={() => openExercise(ex.id, lang)} data-pip-perch>
                <span
                  class="st"
                  title={st === 'resuelto' ? 'Resuelto' : st === 'intentado' ? 'Intentado' : 'Nuevo'}
                >
                  <Icon name={ICON[st]} size={st === 'resuelto' ? 14 : 18} />
                </span>
                <span class="title">{ex.title}</span>
                <span class="sum">{ex.summary}</span>
                <span class="meta">
                  <Difficulty level={ex.difficulty} />
                  <span class="mins"><Icon name="timer" size={14} /> {ex.minutes} min</span>
                  <span class="xp">{ex.xp} XP</span>
                </span>
              </button>
            {/each}
          </div>
        </div>
      {/each}
    </section>
  {/each}
</div>

<style>
  .browser {
    max-width: 1180px;
    margin: 0 auto;
    padding: var(--sp-6) var(--sp-6) var(--sp-12);
    display: grid;
    gap: var(--sp-5);
  }
  .head {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: var(--sp-6);
    flex-wrap: wrap;
  }
  h1 {
    font-size: var(--text-4xl);
    font-weight: 900;
    letter-spacing: -0.025em;
    margin-bottom: 6px;
  }
  .overall {
    min-width: 240px;
    display: grid;
    gap: 6px;
  }
  .overall strong {
    font-family: var(--font-display);
    font-size: var(--text-xl);
  }
  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
  }
  .search {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    border: var(--bw) solid var(--line);
    border-radius: var(--r-pill);
    background: var(--surface-2);
    color: var(--ink-3);
    flex: 1;
    min-width: 220px;
  }
  .search:focus-within {
    border-color: var(--accent-text);
  }
  .search input {
    border: 0;
    background: transparent;
    color: var(--ink);
    outline: none;
    font: inherit;
    flex: 1;
  }
  .topic {
    padding: 8px 12px;
    border-radius: var(--r-pill);
    border: var(--bw) solid var(--line);
    background: var(--surface-2);
    color: var(--ink);
    font: inherit;
    font-size: var(--text-sm);
  }
  .module h2 {
    font-size: var(--text-2xl);
    font-weight: 850;
    margin: var(--sp-4) 0 var(--sp-2);
  }
  .topic-block {
    margin-top: var(--sp-4);
  }
  .topic-block h3 {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: var(--text-lg);
    font-weight: 800;
    margin-bottom: 12px;
  }
  .topic-block h3 .petal {
    width: 34px;
    height: 34px;
  }
  .count {
    font: 750 var(--text-xs) / 1 var(--font-display);
    color: var(--petal-text);
    background: var(--petal-soft);
    padding: 5px 9px;
    border-radius: var(--r-pill);
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 12px;
  }
  .card {
    position: relative;
    display: grid;
    gap: 6px;
    text-align: left;
    padding: 14px 16px 12px;
    border-radius: 18px;
    background: var(--surface-1);
    box-shadow:
      inset 0 0 0 var(--bw) var(--line),
      0 var(--base-sm) 0 var(--line);
    transition:
      transform var(--dur-1) var(--ease-out),
      box-shadow var(--dur-1);
  }
  .card:hover {
    transform: translateY(-2px);
    box-shadow:
      inset 0 0 0 var(--bw) var(--petal-line),
      0 calc(var(--base-sm) + 2px) 0 var(--petal-line);
  }
  .card:active {
    transform: translateY(var(--base-sm));
    box-shadow: inset 0 0 0 var(--bw) var(--petal-line);
  }
  .card.resuelto {
    background: color-mix(in oklab, var(--lime-soft) 70%, var(--surface-1));
  }
  .card .st {
    position: absolute;
    top: 12px;
    right: 12px;
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    color: var(--ink-3);
  }
  .card.resuelto .st {
    background: var(--lime);
    color: var(--lime-ink);
    box-shadow: inset 0 -2px 0 var(--lime-deep);
  }
  .card.intentado .st {
    color: var(--sun-text);
  }
  .title {
    font-family: var(--font-display);
    font-weight: 800;
    font-size: var(--text-md);
    padding-right: 26px;
  }
  .sum {
    font-size: var(--text-sm);
    color: var(--ink-2);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .meta {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 4px;
  }
  .mins {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: var(--text-xs);
    color: var(--ink-3);
  }
  .xp {
    margin-left: auto;
    font: 800 var(--text-xs) / 1 var(--font-display);
    color: var(--lime-text);
  }
  .empty {
    color: var(--ink-2);
    padding: 30px 0;
  }
  @media (max-width: 760px) {
    .browser {
      padding: var(--sp-4) var(--sp-3) var(--sp-12);
    }
    h1 {
      font-size: var(--text-3xl);
    }
  }
</style>
