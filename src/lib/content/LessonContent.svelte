<script lang="ts">
  // Renders build-time HTML and turns its placeholders into live components.
  import { mount, unmount } from 'svelte';
  import RunnableSnippet from './RunnableSnippet.svelte';
  import Quiz from './Quiz.svelte';
  import type { LangId } from './types';
  import { snippetWorld } from '$lib/languages/registry';

  interface Props {
    html: string;
    lang: LangId;
    interactive?: boolean;
  }
  let { html, lang, interactive = true }: Props = $props();
  let root: HTMLDivElement;

  $effect(() => {
    void html;
    if (!interactive) return;
    const comps: Record<string, unknown>[] = [];
    for (const node of root.querySelectorAll<HTMLElement>('.runnable')) {
      const code = node.dataset.code ?? '';
      const l = snippetWorld(node.dataset.lang, lang);
      // The snippet takes the color of the world it runs in.
      node.dataset.lang = l;
      node.replaceChildren();
      comps.push(mount(RunnableSnippet, { target: node, props: { lang: l, code } }));
    }
    for (const node of root.querySelectorAll<HTMLElement>('.quiz')) {
      try {
        const data = JSON.parse(node.dataset.quiz ?? '{}');
        node.replaceChildren();
        comps.push(mount(Quiz, { target: node, props: data }));
      } catch {
        /* malformed quiz: leave it empty */
      }
    }
    return () => comps.forEach((c) => unmount(c));
  });
</script>

<div class="prose" bind:this={root}>{@html html}</div>
