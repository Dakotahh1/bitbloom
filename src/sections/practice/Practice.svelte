<script lang="ts">
  import Icon from '$lib/components/Icon.svelte';
  import type { LangId } from '$lib/content/types';
  import { courses, loadCourse } from '$lib/content/loader.svelte';
  import { closeExercise, nav, showExerciseList } from '$lib/state/nav.svelte';
  import { isSolved } from '$lib/state/progress.svelte';
  import ExerciseBrowser from './ExerciseBrowser.svelte';
  import Workspace from './Workspace.svelte';

  interface Props {
    lang: LangId;
    active: boolean;
  }
  let { lang, active }: Props = $props();

  const p = $derived(nav.worlds[lang].practice);
  const course = $derived(courses[lang]);
  let error = $state(false);

  $effect(() => {
    loadCourse(lang).catch(() => (error = true));
  });

  const title = (id: string) => course?.exercises[id]?.title ?? id.split('/').pop();
</script>

<div class="practice">
  {#if p.open.length > 0}
    <div class="tabstrip" role="tablist" aria-label="Ejercicios abiertos">
      <button
        class="tab list"
        class:active={p.active === null}
        role="tab"
        aria-selected={p.active === null}
        onclick={showExerciseList}
      >
        <Icon name="squares-four" size={16} /> Lista
      </button>
      {#each p.open as id (id)}
        <div class="tab" class:active={p.active === id} role="tab" aria-selected={p.active === id}>
          <button class="tab-main" onclick={() => (p.active = id)}>
            {#if isSolved(lang, id)}<Icon name="check-circle" size={14} />{/if}
            <span>{title(id)}</span>
          </button>
          <button class="tab-close" onclick={() => closeExercise(id)} aria-label="Cerrar {title(id)}">
            <Icon name="x" size={13} />
          </button>
        </div>
      {/each}
    </div>
  {/if}

  <div class="body">
    {#if error}
      <p class="msg">No se pudo cargar el curso. Recarga la página.</p>
    {:else if !course}
      <p class="msg">Cargando...</p>
    {:else}
      <div class="view scroll-area" hidden={p.active !== null}>
        <ExerciseBrowser {lang} {course} />
      </div>
      {#each p.open as id (id)}
        <div class="view" hidden={p.active !== id}>
          <Workspace {lang} {id} active={active && p.active === id} />
        </div>
      {/each}
    {/if}
  </div>
</div>

<style>
  .practice {
    height: 100%;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }
  .tabstrip {
    display: flex;
    gap: 6px;
    padding: 10px var(--sp-3) 8px;
    overflow-x: auto;
    flex-shrink: 0;
  }
  .tab {
    display: inline-flex;
    align-items: center;
    border-radius: var(--r-pill);
    border: var(--bw) solid var(--line);
    background: var(--surface-1);
    color: var(--ink-2);
    font-size: var(--text-xs);
    font-weight: 700;
    white-space: nowrap;
    transition: border-color var(--dur-1);
  }
  .tab.list {
    gap: 6px;
    padding: 6px 12px;
  }
  .tab.active {
    border-color: var(--accent);
    color: var(--ink);
    background: var(--accent-soft);
  }
  .tab-main {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 4px 6px 12px;
    max-width: 220px;
  }
  .tab-main span {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .tab-close {
    padding: 6px 9px 6px 5px;
    color: var(--ink-3);
  }
  .tab-close:hover {
    color: var(--danger);
  }
  .body {
    flex: 1;
    min-height: 0;
    position: relative;
  }
  .view {
    height: 100%;
    min-height: 0;
  }
  .view[hidden] {
    display: none;
  }
  .scroll-area {
    overflow: auto;
  }
  .msg {
    padding: 40px;
    color: var(--ink-2);
  }
</style>
