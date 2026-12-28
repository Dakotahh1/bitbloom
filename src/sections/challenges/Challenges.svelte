<script lang="ts">
  // Timed controls and exams. A run survives reloads and section changes (its clock keeps
  // going, like a real test); finishing records stars and grants XP.
  import { fly, scale } from 'svelte/transition';
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Star from '$lib/components/Star.svelte';
  import Modal from '$lib/components/Modal.svelte';
  import type { ChallengeMeta, CourseIndex, Exercise, LangId } from '$lib/content/types';
  import { loadCourse, loadExercise } from '$lib/content/loader.svelte';
  import CodeEditor from '$lib/editor/CodeEditor.svelte';
  import Difficulty from '$lib/components/Difficulty.svelte';
  import { emit } from '$lib/events';
  import { nav, openExercise } from '$lib/state/nav.svelte';
  import { progress } from '$lib/state/progress.svelte';
  import { languages } from '$lib/languages/registry';
  import { sfx } from '$lib/ui/audio';
  import RankLine from '$lib/ranking/RankLine.svelte';
  import RankingPanel from '$lib/ranking/RankingPanel.svelte';
  import {
    challengeBoard,
    openRun,
    rankingAvailable,
    rankingMessage,
    rankingOn,
    submitChallenge,
    type Standings,
  } from '$lib/ranking/ranking.svelte';
  import ChallengeRun from './ChallengeRun.svelte';
  import {
    formatClock,
    loadRun,
    rankResult,
    saveRun,
    starsFor,
    type ChallengeResult,
    type ChallengeRunState,
  } from './run';

  interface Props {
    lang: LangId;
    active?: boolean;
  }
  let { lang, active = true }: Props = $props();

  const KIND_ORDER = ['control', 'certamen', 'reto'] as const;
  const KIND_LABEL = { control: 'Controles', certamen: 'Certámenes', reto: 'Retos' } as const;
  const KIND_ONE = { control: 'Control', certamen: 'Certamen', reto: 'Reto' } as const;
  const KIND_TEXT = {
    control: 'Pruebas de uno o dos temas, como las del semestre.',
    certamen: 'Simulacros largos que mezclan varios temas.',
    reto: 'Problemas más abiertos para cuando quieras exigirte.',
  } as const;

  let index = $state.raw<CourseIndex | null>(null);
  // Each language world has its own instance, so `lang` never changes here.
  // svelte-ignore state_referenced_locally
  let run = $state<ChallengeRunState | null>(loadRun(lang));
  let pending = $state<ChallengeMeta | null>(null);
  // Reference solutions after a challenge: shown right away for what you solved, and on request
  // for what you did not.
  let solutionOf = $state<Exercise | null>(null);
  let revealed = $state(false);
  let result = $state<ChallengeResult | null>(null);
  let standing = $state<Standings | null>(null);
  let rankFailed = $state('');
  /** The challenge whose ranking is open. */
  let boardOf = $state<ChallengeMeta | null>(null);
  let boardOpen = $state(false);

  $effect(() => {
    loadCourse(lang).then((i) => (index = i));
  });

  const challenge = $derived(index && run ? (index.challenges.find((c) => c.id === run!.id) ?? null) : null);
  const groups = $derived(
    KIND_ORDER.map((k) => ({ kind: k, items: (index?.challenges ?? []).filter((c) => c.kind === k) })).filter(
      (g) => g.items.length,
    ),
  );
  const records = $derived(progress.langs[lang].challenges);
  const resultMeta = $derived(
    result && index ? index.challenges.find((c) => c.id === result!.id) : undefined,
  );

  // The closest control or exam in the agenda for this language, if any is coming.
  const upcoming = $derived.by(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return progress.agenda
      .filter(
        (e) =>
          !e.done && (e.kind === 'certamen' || e.kind === 'control') && (e.lang === null || e.lang === lang),
      )
      .map((e) => ({
        e,
        days: Math.round((new Date(`${e.date}T00:00:00`).getTime() - today.getTime()) / 86_400_000),
      }))
      .filter((x) => x.days >= 0 && x.days <= 21)
      .sort((a, b) => a.days - b.days)[0];
  });

  function start(c: ChallengeMeta) {
    const now = Date.now();
    run = {
      id: c.id,
      startedAt: now,
      deadline: now + c.timeLimitMin * 60_000,
      solved: [],
      current: c.exercises[0],
    };
    saveRun(lang, run);
    nav.worlds[lang].challenges.active = c.id;
    pending = null;
    result = null;
    sfx('start');
    if (rankingOn()) {
      const started = run;
      openRun(challengeBoard(lang, c.id))
        .then(
          (id) => (started.rankRun = id),
          (e) => (started.rankError = rankingMessage(e)),
        )
        .then(() => {
          if (run === started) saveRun(lang, run);
        });
    }
  }

  // Sends a finished run to the ranking, when it opened one there.
  function sendToRanking(r: ChallengeRunState, exercises: string[], solved: number) {
    standing = null;
    rankFailed = '';
    if (solved === 0) return;
    if (r.rankError) {
      rankFailed = r.rankError;
      return;
    }
    if (!r.rankRun) return;
    const { solvedAt, fails } = rankResult(r, exercises);
    submitChallenge(r.rankRun, solvedAt, fails)
      .then((s) => (standing = s))
      .catch((e) => (rankFailed = rankingMessage(e)));
  }

  function showBoard(c: ChallengeMeta) {
    boardOf = c;
    boardOpen = true;
  }

  function finish(timedOut: boolean) {
    if (!run || !challenge || !index) return;
    const total = challenge.exercises.length;
    const solved = challenge.exercises.filter((id) => run!.solved.includes(id)).length;
    const stars = starsFor(solved, total);
    const seconds = Math.round((Math.min(Date.now(), run.deadline) - run.startedAt) / 1000);
    const prev = records[challenge.id];
    // An update can leave a challenge with fewer exercises than the ones solved before.
    const prevBest = Math.min(prev?.best ?? 0, total);
    const best =
      !prev ||
      solved > prevBest ||
      (solved === prevBest && stars === 3 && (prev.bestTimeS === null || seconds < prev.bestTimeS));
    records[challenge.id] = {
      best: Math.max(prevBest, solved),
      stars: Math.max(prev?.stars ?? 0, stars),
      attempts: (prev?.attempts ?? 0) + 1,
      bestTimeS: stars === 3 ? Math.min(prev?.bestTimeS ?? Infinity, seconds) : (prev?.bestTimeS ?? null),
      lastAt: new Date().toISOString(),
    };
    result = {
      id: challenge.id,
      solved,
      total,
      stars,
      seconds,
      timedOut,
      best,
      exercises: challenge.exercises.map((id) => ({
        id,
        title: index!.exercises[id]?.title ?? id,
        solved: run!.solved.includes(id),
      })),
    };
    emit('challenge:finished', { id: challenge.id, lang, solved, total, stars });
    sendToRanking($state.snapshot(run), challenge.exercises, solved);
    run = null;
    saveRun(lang, null);
    nav.worlds[lang].challenges.active = null;
    sfx(stars > 0 ? 'achievement' : 'fail');
  }

  // A run whose time ran out while the app was closed is graded as soon as the data is here.
  $effect(() => {
    if (run && challenge && Date.now() >= run.deadline) finish(true);
    else if (run && index && !challenge) {
      run = null;
      saveRun(lang, null);
    }
  });

  async function openSolution(id: string, solved: boolean) {
    const ex = await loadExercise(lang, id);
    if (!ex) return;
    revealed = solved;
    solutionOf = ex;
  }

  function practiceInstead(id: string) {
    solutionOf = null;
    result = null;
    openExercise(id, lang);
  }

  function review(r: ChallengeResult) {
    const missing = r.exercises.filter((e) => !e.solved);
    for (const e of missing.length ? missing : r.exercises) openExercise(e.id, lang);
    result = null;
  }

  // "Control 1" already says what it is; other titles get the kind in front.
  function modalTitle(c: ChallengeMeta) {
    const kind = KIND_ONE[c.kind];
    return c.title.toLowerCase().startsWith(kind.toLowerCase()) ? c.title : `${kind}: ${c.title}`;
  }

  function minutes(s: number) {
    return formatClock(s * 1000);
  }
</script>

<div class="challenges">
  {#if run && challenge && index}
    <ChallengeRun {lang} {challenge} exercises={index.exercises} bind:run {active} onfinish={finish} />
  {:else if result}
    <div class="results-wrap">
      <div class="results" in:scale={{ start: 0.92, duration: 260 }}>
        <p class="eyebrow">{result.timedOut ? 'Se acabó el tiempo' : 'Desafío entregado'}</p>
        <div class="stars" aria-label="{result.stars} de 3 estrellas">
          {#each [1, 2, 3] as s (s)}
            <span class="star" class:on={s <= result.stars} style="--d: {s * 160}ms">
              <Star on={s <= result.stars} size={48} />
            </span>
          {/each}
        </div>
        <h2>{result.solved} de {result.total} resueltos</h2>
        <p class="muted">
          Tiempo: {minutes(result.seconds)}{#if result.best}, <strong class="rec">
              tu mejor resultado
            </strong>{/if}.
        </p>
        <RankLine
          {standing}
          failed={rankFailed}
          board={challengeBoard(lang, result.id)}
          subtitle={resultMeta ? modalTitle(resultMeta) : ''}
          exercises={result.total}
        />
        <ul class="ex-list">
          {#each result.exercises as e (e.id)}
            <li class:ok={e.solved}>
              <Icon name={e.solved ? 'check-circle' : 'x-circle'} size={18} />
              <span class="ex-title">{e.title}</span>
              <button class="sol-link" onclick={() => openSolution(e.id, e.solved)}>
                <Icon name="key" size={15} /> Solución
              </button>
            </li>
          {/each}
        </ul>
        <p class="muted small">
          {result.stars === 3
            ? 'Todo resuelto. Compara tus programas con las soluciones de referencia o inténtalo de nuevo para bajar tu tiempo.'
            : 'Cada ejercicio tiene una solución de referencia. Los que faltaron también puedes intentarlos otra vez en Práctica, con pistas.'}
        </p>
        <div class="actions">
          <Button variant="primary" icon="code" onclick={() => review(result!)}>
            {result.stars === 3 ? 'Ver mis soluciones' : 'Revisar los que faltaron'}
          </Button>
          <Button variant="ghost" onclick={() => (result = null)}>Volver a los desafíos</Button>
        </div>
      </div>
    </div>
  {:else}
    <div class="hub">
      <header class="head">
        <h1>Desafíos con tiempo</h1>
        <p class="muted">Practica como en una prueba: con reloj, sin pistas y con corrección automática.</p>
      </header>

      {#if upcoming}
        <div class="exam-banner" in:fly={{ y: 8, duration: 240 }}>
          <span class="cal"><Icon name="calendar-check" size={22} /></span>
          <p>
            <strong>{upcoming.e.title}</strong>
            {upcoming.days === 0
              ? 'es hoy'
              : upcoming.days === 1
                ? 'es mañana'
                : `es en ${upcoming.days} días`}. Un simulacro con tiempo es la mejor forma de llegar
            tranquilo.
          </p>
        </div>
      {/if}

      {#if index && groups.length === 0}
        <div class="empty">
          <Icon name="timer" size={30} />
          <p>Todavía no hay desafíos para {languages[lang].name}.</p>
        </div>
      {/if}

      {#each groups as g (g.kind)}
        <section class="group">
          <div class="g-head">
            <h2>{KIND_LABEL[g.kind]}</h2>
            <p class="muted">{KIND_TEXT[g.kind]}</p>
          </div>
          <div class="grid">
            {#each g.items as c (c.id)}
              {@const rec = records[c.id]}
              {@const mod = index?.modules.find((m) => m.id === c.moduleId)}
              <article class="card" data-kind={c.kind} data-pip-perch>
                <div class="top">
                  <h3>{c.title}</h3>
                  <div class="mini-stars" aria-label="Mejor resultado: {rec?.stars ?? 0} de 3 estrellas">
                    {#each [1, 2, 3] as s (s)}<Star on={s <= (rec?.stars ?? 0)} size={16} />{/each}
                  </div>
                </div>
                <p class="muted desc" title={mod?.title}>{c.description}</p>
                <p class="meta">
                  <span>{c.exercises.length} ejercicios en {c.timeLimitMin} min</span>
                  <Difficulty level={c.difficulty} />
                </p>
                <div class="foot">
                  <span class="muted small">
                    {#if rec}
                      Tu mejor: {Math.min(rec.best, c.exercises.length)} de {c.exercises
                        .length}{rec.bestTimeS !== null ? ` en ${minutes(rec.bestTimeS)}` : ''}
                    {:else}
                      Sin intentos todavía
                    {/if}
                  </span>
                  <span class="btns">
                    {#if rankingAvailable}
                      <Button
                        variant="ghost"
                        size="sm"
                        icon="ranking"
                        title="Ranking"
                        aria-label="Ranking de {c.title}"
                        onclick={() => showBoard(c)}
                      />
                    {/if}
                    <Button variant="primary" size="sm" icon="play" onclick={() => (pending = c)}>
                      {rec ? 'Reintentar' : 'Empezar'}
                    </Button>
                  </span>
                </div>
              </article>
            {/each}
          </div>
        </section>
      {/each}
    </div>
  {/if}
</div>

{#if rankingAvailable && boardOf}
  <RankingPanel
    bind:open={boardOpen}
    board={challengeBoard(lang, boardOf.id)}
    subtitle={modalTitle(boardOf)}
    exercises={boardOf.exercises.length}
  />
{/if}

<Modal
  open={solutionOf !== null}
  onclose={() => (solutionOf = null)}
  title={solutionOf?.title ?? ''}
  width={revealed ? '760px' : '480px'}
>
  {#if solutionOf}
    {#if revealed}
      <p class="muted small">
        Una solución posible, escrita solo con la materia que permite este desafío. Hay muchas formas
        correctas: compárala con la tuya.
      </p>
      <div class="sol-code">
        <CodeEditor value={solutionOf.solution} {lang} readonly compact label="Solución de referencia" />
      </div>
      {#if solutionOf.explanationHtml}
        <h3 class="sol-h">Por qué funciona</h3>
        <div class="prose">{@html solutionOf.explanationHtml}</div>
      {/if}
    {:else}
      <p>
        Este ejercicio quedó sin resolver. Puedes intentarlo otra vez en Práctica, con pistas, o ver la
        solución ahora.
      </p>
      <div class="actions">
        <Button variant="primary" icon="code" onclick={() => practiceInstead(solutionOf!.id)}>
          Intentarlo en Práctica
        </Button>
        <Button variant="ghost" icon="key" onclick={() => (revealed = true)}>Ver la solución</Button>
      </div>
    {/if}
  {/if}
</Modal>

<Modal
  open={pending !== null}
  onclose={() => (pending = null)}
  title={pending ? modalTitle(pending) : ''}
  width="480px"
>
  {#if pending}
    <ul class="rules">
      <li>
        <Icon name="timer" size={18} /><span>
          Tienes <strong>{pending.timeLimitMin} minutos</strong> para {pending.exercises.length} ejercicios.
        </span>
      </li>
      <li>
        <Icon name="eye-slash" size={18} /><span>No hay pistas ni soluciones mientras corre el tiempo.</span>
      </li>
      <li>
        <Icon name="play" size={18} /><span>
          Puedes ejecutar y comprobar tu código todas las veces que quieras.
        </span>
      </li>
      <li>
        <Icon name="clock" size={18} /><span>
          El reloj sigue corriendo aunque cambies de sección. Al llegar a cero, se entrega solo.
        </span>
      </li>
    </ul>
  {/if}
  {#snippet footer()}
    <Button variant="ghost" onclick={() => (pending = null)}>Ahora no</Button>
    <Button variant="primary" icon="play" onclick={() => pending && start(pending)}>Comenzar</Button>
  {/snippet}
</Modal>

<style>
  .challenges {
    height: 100%;
    min-height: 0;
    overflow: hidden;
  }
  .hub,
  .results-wrap {
    height: 100%;
    overflow: auto;
    padding: var(--sp-6) var(--sp-6) var(--sp-16);
  }
  .head,
  .group,
  .exam-banner,
  .empty {
    max-width: 1180px;
    margin: 0 auto;
  }
  .head {
    margin-bottom: var(--sp-5);
  }
  h1 {
    font-size: var(--text-4xl);
    line-height: 1.05;
  }
  .exam-banner {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    margin-bottom: var(--sp-5);
    border-radius: 16px;
    background: var(--sun-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--sun-line);
    font-size: var(--text-sm);
  }
  .cal {
    width: 34px;
    height: 34px;
    flex: none;
    display: grid;
    place-items: center;
    border-radius: 11px;
    background: var(--sun);
    color: var(--sun-ink);
    box-shadow: inset 0 -3px 0 var(--sun-deep);
  }
  .empty {
    display: grid;
    justify-items: center;
    gap: 8px;
    padding: var(--sp-10);
    color: var(--ink-3);
  }
  .group {
    margin-bottom: var(--sp-8);
  }
  .g-head {
    display: flex;
    align-items: baseline;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 12px;
  }
  .g-head h2 {
    font-size: var(--text-xl);
  }
  .g-head .muted {
    font-size: var(--text-sm);
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 16px;
  }
  .card {
    --k: var(--sky);
    --k-deep: var(--sky-deep);
    --k-ink: var(--sky-ink);
    --k-soft: var(--sky-soft);
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 16px;
    border-radius: var(--r-lg);
    background: color-mix(in oklab, var(--k-soft) 55%, var(--surface-1));
    box-shadow: 0 0 0 var(--bw) color-mix(in oklab, var(--k) 30%, var(--line));
  }
  .card[data-kind='certamen'] {
    --k: var(--pink);
    --k-deep: var(--pink-deep);
    --k-ink: var(--pink-ink);
    --k-soft: var(--pink-soft);
  }
  .card[data-kind='reto'] {
    --k: var(--tangerine);
    --k-deep: var(--tangerine-deep);
    --k-ink: var(--tangerine-ink);
    --k-soft: var(--tangerine-soft);
  }
  .card:hover {
    box-shadow: 0 0 0 var(--bw) var(--k);
  }
  .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }
  .mini-stars {
    display: flex;
    gap: 1px;
    flex: none;
  }
  h3 {
    font-size: var(--text-xl);
    font-weight: 800;
  }
  .desc {
    font-size: var(--text-sm);
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;
  }
  .meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    font-size: var(--text-xs);
    font-weight: 600;
    color: var(--ink-3);
  }
  .foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-top: auto;
    padding-top: 10px;
    border-top: 1px solid var(--line);
  }
  .btns {
    display: flex;
    align-items: center;
    gap: 6px;
    flex: none;
  }
  .small {
    font-size: var(--text-xs);
  }
  .rules {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 12px;
  }
  .rules li {
    display: flex;
    gap: 10px;
    align-items: flex-start;
  }
  .rules :global(svg) {
    flex: none;
    color: var(--accent);
    margin-top: 2px;
  }
  .results {
    max-width: 520px;
    margin: 3vh auto 0;
    display: grid;
    justify-items: center;
    text-align: center;
    gap: 10px;
    padding: var(--sp-6);
    border-radius: var(--r-xl);
    background: var(--surface-1);
    box-shadow:
      0 0 0 var(--bw) var(--line),
      0 var(--base-lg) 0 var(--shadow-hard);
  }
  .stars {
    display: flex;
    gap: 8px;
  }
  .star.on {
    animation: pop 0.45s var(--ease-spring) both;
    animation-delay: var(--d);
  }
  @keyframes pop {
    from {
      transform: scale(0.2) rotate(-40deg);
      opacity: 0;
    }
  }
  .results h2 {
    font-size: var(--text-3xl);
  }
  .rec {
    color: var(--sun-text);
  }
  .ex-list {
    list-style: none;
    padding: 0;
    margin: 6px 0;
    width: 100%;
    display: grid;
    gap: 6px;
    text-align: left;
  }
  .ex-list li {
    display: flex;
    gap: 10px;
    align-items: center;
    padding: 8px 12px;
    border-radius: var(--r-md);
    background: var(--surface-2);
    color: var(--ink-2);
  }
  .ex-list li > :global(svg) {
    flex: none;
    color: var(--danger);
  }
  .ex-list li.ok > :global(svg) {
    color: var(--success);
  }
  .ex-title {
    flex: 1;
  }
  .sol-link {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 10px;
    border: var(--bw) solid var(--line-strong);
    border-radius: var(--r-pill);
    background: var(--surface-1);
    color: var(--ink);
    font: inherit;
    font-size: var(--text-xs);
    font-weight: 600;
    cursor: pointer;
  }
  .sol-link:hover {
    background: var(--surface-3);
  }
  .sol-code {
    margin: 12px 0 16px;
    border: var(--bw) solid var(--line-strong);
    border-radius: var(--r-md);
    overflow: hidden;
  }
  .sol-h {
    margin: 0 0 6px;
    font-size: var(--text-md);
  }
  .actions {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    justify-content: center;
    margin-top: 8px;
  }
</style>
