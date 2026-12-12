<script lang="ts">
  import type { LangId } from '$lib/content/types';

  interface Props {
    lang: LangId;
    active?: boolean;
  }
  let { lang }: Props = $props();
</script>

<div class="page">
  <h2>Practicar</h2>
  <p class="muted">Sección en construcción ({lang}).</p>
</div>

<style>
  .page {
    padding: var(--sp-8);
  }
</style>
