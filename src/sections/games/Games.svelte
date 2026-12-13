<script lang="ts">
  // Minigame hub: the games in groups, a lobby to pick the level, and the game itself. A
  // running game stays mounted (and paused) while you visit other sections.
  import Icon from '$lib/components/Icon.svelte';
  import Button from '$lib/components/Button.svelte';
  import type { GamesData, LangId } from '$lib/content/types';
  import { loadGames } from '$lib/content/loader.svelte';
  import { nav } from '$lib/state/nav.svelte';
  import { progress } from '$lib/state/progress.svelte';
  import { dayKey } from '$lib/gamification/dates';
  import { GAME_XP_PER_DAY } from '$lib/gamification/engine.svelte';
  import RankingPanel from '$lib/ranking/RankingPanel.svelte';
  import { gameBoard, rankingAvailable } from '$lib/ranking/ranking.svelte';
  import OutputRush from './OutputRush.svelte';
  import BugHunt from './BugHunt.svelte';
  import Parsons from './Parsons.svelte';
  import TypingGame from './TypingGame.svelte';
  import TraceGame from './TraceGame.svelte';
  import FillGame from './FillGame.svelte';
  import PairsGame from './PairsGame.svelte';
  import { GROUPS, LEVEL_TOPICS, gameInfo } from './catalog';
  import { LEVELS, asLevel, focusNow, levelName, ofLevel } from './logic';
  import { recordKey, type GameId, type GameLevel } from './record';

  interface Props {
    lang: LangId;
    active?: boolean;
  }
  let { lang, active = true }: Props = $props();

  let data = $state.raw<GamesData | null>(null);
  $effect(() => {
    loadGames(lang).then((d) => (data = d));
  });

  const world = $derived(nav.worlds[lang].games);
  const current = $derived(gameInfo(world.active));
  const lobby = $derived(gameInfo(world.open));
  const paused = $derived(!active);
  const todayXp = $derived(Math.min(GAME_XP_PER_DAY, progress.counters[`games-xp-${dayKey()}`] ?? 0));

  /** The game whose row takes the focus when you come back from its lobby. */
  let returnTo: GameId | null = null;
  let boardOpen = $state(false);

  const levelOf = (id: GameId): GameLevel => asLevel(world.levels[id]);
  const rec = (id: GameId, level: GameLevel) => progress.games[recordKey(lang, id, level)];
  const count = (id: GameId, level: GameLevel) =>
    data ? ofLevel<{ level?: GameLevel }>(data[id], level).length : 0;

  function open(id: GameId) {
    nav.worlds[lang].games.open = id;
  }
  function close() {
    returnTo = lobby?.id ?? null;
    nav.worlds[lang].games.open = null;
  }
  function pick(id: GameId, level: GameLevel) {
    nav.worlds[lang].games.levels[id] = level;
  }
  function play() {
    if (lobby) nav.worlds[lang].games.active = lobby.id;
  }
  function quit() {
    nav.worlds[lang].games.active = null;
  }
  function focusIfReturning(id: GameId) {
    return (node: HTMLElement) => {
      if (id !== returnTo) return;
      returnTo = null;
      node.focus();
    };
  }
</script>

<div class="games">
  {#if current && data}
    {@const level = levelOf(current.id)}
    {#key current.id}
      <div class="stage {current.color}">
        {#if current.id === 'outputRush'}
          <OutputRush {lang} {level} items={data.outputRush} {paused} onquit={quit} />
        {:else if current.id === 'trace'}
          <TraceGame {lang} {level} items={data.trace} {paused} onquit={quit} />
        {:else if current.id === 'fill'}
          <FillGame {lang} {level} items={data.fill} {paused} onquit={quit} />
        {:else if current.id === 'bugHunt'}
          <BugHunt {lang} {level} items={data.bugHunt} {paused} onquit={quit} />
        {:else if current.id === 'parsons'}
          <Parsons {lang} {level} items={data.parsons} {paused} onquit={quit} />
        {:else if current.id === 'pairs'}
          <PairsGame
            {lang}
            {level}
            items={data.pairs}
            context={data.pairsContext?.[level]}
            {paused}
            onquit={quit}
          />
        {:else}
          <TypingGame {lang} {level} items={data.typing} {paused} onquit={quit} />
        {/if}
      </div>
    {/key}
  {:else if lobby}
    {@const level = levelOf(lobby.id)}
    <div class="lobby {lobby.color}">
      <div class="inner">
        <Button variant="ghost" size="sm" icon="caret-left" onclick={close}>Juegos</Button>
        <header class="lhead">
          <span class="petal"><Icon name={lobby.icon} size={24} /></span>
          <div>
            <h1 tabindex="-1" {@attach focusNow}>{lobby.name}</h1>
            <p class="muted">{lobby.line}</p>
          </div>
        </header>

        <section class="rules" aria-labelledby="rules-title" data-pip-perch>
          <h2 id="rules-title">Cómo se juega</h2>
          <ul>
            {#each lobby.rules as r (r)}<li>{r}</li>{/each}
          </ul>
        </section>

        <fieldset class="levels">
          <legend>Elige el nivel</legend>
          {#each LEVELS as l (l.id)}
            {@const r = rec(lobby.id, l.id)}
            {@const n = count(lobby.id, l.id)}
            <label class="level" class:on={level === l.id} class:off={data && n === 0}>
              <input
                type="radio"
                name="game-level"
                value={l.id}
                checked={level === l.id}
                disabled={!!data && n === 0}
                onchange={() => pick(lobby.id, l.id)}
              />
              <span class="name">{l.name}</span>
              <span class="topic">{LEVEL_TOPICS[lang][l.id]}</span>
              <span class="rec">
                {#if r?.plays}Récord {r.best}{:else if data && n === 0}Pronto{:else}Sin jugar{/if}
              </span>
            </label>
          {/each}
        </fieldset>

        <div class="go">
          <Button
            variant="primary"
            size="lg"
            icon="play"
            disabled={!data || count(lobby.id, level) === 0}
            onclick={play}
          >
            {data ? `Jugar en ${levelName(level)}` : 'Cargando…'}
          </Button>
          {#if rankingAvailable}
            <Button variant="ghost" size="lg" icon="ranking" onclick={() => (boardOpen = true)}>
              Ranking
            </Button>
          {/if}
          <span class="muted"><Icon name="timer" size={16} /> {lobby.format}</span>
        </div>
      </div>
    </div>
    {#if rankingAvailable}
      <RankingPanel
        bind:open={boardOpen}
        board={gameBoard(lang, lobby.id, level)}
        subtitle="{lobby.name}, nivel {levelName(level)}"
      />
    {/if}
  {:else}
    <div class="hub">
      <header class="head">
        <h1>Sala de juegos</h1>
        <p class="muted">
          Partidas cortas para practicar lo que aprendes, cada una en tres niveles. Hoy llevas
          <span class="nowrap">{todayXp} de {GAME_XP_PER_DAY} XP</span> de juegos.
        </p>
      </header>

      {#each GROUPS as group, gi (group.title)}
        <section class="group" aria-labelledby="group-{gi}">
          <h2 id="group-{gi}">{group.title}</h2>
          <ul class="list" data-pip-perch>
            {#each group.games as g (g.id)}
              {@const l = levelOf(g.id)}
              {@const r = rec(g.id, l)}
              <li class={g.color}>
                <button class="row" onclick={() => open(g.id)} {@attach focusIfReturning(g.id)}>
                  <span class="petal"><Icon name={g.icon} size={20} /></span>
                  <span class="text">
                    <span class="name">{g.name}</span>
                    <span class="line">{g.line}</span>
                  </span>
                  {#if r?.plays}
                    <span class="best"><small>Récord en {levelName(l)}</small><b>{r.best}</b></span>
                  {/if}
                </button>
              </li>
            {/each}
          </ul>
        </section>
      {/each}
    </div>
  {/if}
</div>

<style>
  .games {
    height: 100%;
    min-height: 0;
    overflow: hidden;
  }
  /* Inside a game and its lobby, the accent is the game's petal. */
  .stage,
  .lobby {
    --accent: var(--petal);
    --accent-deep: var(--petal-deep);
    --accent-ink: var(--petal-ink);
    --accent-text: var(--petal-text);
    --accent-soft: var(--petal-soft);
    --accent-line: var(--petal-line);
    height: 100%;
  }
  .hub,
  .lobby {
    overflow: auto;
    padding: var(--sp-6) var(--sp-6) var(--sp-16);
  }
  .hub {
    height: 100%;
  }
  .head,
  .group,
  .inner {
    max-width: 760px;
    margin: 0 auto;
  }
  .head {
    display: grid;
    gap: 6px;
    margin-bottom: var(--sp-6);
  }
  h1 {
    font-size: var(--text-4xl);
    line-height: 1.05;
  }
  .head .muted {
    max-width: 60ch;
    text-wrap: pretty;
  }
  .nowrap {
    white-space: nowrap;
  }
  .group + .group {
    margin-top: var(--sp-6);
  }
  .group h2 {
    margin-bottom: 10px;
    font-size: var(--text-lg);
  }
  .list {
    display: grid;
    margin: 0;
    padding: 0;
    list-style: none;
    border-radius: var(--r-lg);
    background: var(--surface-1);
    box-shadow: 0 0 0 var(--bw) var(--line);
    overflow: hidden;
  }
  .list li + li {
    border-top: var(--bw) solid var(--line);
  }
  .row {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 16px;
    text-align: left;
    transition: background var(--dur-1);
  }
  .row:hover {
    background: var(--petal-soft);
  }
  .row:focus-visible {
    outline-offset: -3px;
  }
  .row:hover .petal::before {
    transform: rotate(45deg) scale(1.08);
  }
  .text {
    display: grid;
    gap: 2px;
    flex: 1;
    min-width: 0;
  }
  .name {
    font: 800 var(--text-md) / 1.25 var(--font-display);
  }
  .line {
    font-size: var(--text-sm);
    color: var(--ink-2);
    text-wrap: pretty;
  }
  .best {
    display: grid;
    justify-items: end;
    flex: none;
  }
  .best small {
    font-size: var(--text-2xs);
    color: var(--ink-3);
  }
  .best b {
    font: 800 var(--text-lg) / 1.1 var(--font-display);
    font-variant-numeric: tabular-nums;
  }

  .inner {
    display: grid;
    justify-items: start;
    gap: var(--sp-5);
  }
  .lhead {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .lhead .petal {
    width: 56px;
    height: 56px;
  }
  .lhead h1 {
    font-size: var(--text-3xl);
  }
  .lhead h1:focus {
    outline: none;
  }
  .rules {
    width: 100%;
    padding: var(--sp-4) var(--sp-5);
    border-radius: var(--r-lg);
    background: var(--surface-1);
    box-shadow: 0 0 0 var(--bw) var(--line);
  }
  .rules h2,
  legend {
    font-size: var(--text-md);
    font-weight: 800;
  }
  .rules ul {
    display: grid;
    gap: 6px;
    margin: 8px 0 0;
    padding-left: 1.2em;
    line-height: 1.5;
  }
  .rules li::marker {
    color: var(--petal-text);
  }
  .levels {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
    margin: 0;
    padding: 0;
    border: 0;
  }
  legend {
    margin-bottom: 10px;
    padding: 0;
  }
  .level {
    position: relative;
    display: grid;
    align-content: start;
    gap: 4px;
    padding: 14px 16px;
    border-radius: var(--r-lg);
    background: var(--surface-1);
    box-shadow:
      inset 0 0 0 var(--bw) var(--line),
      0 var(--base-sm) 0 var(--line);
    cursor: pointer;
    transition:
      box-shadow var(--dur-1),
      background var(--dur-1);
  }
  .level input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }
  .level:has(input:focus-visible) {
    outline: 3px solid var(--accent);
    outline-offset: 2px;
  }
  .level:hover:not(.off) {
    box-shadow:
      inset 0 0 0 var(--bw) var(--petal-line),
      0 var(--base-sm) 0 var(--petal-line);
  }
  .level.on {
    background: var(--petal-soft);
    box-shadow:
      inset 0 0 0 2px var(--petal),
      0 var(--base-sm) 0 var(--petal-deep);
  }
  .level.off {
    cursor: not-allowed;
    opacity: 0.55;
  }
  .level .name {
    font-size: var(--text-lg);
  }
  .topic {
    font-size: var(--text-sm);
    color: var(--ink-2);
    text-wrap: pretty;
  }
  .rec {
    margin-top: 6px;
    font: 700 var(--text-xs) / 1.2 var(--font-display);
    color: var(--ink-3);
    font-variant-numeric: tabular-nums;
  }
  .level.on .rec {
    color: var(--petal-text);
  }
  .go {
    display: flex;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;
  }
  .go .muted {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  @media (max-width: 640px) {
    .hub,
    .lobby {
      padding: var(--sp-5) var(--sp-4) var(--sp-16);
    }
    h1 {
      font-size: var(--text-3xl);
    }
    .levels {
      grid-template-columns: 1fr;
    }
    .row {
      padding: 12px 14px;
    }
  }
</style>
