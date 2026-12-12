<script lang="ts">
  import { icons, type IconName } from '$lib/icons';

  interface Props {
    name: IconName;
    size?: number | string;
    label?: string;
    class?: string;
  }

  let { name, size = 20, label, class: cls = '' }: Props = $props();
  const dim = $derived(typeof size === 'number' ? `${size}px` : size);
</script>

<span
  class="icon {cls}"
  style:width={dim}
  style:height={dim}
  role={label ? 'img' : undefined}
  aria-label={label}
  aria-hidden={label ? undefined : 'true'}
>
  {@html icons[name]}
</span>

<style>
  .icon {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    line-height: 0;
  }

  .icon :global(svg) {
    width: 100%;
    height: 100%;
  }
</style>
