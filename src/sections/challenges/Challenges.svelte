<script lang="ts">
  // Timed controls and exams. A run survives reloads and section changes (its clock keeps
  // going, like a real test); finishing records stars and grants XP.
  import { fly, scale } from 'svelte/transition';
  import Button from '$lib/components/Button.svelte';
  import Chip from '$lib/components/Chip.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Star from '$lib/components/Star.svelte';
  import Modal from '$lib/components/Modal.svelte';
  import type { ChallengeMeta, CourseIndex, LangId } from '$lib/content/types';
  import { loadCourse } from '$lib/content/loader.svelte';
  import { DIFFICULTY } from '$lib/content/labels';
  import { emit } from '$lib/events';
  import { nav, openExercise } from '$lib/state/nav.svelte';
  import { progress } from '$lib/state/progress.svelte';
  import { languages } from '$lib/languages/registry';
  import { sfx } from '$lib/ui/audio';
  import ChallengeRun from './ChallengeRun.svelte';
  import {
    formatClock,
    loadRun,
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
    control: 'Pruebas cortas de un tema o dos, como las de cada semana.',
    certamen: 'Simulacros largos que mezclan varios temas.',
    reto: 'Problemas más abiertos para cuando quieras exigirte.',
  } as const;

  let index = $state.raw<CourseIndex | null>(null);
  // Each language world has its own instance, so `lang` never changes here.
  // svelte-ignore state_referenced_locally
  let run = $state<ChallengeRunState | null>(loadRun(lang));
  let pending = $state<ChallengeMeta | null>(null);
  let result = $state<ChallengeResult | null>(null);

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
  }

  function finish(timedOut: boolean) {
    if (!run || !challenge || !index) return;
    const total = challenge.exercises.length;
    const solved = challenge.exercises.filter((id) => run!.solved.includes(id)).length;
    const stars = starsFor(solved, total);
    const seconds = Math.round((Math.min(Date.now(), run.deadline) - run.startedAt) / 1000);
    const prev = records[challenge.id];
    const best =
      !prev ||
      solved > prev.best ||
      (solved === prev.best && stars === 3 && (prev.bestTimeS === null || seconds < prev.bestTimeS));
    records[challenge.id] = {
      best: Math.max(prev?.best ?? 0, solved),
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
          Tiempo: {minutes(result.seconds)}
          {#if result.best}· <strong class="rec">mejor resultado</strong>{/if}
        </p>
        <ul class="ex-list">
          {#each result.exercises as e (e.id)}
            <li class:ok={e.solved}>
              <Icon name={e.solved ? 'check-circle' : 'x-circle'} size={18} />
              {e.title}
            </li>
          {/each}
        </ul>
        <p class="muted small">
          {result.stars === 3
            ? 'Todo resuelto. Si quieres, inténtalo de nuevo para bajar tu tiempo.'
            : 'En Práctica puedes revisar los ejercicios que faltaron, con pistas y la solución.'}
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
                  <span class="badge">{KIND_ONE[c.kind]}</span>
                  <div class="mini-stars" aria-label="Mejor resultado: {rec?.stars ?? 0} de 3 estrellas">
                    {#each [1, 2, 3] as s (s)}<Star on={s <= (rec?.stars ?? 0)} size={18} />{/each}
                  </div>
                </div>
                <h3>{c.title}</h3>
                <p class="muted desc">{c.description}</p>
                <div class="chips">
                  <Chip size="sm" icon="timer">{c.timeLimitMin} min</Chip>
                  <Chip size="sm" icon="list-checks">{c.exercises.length} ejercicios</Chip>
                  <Chip size="sm" tone={DIFFICULTY[c.difficulty].tone}>{DIFFICULTY[c.difficulty].label}</Chip>
                </div>
                {#if mod}<p class="mod">{mod.title}</p>{/if}
                <div class="foot">
                  <span class="muted small">
                    {#if rec}
                      Tu mejor: {rec.best} de {c.exercises.length}{rec.bestTimeS !== null
                        ? ` en ${minutes(rec.bestTimeS)}`
                        : ''}, con {rec.attempts}
                      {rec.attempts === 1 ? 'intento' : 'intentos'}
                    {:else}
                      Sin intentos todavía
                    {/if}
                  </span>
                  <Button variant="primary" size="sm" icon="play" onclick={() => (pending = c)}>
                    {rec ? 'Reintentar' : 'Empezar'}
                  </Button>
                </div>
              </article>
            {/each}
          </div>
        </section>
      {/each}
    </div>
  {/if}
</div>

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
    gap: 14px;
    padding: 14px 18px;
    margin-bottom: var(--sp-5);
    border-radius: 20px;
    background: var(--sun);
    color: var(--sun-ink);
    box-shadow: inset 0 -5px 0 var(--sun-deep);
  }
  .cal {
    width: 42px;
    height: 42px;
    flex: none;
    display: grid;
    place-items: center;
    border-radius: 13px;
    background: var(--surface-1);
    color: var(--sun-text);
    box-shadow: 0 3px 0 var(--sun-deep);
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
  }
  .badge {
    font: 800 var(--text-xs) / 1 var(--font-display);
    padding: 6px 11px 7px;
    border-radius: var(--r-pill);
    background: var(--k);
    color: var(--k-ink);
    box-shadow: inset 0 -2px 0 var(--k-deep);
  }
  .mini-stars {
    display: flex;
    gap: 1px;
  }
  h3 {
    font-size: var(--text-xl);
    font-weight: 850;
  }
  .desc {
    font-size: var(--text-sm);
    flex: 1;
  }
  .chips {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }
  .mod {
    font: 700 var(--text-xs) / 1 var(--font-display);
    color: var(--ink-3);
  }
  .foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding-top: 10px;
    border-top: 1px solid var(--line);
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
  .ex-list li :global(svg) {
    color: var(--danger);
  }
  .ex-list li.ok :global(svg) {
    color: var(--success);
  }
  .actions {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    justify-content: center;
    margin-top: 8px;
  }
</style>
