<script lang="ts">
  /**
   * A chunky rounded star. Filled sun with a deeper rim when earned, a quiet
   * shape when not, so ratings read on both the light and the dark canvas.
   */
  interface Props {
    on?: boolean;
    size?: number;
  }
  let { on = false, size = 18 }: Props = $props();
</script>

<svg class="star" class:on width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
  <path
    d="M12 2.6c.5 0 .9.3 1.1.7l2.3 4.7 5.1.8c1 .1 1.4 1.4.7 2.1l-3.7 3.6.9 5.1c.2 1-.9 1.8-1.8 1.3L12 18.5l-4.6 2.4c-.9.5-2-.3-1.8-1.3l.9-5.1-3.7-3.6c-.7-.7-.3-2 .7-2.1l5.1-.8 2.3-4.7c.2-.4.6-.7 1.1-.7z"
  />
</svg>

<style>
  .star {
    display: block;
    flex: none;
    overflow: visible;
  }
  path {
    fill: var(--surface-3);
    stroke: var(--surface-3);
    stroke-width: 1.6;
    stroke-linejoin: round;
  }
  .on path {
    fill: var(--sun);
    stroke: var(--sun-deep);
  }
</style>
