<script lang="ts">
  // The output strip under a tour example: placeholder, running, output or error.
  interface Props {
    output?: string | null;
    error?: string | null;
    running?: boolean;
    placeholder?: string;
  }
  let {
    output = null,
    error = null,
    running = false,
    placeholder = 'La salida aparece aquí.',
  }: Props = $props();
</script>

<div class="console" class:err={!!error && !running} role="log" aria-live="polite">
  <span class="tag">Salida</span>
  {#if running}
    <span class="dim">Ejecutando…</span>
  {:else if error}
    <pre>{error}</pre>
  {:else if output !== null}
    <pre>{output}</pre>
  {:else}
    <span class="dim">{placeholder}</span>
  {/if}
</div>

<style>
  .console {
    display: grid;
    gap: 4px;
    min-height: 64px;
    padding: 10px 14px 12px;
    border-radius: 14px;
    background: var(--surface-3);
    font-family: var(--font-code);
    font-size: var(--code-size);
  }
  .tag {
    font: 700 var(--text-2xs) / 1.2 var(--font-body);
    color: var(--ink-3);
  }
  pre {
    margin: 0;
    white-space: pre-wrap;
    color: var(--ink);
  }
  .err {
    background: var(--pink-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--pink-line);
  }
  .err pre {
    color: var(--pink-text);
  }
  .dim {
    color: var(--ink-3);
    font-family: var(--font-body);
    font-size: var(--text-sm);
  }
</style>
