<script lang="ts">
  // Course overview: modules as a path, topics as cards with reading and practice progress.
  import Icon from '$lib/components/Icon.svelte';
  import ProgressRing from '$lib/components/ProgressRing.svelte';
  import type { CourseIndex, LangId, TopicMeta } from '$lib/content/types';
  import { languages } from '$lib/languages/registry';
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

  const STATE_LABEL = { nuevo: 'Nuevo', curso: 'En curso', completo: 'Completado' } as const;
</script>

<div class="map">
  <header class="head">
    <div>
      <p class="eyebrow">{languages[lang].name} · {course.course}</p>
      <h1>Aprender</h1>
      <p class="muted">
        {totals.topics} temas en orden. Cada lección trae ejemplos que puedes editar y ejecutar sin salir de la
        página.
      </p>
    </div>
    <div class="overall">
      <ProgressRing value={totals.lessonsRead} max={Math.max(1, totals.lessons)} size={74} stroke={9}>
        <strong>{totals.lessonsRead}</strong>
      </ProgressRing>
      <span class="muted">de {totals.lessons} lecciones leídas</span>
    </div>
  </header>

  {#if resume}
    <button class="resume" onclick={() => openLesson(resume.topic.id, resume.lesson?.id ?? null, lang)}>
      <Icon name="book-open-text" size={26} />
      <span>
        <span class="eyebrow">Seguir leyendo</span>
        <strong>{resume.lesson?.title ?? resume.topic.title}</strong>
        <span class="muted">{resume.topic.title}</span>
      </span>
      <Icon name="arrow-right" size={20} />
    </button>
  {/if}

  <ol class="modules">
    {#each course.modules as m, mi (m.id)}
      {@const mt = m.topics.reduce((a, t) => a + topicStats(t).done, 0)}
      {@const mtotal = m.topics.reduce((a, t) => a + topicStats(t).total, 0)}
      <li class="module">
        <div class="module-head">
          <span class="num">{String(mi + 1).padStart(2, '0')}</span>
          <div>
            <h2>{m.title}</h2>
            {#if m.summary}<p class="muted">{m.summary}</p>{/if}
          </div>
          <span class="mprog">{mt}/{mtotal}</span>
        </div>
        <div class="topics">
          {#each m.topics as t, ti (t.id)}
            {@const s = topicStats(t)}
            <button class="topic {s.state}" onclick={() => openTopic(t)} style="--i: {ti}">
              <span class="ticon"><Icon name={t.icon as IconName} size={22} /></span>
              <span class="tbody">
                <span class="trow">
                  <span class="ttitle">{t.title}</span>
                  <span class="badge {s.state}">
                    {#if s.state === 'completo'}<Icon name="check" size={12} />{/if}
                    {STATE_LABEL[s.state]}
                  </span>
                </span>
                <span class="tsum">{t.summary}</span>
                <span class="tmeta">
                  <span>
                    <Icon name="book-open-text" size={13} />
                    {s.lessonsRead}/{t.lessons.length} lecciones
                  </span>
                  <span><Icon name="code" size={13} /> {s.solved}/{t.exercises.length} ejercicios</span>
                </span>
                <span class="bar">
                  <span style="width: {s.total ? (s.done / s.total) * 100 : 0}%"></span>
                </span>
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
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: var(--sp-6);
    flex-wrap: wrap;
  }
  h1 {
    font-size: var(--text-4xl);
  }
  .head .muted {
    max-width: 60ch;
  }
  .overall {
    display: flex;
    align-items: center;
    gap: 12px;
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
  .modules {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: var(--sp-8);
    position: relative;
  }
  .module {
    position: relative;
  }
  .module-head {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 14px;
  }
  .num {
    font: 800 var(--text-xl) / 1 var(--font-mono);
    color: var(--accent-ink, #0b1015);
    background: var(--accent);
    border: var(--bw) solid var(--outline);
    border-radius: 12px;
    padding: 10px 10px 8px;
    box-shadow: 0 3px 0 var(--shadow-hard);
    transform: rotate(-4deg);
  }
  .module-head > div {
    flex: 1;
  }
  h2 {
    font-size: var(--text-2xl);
  }
  .mprog {
    font: 700 var(--text-xs) / 1 var(--font-mono);
    color: var(--ink-3);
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
    border-radius: var(--r-lg);
    border: var(--bw) solid var(--line);
    background: var(--surface-1);
    box-shadow: 0 3px 0 var(--shadow-hard);
    transition:
      transform var(--dur-1) var(--ease-out),
      border-color var(--dur-1),
      box-shadow var(--dur-1);
    animation: rise var(--dur-3) var(--ease-out) both;
    animation-delay: calc(var(--i) * 40ms);
  }
  .topic:hover {
    transform: translateY(-3px);
    border-color: var(--line-strong);
    box-shadow: 0 6px 0 var(--shadow-hard);
  }
  .topic.completo {
    border-color: color-mix(in oklab, var(--success) 50%, var(--line));
  }
  .ticon {
    flex: none;
    width: 46px;
    height: 46px;
    display: grid;
    place-items: center;
    border-radius: 14px;
    background: var(--accent-soft);
    color: var(--accent);
    border: var(--bw) solid var(--line-strong);
  }
  .completo .ticon {
    background: color-mix(in oklab, var(--success) 18%, transparent);
    color: var(--success);
  }
  .tbody {
    flex: 1;
    display: grid;
    gap: 6px;
    min-width: 0;
  }
  .trow {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    align-items: center;
  }
  .ttitle {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: var(--text-lg);
  }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font: 700 var(--text-2xs) / 1 var(--font-mono);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    padding: 4px 7px;
    border-radius: var(--r-pill);
    border: 1.5px solid var(--line-strong);
    color: var(--ink-3);
    white-space: nowrap;
  }
  .badge.curso {
    color: var(--sun);
    border-color: color-mix(in oklab, var(--sun) 60%, transparent);
  }
  .badge.completo {
    color: var(--success);
    border-color: color-mix(in oklab, var(--success) 60%, transparent);
  }
  .tsum {
    font-size: var(--text-sm);
    color: var(--ink-2);
  }
  .tmeta {
    display: flex;
    gap: 14px;
    font: 600 var(--text-xs) / 1 var(--font-mono);
    color: var(--ink-3);
  }
  .tmeta span {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .bar {
    height: 6px;
    border-radius: 6px;
    background: var(--surface-3);
    overflow: hidden;
    margin-top: 2px;
  }
  .bar span {
    display: block;
    height: 100%;
    background: var(--accent);
    border-radius: inherit;
    transition: width var(--dur-3) var(--ease-out);
  }
  .completo .bar span {
    background: var(--success);
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }
  @media (max-width: 760px) {
    .map {
      padding: var(--sp-4) var(--sp-3) var(--sp-16);
    }
    h1 {
      font-size: var(--text-3xl);
    }
    .topics {
      grid-template-columns: 1fr;
    }
  }
</style>
