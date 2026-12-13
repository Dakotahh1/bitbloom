<script lang="ts">
  // One invitation to the tour for people who used Bitbloom before it existed.
  // It lives in its own chunk: most people never see it.
  import { onMount } from 'svelte';
  import Modal from '$lib/components/Modal.svelte';
  import Button from '$lib/components/Button.svelte';

  let { open, onanswer }: { open: boolean; onanswer: (see: boolean) => void } = $props();

  // Opened after the first render: the dialog's transitions only play for a block created later.
  let mounted = $state(false);
  onMount(() => {
    mounted = true;
  });
</script>

<Modal open={open && mounted} title="Un recorrido por Bitbloom" width="440px" onclose={() => onanswer(false)}>
  <p class="invite">
    En un par de minutos te muestra cada sección con un ejemplo que puedes probar ahí mismo. Si prefieres
    verlo después, está en Ajustes.
  </p>
  {#snippet footer()}
    <Button variant="ghost" onclick={() => onanswer(false)}>Ahora no</Button>
    <Button variant="primary" icon="compass" onclick={() => onanswer(true)}>Ver el recorrido</Button>
  {/snippet}
</Modal>

<style>
  .invite {
    color: var(--ink-2);
    line-height: 1.55;
    text-wrap: pretty;
  }
</style>
