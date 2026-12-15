<script lang="ts">
  // Course overview: modules as a path, topics as cards with reading and practice progress.
  import Icon from '$lib/components/Icon.svelte';
  import Ticket from '$lib/components/Ticket.svelte';
  import type { CourseIndex, LangId, TopicMeta } from '$lib/content/types';
  import { moduleColor } from '$lib/content/labels';
  import { openLesson } from '$lib/state/nav.svelte';
  import { progress, solvedCount } from '$lib/state/progress.svelte';
  import type { IconName } from '$lib/icons';

  interface Props {
    lang: LangId;
    course: CourseIndex;
  }
  let { lang, course }: Props = $props();

  const read = $derived(progress.langs[lang].lessons);

  function topicStats(t: TopicMeta) {
    const lessonsRead = t.lessons.filter((l) => read[l.id]).length;
    const solved = solvedCount(lang, t.exercises);
    const total = t.lessons.length + t.exercises.length;
    const done = lessonsRead + solved;
    const state: 'nuevo' | 'curso' | 'completo' = done === 0 ? 'nuevo' : done >= total ? 'completo' : 'curso';
    return { lessonsRead, solved, total, done, state };
  }

  function openTopic(t: TopicMeta) {
    const next = t.lessons.find((l) => !read[l.id]) ?? t.lessons[0];
    openLesson(t.id, next?.id ?? null, lang);
  }

  const resume = $derived.by(() => {
    const last = progress.langs[lang].lastLesson;
    if (!last) return null;
    const topic = course.modules.flatMap((m) => m.topics).find((t) => t.id === last.topicId);
    if (!topic) return null;
    const lesson = topic.lessons.find((l) => l.id === last.lessonId) ?? topic.lessons[0];
    return { topic, lesson };
  });

  const totals = $derived.by(() => {
    const topics = course.modules.flatMap((m) => m.topics);
    const lessons = topics.reduce((n, t) => n + t.lessons.length, 0);
    const lessonsRead = topics.reduce((n, t) => n + t.lessons.filter((l) => read[l.id]).length, 0);
    return { lessons, lessonsRead, topics: topics.length };
  });

  const STATE_LABEL = { curso: 'En curso', completo: 'Completado' } as const;
</script>

<div class="map">
  <header class="head">
    <h1>{course.course}</h1>
    <p class="muted">
      {totals.topics}
      {totals.topics === 1 ? 'tema' : 'temas'}, en orden.
      {totals.lessonsRead > 0
        ? `Llevas ${totals.lessonsRead} de ${totals.lessons} lecciones.`
        : 'Cada lección trae ejemplos que puedes editar y ejecutar.'}
    </p>
  </header>

  {#if resume}
    <Ticket
      icon="book-open-text"
      kind="Seguir leyendo"
      title={resume.lesson?.title ?? resume.topic.title}
      onclick={() => openLesson(resume.topic.id, resume.lesson?.id ?? null, lang)}
    >
      <span>{resume.topic.title}</span>
    </Ticket>
  {/if}

  <ol class="modules">
    {#each course.modules as m, mi (m.id)}
      {@const mt = m.topics.reduce((a, t) => a + topicStats(t).done, 0)}
      {@const mtotal = m.topics.reduce((a, t) => a + topicStats(t).total, 0)}
      <li class="module {moduleColor(mi)}">
        <div class="module-head">
          <span class="petal num">{mi + 1}</span>
          <h2 title={m.summary}>{m.title}</h2>
          <span class="mprog">{mt} de {mtotal}</span>
        </div>
        <div class="topics">
          {#each m.topics as t (t.id)}
            {@const s = topicStats(t)}
            <button class="topic {s.state}" onclick={() => openTopic(t)} data-pip-perch>
              <span class="petal ticon"><Icon name={t.icon as IconName} size={22} /></span>
              <span class="tbody">
                <span class="trow">
                  <span class="ttitle">{t.title}</span>
                  {#if s.state !== 'nuevo'}
                    <span class="badge {s.state}">
                      {#if s.state === 'completo'}<Icon name="check" size={12} />{/if}
                      {STATE_LABEL[s.state]}
                    </span>
                  {/if}
                </span>
                <span class="tsum">{t.summary}</span>
                <span class="tmeta">
                  {t.lessons.length}
                  {t.lessons.length === 1 ? 'lección' : 'lecciones'} y {t.exercises.length}
                  {t.exercises.length === 1 ? 'ejercicio' : 'ejercicios'}
                </span>
                {#if s.state === 'curso'}
                  <span class="bar">
                    <span style="width: {s.total ? (s.done / s.total) * 100 : 0}%"></span>
                  </span>
                {/if}
              </span>
            </button>
          {/each}
        </div>
      </li>
    {/each}
  </ol>
</div>

<style>
  .map {
    max-width: 1100px;
    margin: 0 auto;
    padding: var(--sp-6) var(--sp-6) var(--sp-16);
    display: grid;
    gap: var(--sp-6);
  }
  .head {
    display: grid;
    gap: 6px;
  }
  h1 {
    font-size: var(--text-4xl);
    font-weight: 800;
    letter-spacing: -0.02em;
  }

  .modules {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: var(--sp-8);
  }
  .module-head {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 14px;
  }
  .num {
    width: 44px;
    height: 44px;
    font: 800 var(--text-lg) / 1 var(--font-display);
  }
  h2 {
    flex: 1;
    font-size: var(--text-2xl);
    font-weight: 800;
  }
  .mprog {
    font: 800 var(--text-sm) / 1 var(--font-display);
    color: var(--petal-text);
    background: var(--petal-soft);
    padding: 6px 11px;
    border-radius: var(--r-pill);
    white-space: nowrap;
  }

  .topics {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 14px;
  }
  .topic {
    display: flex;
    gap: 14px;
    text-align: left;
    padding: 16px;
    border-radius: 20px;
    background: var(--surface-1);
    box-shadow:
      inset 0 0 0 var(--bw) var(--line),
      0 var(--base-sm) 0 var(--line);
    transition:
      transform var(--dur-1) var(--ease-out),
      box-shadow var(--dur-1),
      background-color var(--dur-2);
  }
  .topic:hover {
    transform: translateY(-2px);
    box-shadow:
      inset 0 0 0 var(--bw) var(--petal-line),
      0 calc(var(--base-sm) + 2px) 0 var(--petal-line);
  }
  .topic:active {
    transform: translateY(var(--base-sm));
    box-shadow: inset 0 0 0 var(--bw) var(--petal-line);
  }
  .topic.completo {
    background: var(--petal-soft);
    box-shadow:
      inset 0 0 0 var(--bw) var(--petal-line),
      0 var(--base-sm) 0 var(--petal-line);
  }
  .ticon {
    width: 48px;
    height: 48px;
  }
  .topic:hover .ticon::before {
    transform: rotate(45deg) scale(1.07);
  }
  .tbody {
    flex: 1;
    display: grid;
    gap: 6px;
    min-width: 0;
    /* Cards in a row share one height; the rows must not stretch or a clamped summary shows its next line. */
    align-content: start;
  }
  .trow {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    align-items: center;
  }
  .ttitle {
    font-family: var(--font-display);
    font-weight: 800;
    font-size: var(--text-lg);
  }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font: 750 var(--text-xs) / 1 var(--font-display);
    padding: 5px 9px;
    border-radius: var(--r-pill);
    background: var(--surface-2);
    color: var(--ink-3);
    white-space: nowrap;
  }
  .badge.curso {
    background: var(--sun-soft);
    color: var(--sun-text);
  }
  .badge.completo {
    background: var(--lime);
    color: var(--lime-ink);
  }
  .tsum {
    font-size: var(--text-sm);
    color: var(--ink-2);
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;
  }
  .tmeta {
    font-size: var(--text-xs);
    font-weight: 600;
    color: var(--ink-3);
  }
  .bar {
    height: 7px;
    border-radius: 7px;
    background: var(--surface-3);
    overflow: hidden;
    margin-top: 2px;
  }
  .bar span {
    display: block;
    height: 100%;
    background: var(--petal);
    border-radius: inherit;
    transition: width var(--dur-3) var(--ease-out);
  }
  @media (max-width: 760px) {
    .map {
      padding: var(--sp-4) var(--sp-3) var(--sp-16);
    }
    .module-head {
      flex-wrap: wrap;
    }
    h1 {
      font-size: var(--text-3xl);
    }
    .topics {
      grid-template-columns: 1fr;
    }
  }
</style>
