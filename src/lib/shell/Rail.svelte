<script lang="ts">
  import Icon from '$lib/components/Icon.svelte';
  import Logo from '$lib/brand/Logo.svelte';
  import LangSwitcher from './LangSwitcher.svelte';
  import { nav, go, openGlobal, world, type SectionId } from '$lib/state/nav.svelte';
  import { lsGet, lsSet } from '$lib/state/persist';
  import type { IconName } from '$lib/icons';

  const items: { id: SectionId; label: string; icon: IconName; hint: string }[] = [
    { id: 'inicio', label: 'Inicio', icon: 'house', hint: 'Tu día de estudio' },
    { id: 'aprender', label: 'Aprender', icon: 'book-open-text', hint: 'Lecciones por tema' },
    { id: 'practicar', label: 'Practicar', icon: 'code', hint: 'Ejercicios con corrección automática' },
    { id: 'desafios', label: 'Desafíos', icon: 'timer', hint: 'Controles y certámenes con tiempo' },
    { id: 'juegos', label: 'Juegos', icon: 'game-controller', hint: 'Minijuegos de programación' },
    { id: 'progreso', label: 'Progreso', icon: 'chart-line-up', hint: 'Logros, estadísticas y agenda' },
  ];

  let expanded = $state(lsGet('railExpanded', true));
  $effect(() => lsSet('railExpanded', expanded));

  // Pip's left corner is next to the rail, so it needs to know how wide the rail is.
  $effect(() => {
    const width = expanded ? 'var(--rail-w-open)' : 'var(--rail-w)';
    document.documentElement.style.setProperty('--rail-current', width);
  });

  const active = $derived(nav.global ? null : world().section);
</script>

<nav class="rail" class:expanded aria-label="Navegación principal">
  <div class="brand">
    <Logo size={34} />
    {#if expanded}<span class="word">bitbloom</span>{/if}
  </div>

  <LangSwitcher {expanded} />

  <ul class="items">
    {#each items as it (it.id)}
      <li>
        <button
          class="item"
          class:active={active === it.id}
          aria-current={active === it.id ? 'page' : undefined}
          title={expanded ? it.hint : `${it.label}: ${it.hint}`}
          onclick={() => go(it.id)}
          data-tour={it.id}
        >
          <span class="ic"><Icon name={it.icon} size={21} /></span>
          {#if expanded}<span class="lbl">{it.label}</span>{/if}
        </button>
      </li>
    {/each}
  </ul>

  <div class="bottom">
    <button
      class="item"
      class:active={nav.global === 'ajustes'}
      onclick={() => openGlobal('ajustes')}
      title="Ajustes"
      data-tour="ajustes"
    >
      <span class="ic"><Icon name="sliders" size={22} /></span>
      {#if expanded}<span class="lbl">Ajustes</span>{/if}
    </button>
    <button
      class="item"
      class:active={nav.global === 'acerca'}
      onclick={() => openGlobal('acerca')}
      title="Acerca de Bitbloom"
    >
      <span class="ic"><Icon name="info" size={22} /></span>
      {#if expanded}<span class="lbl">Acerca de</span>{/if}
    </button>
    <button
      class="item collapse"
      onclick={() => (expanded = !expanded)}
      title={expanded ? 'Contraer menú' : 'Expandir menú'}
      aria-label={expanded ? 'Contraer menú' : 'Expandir menú'}
    >
      <span class="ic"><Icon name={expanded ? 'caret-left' : 'caret-right'} size={18} /></span>
      {#if expanded}<span class="lbl small">Contraer</span>{/if}
    </button>
    {#if expanded}
      <a class="signature" href="https://github.com/Dakotahh1" target="_blank" rel="noopener">
        <Icon name="github-logo" size={15} />
        <span>hecho por <strong>Dakotahh1</strong></span>
      </a>
    {/if}
  </div>
</nav>

<style>
  /* The rail takes a light wash of the current language's petal. */
  .rail {
    position: relative;
    z-index: var(--z-rail);
    display: flex;
    flex-direction: column;
    gap: 14px;
    width: var(--rail-w);
    height: 100dvh;
    padding: 16px 12px 14px;
    background: color-mix(in oklab, var(--accent) 7%, var(--surface-1));
    box-shadow: inset -1px 0 0 color-mix(in oklab, var(--accent) 20%, var(--line));
    transition:
      width var(--dur-3) var(--ease-out),
      background-color var(--dur-3);
  }

  .rail.expanded {
    width: var(--rail-w-open);
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 9px;
    height: 40px;
    padding: 0 4px;
  }

  .rail:not(.expanded) .brand {
    justify-content: center;
    padding: 0;
  }

  .word {
    font-family: var(--font-brand);
    font-weight: 900;
    font-size: 1.42rem;
    letter-spacing: -0.035em;
  }

  .items {
    list-style: none;
    margin: 4px 0 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .item {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    height: 46px;
    padding: 0 8px;
    border: none;
    border-radius: 14px;
    background: transparent;
    color: var(--ink-2);
    font-family: var(--font-display);
    font-weight: 700;
    font-size: var(--text-md);
    text-align: left;
    transition:
      background-color var(--dur-2) var(--ease-out),
      color var(--dur-2),
      transform var(--dur-1);
  }

  .rail:not(.expanded) .item {
    justify-content: center;
    padding: 0;
  }

  .item:hover {
    background: color-mix(in oklab, var(--accent) 10%, var(--surface-2));
    color: var(--ink);
  }

  .item:active {
    transform: scale(0.97);
  }

  .item.active {
    background: var(--accent-soft);
    color: var(--ink);
  }

  /* The current section's icon sits on a petal, like the logo. */
  .ic {
    position: relative;
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    flex: none;
    isolation: isolate;
    transition: transform var(--dur-3) var(--ease-spring);
  }

  .ic::before {
    content: '';
    position: absolute;
    inset: 3px;
    z-index: -1;
    border-radius: 32%;
    background: var(--accent);
    box-shadow: 0 var(--base-sm) 0 var(--accent-deep);
    transform: rotate(45deg) scale(0);
    transition: transform var(--dur-3) var(--ease-spring);
  }

  .item.active .ic {
    color: var(--accent-ink);
  }

  .item.active .ic::before {
    transform: rotate(45deg) scale(1);
  }

  .item:hover:not(.active) .ic {
    transform: translateY(-1px) rotate(-8deg);
  }

  .bottom {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .collapse {
    height: 38px;
    color: var(--ink-3);
  }

  .small {
    font-size: var(--text-sm);
  }

  .signature {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 10px;
    padding: 9px 12px;
    border-radius: 14px;
    font-size: var(--text-xs);
    color: var(--ink-3);
    text-decoration: none;
    background: color-mix(in oklab, var(--pink) 10%, transparent);
    transition:
      background-color var(--dur-2),
      color var(--dur-2);
  }

  .signature:hover {
    color: var(--ink);
    background: var(--pink-soft);
  }

  .signature strong {
    font-family: var(--font-display);
    font-weight: 800;
    color: var(--pink-text);
  }

  @media (max-width: 760px) {
    .rail {
      position: fixed;
      inset: auto 0 0 0;
      width: 100% !important;
      height: 68px;
      flex-direction: row;
      align-items: center;
      padding: 8px;
      box-shadow: inset 0 1px 0 color-mix(in oklab, var(--accent) 20%, var(--line));
    }

    .brand,
    .bottom,
    .rail :global(.switcher) {
      display: none;
    }

    .items {
      flex-direction: row;
      justify-content: space-around;
      width: 100%;
      margin: 0;
    }

    .items li {
      flex: 1;
    }

    .item {
      justify-content: center;
      padding: 0;
    }

    .item.active {
      background: transparent;
    }

    .lbl {
      display: none;
    }
  }
</style>
