<script lang="ts">
  // The background chosen in Ajustes: a tile that repeats behind the content or, for Jardín, a strip
  // of plants along the bottom of the screen. Colors come from the theme (--bd-* on light themes,
  // the petals otherwise), so every theme gets its own version. With preview it draws a small
  // sample for the pickers in Ajustes and Progreso.
  import BackdropTile from './BackdropTile.svelte';
  import { STRIP, TILE, type BackdropId } from './backdrops';

  interface Props {
    id: BackdropId;
    preview?: boolean;
  }
  let { id, preview = false }: Props = $props();
  const uid = $props.id();

  const size = $derived(id === 'liso' ? 0 : TILE[id]);
  const strip = $derived(id === 'jardin');
</script>

{#if id !== 'liso'}
  {#if preview && strip}
    <svg class="sample" viewBox="0 0 {size} {STRIP}" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
      <BackdropTile {id} />
    </svg>
  {:else}
    <svg class="backdrop {id}" class:sample={preview} class:strip aria-hidden="true">
      <defs>
        <pattern
          id="bd-{uid}"
          width={size}
          height={strip ? STRIP : size}
          patternUnits="userSpaceOnUse"
          patternTransform={preview ? 'scale(0.5)' : undefined}
        >
          <BackdropTile {id} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#bd-{uid})" />
    </svg>
  {/if}
{/if}

<style>
  svg {
    display: block;
    pointer-events: none;
    opacity: var(--backdrop-opacity);
  }
  .backdrop:not(.sample) {
    position: fixed;
    inset: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
  }
  .strip:not(.sample) {
    inset: auto 0 0;
    height: 110px;
  }
  /* Samples in the pickers: the tile at half size and stronger, so a small box shows it. */
  .sample {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0.6;
  }

  /*
   * Pétalos al viento: the layer is one tile wider and two tiles taller than the screen and slides
   * by exactly that much, so the loop has no seam. It stops while you type code and when motion is
   * reduced.
   */
  .viento:not(.sample) {
    inset: -440px auto auto -220px;
    width: calc(100% + 220px);
    height: calc(100% + 440px);
    will-change: transform;
    animation: drift 160s linear infinite;
  }
  @keyframes drift {
    to {
      transform: translate(220px, 440px);
    }
  }
  :global(:root:has(.cm-editor.cm-focused)) .viento {
    animation-play-state: paused;
  }
  :global(:root[data-motion='reduced']) .viento {
    animation: none;
  }
  @media (prefers-reduced-motion: reduce) {
    :global(:root:not([data-motion='full'])) .viento {
      animation: none;
    }
  }
  @media (max-width: 760px) {
    .strip:not(.sample) {
      bottom: 68px;
    }
  }
</style>
