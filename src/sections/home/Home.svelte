<script lang="ts">
  // Personal dashboard: what to do next, today's goal, the week and the agenda.
  // Navigation lives in the rail; this page only shows things that are about *you*.
  import Icon from '$lib/components/Icon.svelte';
  import Button from '$lib/components/Button.svelte';
  import Bloom from '$lib/components/Bloom.svelte';
  import Difficulty from '$lib/components/Difficulty.svelte';
  import Ticket from '$lib/components/Ticket.svelte';
  import Pip from '$lib/companion/Pip.svelte';
  import type { Difficulty as Level, LangId } from '$lib/content/types';
  import { courses, loadCourse } from '$lib/content/loader.svelte';
  import { languages, languageOrder, comingSoon } from '$lib/languages/registry';
  import { go, nav, openExercise, openLesson, setLang } from '$lib/state/nav.svelte';
  import { progress, solvedCount } from '$lib/state/progress.svelte';
  import { settings } from '$lib/state/settings.svelte';
  import { dueReviews } from '$lib/gamification/engine.svelte';
  import { levelInfo, STAGES, stageForLevel } from '$lib/gamification/levels';
  import { visibleStreak } from '$lib/gamification/streak';
  import { addDays, dayKey, daysBetween, parseDay } from '$lib/gamification/dates';
  import { ACHIEVEMENTS } from '$lib/gamification/achievements';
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
  const streak = $derived(visibleStreak(progress.streak, today));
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
    for (const e of extras) if (rest.length < 3) rest.push(e);
    return rest;
  });

  const week = $derived.by(() =>
    Array.from({ length: 7 }, (_, i) => {
      const k = addDays(today, i - 6);
      const a = progress.activity[k];
      return {
        k,
        xp: a?.xp ?? 0,
        label: parseDay(k).toLocaleDateString('es-CL', { weekday: 'narrow' }).toUpperCase(),
        isToday: k === today,
        met: (a?.xp ?? 0) >= goal,
      };
    }),
  );
  const weekMax = $derived(Math.max(goal * 1.25, ...week.map((d) => d.xp)));
  const weekXp = $derived(week.reduce((n, d) => n + d.xp, 0));

  const agenda = $derived(
    progress.agenda
      .filter((e) => !e.done && e.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 3)
      .map((e) => ({ ...e, days: daysBetween(today, e.date) })),
  );

  const recent = $derived(
    Object.entries(progress.achievements)
      .sort((a, b) => b[1].localeCompare(a[1]))
      .slice(0, 4)
      .map(([id]) => ACHIEVEMENTS.find((a) => a.id === id))
      .filter((a) => !!a),
  );

  function langStats(l: LangId) {
    const c = courses[l];
    if (!c) return null;
    const ids = Object.keys(c.exercises).filter((id) => !id.startsWith('desafio-'));
    const solved = solvedCount(l, ids);
    return { solved, total: ids.length, pct: ids.length ? Math.round((solved / ids.length) * 100) : 0 };
  }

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
          {#if s0.difficulty}<Difficulty level={s0.difficulty} />{/if}
          {#if s0.xp}<span class="xp">{s0.xp} XP</span>{/if}
          {#if s0.minutes}<span>{s0.minutes} min</span>{/if}
        </Ticket>
      {/if}
    </div>

    <div class="garden" aria-label="Tu jardín: etapa {stage.name}, nivel {lvl.level}">
      <div class="stages">
        {#each STAGES as s (s.index)}
          <div class="stage" class:current={s.index === stage.index} class:locked={s.index > stage.index}>
            <div class="pot">
              <Pip
                size={s.index === stage.index ? 78 : 42}
                stage={s.index}
                mood={s.index === stage.index ? 'happy' : 'idle'}
                body={settings.companion.body as BodyId}
                leaf={settings.companion.leaf as LeafId}
                accessory={s.index === stage.index
                  ? (settings.companion.accessory as AccessoryId)
                  : 'ninguno'}
                track={s.index === stage.index}
              />
            </div>
            <span class="sname">{s.name}</span>
            <span class="slvl">nivel {s.fromLevel}</span>
          </div>
        {/each}
      </div>
      <div class="lvl-row">
        <span class="lvl">Nivel {lvl.level}</span>
        <span class="lvl-bar"><span style="width: {Math.round(lvl.progress * 100)}%"></span></span>
        <span class="lvl-xp">{lvl.current} de {lvl.needed} XP</span>
      </div>
      {#if nextStage}
        <p class="next-stage">
          {settings.companion.name} será {nextStage.name} en el nivel {nextStage.fromLevel}.
        </p>
      {/if}
    </div>
  </section>

  <div class="grid">
    <section class="card next" data-pip-perch>
      <header><h2>Siguientes pasos</h2></header>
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
                  <span class="st-meta">
                    <span>{s.sub}</span>
                    {#if s.difficulty}<Difficulty level={s.difficulty} />{/if}
                    {#if s.xp}<span class="xp">{s.xp} XP</span>{/if}
                    {#if s.minutes}<span>{s.minutes} min</span>{/if}
                  </span>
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
        <Bloom value={day.xp} max={goal} size={108} label="Meta de hoy">
          {#if day.xp >= goal}<Icon name="check" size={16} />{/if}
        </Bloom>
        <div class="today-xp">
          <strong>{day.xp}<small> XP</small></strong>
          <span>de {goal} para la meta</span>
        </div>
      </div>
      <ul class="facts">
        <li class="c-tangerine">
          <Icon name="fire" size={18} /> <b>{streak}</b>
          {streak === 1 ? 'día' : 'días'} de racha
          {#if progress.streak.freezes > 0}<span class="shield" title="Escudos de racha">
              <Icon name="snowflake" size={13} />
              {progress.streak.freezes}
            </span>{/if}
        </li>
        <li class="c-lime">
          <Icon name="check-circle" size={18} /> <b>{day.solved}</b> ejercicios resueltos
        </li>
        <li class="c-sky"><Icon name="timer" size={18} /> <b>{Math.round(day.minutes)}</b> min de estudio</li>
      </ul>
      <p class="goal-msg">
        {#if day.xp >= goal}
          Meta cumplida. Todo lo que hagas ahora suma extra.
        {:else}
          Te faltan <b>{goal - day.xp} XP</b> para la meta: más o menos {Math.max(
            1,
            Math.ceil((goal - day.xp) / 15),
          )} ejercicio{Math.ceil((goal - day.xp) / 15) > 1 ? 's' : ''}.
        {/if}
      </p>
    </section>

    <section class="card week">
      <header>
        <h2>Tu semana</h2>
        <span class="faint small">{weekXp} XP</span>
      </header>
      <div class="bars" role="img" aria-label="XP de los últimos 7 días">
        <span class="goal-line" style="bottom: {(goal / weekMax) * 100}%" title="Meta diaria"></span>
        {#each week as d (d.k)}
          <div class="bar-col" class:today={d.isToday}>
            <span
              class="bar"
              class:met={d.met}
              style="height: {Math.max(4, (d.xp / weekMax) * 100)}%"
              title="{d.xp} XP"
            ></span>
            <span class="dl">{d.label}</span>
          </div>
        {/each}
      </div>
    </section>

    <section class="card agenda c-grape" data-pip-perch>
      <header>
        <h2>Agenda</h2>
        <button class="link" onclick={openAgenda}>Abrir</button>
      </header>
      {#if agenda.length === 0}
        <div class="empty">
          <span class="petal c-grape"><Icon name="calendar-plus" size={20} /></span>
          <p>Anota tus controles y certámenes y te aviso cuando se acerquen.</p>
          <Button size="sm" icon="plus" onclick={openAgenda}>Agregar evento</Button>
        </div>
      {:else}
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
      {/if}
    </section>

    <section class="card achievements c-pink" data-pip-perch>
      <header>
        <h2>Logros recientes</h2>
        <button
          class="link"
          onclick={() => {
            nav.worlds[lang].progress.tab = 'logros';
            go('progreso');
          }}
        >
          Ver todos
        </button>
      </header>
      {#if recent.length === 0}
        <p class="muted">Resuelve tu primer ejercicio para ganar el primero.</p>
      {:else}
        <ul class="ach">
          {#each recent as a (a.id)}
            <li title={a.description}>
              <span class="medal tier-{a.tier}"><Icon name={a.icon} size={18} /></span>
              <span>{a.title}</span>
            </li>
          {/each}
        </ul>
      {/if}
    </section>

    <section class="card langs">
      <header><h2>Lenguajes disponibles</h2></header>
      <div class="lang-list">
        {#each languageOrder as l (l)}
          {@const st = langStats(l)}
          <button
            class="lang {l === 'c' ? 'c-sky' : 'c-sun'}"
            class:current={l === lang}
            onclick={() => setLang(l)}
          >
            <span class="badge">{languages[l].badge}</span>
            <span class="lt">
              <strong>{languages[l].name}</strong><span>{languages[l].course}</span>
            </span>
            {#if st}<span class="pct" title="Ejercicios resueltos">{st.pct}%</span>{/if}
          </button>
        {/each}
        <div class="lang soon">
          <span class="badge">+</span>
          <span class="lt">
            <strong>Más lenguajes próximamente…</strong><span>
              {comingSoon.map((c) => c.name).join(', ')}
            </span>
          </span>
        </div>
      </div>
    </section>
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
  .small {
    font-size: var(--text-xs);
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
    font-weight: 900;
    letter-spacing: -0.025em;
    margin: 2px 0 var(--sp-5);
    line-height: 1;
  }

  .st-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 12px;
    font-size: var(--text-sm);
    color: var(--ink-2);
  }
  .xp {
    font-family: var(--font-display);
    font-weight: 750;
    color: var(--lime-text);
  }

  /* ---------- Garden: Pip's five stages on a strip of soil ---------- */
  .garden {
    display: grid;
    gap: 10px;
  }
  .stages {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 4px;
    padding: 8px 6px 0;
    border-bottom: 5px solid var(--accent-deep);
    border-radius: 0 0 4px 4px;
  }
  .stage {
    display: grid;
    justify-items: center;
    gap: 1px;
    padding-bottom: 7px;
  }
  .stage.locked .pot {
    filter: grayscale(1) brightness(0.3) contrast(0.9);
    opacity: 0.45;
  }
  .stage.current .pot {
    animation: sway-in 900ms var(--ease-spring);
  }
  @keyframes sway-in {
    from {
      transform: translateY(14px) scale(0.85);
    }
  }
  .sname {
    font: 800 var(--text-xs) / 1.1 var(--font-display);
  }
  .locked .sname {
    opacity: 0.6;
  }
  .slvl {
    font-size: var(--text-2xs);
    opacity: 0.72;
  }
  .lvl-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .lvl {
    font: 850 var(--text-sm) / 1 var(--font-display);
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
  .grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--sp-5);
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

  .next {
    grid-column: span 2;
    grid-row: span 2;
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
    font: 900 var(--text-4xl) / 0.95 var(--font-display);
    letter-spacing: -0.03em;
  }
  .today-xp small {
    font-size: var(--text-lg);
    font-weight: 800;
    color: var(--lime-text);
  }
  .today-xp span {
    font-size: var(--text-sm);
    color: var(--ink-2);
  }
  .facts {
    list-style: none;
    padding: 0;
    margin: var(--sp-4) 0 0;
    display: grid;
    gap: 8px;
    font-size: var(--text-sm);
  }
  .facts li {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--ink-2);
  }
  .facts b {
    color: var(--ink);
    font-family: var(--font-display);
    font-weight: 800;
  }
  .facts :global(svg) {
    color: var(--petal-text);
  }
  .shield {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font: 750 var(--text-2xs) / 1 var(--font-display);
    color: var(--sky-text);
    background: var(--sky-soft);
    border-radius: var(--r-pill);
    padding: 3px 7px;
  }
  .shield :global(svg) {
    color: inherit;
  }
  .goal-msg {
    margin-top: var(--sp-4);
    font-size: var(--text-sm);
    color: var(--ink-2);
  }

  .bars {
    position: relative;
    height: 150px;
    display: flex;
    align-items: stretch;
    gap: 8px;
    padding-bottom: 22px;
  }
  .goal-line {
    position: absolute;
    left: 0;
    right: 0;
    border-top: 2px dashed var(--lime-line);
    margin-bottom: 22px;
    pointer-events: none;
  }
  .bar-col {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;
    position: relative;
  }
  .bar {
    width: 100%;
    max-width: 30px;
    border-radius: 10px 10px 4px 4px;
    background: var(--surface-3);
    transition: height var(--dur-3) var(--ease-out);
  }
  .bar.met {
    background: var(--lime);
    box-shadow: inset 0 -4px 0 var(--lime-deep);
  }
  .today .bar:not(.met) {
    background: var(--accent);
    box-shadow: inset 0 -4px 0 var(--accent-deep);
  }
  .dl {
    position: absolute;
    bottom: -22px;
    font: 700 var(--text-xs) / 1 var(--font-display);
    color: var(--ink-3);
  }
  .today .dl {
    color: var(--ink);
  }

  .empty {
    display: grid;
    justify-items: center;
    text-align: center;
    gap: 10px;
    padding: 4px 0;
    color: var(--ink-2);
    font-size: var(--text-sm);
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

  .ach {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 10px;
  }
  .ach li {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: var(--font-display);
    font-weight: 750;
    font-size: var(--text-sm);
  }
  .medal {
    --m: var(--tangerine);
    --m-deep: var(--tangerine-deep);
    --m-ink: var(--tangerine-ink);
    position: relative;
    width: 38px;
    height: 38px;
    display: grid;
    place-items: center;
    flex: none;
    color: var(--m-ink);
    isolation: isolate;
  }
  .medal::before {
    content: '';
    position: absolute;
    inset: 14%;
    z-index: -1;
    border-radius: 32%;
    background: var(--m);
    box-shadow: 0 var(--base-sm) 0 var(--m-deep);
    transform: rotate(45deg);
  }
  .medal.tier-plata {
    --m: var(--sky);
    --m-deep: var(--sky-deep);
    --m-ink: var(--sky-ink);
  }
  .medal.tier-oro {
    --m: var(--sun);
    --m-deep: var(--sun-deep);
    --m-ink: var(--sun-ink);
  }

  .langs {
    grid-column: 1 / -1;
  }
  .lang-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 12px;
  }
  .lang {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px 12px 12px;
    border-radius: 18px;
    background: var(--petal-soft, var(--surface-2));
    text-align: left;
    transition:
      transform var(--dur-1) var(--ease-out),
      box-shadow var(--dur-1);
  }
  button.lang:hover {
    transform: translateY(-2px);
    box-shadow: 0 var(--base-sm) 0 var(--petal-line);
  }
  .lang.current {
    box-shadow: inset 0 0 0 2px var(--petal);
  }
  .lang.soon {
    background: transparent;
    box-shadow: inset 0 0 0 var(--bw) var(--line-strong);
    color: var(--ink-3);
  }
  .badge {
    width: 42px;
    height: 42px;
    display: grid;
    place-items: center;
    border-radius: 13px;
    font: 900 var(--text-md) / 1 var(--font-display);
    background: var(--petal, var(--surface-3));
    color: var(--petal-ink, var(--ink-2));
    box-shadow: inset 0 -3px 0 var(--petal-deep, var(--line));
    flex: none;
  }
  .soon .badge {
    background: var(--surface-3);
    box-shadow: none;
  }
  .lt {
    flex: 1;
    display: grid;
    min-width: 0;
  }
  .lt strong {
    font-family: var(--font-display);
    font-weight: 850;
    font-size: var(--text-lg);
  }
  .lt span {
    font-size: var(--text-xs);
    color: var(--ink-2);
  }
  .pct {
    font: 850 var(--text-md) / 1 var(--font-display);
    color: var(--petal-text);
  }

  @media (max-width: 1100px) {
    .grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .next {
      grid-column: 1 / -1;
      grid-row: auto;
    }
  }
  @media (max-width: 860px) {
    .hero {
      grid-template-columns: 1fr;
      padding: var(--sp-5) var(--sp-5) calc(var(--sp-5) + var(--scallop) * 2);
    }
  }
  @media (max-width: 700px) {
    .home {
      padding: var(--sp-2) var(--sp-3) var(--sp-16);
    }
    .grid {
      grid-template-columns: 1fr;
    }
  }
</style>
