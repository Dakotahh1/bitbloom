<script lang="ts">
  import Segmented from '$lib/components/Segmented.svelte';
  import type { LangId } from '$lib/content/types';
  import { loadCourse } from '$lib/content/loader.svelte';
  import { nav } from '$lib/state/nav.svelte';
  import Overview from './Overview.svelte';
  import AchievementsTab from './AchievementsTab.svelte';
  import Agenda from './Agenda.svelte';

  interface Props {
    lang: LangId;
    active?: boolean;
  }
  let { lang }: Props = $props();

  $effect(() => {
    loadCourse(lang).catch(() => {});
  });

  const p = $derived(nav.worlds[lang].progress);
</script>

<div class="progress-view">
  <div class="inner">
    <header class="head">
      <div>
        <p class="eyebrow">Tu avance</p>
        <h1>Progreso</h1>
      </div>
      <Segmented
        label="Vista"
        value={p.tab}
        onchange={(v) => (p.tab = v as typeof p.tab)}
        options={[
          { value: 'resumen', label: 'Resumen', icon: 'chart-line-up' },
          { value: 'logros', label: 'Logros', icon: 'trophy' },
          { value: 'agenda', label: 'Agenda', icon: 'calendar-blank' },
        ]}
      />
    </header>

    {#if p.tab === 'logros'}
      <AchievementsTab />
    {:else if p.tab === 'agenda'}
      <Agenda {lang} />
    {:else}
      <Overview {lang} />
    {/if}
  </div>
</div>

<style>
  .progress-view {
    height: 100%;
    overflow: auto;
  }
  .inner {
    max-width: 1180px;
    margin: 0 auto;
    padding: var(--sp-6) var(--sp-6) var(--sp-16);
    display: grid;
    gap: var(--sp-5);
  }
  .head {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    flex-wrap: wrap;
    gap: var(--sp-4);
  }
  h1 {
    font-size: var(--text-4xl);
  }
  @media (max-width: 700px) {
    .inner {
      padding: var(--sp-4) var(--sp-3) var(--sp-16);
    }
    h1 {
      font-size: var(--text-3xl);
    }
  }
</style>
