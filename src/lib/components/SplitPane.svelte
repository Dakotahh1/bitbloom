<script lang="ts">
  // Two panes with a draggable divider. The ratio is remembered per `id`.
  import type { Snippet } from 'svelte';
  import { lsGet, lsSet } from '$lib/state/persist';

  interface Props {
    id: string;
    direction?: 'row' | 'column';
    initial?: number;
    min?: number;
    max?: number;
    a: Snippet;
    b: Snippet;
  }
  let { id, direction = 'row', initial = 0.5, min = 0.2, max = 0.8, a, b }: Props = $props();

  let ratio = $state(lsGet<number>(`split:${id}`, initial));
  let box: HTMLDivElement;
  let dragging = $state(false);

  function down(e: PointerEvent) {
    dragging = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }
  function move(e: PointerEvent) {
    if (!dragging) return;
    const r = box.getBoundingClientRect();
    const v = direction === 'row' ? (e.clientX - r.left) / r.width : (e.clientY - r.top) / r.height;
    ratio = Math.min(max, Math.max(min, v));
  }
  function up() {
    if (!dragging) return;
    dragging = false;
    lsSet(`split:${id}`, ratio);
  }
  function key(e: KeyboardEvent) {
    const step = e.shiftKey ? 0.1 : 0.03;
    const back = direction === 'row' ? 'ArrowLeft' : 'ArrowUp';
    const fwd = direction === 'row' ? 'ArrowRight' : 'ArrowDown';
    if (e.key === back) ratio = Math.max(min, ratio - step);
    else if (e.key === fwd) ratio = Math.min(max, ratio + step);
    else return;
    e.preventDefault();
    lsSet(`split:${id}`, ratio);
  }
</script>

<div class="split {direction}" class:dragging bind:this={box} style="--ratio: {ratio}">
  <div class="pane first">{@render a()}</div>
  <div
    class="divider"
    role="separator"
    tabindex="0"
    aria-orientation={direction === 'row' ? 'vertical' : 'horizontal'}
    aria-valuenow={Math.round(ratio * 100)}
    aria-valuemin={Math.round(min * 100)}
    aria-valuemax={Math.round(max * 100)}
    aria-label="Cambiar el tamaño de los paneles"
    onpointerdown={down}
    onpointermove={move}
    onpointerup={up}
    onpointercancel={up}
    onkeydown={key}
  ></div>
  <div class="pane second">{@render b()}</div>
</div>

<style>
  .split {
    display: grid;
    height: 100%;
    min-height: 0;
    min-width: 0;
  }
  .split.row {
    grid-template-columns: calc(var(--ratio) * 100%) 10px minmax(0, 1fr);
  }
  .split.column {
    grid-template-rows: calc(var(--ratio) * 100%) 10px minmax(0, 1fr);
  }
  .pane {
    min-width: 0;
    min-height: 0;
    overflow: hidden;
  }
  .divider {
    position: relative;
    touch-action: none;
    cursor: col-resize;
  }
  .column .divider {
    cursor: row-resize;
  }
  .divider::after {
    content: '';
    position: absolute;
    border-radius: 4px;
    background: var(--line-strong);
    transition: background var(--dur-1);
  }
  .row .divider::after {
    inset: 40% 3px;
  }
  .column .divider::after {
    inset: 3px 40%;
  }
  .divider:hover::after,
  .divider:focus-visible::after,
  .dragging .divider::after {
    background: var(--accent);
  }
  .dragging {
    user-select: none;
  }
</style>
