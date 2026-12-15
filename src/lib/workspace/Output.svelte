<script lang="ts">
  // Program output as a terminal shows it: the lines it read stand out, and the charts it drew
  // appear where it showed them.
  import { toBlocks, type Segment } from './transcript';
  import type { Figure } from '$lib/runtimes/types';

  interface Props {
    segments: Segment[];
    /** Blinking cursor after the last line, while the program runs. */
    cursor?: boolean;
    /** Tables: long lines scroll sideways instead of wrapping, so columns stay aligned. */
    tables?: boolean;
  }
  let { segments, cursor = false, tables = false }: Props = $props();

  const blocks = $derived(toBlocks(segments));
  const endsInText = $derived(blocks.at(-1)?.kind === 'text');

  function alt(f: Figure, n: number) {
    if (f.name) return `Imagen guardada en ${f.name}`;
    return f.title ? `Gráfico ${n}: ${f.title}` : `Gráfico ${n} del programa`;
  }
</script>

{#each blocks as b, i (i)}
  {#if b.kind === 'text'}
    <pre class="out" class:tables>{#each b.segments as s, j (j)}{#if s.kind === 'in'}<span class="echo"
            >{s.text}</span
          >{:else if s.kind === 'out'}{s.text}{/if}{/each}{#if cursor && i === blocks.length - 1}<span
          class="cursor"></span>{/if}</pre>
  {:else}
    <figure class="chart">
      <img
        src={b.figure.src}
        width={b.figure.width}
        height={b.figure.height}
        alt={alt(b.figure, blocks.slice(0, i + 1).filter((x) => x.kind === 'fig').length)}
        decoding="async"
      />
      {#if b.figure.name}<figcaption>{b.figure.name}</figcaption>{/if}
    </figure>
  {/if}
{/each}
{#if cursor && !endsInText}<pre class="out"><span class="cursor"></span></pre>{/if}

<style>
  pre {
    margin: 0;
    font: inherit;
    white-space: pre-wrap;
    word-break: break-word;
  }
  pre.tables {
    white-space: pre;
    word-break: normal;
    overflow-x: auto;
  }
  .echo {
    color: var(--accent-text);
    font-weight: 700;
  }
  .cursor {
    display: inline-block;
    width: 0.6em;
    height: 1.1em;
    vertical-align: text-bottom;
    background: var(--accent);
    animation: blink 1s steps(1) infinite;
  }
  @keyframes blink {
    50% {
      opacity: 0;
    }
  }
  .chart {
    margin: 10px 0;
    max-width: 100%;
  }
  .chart img {
    display: block;
    max-width: 100%;
    height: auto;
    border-radius: 12px;
    background: #fff;
    box-shadow: 0 0 0 var(--bw) var(--line);
  }
  .chart figcaption {
    margin-top: 6px;
    font: 600 var(--text-2xs) / 1.3 var(--font-body);
    color: var(--ink-3);
  }
</style>
