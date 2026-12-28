<script lang="ts">
  // Reads the lessons of one topic. The sidebar lists lessons and the topic's exercises;
  // reaching the end of a lesson (or the button) marks it as read.
  import { tick, untrack } from 'svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Button from '$lib/components/Button.svelte';
  import LessonContent from '$lib/content/LessonContent.svelte';
  import type { CourseIndex, LangId, Lesson, TopicBundle, TopicMeta } from '$lib/content/types';
  import { loadTopic, cachedTopic } from '$lib/content/loader.svelte';
  import { scrollToSection } from '$lib/content/section';
  import { DIFFICULTY, moduleColor } from '$lib/content/labels';
  import { nav, openExercise, openLesson } from '$lib/state/nav.svelte';
  import { exerciseState, progress } from '$lib/state/progress.svelte';
  import { emit } from '$lib/events';
  import type { IconName } from '$lib/icons';

  interface Props {
    lang: LangId;
    course: CourseIndex;
    topic: TopicMeta;
    active: boolean;
  }
  let { lang, course, topic, active }: Props = $props();

  // Raw state: the bundle is immutable content, no need for a deep proxy.
  let bundle = $state.raw<TopicBundle | undefined>(undefined);
  let error = $state('');
  let scroller = $state<HTMLElement>();
  let sentinel = $state<HTMLElement>();
  let readPct = $state(0);

  $effect(() => {
    const id = topic.id;
    const cached = cachedTopic(lang, id);
    bundle = cached;
    error = '';
    if (!cached)
      loadTopic(lang, id)
        .then((b) => {
          if (topic.id === id) bundle = b;
        })
        .catch((e) => (error = String(e?.message ?? e)));
  });

  const learn = $derived(nav.worlds[lang].learn);
  const lessons = $derived(bundle?.lessons ?? []);
  const lesson = $derived<Lesson | undefined>(lessons.find((l) => l.id === learn.lessonId) ?? lessons[0]);
  const index = $derived(lesson ? lessons.indexOf(lesson) : -1);
  const next = $derived(index >= 0 ? lessons[index + 1] : undefined);
  const prev = $derived(index > 0 ? lessons[index - 1] : undefined);
  const module = $derived(course.modules.find((m) => m.id === topic.moduleId));
  const isRead = $derived(lesson ? !!progress.langs[lang].lessons[lesson.id] : false);

  const allTopics = $derived(course.modules.flatMap((m) => m.topics));
  const nextTopic = $derived(allTopics[allTopics.findIndex((t) => t.id === topic.id) + 1]);

  const exercises = $derived(topic.exercises.map((id) => course.exercises[id]).filter(Boolean));
  const firstPending = $derived(
    exercises.find((e) => exerciseState(lang, e.id)?.status !== 'resuelto') ?? exercises[0],
  );

  // Remember where the student is and start each lesson at the top.
  let openedAt = Date.now();
  $effect(() => {
    if (!lesson) return;
    const id = lesson.id;
    progress.langs[lang].lastLesson = { topicId: topic.id, lessonId: id };
    openedAt = Date.now();
    if (!untrack(() => learn.section)) tick().then(() => scroller?.scrollTo({ top: 0 }));
  });

  // Someone asked for one section of the lesson, like Pip when that is where a doubt is explained.
  $effect(() => {
    const section = learn.section;
    if (!section || !lesson || lesson.id !== learn.lessonId) return;
    tick().then(() => {
      if (scroller) scrollToSection(scroller, section);
      learn.section = null;
    });
  });

  function markRead() {
    if (!lesson || progress.langs[lang].lessons[lesson.id]) return;
    emit('lesson:read', { id: lesson.id, lang });
  }

  // Reaching the end after a reasonable time counts as reading it.
  $effect(() => {
    if (!sentinel || !scroller || !active) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && Date.now() - openedAt > 12000) markRead();
      },
      { root: scroller, threshold: 1 },
    );
    io.observe(sentinel);
    return () => io.disconnect();
  });

  function onScroll() {
    if (!scroller) return;
    const max = scroller.scrollHeight - scroller.clientHeight;
    readPct = max > 0 ? Math.min(1, scroller.scrollTop / max) : 1;
  }

  function goLesson(l: Lesson) {
    nav.worlds[lang].learn.lessonId = l.id;
  }

  function back() {
    nav.worlds[lang].learn.topicId = null;
    nav.worlds[lang].learn.lessonId = null;
  }

  function finish() {
    markRead();
    if (next) goLesson(next);
    else if (firstPending) openExercise(firstPending.id, lang);
  }

  const STATUS_ICON: Record<string, IconName> = {
    resuelto: 'check-circle',
    intentado: 'circle',
    nuevo: 'dot-outline',
  };
</script>

<div class="reader">
  <aside class="side">
    <button class="back" onclick={back}><Icon name="arrow-left" size={16} /> Todos los temas</button>
    <div class="topic-card {moduleColor(Math.max(0, course.modules.indexOf(module!)))}">
      <span class="petal ticon"><Icon name={topic.icon as IconName} size={22} /></span>
      <div>
        <p class="eyebrow">{module?.title ?? ''}</p>
        <h2>{topic.title}</h2>
      </div>
    </div>

    <p class="label">Lecciones</p>
    <ol class="lessons">
      {#each lessons as l, i (l.id)}
        {@const read = !!progress.langs[lang].lessons[l.id]}
        <li>
          <button class:current={l.id === lesson?.id} class:read onclick={() => goLesson(l)}>
            <span class="n">
              {#if read}<Icon name="check" size={13} />{:else}{i + 1}{/if}
            </span>
            <span class="lt">{l.title}</span>
            <span class="min">{l.minutes}′</span>
          </button>
        </li>
      {/each}
    </ol>

    {#if exercises.length}
      <p class="label">Ejercicios del tema</p>
      <ul class="exs">
        {#each exercises as ex (ex.id)}
          {@const st = exerciseState(lang, ex.id)?.status ?? 'nuevo'}
          <li>
            <button class={st} onclick={() => openExercise(ex.id, lang)}>
              <Icon name={STATUS_ICON[st]} size={15} />
              <span class="lt">{ex.title}</span>
              <span
                class="dot"
                style="background: {DIFFICULTY[ex.difficulty].color}"
                title={DIFFICULTY[ex.difficulty].label}
              ></span>
            </button>
          </li>
        {/each}
      </ul>
      {#if firstPending}
        <Button variant="primary" size="sm" icon="code" onclick={() => openExercise(firstPending.id, lang)}>
          Practicar este tema
        </Button>
      {/if}
    {/if}
  </aside>

  <div class="main" bind:this={scroller} onscroll={onScroll}>
    <div class="progress" style="transform: scaleX({readPct})" aria-hidden="true"></div>
    {#if error}
      <p class="state">No se pudo cargar el tema: {error}</p>
    {:else if !bundle}
      <div class="skeleton" aria-label="Cargando lección">
        <span style="width: 40%"></span><span></span><span></span><span style="width: 70%"></span>
      </div>
    {:else if !lesson}
      <div class="state">
        <p>Este tema todavía no tiene lecciones.</p>
        {#if firstPending}<Button onclick={() => openExercise(firstPending.id, lang)}>
            Ir a los ejercicios
          </Button>{/if}
      </div>
    {:else}
      {#key lesson.id}
        <article class="lesson">
          <div class="mobile-bar">
            <button class="back" onclick={back} aria-label="Todos los temas">
              <Icon name="arrow-left" size={16} />
            </button>
            <select
              value={lesson.id}
              onchange={(e) => openLesson(topic.id, e.currentTarget.value, lang)}
              aria-label="Lección"
            >
              {#each lessons as l, i (l.id)}<option value={l.id}>{i + 1}. {l.title}</option>{/each}
            </select>
          </div>
          <header>
            <p class="lesson-meta">
              <span class="step">Lección {index + 1} de {lessons.length}</span>
              <span><Icon name="timer" size={14} /> {lesson.minutes} min de lectura</span>
            </p>
            <h1>{lesson.title}</h1>
          </header>
          <LessonContent html={lesson.html} {lang} walk />

          <div class="end" bind:this={sentinel}>
            {#if isRead}
              <p class="done"><Icon name="check-circle" size={18} /> Lección leída</p>
            {:else}
              <p class="muted">¿Listo con esta lección?</p>
            {/if}
            <div class="nav-row">
              {#if prev}
                <Button variant="ghost" icon="arrow-left" onclick={() => goLesson(prev)}>Anterior</Button>
              {/if}
              <span class="grow"></span>
              {#if next}
                <Button variant="primary" icon={isRead ? undefined : 'check'} onclick={finish}>
                  {isRead ? 'Siguiente' : 'Marcar como leída y seguir'}
                </Button>
              {:else if firstPending}
                <Button variant="primary" icon="code" onclick={finish}>
                  {isRead ? 'Ir a practicar' : 'Terminar y practicar'}
                </Button>
              {:else if nextTopic}
                <Button
                  variant="primary"
                  icon="book-open-text"
                  onclick={() => {
                    markRead();
                    openLesson(nextTopic.id, null, lang);
                  }}
                >
                  Siguiente tema: {nextTopic.title}
                </Button>
              {/if}
            </div>
          </div>
        </article>
      {/key}
    {/if}
  </div>
</div>

<style>
  .reader {
    display: grid;
    grid-template-columns: 290px 1fr;
    height: 100%;
    min-height: 0;
  }
  .side {
    border-right: var(--bw) solid var(--line);
    padding: var(--sp-4);
    overflow: auto;
    display: flex;
    flex-direction: column;
    gap: 10px;
    background: var(--surface-0, transparent);
  }
  .back {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: var(--text-sm);
    font-weight: 600;
    color: var(--ink-2);
    padding: 6px 8px;
    border-radius: var(--r-sm);
    align-self: flex-start;
  }
  .back:hover {
    color: var(--ink);
    background: var(--surface-2);
  }
  .topic-card {
    display: flex;
    gap: 12px;
    align-items: center;
    padding: 12px 14px 12px 10px;
    border-radius: 18px;
    background: var(--petal-soft);
  }
  .topic-card h2 {
    font-size: var(--text-lg);
    font-weight: 850;
  }
  .topic-card .eyebrow {
    color: var(--petal-text);
    font-weight: 700;
  }
  .ticon {
    width: 46px;
    height: 46px;
  }
  .label {
    font: 800 var(--text-sm) / 1 var(--font-display);
    color: var(--ink-2);
    margin-top: 10px;
  }
  .lessons,
  .exs {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 2px;
  }
  .lessons button,
  .exs button {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: var(--r-sm);
    font-size: var(--text-sm);
    color: var(--ink-2);
    text-align: left;
  }
  .lessons button:hover,
  .exs button:hover {
    background: var(--surface-2);
    color: var(--ink);
  }
  .lessons button.current {
    background: var(--accent-soft);
    color: var(--ink);
    font-weight: 700;
  }
  .n {
    flex: none;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font: 800 var(--text-2xs) / 1 var(--font-display);
    border: 1.5px solid var(--line-strong);
  }
  .read .n {
    background: var(--lime);
    border-color: var(--lime-deep);
    color: var(--lime-ink);
  }
  .current .n {
    border-color: var(--accent-text);
  }
  .lt {
    flex: 1;
    min-width: 0;
  }
  .min {
    font-size: var(--text-2xs);
    font-weight: 600;
    color: var(--ink-3);
  }
  .exs .resuelto {
    color: var(--ink);
  }
  .exs .resuelto :global(svg:first-child) {
    color: var(--success);
  }
  .exs .intentado :global(svg:first-child) {
    color: var(--sun-text);
  }
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex: none;
  }
  .side :global(.btn) {
    margin-top: 6px;
  }

  .main {
    position: relative;
    overflow: auto;
    min-height: 0;
    scroll-behavior: smooth;
  }
  .progress {
    position: sticky;
    top: 0;
    height: 3px;
    background: var(--accent);
    transform-origin: left;
    z-index: 2;
  }
  .lesson {
    max-width: 760px;
    margin: 0 auto;
    padding: var(--sp-6) var(--sp-6) var(--sp-16);
    animation: enter var(--dur-3) var(--ease-out);
  }
  .lesson header {
    margin-bottom: var(--sp-5);
  }
  .lesson-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 14px;
    margin-bottom: 8px;
    font-size: var(--text-sm);
    color: var(--ink-3);
  }
  .lesson-meta span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .lesson-meta .step {
    font: 800 var(--text-sm) / 1 var(--font-display);
    color: var(--accent-text);
    background: var(--accent-soft);
    padding: 6px 11px;
    border-radius: var(--r-pill);
  }
  .lesson h1 {
    font-size: var(--text-4xl);
    font-weight: 900;
    letter-spacing: -0.02em;
    line-height: 1.08;
  }
  .mobile-bar {
    display: none;
  }
  .end {
    margin-top: var(--sp-10);
    padding: var(--sp-5);
    border-radius: 22px;
    background: var(--accent-soft);
    display: grid;
    gap: 12px;
  }
  .done {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--success);
    font-weight: 700;
  }
  .nav-row {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    align-items: center;
  }
  .grow {
    flex: 1;
  }
  .state {
    padding: var(--sp-8);
    color: var(--ink-2);
    display: grid;
    gap: 12px;
    justify-items: start;
  }
  .skeleton {
    max-width: 760px;
    margin: 0 auto;
    padding: var(--sp-8) var(--sp-6);
    display: grid;
    gap: 14px;
  }
  .skeleton span {
    height: 16px;
    border-radius: 8px;
    background: var(--surface-2);
    animation: pulse 1.2s ease-in-out infinite alternate;
  }
  @keyframes pulse {
    to {
      opacity: 0.4;
    }
  }
  @keyframes enter {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
  }
  @media (max-width: 900px) {
    .reader {
      grid-template-columns: 1fr;
    }
    .side {
      display: none;
    }
    .mobile-bar {
      display: flex;
      gap: 8px;
      align-items: center;
      margin-bottom: var(--sp-4);
    }
    .mobile-bar select {
      flex: 1;
      min-width: 0;
      padding: 10px 12px;
      border-radius: var(--r-md);
      border: var(--bw) solid var(--line);
      background: var(--surface-2);
      color: var(--ink);
      font: inherit;
    }
    .lesson {
      padding: var(--sp-4) var(--sp-3) var(--sp-16);
    }
    .lesson h1 {
      font-size: var(--text-3xl);
    }
  }
</style>
