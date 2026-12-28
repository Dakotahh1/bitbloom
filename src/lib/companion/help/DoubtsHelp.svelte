<script lang="ts">
  // "Tengo una duda de la materia": finds a written doubt while you type. When nobody has written
  // it, Pip says so and points to the closest lessons instead of making up an answer.
  import { onMount, tick } from 'svelte';
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import type { Doubt, LangId } from '$lib/content/types';
  import { courses, loadAllLessons, loadDoubts } from '$lib/content/loader.svelte';
  import { nav, openLesson } from '$lib/state/nav.svelte';
  import { closeHelp, type Bench } from './help.svelte';
  import { ALIKE, buildIndex, GOOD, search, searchLessons, type Index } from './search.js';

  interface Props {
    bench: Bench | null;
  }
  let { bench }: Props = $props();

  const lang = $derived(bench?.lang ?? nav.lang);
  const topics = $derived(courses[lang]?.modules.flatMap((m) => m.topics) ?? []);
  /** The topic you are on: the one of the exercise or the one of the lesson. */
  const here = $derived(
    bench?.exercise.topicId ??
      (nav.worlds[lang].section === 'aprender' ? (nav.worlds[lang].learn.topicId ?? undefined) : undefined),
  );
  const topicTitle = (id: string) => topics.find((t) => t.id === id)?.title ?? '';
  const lessonTitle = (id: string) => topics.flatMap((t) => t.lessons).find((l) => l.id === id)?.title ?? '';

  let index = $state.raw<Index | null>(null);
  let doubts = $state.raw<Doubt[]>([]);
  let lessons = $state.raw<{ id: string; title: string; topicTitle: string; html: string }[] | null>(null);
  let query = $state('');
  let chosen = $state.raw<Doubt | null>(null);
  let field = $state<HTMLInputElement>();
  let heading = $state<HTMLElement>();

  $effect(() => {
    const l: LangId = lang;
    chosen = null;
    lessons = null;
    index = null;
    loadDoubts(l)
      .then((list) => {
        if (l !== lang) return;
        doubts = list;
        index = buildIndex(list);
      })
      .catch(() => (index = buildIndex([])));
  });

  const asked = $derived(query.trim().length >= 3);
  const results = $derived(asked && index ? search(index, query, { topicId: here }) : []);
  const pick = (from: number, max: number) =>
    results
      .filter((r) => r.score >= from)
      .slice(0, max)
      .map((r) => r.doubt);
  const found = $derived(pick(GOOD, 4));
  /** Not what was asked, but close enough to be worth a look. */
  const alike = $derived(found.length ? [] : pick(ALIKE, 2));
  const usual = $derived(doubts.filter((d) => d.topicId === here).slice(0, 4));

  // The lessons are only read when no written doubt answers.
  $effect(() => {
    if (!asked || !index || found.length || lessons) return;
    const l: LangId = lang;
    loadAllLessons(l)
      .then((list) => {
        if (l === lang) lessons = list.map((x) => ({ ...x, topicTitle: topicTitle(x.topicId) }));
      })
      .catch(() => (lessons = []));
  });
  const near = $derived(
    asked && !found.length && lessons ? searchLessons(lessons, query).slice(0, alike.length ? 2 : 3) : [],
  );

  // On a phone the keyboard would cover the list.
  function writeHere() {
    if (matchMedia('(pointer: fine)').matches) field?.focus({ preventScroll: true });
  }
  onMount(writeHere);

  // The question you picked leaves the list, so the focus goes to its answer.
  $effect(() => {
    heading?.focus({ preventScroll: true });
  });

  function another() {
    chosen = null;
    query = '';
    tick().then(writeHere);
  }

  function read(lessonId: string, section?: string) {
    closeHelp();
    // From an exercise the lesson opens on top of it, so you do not lose your place.
    if (bench) bench.openLesson(lessonId, section);
    else openLesson(lessonId.split('/')[0], lessonId, lang, section);
  }
</script>

{#if chosen}
  <p class="lead question" tabindex="-1" bind:this={heading}>{chosen.question}</p>
  <div class="prose answer">{@html chosen.html}</div>
  <p class="more">
    Está en la lección «{lessonTitle(chosen.lessonId)}», de {topicTitle(chosen.lessonId.split('/')[0])}.
  </p>
  <div class="foot">
    <Button variant="primary" icon="books" onclick={() => read(chosen!.lessonId, chosen!.section)}>
      Abrir la lección
    </Button>
    <Button icon="question" onclick={another}>Otra duda</Button>
  </div>
{:else}
  <p class="lead">¿Qué duda tienes?</p>
  <label class="search">
    <Icon name="magnifying-glass" size={18} />
    <input
      bind:this={field}
      bind:value={query}
      placeholder="Escríbela con tus palabras"
      aria-label="Tu duda"
      autocomplete="off"
      spellcheck="false"
      maxlength="160"
      onkeydown={(e) => {
        if (e.key === 'Enter' && found.length) chosen = found[0];
      }}
    />
  </label>
  <div class="list" aria-live="polite">
    {#if !asked}
      {#if usual.length}
        <p class="more">Preguntas de «{topicTitle(here!)}»:</p>
        {@render options(usual)}
      {/if}
    {:else if !index}
      <p class="more">Buscando…</p>
    {:else if found.length}
      {@render options(found)}
    {:else if alike.length || near.length}
      <p class="more">
        {alike.length
          ? 'Esa duda no la tengo escrita. Esto es lo más parecido:'
          : 'Esa duda no la tengo escrita. Lo más cercano está en estas lecciones:'}
      </p>
      {@render options(alike)}
      {#each near as l (l.lessonId)}
        <button class="option" onclick={() => read(l.lessonId, l.section)}>
          <Icon name="books" size={18} />
          <span>
            {l.heading}
            {#if l.heading !== lessonTitle(l.lessonId)}<small>
                En la lección «{lessonTitle(l.lessonId)}»
              </small>{/if}
          </span>
        </button>
      {/each}
    {:else if lessons}
      <p class="more">
        Esa duda no la tengo escrita y no la encuentro en las lecciones de este curso. Prueba con otras
        palabras, o con el nombre de lo que estás usando.
      </p>
    {:else}
      <p class="more">Buscando en las lecciones…</p>
    {/if}
  </div>
{/if}

{#snippet options(list: Doubt[])}
  {#each list as d (d.id)}
    <button class="option" onclick={() => (chosen = d)}>
      <Icon name="chat-circle-dots" size={18} /><span>{d.question}</span>
    </button>
  {/each}
{/snippet}

<style>
  .question {
    font-weight: 700;
    outline: none;
  }
  .answer {
    font-size: 1.05rem;
  }
  .answer :global(p),
  .answer :global(li) {
    font-size: 1.05rem;
    line-height: 1.5;
  }
  .search {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 16px;
    border-radius: var(--r-pill);
    background: var(--surface-2);
    box-shadow: inset 0 0 0 var(--bw) var(--line-strong);
    color: var(--ink-3);
  }
  .search:focus-within {
    box-shadow: inset 0 0 0 2px var(--accent);
  }
  .search input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: none;
    background: transparent;
    color: var(--ink);
    font: inherit;
    font-size: 1.1rem;
  }
  .list {
    display: grid;
    gap: 8px;
  }
  .option {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 10px 12px;
    border-radius: var(--r-md);
    box-shadow: inset 0 0 0 var(--bw) var(--line);
    font-size: 1.05rem;
    line-height: 1.4;
    text-align: left;
  }
  .option:hover,
  .option:focus-visible {
    background: var(--accent-soft);
  }
  .option > :global(.icon) {
    margin-top: 2px;
    color: var(--accent-text);
  }
  small {
    display: block;
    font-size: var(--text-sm);
    color: var(--ink-3);
  }
</style>
