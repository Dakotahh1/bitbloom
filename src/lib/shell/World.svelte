<script lang="ts">
  // One language "world". Each section is loaded and mounted the first time it is visited and
  // then only hidden, so editors, scroll positions and half-written code survive every tab switch.
  import type { LangId } from '$lib/content/types';
  import { nav, mounted, SECTIONS } from '$lib/state/nav.svelte';
  import Deferred from '$lib/components/Deferred.svelte';
  import Home from '$sections/home/Home.svelte';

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
          <Deferred load={() => import('$sections/learn/Learn.svelte')}>
            {#snippet children(Learn)}<Learn {lang} active={visible && current === s} />{/snippet}
          </Deferred>
        {:else if s === 'practicar'}
          <Deferred load={() => import('$sections/practice/Practice.svelte')}>
            {#snippet children(Practice)}<Practice {lang} active={visible && current === s} />{/snippet}
          </Deferred>
        {:else if s === 'desafios'}
          <Deferred load={() => import('$sections/challenges/Challenges.svelte')}>
            {#snippet children(Challenges)}<Challenges {lang} active={visible && current === s} />{/snippet}
          </Deferred>
        {:else if s === 'juegos'}
          <Deferred load={() => import('$sections/games/Games.svelte')}>
            {#snippet children(Games)}<Games {lang} active={visible && current === s} />{/snippet}
          </Deferred>
        {:else if s === 'progreso'}
          <Deferred load={() => import('$sections/progress/ProgressView.svelte')}>
            {#snippet children(ProgressView)}<ProgressView {lang} />{/snippet}
          </Deferred>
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
