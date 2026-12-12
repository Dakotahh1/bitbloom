<script lang="ts">
  // One language "world". Each section is mounted the first time it is visited and then only
  // hidden, so editors, scroll positions and half-written code survive every tab switch.
  import type { LangId } from '$lib/content/types';
  import { nav, mounted, SECTIONS } from '$lib/state/nav.svelte';
  import Home from '$sections/home/Home.svelte';
  import Learn from '$sections/learn/Learn.svelte';
  import Practice from '$sections/practice/Practice.svelte';
  import Challenges from '$sections/challenges/Challenges.svelte';
  import Games from '$sections/games/Games.svelte';
  import ProgressView from '$sections/progress/ProgressView.svelte';

  interface Props {
    lang: LangId;
  }
  let { lang }: Props = $props();

  const visible = $derived(nav.lang === lang && nav.global === null);
  const current = $derived(nav.worlds[lang].section);
</script>

<div class="world" data-lang={lang} hidden={!visible}>
  {#each SECTIONS as s (s)}
    {#if mounted.sections[lang].includes(s)}
      <div class="section section-{s}" hidden={current !== s}>
        {#if s === 'inicio'}
          <Home {lang} />
        {:else if s === 'aprender'}
          <Learn {lang} active={visible && current === s} />
        {:else if s === 'practicar'}
          <Practice {lang} active={visible && current === s} />
        {:else if s === 'desafios'}
          <Challenges {lang} active={visible && current === s} />
        {:else if s === 'juegos'}
          <Games {lang} active={visible && current === s} />
        {:else if s === 'progreso'}
          <ProgressView {lang} />
        {/if}
      </div>
    {/if}
  {/each}
</div>

<style>
  .world,
  .section {
    height: 100%;
    min-height: 0;
  }

  .world[hidden],
  .section[hidden] {
    display: none;
  }
</style>
