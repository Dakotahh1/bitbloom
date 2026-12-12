<script lang="ts">
  import Button from '$lib/components/Button.svelte';
  import { settings } from '$lib/state/settings.svelte';

  let name = $state('');
</script>

<div class="page">
  <h2>Bienvenida</h2>
  <input bind:value={name} placeholder="Tu nombre" />
  <Button
    variant="primary"
    onclick={() => {
      settings.profile.name = name;
      settings.profile.onboarded = true;
    }}>Entrar</Button
  >
</div>

<style>
  .page {
    padding: var(--sp-8);
    display: grid;
    gap: 12px;
    max-width: 400px;
  }
</style>
