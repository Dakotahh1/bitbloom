<script lang="ts">
  // One line on a results screen: your place this week, and a link to the whole board.
  import Icon from '$lib/components/Icon.svelte';
  import RankingPanel from './RankingPanel.svelte';
  import type { Standings } from './ranking.svelte';

  interface Props {
    standing: Standings | null;
    /** Why the result could not reach the ranking. */
    failed?: string;
    board: string;
    subtitle: string;
    exercises?: number;
  }
  let { standing, failed = '', board, subtitle, exercises }: Props = $props();

  let open = $state(false);
</script>

{#if standing?.week}
  <p class="rank">
    <Icon name="ranking" size={18} />
    <span>Vas en el puesto <b>{standing.week.rank}</b> de {standing.week.total} esta semana.</span>
    <button class="link" onclick={() => (open = true)}>Ver ranking</button>
  </p>
  <RankingPanel bind:open {board} {subtitle} {exercises} />
{:else if failed}
  <p class="rank off">
    <Icon name="cloud-slash" size={18} />
    <span>{failed}</span>
  </p>
{/if}

<style>
  .rank {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 6px 8px;
    color: var(--ink-2);
  }
  .rank :global(svg) {
    color: var(--sun-text);
  }
  .rank.off :global(svg) {
    color: var(--ink-3);
  }
  .rank b {
    color: var(--ink);
  }
  .link {
    font-family: var(--font-display);
    font-size: var(--text-sm);
    font-weight: 750;
    color: var(--accent-text);
  }
  .link:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
</style>
