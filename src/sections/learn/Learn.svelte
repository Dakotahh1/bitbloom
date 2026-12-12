<script lang="ts">
  import type { LangId } from '$lib/content/types';
  import { courses, loadCourse } from '$lib/content/loader.svelte';
  import { nav } from '$lib/state/nav.svelte';
  import CourseMap from './CourseMap.svelte';
  import LessonReader from './LessonReader.svelte';

  interface Props {
    lang: LangId;
    active?: boolean;
  }
  let { lang, active = false }: Props = $props();

  let error = $state('');
  $effect(() => {
    loadCourse(lang).catch((e) => (error = String(e?.message ?? e)));
  });

  const course = $derived(courses[lang]);
  const learn = $derived(nav.worlds[lang].learn);
  const topic = $derived(
    course && learn.topicId
      ? course.modules.flatMap((m) => m.topics).find((t) => t.id === learn.topicId)
      : undefined,
  );
</script>

<div class="learn">
  {#if error}
    <p class="state">No se pudo cargar el curso: {error}</p>
  {:else if !course}
    <p class="state">Cargando curso…</p>
  {:else if topic}
    <LessonReader {lang} {course} {topic} {active} />
  {:else}
    <CourseMap {lang} {course} />
  {/if}
</div>

<style>
  .learn {
    height: 100%;
    min-height: 0;
    overflow: auto;
  }
  .state {
    padding: var(--sp-8);
    color: var(--ink-2);
  }
</style>
