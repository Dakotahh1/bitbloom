<script lang="ts">
  // Personal dashboard, kept short on purpose: what to do next, today's goal and, when
  // something is coming, the agenda. Stats, the week and achievements live in Progreso.
  import Icon from '$lib/components/Icon.svelte';
  import Bloom from '$lib/components/Bloom.svelte';
  import Ticket from '$lib/components/Ticket.svelte';
  import Pip from '$lib/companion/Pip.svelte';
  import type { Difficulty as Level, LangId } from '$lib/content/types';
  import { courses, loadCourse } from '$lib/content/loader.svelte';
  import { languages } from '$lib/languages/registry';
  import { go, nav, openExercise, openLesson } from '$lib/state/nav.svelte';
  import { progress } from '$lib/state/progress.svelte';
  import { settings } from '$lib/state/settings.svelte';
  import { dueReviews } from '$lib/gamification/engine.svelte';
  import { levelInfo, STAGES, stageForLevel } from '$lib/gamification/levels';
  import { dayKey, daysBetween, parseDay } from '$lib/gamification/dates';
  import type { AccessoryId, BodyId, LeafId } from '$lib/companion/looks';
  import type { IconName } from '$lib/icons';

  interface Props {
    lang: LangId;
  }
  let { lang }: Props = $props();

  $effect(() => {
    loadCourse(lang).catch(() => {});
  });

  const course = $derived(courses[lang]);
  const lp = $derived(progress.langs[lang]);
  const today = $derived(dayKey());
  const day = $derived(progress.activity[today] ?? { xp: 0, solved: 0, runs: 0, minutes: 0 });
  const goal = $derived(settings.learning.dailyGoal);
  const lvl = $derived(levelInfo(progress.xp));
  const stage = $derived(stageForLevel(lvl.level));
  const nextStage = $derived(STAGES[stage.index + 1]);

  const greeting = $derived.by(() => {
    const h = new Date().getHours();
    return h >= 5 && h < 12 ? 'Buenos días' : h >= 12 && h < 20 ? 'Buenas tardes' : 'Buenas noches';
  });
  const dateLabel = (() => {
    const d = new Date().toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' });
    return d.charAt(0).toUpperCase() + d.slice(1).replace(',', '');
  })();

  type Step = {
    kind: 'lesson' | 'exercise' | 'review' | 'done';
    title: string;
    /** Where it comes from or why it is suggested, in plain words. */
    sub: string;
    icon: IconName;
    go: () => void;
    tag?: string;
    /** Petal family of the badge. */
    color: string;
    difficulty?: Level;
    xp?: number;
    minutes?: number;
  };

  const steps = $derived.by((): Step[] => {
    if (!course) return [];
    const out: Step[] = [];
    const seen = new Set<string>();
    for (const id of dueReviews(lang).slice(0, 1)) {
      const ex = course.exercises[id];
      if (!ex) continue;
      seen.add(id);
      out.push({
        kind: 'review',
        title: ex.title,
        sub: 'Repaso programado: vuelve a resolverlo sin mirar',
        icon: 'repeat',
        go: () => openExercise(id, lang),
        tag: 'Repasar',
        color: 'c-sky',
      });
    }
    const last = lp.lastExercise;
    if (last && course.exercises[last] && lp.exercises[last]?.status !== 'resuelto' && !seen.has(last)) {
      seen.add(last);
      out.push({
        kind: 'exercise',
        title: course.exercises[last].title,
        sub: 'Lo dejaste a medias',
        icon: 'play-circle',
        go: () => openExercise(last, lang),
        tag: 'Continuar',
        color: 'c-tangerine',
      });
    }
    for (const m of course.modules) {
      for (const t of m.topics) {
        if (out.length >= 3) break;
        const unread = t.lessons.find((l) => !lp.lessons[l.id]);
        if (unread) {
          out.push({
            kind: 'lesson',
            title: unread.title,
            sub: t.title,
            icon: 'book-open-text',
            go: () => openLesson(t.id, unread.id, lang),
            tag: 'Leer',
            color: 'c-grape',
            minutes: unread.minutes,
          });
          continue;
        }
        const ex = t.exercises
          .map((id) => course.exercises[id])
          .find((e) => e && lp.exercises[e.id]?.status !== 'resuelto' && !seen.has(e.id));
        if (ex) {
          seen.add(ex.id);
          out.push({
            kind: 'exercise',
            title: ex.title,
            sub: t.title,
            icon: 'code',
            go: () => openExercise(ex.id, lang),
            tag: 'Practicar',
            color: 'c-tangerine',
            difficulty: ex.difficulty,
            xp: ex.xp,
          });
        }
      }
    }
    if (!out.length)
      out.push({
        kind: 'done',
        title: 'Completaste todo el curso',
        sub: 'Pon a prueba lo aprendido en los desafíos',
        icon: 'trophy',
        go: () => go('desafios'),
        color: 'c-sun',
      });
    return out.slice(0, 4);
  });

  /** The list under the hero: the remaining steps, completed with lighter suggestions. */
  const moreSteps = $derived.by((): Step[] => {
    const rest = steps.slice(1);
    const extras: Step[] = [
      {
        kind: 'done',
        title: 'Entrena el ojo',
        sub: 'Minijuegos de 2 minutos: predice salidas y caza bugs',
        icon: 'game-controller',
        go: () => go('juegos'),
        tag: 'Jugar',
        color: 'c-pink',
      },
      {
        kind: 'done',
        title: 'Simula un control',
        sub: 'Ejercicios con tiempo, como en la prueba',
        icon: 'timer',
        go: () => go('desafios'),
        tag: 'Probar',
        color: 'c-grape',
      },
    ];
    for (const e of extras) if (rest.length < 2) rest.push(e);
    return rest.slice(0, 2);
  });

  const agenda = $derived(
    progress.agenda
      .filter((e) => !e.done && e.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 3)
      .map((e) => ({ ...e, days: daysBetween(today, e.date) })),
  );

  function openAgenda() {
    nav.worlds[lang].progress.tab = 'agenda';
    go('progreso');
  }

  function when(days: number) {
    return days === 0 ? 'Hoy' : days === 1 ? 'Mañana' : `En ${days} días`;
  }
</script>

<div class="home">
  <section class="hero scallop-b" data-pip-perch>
    <div class="hello">
      <p class="hello-date">{dateLabel}</p>
      <h1>{greeting}{settings.profile.name ? `, ${settings.profile.name}` : ''}.</h1>
      {#if steps[0]}
        {@const s0 = steps[0]}
        <Ticket
          icon={s0.icon}
          kind={s0.tag ?? 'Siguiente paso'}
          title={s0.title}
          color={s0.color}
          onColor
          onclick={s0.go}
        >
          <span>{s0.sub}</span>
          {#if s0.xp}<span class="xp">{s0.xp} XP</span>{/if}
        </Ticket>
      {/if}
    </div>

    <div class="garden">
      <div class="pot">
        <Pip
          size={92}
          stage={stage.index}
          mood="happy"
          body={settings.companion.body as BodyId}
          leaf={settings.companion.leaf as LeafId}
          accessory={settings.companion.accessory as AccessoryId}
          track
        />
      </div>
      <div class="grow">
        <p class="sname">{stage.name}, nivel {lvl.level}</p>
        <div class="lvl-row">
          <span
            class="lvl-bar"
            role="progressbar"
            aria-label="Experiencia para el nivel {lvl.level + 1}"
            aria-valuemin={0}
            aria-valuemax={lvl.needed}
            aria-valuenow={lvl.current}
          >
            <span style="width: {Math.round(lvl.progress * 100)}%"></span>
          </span>
          <span class="lvl-xp">{lvl.current} de {lvl.needed} XP</span>
        </div>
        {#if nextStage}
          <p class="next-stage">
            {settings.companion.name} será {nextStage.name} en el nivel {nextStage.fromLevel}.
          </p>
        {/if}
      </div>
    </div>
  </section>

  <div class="grid">
    <section class="card next" data-pip-perch>
      <header><h2>Después</h2></header>
      {#if !course}
        <p class="muted">Cargando…</p>
      {:else}
        <ol class="steps">
          {#each moreSteps as s, i (s.title + i)}
            <li>
              <button onclick={s.go} class="step {s.color}">
                <span class="petal {s.color}"><Icon name={s.icon} size={18} /></span>
                <span class="st">
                  <strong>{s.title}</strong>
                  <span class="st-meta">{s.sub}</span>
                </span>
                {#if s.tag}<span class="tag">{s.tag}</span>{/if}
              </button>
            </li>
          {/each}
        </ol>
      {/if}
    </section>

    <section class="card today c-lime" data-pip-perch>
      <header>
        <h2>Hoy</h2>
        <button class="link" onclick={() => go('progreso')}>Ver progreso</button>
      </header>
      <div class="today-body">
        <Bloom value={day.xp} max={goal} size={96} label="Meta de hoy">
          {#if day.xp >= goal}<Icon name="check" size={16} />{/if}
        </Bloom>
        <div class="today-xp">
          <strong>{day.xp}<small> XP</small></strong>
          <span>
            {#if day.xp >= goal}
              Meta cumplida. Lo que hagas ahora suma extra.
            {:else}
              Te faltan {goal - day.xp} para tu meta de {goal}.
            {/if}
          </span>
        </div>
      </div>
    </section>

    {#if agenda.length > 0}
      <section class="card agenda c-grape" data-pip-perch>
        <header>
          <h2>Se viene</h2>
          <button class="link" onclick={openAgenda}>Agenda</button>
        </header>
        <ul class="events">
          {#each agenda as e (e.id)}
            <li class="ev {e.kind}" class:soon={e.days <= 2}>
              <span class="date">
                <b>{parseDay(e.date).getDate()}</b><small>
                  {parseDay(e.date).toLocaleDateString('es-CL', { month: 'short' }).replace('.', '')}
                </small>
              </span>
              <span class="et">
                <strong>{e.title}</strong><span class="kind">
                  {e.kind.charAt(0).toUpperCase() + e.kind.slice(1)}{e.lang
                    ? ` de ${languages[e.lang].name}`
                    : ''}
                </span>
              </span>
              <span class="when">{when(e.days)}</span>
            </li>
          {/each}
        </ul>
      </section>
    {/if}
  </div>
</div>

<style>
  .home {
    height: 100%;
    overflow: auto;
    padding: var(--sp-2) var(--sp-6) var(--sp-16);
  }
  .home > * {
    max-width: 1180px;
    margin-inline: auto;
  }
  /* ---------- Hero: a block of the language's petal with a scalloped edge ---------- */
  .hero {
    display: grid;
    grid-template-columns: 1.15fr 1fr;
    gap: var(--sp-8);
    align-items: center;
    padding: var(--sp-6) var(--sp-8) calc(var(--sp-6) + var(--scallop) * 2);
    border-radius: var(--r-xl) var(--r-xl) 0 0;
    background: var(--accent);
    color: var(--accent-ink);
    margin-bottom: var(--sp-6);
  }
  .hello-date {
    font-weight: 650;
    opacity: 0.78;
  }
  .hello h1 {
    font-size: clamp(2.1rem, 3.6vw, var(--text-5xl));
    font-weight: 800;
    letter-spacing: -0.02em;
    text-wrap: balance;
    margin: 2px 0 var(--sp-5);
    line-height: 1;
  }

  .st-meta {
    font-size: var(--text-sm);
    color: var(--ink-2);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .xp {
    font-family: var(--font-display);
    font-weight: 750;
    color: var(--lime-text);
  }

  /* ---------- Garden: Pip as it is now and how far the next level is ---------- */
  .garden {
    display: flex;
    align-items: center;
    gap: var(--sp-5);
  }
  .pot {
    flex: none;
  }
  .grow {
    flex: 1;
    display: grid;
    gap: 8px;
    min-width: 0;
  }
  .sname {
    font: 800 var(--text-lg) / 1.1 var(--font-display);
  }
  .lvl-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .lvl-bar {
    flex: 1;
    height: 12px;
    border-radius: 12px;
    background: color-mix(in oklab, var(--accent-ink) 16%, transparent);
    overflow: hidden;
  }
  .lvl-bar span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--lime);
    box-shadow: inset 0 -3px 0 var(--lime-deep);
    transition: width var(--dur-3) var(--ease-out);
  }
  .lvl-xp {
    font-size: var(--text-xs);
    font-weight: 650;
  }
  .next-stage {
    font-size: var(--text-sm);
    opacity: 0.8;
  }

  /* ---------- Cards ---------- */
  /* The suggestions get the wide column; today and the agenda stack beside them. */
  .grid {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    grid-template-areas:
      'next today'
      'next agenda';
    gap: var(--sp-5);
    align-items: start;
  }
  .next {
    grid-area: next;
  }
  .today {
    grid-area: today;
  }
  .agenda {
    grid-area: agenda;
  }
  .card {
    background: var(--surface-1);
    border-radius: var(--r-lg);
    padding: var(--sp-5);
    box-shadow: 0 0 0 var(--bw) var(--line);
    min-width: 0;
  }
  /* Tinted cards take the soft tone of their petal. */
  .card[class*='c-'] {
    background: var(--petal-soft);
    box-shadow: 0 0 0 var(--bw) var(--petal-line);
  }
  .card header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin-bottom: var(--sp-4);
  }
  h2 {
    font-size: var(--text-xl);
    font-weight: 850;
  }
  .link {
    font-family: var(--font-display);
    font-size: var(--text-sm);
    font-weight: 750;
    color: var(--petal-text, var(--accent-text));
  }
  .link:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .steps {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 10px;
  }
  .step {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    text-align: left;
    padding: 12px 16px 12px 10px;
    border-radius: 18px;
    background: var(--surface-2);
    transition:
      transform var(--dur-1) var(--ease-out),
      background-color var(--dur-2);
  }
  .step:hover {
    background: var(--petal-soft);
    transform: translateX(3px);
  }
  .step:hover .petal::before {
    transform: rotate(45deg) scale(1.08);
  }
  .step .petal {
    width: 44px;
    height: 44px;
  }
  .st {
    flex: 1;
    display: grid;
    gap: 2px;
    min-width: 0;
  }
  .st strong {
    font-family: var(--font-display);
    font-weight: 800;
    font-size: var(--text-lg);
  }
  .tag {
    font-family: var(--font-display);
    font-weight: 750;
    font-size: var(--text-sm);
    color: var(--petal-text);
  }

  .today-body {
    display: flex;
    align-items: center;
    gap: var(--sp-4);
  }
  .today :global(.bloom .inner) {
    color: var(--ink);
  }
  .today-xp {
    display: grid;
    gap: 2px;
  }
  .today-xp strong {
    font: 800 var(--text-3xl) / 0.95 var(--font-display);
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
  }
  .today-xp small {
    font-size: var(--text-lg);
    font-weight: 800;
    color: var(--lime-text);
  }
  .today-xp span {
    font-size: var(--text-sm);
    color: var(--ink-2);
    text-wrap: pretty;
  }

  .events {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 10px;
  }
  .ev {
    --k: var(--grape);
    --k-deep: var(--grape-deep);
    --k-ink: var(--grape-ink);
    --k-text: var(--grape-text);
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .ev.certamen {
    --k: var(--pink);
    --k-deep: var(--pink-deep);
    --k-ink: var(--pink-ink);
    --k-text: var(--pink-text);
  }
  .ev.control {
    --k: var(--sun);
    --k-deep: var(--sun-deep);
    --k-ink: var(--sun-ink);
    --k-text: var(--sun-text);
  }
  .date {
    width: 46px;
    flex: none;
    display: grid;
    justify-items: center;
    padding: 6px 0 5px;
    border-radius: 12px;
    background: var(--k);
    color: var(--k-ink);
    box-shadow: inset 0 -3px 0 var(--k-deep);
    line-height: 1;
  }
  .date b {
    font: 900 var(--text-lg) / 1 var(--font-display);
  }
  .date small {
    font-size: var(--text-2xs);
    font-weight: 700;
  }
  .et {
    flex: 1;
    display: grid;
    min-width: 0;
  }
  .et strong {
    font-family: var(--font-display);
    font-weight: 800;
  }
  .kind {
    font-size: var(--text-xs);
    color: var(--ink-2);
  }
  .when {
    font: 750 var(--text-xs) / 1 var(--font-display);
    color: var(--ink-2);
  }
  .soon .when {
    color: var(--k-text);
  }

  @media (max-width: 860px) {
    .grid {
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: none;
      grid-template-areas: 'next' 'today' 'agenda';
    }
    .hero {
      grid-template-columns: 1fr;
      padding: var(--sp-5) var(--sp-5) calc(var(--sp-5) + var(--scallop) * 2);
    }
  }
  @media (max-width: 700px) {
    .home {
      padding: var(--sp-2) var(--sp-3) var(--sp-16);
    }
  }
</style>
