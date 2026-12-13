<script lang="ts">
  // A highlighted snippet with at most one blank you can type a number into.
  import { highlightCode } from '$lib/editor/highlight';
  import type { LangId } from '$lib/content/types';

  interface Props {
    code: string;
    lang: LangId;
    /** Name of the blank in the code, written there as {{name}}. */
    blank?: string;
    value?: string;
    /** Width of the blank, in characters. */
    chars?: number;
    label?: string;
    onedit?: () => void;
  }
  let { code, lang, blank, value = $bindable(''), chars = 3, label = 'Valor', onedit }: Props = $props();

  // Highlight the whole program with a stand-in number, then cut it out, so the code
  // around the blank keeps the colors it has in the editor.
  const MARK = '424242';
  const parts = $derived.by(() => {
    if (!blank) return [highlightCode(code, lang)];
    const html = highlightCode(code.replaceAll(`{{${blank}}}`, MARK), lang);
    return html.split(new RegExp(`<span class="[^"]*">${MARK}</span>|${MARK}`));
  });

  function oninput(e: Event & { currentTarget: HTMLInputElement }) {
    // Digits only, and no leading zeros: C reads them as octal and Python rejects them.
    const digits = e.currentTarget.value
      .replace(/\D/g, '')
      .slice(0, chars)
      .replace(/^0+(?=\d)/, '');
    e.currentTarget.value = digits;
    value = digits;
    onedit?.();
  }
</script>

<!-- prettier-ignore -->
<pre class="code"><code>{@html parts[0]}{#if parts.length > 1}<input class="blank" class:empty={!value} style:--w={chars} type="text" inputmode="numeric" autocomplete="off" spellcheck="false" aria-label={label} {value} {oninput} />{@html parts[1]}{/if}</code></pre>

<style>
  .code {
    margin: 0;
    padding: 14px 16px;
    border-radius: 16px;
    background: var(--code-bg, var(--surface-2));
    box-shadow: inset 0 0 0 var(--bw) var(--line);
    font-family: var(--font-code);
    font-size: var(--code-size);
    line-height: var(--code-line-height);
    overflow-x: auto;
    tab-size: 4;
  }
  @media (max-width: 480px) {
    .code {
      padding: 12px;
      font-size: min(var(--code-size), 13px);
    }
  }
  .blank {
    width: calc(var(--w) * 1ch + 14px);
    padding: 0 6px;
    margin: 0 1px;
    border: 0;
    border-radius: 7px;
    font: inherit;
    line-height: 1.45;
    text-align: center;
    color: var(--tok-number);
    background: color-mix(in oklab, var(--petal, var(--accent)) 16%, transparent);
    box-shadow: inset 0 0 0 var(--bw) var(--petal-line, var(--accent-line));
    outline: none;
    transition: box-shadow var(--dur-1);
  }
  .blank.empty {
    box-shadow: inset 0 0 0 var(--bw) var(--petal, var(--accent));
    animation: nudge 1.6s var(--ease-out) infinite;
  }
  .blank:focus-visible {
    box-shadow:
      inset 0 0 0 var(--bw) var(--petal-text, var(--accent-text)),
      0 0 0 3px color-mix(in oklab, var(--petal, var(--accent)) 35%, transparent);
  }
  @keyframes nudge {
    50% {
      background: color-mix(in oklab, var(--petal, var(--accent)) 34%, transparent);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    :global(:root:not([data-motion='full'])) .blank.empty {
      animation: none;
    }
  }
  :global(:root[data-motion='reduced']) .blank.empty {
    animation: none;
  }
</style>
