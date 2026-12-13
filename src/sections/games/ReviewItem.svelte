<script lang="ts">
  // One program in the review at the end of a round. Misses start open, hits closed.
  import Icon from '$lib/components/Icon.svelte';
  import type { LangId } from '$lib/content/types';
  import { highlightCode } from '$lib/editor/highlight';

  interface Props {
    lang: LangId;
    ok: boolean;
    /** One line that says what happened, shown while closed. */
    summary: string;
    code: string;
    /** 1-based line to point out in the code. */
    mark?: number;
    rows?: { label: string; value: string }[];
    explain?: string;
  }
  let { lang, ok, summary, code, mark, rows = [], explain }: Props = $props();

  const lines = $derived(highlightCode(code, lang).split('\n'));
</script>

<details class="item" class:ok open={!ok}>
  <summary>
    <span class="st" aria-label={ok ? 'Correcta' : 'Incorrecta'}>
      <Icon name={ok ? 'check' : 'x'} size={14} />
    </span>
    <span class="text">{summary}</span>
    <Icon name="caret-down" size={16} />
  </summary>
  <div class="inner">
    <pre class="code"><code
        >{#each lines as line, i (i)}<span class="ln" class:mark={mark === i + 1}>{@html line || ' '}</span
          >{/each}</code
      ></pre>
    {#if rows.length}
      <dl>
        {#each rows as r (r.label)}
          <div>
            <dt>{r.label}</dt>
            <dd><code>{r.value}</code></dd>
          </div>
        {/each}
      </dl>
    {/if}
    {#if explain}<p class="explain">{explain}</p>{/if}
  </div>
</details>

<style>
  .item {
    border-radius: var(--r-lg);
    background: var(--surface-1);
    box-shadow: 0 0 0 var(--bw) var(--line);
  }
  summary {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    cursor: pointer;
    list-style: none;
    font-weight: 600;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  summary > :global(svg) {
    margin-left: auto;
    color: var(--ink-3);
    transition: transform var(--dur-2);
  }
  .item[open] summary > :global(svg) {
    transform: rotate(180deg);
  }
  .st {
    width: 24px;
    height: 24px;
    flex: none;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--pink);
    color: var(--pink-ink);
  }
  .ok .st {
    background: var(--lime);
    color: var(--lime-ink);
  }
  .text {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .inner {
    display: grid;
    gap: 10px;
    padding: 0 14px 14px;
  }
  .code {
    margin: 0;
    padding: 12px 14px;
    border-radius: var(--r-md);
    background: var(--code-bg, var(--surface-2));
    font-family: var(--font-code);
    font-size: calc(var(--code-size) * 0.93);
    line-height: var(--code-line-height);
    overflow-x: auto;
  }
  .ln {
    display: block;
    padding: 0 6px;
    margin: 0 -6px;
    border-radius: 6px;
  }
  .ln.mark {
    background: var(--pink-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--pink-line);
  }
  dl {
    display: grid;
    gap: 6px;
    margin: 0;
  }
  dl div {
    display: flex;
    gap: 10px;
    align-items: baseline;
    flex-wrap: wrap;
  }
  dt {
    min-width: 110px;
    font-size: var(--text-sm);
    color: var(--ink-2);
  }
  dd {
    margin: 0;
  }
  dd code {
    font-family: var(--font-code);
    white-space: pre-wrap;
  }
  .explain {
    color: var(--ink-2);
    line-height: 1.55;
    text-wrap: pretty;
  }
</style>
