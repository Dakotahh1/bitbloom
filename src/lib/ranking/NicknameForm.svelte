<script lang="ts">
  // Choose or change the nickname shown in the ranking.
  import Button from '$lib/components/Button.svelte';
  import { ranking, saveNickname, RankingError } from './ranking.svelte';

  interface Props {
    /** Called after the nickname is saved. */
    onsaved?: (nickname: string) => void;
  }
  let { onsaved }: Props = $props();

  const fieldId = `nick-${Math.random().toString(36).slice(2, 8)}`;
  let value = $state(ranking.me?.nickname ?? '');
  let error = $state('');
  let saving = $state(false);

  const changed = $derived(value.trim() !== (ranking.me?.nickname ?? ''));

  async function save(e: SubmitEvent) {
    e.preventDefault();
    const nick = value.trim().replace(/\s+/g, ' ');
    if (nick.length < 3 || nick.length > 16) {
      error = 'El apodo debe tener entre 3 y 16 caracteres.';
      return;
    }
    saving = true;
    error = '';
    try {
      await saveNickname(nick);
      value = ranking.me?.nickname ?? nick;
      onsaved?.(value);
    } catch (err) {
      error = err instanceof RankingError ? err.message : 'No se pudo guardar el apodo.';
    } finally {
      saving = false;
    }
  }
</script>

<form class="nick" onsubmit={save} novalidate>
  <label for={fieldId}>{ranking.me ? 'Tu apodo' : 'Elige un apodo'}</label>
  <div class="row">
    <input
      id={fieldId}
      bind:value
      maxlength="16"
      autocomplete="nickname"
      spellcheck="false"
      placeholder="Entre 3 y 16 caracteres"
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={error ? `${fieldId}-error` : undefined}
    />
    <Button type="submit" variant={ranking.me ? 'ghost' : 'primary'} disabled={saving || !changed}>
      {saving ? 'Guardando…' : ranking.me ? 'Guardar' : 'Unirme'}
    </Button>
  </div>
  {#if error}<p class="error" id="{fieldId}-error" role="alert">{error}</p>{/if}
</form>

<style>
  .nick {
    display: grid;
    gap: 6px;
  }
  label {
    font-weight: 600;
  }
  .row {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
  input {
    flex: 1 1 180px;
    min-width: 0;
    padding: 9px 12px;
    border-radius: var(--r-md);
    border: var(--bw) solid var(--line);
    background: var(--surface-2);
    color: var(--ink);
    font: inherit;
  }
  input:focus-visible {
    outline: none;
    border-color: var(--accent);
  }
  input[aria-invalid='true'] {
    border-color: var(--danger);
  }
  .error {
    font-size: var(--text-sm);
    color: var(--danger);
  }
</style>
