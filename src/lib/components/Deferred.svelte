<script lang="ts" generics="T">
  // Loads a component on first render so heavy screens (the editor, the games) stay out of the
  // startup bundle. With the service worker active the chunk comes from the local cache.
  import { untrack, type Snippet } from 'svelte';
  import Icon from './Icon.svelte';
  import Button from './Button.svelte';

  interface Props {
    load: () => Promise<{ default: T }>;
    children: Snippet<[T]>;
  }
  let { load, children }: Props = $props();

  const pending = untrack(() => load());
</script>

{#await pending}
  <div class="pending" aria-busy="true" aria-label="Cargando"><span></span></div>
{:then mod}
  {@render children(mod.default)}
{:catch}
  <div class="failed" role="alert">
    <Icon name="cloud-slash" size={32} />
    <p>No se pudo cargar esta parte de la app. Revisa tu conexión y vuelve a intentarlo.</p>
    <Button size="sm" icon="arrow-clockwise" onclick={() => location.reload()}>Recargar</Button>
  </div>
{/await}

<style>
  .pending {
    height: 100%;
    min-height: 160px;
    display: grid;
    place-items: center;
  }

  /* Only shows up if loading takes long enough to notice. */
  .pending span {
    width: 10px;
    height: 10px;
    border-radius: 3px;
    background: var(--accent);
    opacity: 0;
    animation:
      appear 0.2s 0.3s forwards,
      bob 0.9s 0.3s ease-in-out infinite;
  }

  @keyframes appear {
    to {
      opacity: 1;
    }
  }

  @keyframes bob {
    50% {
      transform: translateY(-8px) rotate(45deg);
    }
  }

  .failed {
    height: 100%;
    min-height: 220px;
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 12px;
    padding: 24px;
    text-align: center;
    color: var(--ink-2);
  }

  .failed p {
    max-width: 36ch;
  }
</style>
