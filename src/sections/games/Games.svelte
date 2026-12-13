<script lang="ts">
  // Minigame hub. A running game stays mounted (and paused) while you visit other sections.
  import Icon from '$lib/components/Icon.svelte';
  import Button from '$lib/components/Button.svelte';
  import type { GamesData, LangId } from '$lib/content/types';
  import { loadGames } from '$lib/content/loader.svelte';
  import { nav } from '$lib/state/nav.svelte';
  import { progress } from '$lib/state/progress.svelte';
  import { dayKey } from '$lib/gamification/dates';
  import type { IconName } from '$lib/icons';
  import OutputRush from './OutputRush.svelte';
  import BugHunt from './BugHunt.svelte';
  import Parsons from './Parsons.svelte';
  import TypingGame from './TypingGame.svelte';
  import type { GameId } from './record';

  interface Props {
    lang: LangId;
    active?: boolean;
  }
  let { lang, active = true }: Props = $props();

  let data = $state.raw<GamesData | null>(null);
  $effect(() => {
    loadGames(lang).then((d) => (data = d));
  });

  const GAMES: {
    id: GameId;
    name: string;
    icon: IconName;
    /** Petal family of the card. */
    color: string;
    time: string;
    text: string;
    skill: string;
  }[] = [
    {
      id: 'outputRush',
      name: 'Predice la salida',
      icon: 'eye',
      color: 'c-sky',
      time: '60 s',
      text: 'Lee el código y elige lo que imprime. Las rachas multiplican los puntos.',
      skill: 'Lectura de código',
    },
    {
      id: 'bugHunt',
      name: 'Caza el bug',
      icon: 'bug',
      color: 'c-pink',
      time: '90 s',
      text: 'Cada programa tiene una línea con un error. Encuéntrala antes de que se acabe el tiempo.',
      skill: 'Depuración',
    },
    {
      id: 'parsons',
      name: 'Ordena el código',
      icon: 'puzzle-piece',
      color: 'c-lime',
      time: '5 rondas',
      text: 'Las líneas de un programa están revueltas. Ponlas en el orden correcto.',
      skill: 'Estructura',
    },
    {
      id: 'typing',
      name: 'Teclado veloz',
      icon: 'keyboard',
      color: 'c-tangerine',
      time: '1 texto',
      text: 'Escribe código real lo más rápido y exacto que puedas. La sangría se pone sola.',
      skill: 'Sintaxis',
    },
  ];

  const current = $derived(nav.worlds[lang].games.active as GameId | null);
  const paused = $derived(!active);

  function play(id: GameId) {
    nav.worlds[lang].games.active = id;
  }
  function quit() {
    nav.worlds[lang].games.active = null;
  }

  function rec(id: GameId) {
    return progress.games[`${lang}:${id}`];
  }

  // Tiny sparkline of the last plays (oldest on the left).
  function spark(history: number[]): string {
    const h = [...history].slice(0, 10).reverse();
    if (h.length < 2) return '';
    const max = Math.max(...h, 1);
    return h.map((v, i) => `${(i / (h.length - 1)) * 100},${28 - (v / max) * 24}`).join(' ');
  }

  const totalPlays = $derived(GAMES.reduce((n, g) => n + (rec(g.id)?.plays ?? 0), 0));
  const todayXp = $derived(progress.counters[`games-xp-${dayKey()}`] ?? 0);
</script>

<div class="games">
  {#if current && data}
    {#key current}
      <div class="stage">
        {#if current === 'outputRush'}
          <OutputRush {lang} items={data.outputRush} {paused} onquit={quit} />
        {:else if current === 'bugHunt'}
          <BugHunt {lang} items={data.bugHunt} {paused} onquit={quit} />
        {:else if current === 'parsons'}
          <Parsons {lang} items={data.parsons} onquit={quit} />
        {:else}
          <TypingGame {lang} items={data.typing} {paused} onquit={quit} />
        {/if}
      </div>
    {/key}
  {:else}
    <div class="hub">
      <header class="head">
        <div>
          <h1>Sala de juegos</h1>
          <p class="muted">Partidas cortas para entrenar el ojo. Dan experiencia, hasta 60 XP al día.</p>
        </div>
        <div class="meter">
          <span class="lbl">XP de juegos hoy</span>
          <span class="val">{Math.min(60, todayXp)}<small>/60</small></span>
          <span class="bar"><span style="width: {Math.min(100, (todayXp / 60) * 100)}%"></span></span>
          <span class="lbl">{totalPlays} {totalPlays === 1 ? 'partida jugada' : 'partidas jugadas'}</span>
        </div>
      </header>

      <div class="grid">
        {#each GAMES as g (g.id)}
          {@const r = rec(g.id)}
          {@const count = data?.[g.id]?.length ?? 0}
          <article class="card {g.color}" data-pip-perch>
            <div class="art" aria-hidden="true">
              <span class="ico"><Icon name={g.icon} size={34} /></span>
              <span class="time"><Icon name="timer" size={14} /> {g.time}</span>
            </div>
            <div class="info">
              <span class="skill">{g.skill}</span>
              <h2>{g.name}</h2>
              <p class="muted">{g.text}</p>
            </div>
            <div class="stats">
              <span><small>Récord</small><b>{r?.best ?? 0}</b></span>
              <span><small>Partidas</small><b>{r?.plays ?? 0}</b></span>
              {#if r && spark(r.history)}
                <svg
                  class="spark"
                  viewBox="0 0 100 30"
                  preserveAspectRatio="none"
                  aria-label="Últimas partidas"
                >
                  <polyline points={spark(r.history)} />
                </svg>
              {/if}
            </div>
            {#if count > 0}
              <Button variant="primary" icon="play" block onclick={() => play(g.id)}>Jugar</Button>
            {:else}
              <Button variant="secondary" block disabled>{data ? 'Pronto' : 'Cargando…'}</Button>
            {/if}
          </article>
        {/each}
      </div>
    </div>
  {/if}
</div>

<style>
  .games {
    height: 100%;
    min-height: 0;
    overflow: hidden;
  }
  .stage {
    height: 100%;
  }
  .hub {
    height: 100%;
    overflow: auto;
    padding: var(--sp-6) var(--sp-6) var(--sp-16);
  }
  .head {
    max-width: 1180px;
    margin: 0 auto var(--sp-6);
    display: flex;
    gap: var(--sp-6);
    align-items: flex-end;
    justify-content: space-between;
    flex-wrap: wrap;
  }
  h1 {
    font-size: var(--text-4xl);
    line-height: 1.05;
  }
  .meter {
    display: grid;
    gap: 4px;
    min-width: 220px;
    padding: 12px 16px;
    border-radius: 18px;
    background: var(--pink-soft);
  }
  .meter .lbl {
    font: 650 var(--text-xs) / 1.2 var(--font-body);
    color: var(--ink-2);
  }
  .meter .val {
    font: 800 var(--text-2xl) / 1 var(--font-display);
  }
  .meter small {
    font-size: var(--text-sm);
    color: var(--ink-3);
  }
  .bar {
    height: 8px;
    border-radius: 8px;
    background: color-mix(in oklab, var(--pink) 18%, var(--surface-1));
    overflow: hidden;
  }
  .bar span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--pink);
  }
  .grid {
    max-width: 1180px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 16px;
  }
  .card {
    /* The Play button takes the card's petal. */
    --accent: var(--petal);
    --accent-deep: var(--petal-deep);
    --accent-ink: var(--petal-ink);
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 12px 12px 14px;
    border-radius: var(--r-lg);
    background: var(--surface-1);
    box-shadow: 0 0 0 var(--bw) var(--line);
    transition: box-shadow var(--dur-2);
  }
  .card:hover {
    box-shadow: 0 0 0 var(--bw) var(--petal-line);
  }
  .art {
    position: relative;
    height: 116px;
    border-radius: 16px;
    background-color: var(--petal);
    background-image: var(--bg-texture);
    background-size: 120px;
    box-shadow: inset 0 -5px 0 var(--petal-deep);
    display: grid;
    place-items: center;
    overflow: hidden;
  }
  .ico {
    width: 70px;
    height: 70px;
    border-radius: 22px;
    display: grid;
    place-items: center;
    background: var(--surface-1);
    color: var(--petal-text);
    box-shadow: 0 5px 0 var(--petal-deep);
    transform: rotate(-6deg);
    transition: transform var(--dur-3) var(--ease-spring);
  }
  .card:hover .ico {
    transform: rotate(4deg) scale(1.08);
  }
  .time {
    position: absolute;
    right: 8px;
    top: 8px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 9px;
    border-radius: var(--r-pill);
    background: var(--surface-1);
    color: var(--ink);
    font: 750 var(--text-2xs) / 1 var(--font-display);
  }
  .info {
    display: grid;
    gap: 4px;
    flex: 1;
  }
  .skill {
    font: 750 var(--text-sm) / 1 var(--font-display);
    color: var(--petal-text);
  }
  h2 {
    font-size: var(--text-xl);
    font-weight: 850;
  }
  .info .muted {
    font-size: var(--text-sm);
  }
  .stats {
    display: flex;
    align-items: flex-end;
    gap: 16px;
    padding-top: 10px;
    border-top: 1px solid var(--line);
  }
  .stats span {
    display: grid;
  }
  .stats small {
    font: 600 var(--text-2xs) / 1.3 var(--font-body);
    color: var(--ink-3);
  }
  .stats b {
    font: 800 var(--text-xl) / 1 var(--font-display);
  }
  .spark {
    flex: 1;
    height: 30px;
  }
  .spark polyline {
    fill: none;
    stroke: var(--petal-text);
    stroke-width: 2;
    vector-effect: non-scaling-stroke;
    stroke-linejoin: round;
  }
</style>
