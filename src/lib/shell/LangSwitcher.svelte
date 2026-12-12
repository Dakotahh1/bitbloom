<script lang="ts">
  import { fly } from 'svelte/transition';
  import { backOut } from 'svelte/easing';
  import { languages, languageOrder, comingSoon } from '$lib/languages/registry';
  import { nav, setLang } from '$lib/state/nav.svelte';
  import Icon from '$lib/components/Icon.svelte';

  interface Props {
    expanded: boolean;
  }
  let { expanded }: Props = $props();

  let open = $state(false);
  let root = $state<HTMLDivElement>();
  const current = $derived(languages[nav.lang]);

  function onWindowClick(e: MouseEvent) {
    if (open && root && !root.contains(e.target as Node)) open = false;
  }

  function choose(id: (typeof languageOrder)[number]) {
    open = false;
    setLang(id);
  }
</script>

<svelte:window onclick={onWindowClick} onkeydown={(e) => e.key === 'Escape' && (open = false)} />

<div class="switcher" bind:this={root}>
  <button
    class="current"
    class:expanded
    onclick={() => (open = !open)}
    aria-haspopup="menu"
    aria-expanded={open}
    title="Cambiar de lenguaje"
  >
    <span class="badge lang-{current.id}">{current.badge}</span>
    {#if expanded}
      <span class="txt">
        <strong>{current.name}</strong>
        <small>{current.course}</small>
      </span>
      <Icon name="caret-down" size={14} />
    {/if}
  </button>

  {#if open}
    <div class="menu" role="menu" transition:fly={{ y: -8, duration: 220, easing: backOut }}>
      <p class="eyebrow">Lenguajes disponibles</p>
      {#each languageOrder as id (id)}
        {@const l = languages[id]}
        <button class="item" role="menuitemradio" aria-checked={nav.lang === id} onclick={() => choose(id)}>
          <span class="badge lang-{id}">{l.badge}</span>
          <span class="txt">
            <strong>{l.name}</strong>
            <small>{l.course}</small>
          </span>
          {#if nav.lang === id}<Icon name="check" size={16} />{/if}
        </button>
      {/each}
      <p class="eyebrow soon-title">Próximamente</p>
      <div class="soon">
        {#each comingSoon as s (s.name)}
          <span class="soon-item" title="{s.name}: en preparación">
            <span class="badge ghost">{s.badge}</span>{s.name}
          </span>
        {/each}
        <span class="soon-item more">y más lenguajes...</span>
      </div>
    </div>
  {/if}
</div>

<style>
  .switcher {
    position: relative;
  }

  .current {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 7px;
    border: none;
    border-radius: 18px;
    background: var(--surface-1);
    color: var(--ink);
    text-align: left;
    box-shadow:
      inset 0 0 0 var(--bw) var(--accent-line),
      0 var(--base-sm) 0 var(--accent-line);
    transition:
      transform var(--dur-1) var(--ease-out),
      box-shadow var(--dur-1);
  }

  .current:hover {
    transform: translateY(-1px);
  }

  .current:active {
    transform: translateY(var(--base-sm));
    box-shadow: inset 0 0 0 var(--bw) var(--accent-line);
  }

  .current:not(.expanded) {
    justify-content: center;
    padding: 6px;
  }

  .badge {
    display: grid;
    place-items: center;
    flex: none;
    width: 38px;
    height: 38px;
    border-radius: 12px;
    font-family: var(--font-display);
    font-weight: 900;
    font-size: 15px;
  }

  .lang-c {
    background: var(--sky);
    color: var(--sky-ink);
    box-shadow: inset 0 -3px 0 var(--sky-deep);
  }

  .lang-python {
    background: var(--sun);
    color: var(--sun-ink);
    box-shadow: inset 0 -3px 0 var(--sun-deep);
  }

  .badge.ghost {
    width: 28px;
    height: 28px;
    font-size: 11px;
    border-radius: 9px;
    background: var(--surface-3);
    color: var(--ink-3);
    box-shadow: none;
  }

  .txt {
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;
    line-height: 1.2;
  }

  .txt strong {
    font-family: var(--font-display);
    font-size: var(--text-md);
    font-weight: 800;
  }

  .txt small {
    color: var(--ink-3);
    font-size: var(--text-2xs);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .menu {
    position: absolute;
    top: calc(100% + 10px);
    left: 0;
    width: 280px;
    padding: 12px;
    border-radius: var(--r-lg);
    background: var(--surface-1);
    box-shadow:
      0 0 0 var(--bw) var(--line),
      0 var(--base-md) 0 var(--shadow-hard),
      var(--shadow-soft);
    z-index: 50;
  }

  .eyebrow {
    padding: 2px 6px 8px;
  }

  .soon-title {
    margin-top: 8px;
  }

  .item {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 8px;
    border: none;
    border-radius: var(--r-md);
    background: transparent;
    text-align: left;
  }

  .item:hover {
    background: var(--surface-2);
  }

  .soon {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 6px 4px;
  }

  .soon-item {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--ink-3);
    font-size: var(--text-sm);
  }

  .more {
    padding-left: 38px;
  }
</style>
