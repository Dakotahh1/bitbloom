<script lang="ts">
  // Quick look at the course material without leaving the exercise.
  import { tick, untrack } from 'svelte';
  import { fly, fade } from 'svelte/transition';
  import Icon from '$lib/components/Icon.svelte';
  import LessonContent from '$lib/content/LessonContent.svelte';
  import type { LangId, Lesson } from '$lib/content/types';
  import { courses, loadAllLessons, loadTopic } from '$lib/content/loader.svelte';
  import { scrollToSection } from '$lib/content/section';
  import { emit } from '$lib/events';

  interface Props {
    open: boolean;
    lang: LangId;
    topicId: string;
    /** A lesson to open on, perhaps of another topic, and one of its headings. */
    target?: { lessonId: string; section?: string } | null;
    onclose: () => void;
  }
  let { open, lang, topicId: ownTopic, target = null, onclose }: Props = $props();
  const topicId = $derived(target?.lessonId.split('/')[0] ?? ownTopic);

  let lessons = $state<Lesson[]>([]);
  let all = $state<Lesson[] | null>(null);
  let current = $state<Lesson | null>(null);
  let query = $state('');
  let body: HTMLDivElement | undefined = $state();

  const topicTitle = $derived(
    courses[lang]?.modules.flatMap((m) => m.topics).find((t) => t.id === topicId)?.title ?? 'Material',
  );

  // The lesson on screen belongs to this topic until the drawer opens on another one.
  let shownTopic = '';

  $effect(() => {
    if (!open) return;
    const l = lang;
    const t = topicId;
    const at = target;
    // Untracked: the event bumps a progress counter, and reading that counter here would make
    // the effect depend on the value it changes and run again forever, freezing the page.
    untrack(() => {
      emit('material:opened', { lang: l });
      loadTopic(l, t)
        .then((b) => {
          lessons = b.lessons;
          if (at) {
            query = '';
            current = b.lessons.find((x) => x.id === at.lessonId) ?? b.lessons[0] ?? null;
            tick().then(() => body && scrollToSection(body, at.section));
          } else if (shownTopic !== `${l}:${t}`) current = b.lessons[0] ?? null;
          shownTopic = `${l}:${t}`;
        })
        .catch(() => (lessons = []));
    });
  });

  $effect(() => {
    if (query.trim().length > 1 && !all) loadAllLessons(lang).then((l) => (all = l));
  });

  const results = $derived.by(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2 || !all) return [];
    return all
      .filter((l) => l.title.toLowerCase().includes(q) || l.text.toLowerCase().includes(q))
      .slice(0, 12)
      .map((l) => {
        const i = l.text.toLowerCase().indexOf(q);
        const snippet = i >= 0 ? l.text.slice(Math.max(0, i - 50), i + 80) : l.text.slice(0, 120);
        return { lesson: l, snippet };
      });
  });

  function show(l: Lesson) {
    current = l;
    query = '';
    body?.scrollTo({ top: 0 });
  }

  function key(e: KeyboardEvent) {
    if (open && e.key === 'Escape') onclose();
  }
</script>

<svelte:window onkeydown={key} />

{#if open}
  <div class="scrim" transition:fade={{ duration: 160 }} onclick={onclose} aria-hidden="true"></div>
  <aside
    class="drawer"
    transition:fly={{ x: 420, duration: 260, opacity: 1 }}
    aria-label="Material de estudio"
  >
    <header>
      <div>
        <p class="eyebrow">Material</p>
        <h2>{topicTitle}</h2>
      </div>
      <button class="close" onclick={onclose} aria-label="Cerrar material">
        <Icon name="x" size={20} />
      </button>
    </header>
    <label class="search">
      <Icon name="magnifying-glass" size={16} />
      <input
        bind:value={query}
        placeholder="Buscar en todas las lecciones"
        aria-label="Buscar en las lecciones"
      />
    </label>
    {#if lessons.length > 1 && !query}
      <nav class="tabs">
        {#each lessons as l (l.id)}
          <button class:active={current?.id === l.id} onclick={() => show(l)}>{l.title}</button>
        {/each}
      </nav>
    {/if}
    <div class="body" bind:this={body}>
      {#if query.trim().length > 1}
        {#if !all}
          <p class="muted">Buscando…</p>
        {:else if results.length === 0}
          <p class="muted">No hay lecciones con "{query}".</p>
        {:else}
          <ul class="results">
            {#each results as r (r.lesson.id)}
              <li>
                <button onclick={() => show(r.lesson)}>
                  <strong>{r.lesson.title}</strong>
                  <span>…{r.snippet}…</span>
                </button>
              </li>
            {/each}
          </ul>
        {/if}
      {:else if current}
        <h3 class="lesson-title">{current.title}</h3>
        <LessonContent html={current.html} {lang} />
      {:else}
        <p class="muted">Este tema todavía no tiene lecciones.</p>
      {/if}
    </div>
  </aside>
{/if}

<style>
  .scrim {
    position: fixed;
    inset: 0;
    background: var(--overlay);
    z-index: var(--z-drawer, 60);
  }
  .drawer {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(640px, 100vw);
    z-index: calc(var(--z-drawer, 60) + 1);
    background: var(--surface-1);
    border-left: var(--bw) solid var(--line-strong);
    box-shadow: var(--shadow-soft);
    display: flex;
    flex-direction: column;
  }
  header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding: 18px 20px 10px;
  }
  h2 {
    font-size: var(--text-xl);
  }
  .close {
    padding: 6px;
    border-radius: var(--r-sm);
  }
  .close:hover {
    background: var(--surface-3);
  }
  .search {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0 20px 10px;
    padding: 8px 12px;
    border: var(--bw) solid var(--line);
    border-radius: var(--r-pill);
    background: var(--surface-2);
    color: var(--ink-3);
  }
  .search:focus-within {
    border-color: var(--accent);
  }
  .search input {
    flex: 1;
    border: 0;
    background: transparent;
    color: var(--ink);
    outline: none;
    font: inherit;
  }
  .tabs {
    display: flex;
    gap: 6px;
    padding: 0 20px 10px;
    overflow-x: auto;
  }
  .tabs button {
    white-space: nowrap;
    font-size: var(--text-xs);
    font-weight: 700;
    padding: 6px 10px;
    border-radius: var(--r-pill);
    border: var(--bw) solid var(--line);
    color: var(--ink-2);
  }
  .tabs button.active {
    border-color: var(--accent);
    color: var(--ink);
    background: var(--accent-soft);
  }
  .body {
    flex: 1;
    overflow: auto;
    padding: 6px 20px 40px;
  }
  .lesson-title {
    font-size: var(--text-2xl);
    margin-bottom: 12px;
  }
  .results {
    list-style: none;
    padding: 0;
    display: grid;
    gap: 8px;
  }
  .results button {
    display: grid;
    gap: 4px;
    text-align: left;
    width: 100%;
    padding: 10px 12px;
    border-radius: var(--r-sm);
    border: var(--bw) solid var(--line);
    background: var(--surface-2);
  }
  .results button:hover {
    border-color: var(--accent);
  }
  .results span {
    font-size: var(--text-xs);
    color: var(--ink-2);
  }
</style>
