<script lang="ts">
  // "Continue here" card: the item's icon on a petal, what kind of thing it is, its title and
  // a round play key. On a colored block (onColor) it stands on the block's deep tone.
  import type { Snippet } from 'svelte';
  import Icon from './Icon.svelte';
  import type { IconName } from '$lib/icons';

  interface Props {
    icon: IconName;
    kind: string;
    title: string;
    /** Petal family of the icon: c-sky, c-sun... Defaults to the world's accent. */
    color?: string;
    onColor?: boolean;
    onclick: () => void;
    children?: Snippet;
  }

  let { icon, kind, title, color = 'c-accent', onColor = false, onclick, children }: Props = $props();
</script>

<button class="ticket" class:on-color={onColor} {onclick}>
  <span class="petal {color}"><Icon name={icon} size={22} /></span>
  <span class="txt">
    <span class="kind">{kind}</span>
    <strong>{title}</strong>
    {#if children}<span class="meta">{@render children()}</span>{/if}
  </span>
  <span class="go" aria-hidden="true"><Icon name="play" size={18} /></span>
</button>

<style>
  .ticket {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 14px;
    text-align: left;
    padding: 14px 16px 14px 12px;
    border-radius: 20px;
    background: var(--surface-1);
    color: var(--ink);
    box-shadow:
      inset 0 0 0 var(--bw) var(--accent-line),
      0 var(--base-md) 0 var(--accent-line);
    transition:
      transform var(--dur-1) var(--ease-out),
      box-shadow var(--dur-1);
  }
  .ticket:hover {
    transform: translateY(-2px);
    box-shadow:
      inset 0 0 0 var(--bw) var(--accent-line),
      0 calc(var(--base-md) + 2px) 0 var(--accent-line);
  }
  .ticket:active {
    transform: translateY(var(--base-md));
    box-shadow: inset 0 0 0 var(--bw) var(--accent-line);
  }

  .on-color {
    box-shadow: 0 var(--base-lg) 0 var(--accent-deep);
  }
  .on-color:hover {
    box-shadow: 0 calc(var(--base-lg) + 2px) 0 var(--accent-deep);
  }
  .on-color:active {
    transform: translateY(var(--base-lg));
    box-shadow: none;
  }

  .petal {
    width: 54px;
    height: 54px;
  }
  .ticket:hover .petal::before {
    transform: rotate(45deg) scale(1.06);
  }

  .txt {
    flex: 1;
    display: grid;
    gap: 2px;
    min-width: 0;
  }
  .kind {
    font: 750 var(--text-sm) / 1.2 var(--font-display);
    color: var(--ink-3);
  }
  strong {
    font: 850 var(--text-xl) / 1.15 var(--font-display);
  }
  .meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 12px;
    font-size: var(--text-sm);
    color: var(--ink-2);
  }

  .go {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    flex: none;
    border-radius: 50%;
    background: var(--accent);
    color: var(--accent-ink);
    box-shadow: inset 0 -3px 0 var(--accent-deep);
    transition: transform var(--dur-3) var(--ease-spring);
  }
  .ticket:hover .go {
    transform: scale(1.08) rotate(-8deg);
  }
</style>
