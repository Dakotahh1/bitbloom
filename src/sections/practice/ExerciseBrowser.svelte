<script lang="ts">
  import Icon from '$lib/components/Icon.svelte';
  import Chip from '$lib/components/Chip.svelte';
  import Segmented from '$lib/components/Segmented.svelte';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import type { CourseIndex, ExerciseMeta, LangId } from '$lib/content/types';
  import { DIFFICULTY } from '$lib/content/labels';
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
      .map((m) => ({
        module: m,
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
    resuelto: 'check-circle',
    intentado: 'circle',
    nuevo: 'dot-outline',
  };
</script>

<div class="browser">
  <header class="head">
    <div>
      <p class="eyebrow">Práctica guiada</p>
      <h1>Ejercicios</h1>
      <p class="muted">Cada ejercicio se corrige solo, con pruebas. Si fallas, ves exactamente en qué.</p>
    </div>
    <div class="overall">
      <span><strong>{solved}</strong> de {total} resueltos</span>
      <ProgressBar value={solved} max={Math.max(1, total)} />
    </div>
  </header>

  {#if resume}
    <button class="resume" onclick={() => openExercise(resume.id, lang)}>
      <Icon name="play-circle" size={26} />
      <span>
        <span class="eyebrow">Continuar donde quedaste</span>
        <strong>{resume.title}</strong>
      </span>
      <Icon name="arrow-right" size={20} />
    </button>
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
    <section class="module">
      <h2>{g.module.title}</h2>
      {#each g.topics as t (t.topic.id)}
        <div class="topic-block">
          <h3>
            <Icon name={t.topic.icon as IconName} size={18} />
            {t.topic.title}
            <span class="muted small">{solvedCount(lang, t.topic.exercises)}/{t.topic.exercises.length}</span>
          </h3>
          <div class="grid">
            {#each t.items as ex (ex.id)}
              {@const st = status(ex.id)}
              <button
                class="card {st}"
                onclick={() => openExercise(ex.id, lang)}
                style="--d: {DIFFICULTY[ex.difficulty].color}"
              >
                <span class="st"><Icon name={ICON[st]} size={18} /></span>
                <span class="title">{ex.title}</span>
                <span class="sum">{ex.summary}</span>
                <span class="meta">
                  <Chip size="sm" tone={DIFFICULTY[ex.difficulty].tone}>
                    {DIFFICULTY[ex.difficulty].label}
                  </Chip>
                  <span class="muted small"><Icon name="timer" size={13} /> {ex.minutes} min</span>
                  <span class="xp">+{ex.xp} XP</span>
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
  .resume {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 18px;
    border-radius: var(--r-lg);
    border: var(--bw) solid var(--line-strong);
    background: var(--accent-soft);
    text-align: left;
    box-shadow: 0 4px 0 var(--shadow-hard);
    transition: transform var(--dur-1) var(--ease-out);
  }
  .resume:hover {
    transform: translateY(-2px);
  }
  .resume > span {
    flex: 1;
    display: grid;
  }
  .resume strong {
    font-family: var(--font-display);
    font-size: var(--text-lg);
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
    border-color: var(--accent);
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
    margin: var(--sp-4) 0 var(--sp-2);
  }
  .topic-block {
    margin-top: var(--sp-4);
  }
  .topic-block h3 {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: var(--text-md);
    margin-bottom: 10px;
  }
  .small {
    font-size: var(--text-xs);
    font-family: var(--font-mono);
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
    border-radius: var(--r-md);
    border: var(--bw) solid var(--line);
    background: var(--surface-1);
    transition:
      transform var(--dur-1) var(--ease-out),
      border-color var(--dur-1),
      box-shadow var(--dur-1);
    box-shadow: 0 3px 0 var(--shadow-hard);
    overflow: hidden;
  }
  .card::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 5px;
    background: var(--d);
  }
  .card:hover {
    transform: translateY(-3px);
    border-color: var(--line-strong);
    box-shadow: 0 6px 0 var(--shadow-hard);
  }
  .card .st {
    position: absolute;
    top: 12px;
    right: 12px;
    color: var(--ink-3);
  }
  .card.resuelto .st {
    color: var(--success);
  }
  .card.intentado .st {
    color: var(--sun);
  }
  .title {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: var(--text-md);
    padding-right: 24px;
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
    gap: 10px;
    margin-top: 4px;
  }
  .meta .small {
    display: inline-flex;
    align-items: center;
    gap: 3px;
  }
  .xp {
    margin-left: auto;
    font: 700 var(--text-2xs) / 1 var(--font-mono);
    color: var(--sun);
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
