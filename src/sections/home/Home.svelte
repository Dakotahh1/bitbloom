<script lang="ts">
  // Personal dashboard: what to do next, today's goal, the week and the agenda.
  // Navigation lives in the rail; this page only shows things that are about *you*.
  import Icon from '$lib/components/Icon.svelte';
  import Button from '$lib/components/Button.svelte';
  import ProgressRing from '$lib/components/ProgressRing.svelte';
  import Pip from '$lib/companion/Pip.svelte';
  import type { LangId } from '$lib/content/types';
  import { courses, loadCourse } from '$lib/content/loader.svelte';
  import { DIFFICULTY } from '$lib/content/labels';
  import { languages, languageOrder, comingSoon } from '$lib/languages/registry';
  import { go, nav, openExercise, openLesson, setLang } from '$lib/state/nav.svelte';
  import { progress, solvedCount } from '$lib/state/progress.svelte';
  import { settings } from '$lib/state/settings.svelte';
  import { dueReviews } from '$lib/gamification/engine.svelte';
  import { levelInfo, STAGES, stageForLevel } from '$lib/gamification/levels';
  import { visibleStreak } from '$lib/gamification/streak';
  import { addDays, dayKey, daysBetween, parseDay } from '$lib/gamification/dates';
  import { ACHIEVEMENTS, TIER_COLOR } from '$lib/gamification/achievements';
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
  const dateLabel = new Date()
    .toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' })
    .replace(',', '');

  type Step = {
    kind: 'lesson' | 'exercise' | 'review' | 'done';
    title: string;
    sub: string;
    icon: IconName;
    go: () => void;
    tag?: string;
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
        tag: 'Repaso',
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
            sub: `${t.title} · ${unread.minutes} min de lectura`,
            icon: 'book-open-text',
            go: () => openLesson(t.id, unread.id, lang),
            tag: 'Leer',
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
            sub: `${t.title} · ${DIFFICULTY[ex.difficulty].label} · +${ex.xp} XP`,
            icon: 'code',
            go: () => openExercise(ex.id, lang),
            tag: 'Practicar',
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
      },
      {
        kind: 'done',
        title: 'Simula un control',
        sub: 'Ejercicios con tiempo, como en la prueba',
        icon: 'timer',
        go: () => go('desafios'),
        tag: 'Desafío',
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
  <section class="hero card">
    <div class="hello">
      <p class="eyebrow">{dateLabel}</p>
      <h1>{greeting}{settings.profile.name ? `, ${settings.profile.name}` : ''}.</h1>
      {#if steps[0]}
        <button class="primary-step" onclick={steps[0].go}>
          <span class="ps-icon"><Icon name={steps[0].icon} size={24} /></span>
          <span class="ps-text">
            <span class="eyebrow">{steps[0].tag ?? 'Siguiente paso'}</span>
            <strong>{steps[0].title}</strong>
            <span class="muted">{steps[0].sub}</span>
          </span>
          <Icon name="arrow-right" size={22} />
        </button>
      {/if}
    </div>

    <div class="garden" aria-label="Tu jardín: etapa {stage.name}, nivel {lvl.level}">
      <div class="stages">
        {#each STAGES as s (s.index)}
          <div class="stage" class:current={s.index === stage.index} class:locked={s.index > stage.index}>
            <div class="pot">
              <Pip
                size={s.index === stage.index ? 74 : 44}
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
            <span class="slvl">Nv {s.fromLevel}</span>
          </div>
        {/each}
      </div>
      <div class="lvl-row">
        <span class="lvl">Nivel {lvl.level}</span>
        <span class="lvl-bar"><span style="width: {Math.round(lvl.progress * 100)}%"></span></span>
        <span class="muted small">{lvl.current}/{lvl.needed} XP</span>
      </div>
      {#if nextStage}
        <p class="muted small">
          {settings.companion.name} será {nextStage.name} en el nivel {nextStage.fromLevel}.
        </p>
      {/if}
    </div>
  </section>

  <div class="grid">
    <section class="card today">
      <header>
        <h2>Hoy</h2>
        <button class="link" onclick={() => go('progreso')}>Ver progreso</button>
      </header>
      <div class="today-body">
        <ProgressRing
          value={day.xp}
          max={goal}
          size={112}
          stroke={12}
          color={day.xp >= goal ? 'var(--success)' : 'var(--accent)'}
        >
          <span class="ring-in"><strong>{day.xp}</strong><small>de {goal} XP</small></span>
        </ProgressRing>
        <ul class="facts">
          <li>
            <Icon name="fire" size={18} /> <b>{streak}</b>
            {streak === 1 ? 'día' : 'días'} de racha
            {#if progress.streak.freezes > 0}<span class="shield" title="Escudos de racha">
                <Icon name="snowflake" size={13} />
                {progress.streak.freezes}
              </span>{/if}
          </li>
          <li><Icon name="check-circle" size={18} /> <b>{day.solved}</b> ejercicios resueltos</li>
          <li><Icon name="timer" size={18} /> <b>{Math.round(day.minutes)}</b> min de estudio</li>
        </ul>
      </div>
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

    <section class="card next">
      <header><h2>Siguientes pasos</h2></header>
      {#if !course}
        <p class="muted">Cargando…</p>
      {:else}
        <ol class="steps">
          {#each moreSteps as s, i (s.title + i)}
            <li>
              <button onclick={s.go} class="step {s.kind}">
                <span class="si"><Icon name={s.icon} size={18} /></span>
                <span class="st"><strong>{s.title}</strong><span class="muted">{s.sub}</span></span>
                {#if s.tag}<span class="tag">{s.tag}</span>{/if}
              </button>
            </li>
          {/each}
        </ol>
      {/if}
    </section>

    <section class="card week">
      <header>
        <h2>Tu semana</h2>
        <span class="muted small">{weekXp} XP</span>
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

    <section class="card agenda">
      <header>
        <h2>Agenda</h2>
        <button class="link" onclick={openAgenda}>Abrir</button>
      </header>
      {#if agenda.length === 0}
        <div class="empty">
          <Icon name="calendar-plus" size={28} />
          <p class="muted">Anota tus controles y certámenes y te aviso cuando se acerquen.</p>
          <Button size="sm" icon="plus" onclick={openAgenda}>Agregar evento</Button>
        </div>
      {:else}
        <ul class="events">
          {#each agenda as e (e.id)}
            <li class="ev {e.kind}" class:soon={e.days <= 2}>
              <span class="date">
                <b>{parseDay(e.date).getDate()}</b><small>
                  {parseDay(e.date).toLocaleDateString('es-CL', { month: 'short' })}
                </small>
              </span>
              <span class="et">
                <strong>{e.title}</strong><span class="muted">
                  {e.kind}{e.lang ? ` · ${languages[e.lang].name}` : ''}
                </span>
              </span>
              <span class="when">{when(e.days)}</span>
            </li>
          {/each}
        </ul>
      {/if}
    </section>

    <section class="card achievements">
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
              <span class="medal" style="--tier: {TIER_COLOR[a.tier]}"><Icon name={a.icon} size={20} /></span>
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
          <button class="lang" class:current={l === lang} onclick={() => setLang(l)}>
            <span class="badge" data-lang={l}>{languages[l].badge}</span>
            <span class="lt">
              <strong>{languages[l].name}</strong><span class="muted">{languages[l].course}</span>
            </span>
            <span class="pct">{st ? `${st.pct}%` : ''}</span>
          </button>
        {/each}
        <div class="lang soon">
          <span class="badge">+</span>
          <span class="lt">
            <strong>Más lenguajes próximamente…</strong><span class="muted">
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
    padding: var(--sp-6) var(--sp-6) var(--sp-16);
  }
  .home > * {
    max-width: 1180px;
    margin-inline: auto;
  }
  .card {
    background: var(--surface-1);
    border: var(--bw) solid var(--line);
    border-radius: var(--r-xl);
    padding: var(--sp-5);
    box-shadow: 0 4px 0 var(--shadow-hard);
    min-width: 0;
  }
  .card header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin-bottom: var(--sp-4);
  }
  h2 {
    font-size: var(--text-lg);
  }
  .link {
    font-size: var(--text-sm);
    font-weight: 700;
    color: var(--accent);
  }
  .link:hover {
    text-decoration: underline;
  }
  .small {
    font-size: var(--text-xs);
  }

  .hero {
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    gap: var(--sp-6);
    align-items: center;
    background:
      radial-gradient(
        120% 140% at 100% 0%,
        color-mix(in oklab, var(--accent) 16%, transparent),
        transparent 60%
      ),
      var(--surface-1);
    border-color: var(--line-strong);
    margin-bottom: var(--sp-5);
  }
  .hello h1 {
    font-size: var(--text-4xl);
    margin: 4px 0 var(--sp-5);
    line-height: 1.05;
  }
  .primary-step {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 14px;
    text-align: left;
    padding: 14px 16px;
    border-radius: var(--r-lg);
    background: var(--accent);
    color: var(--accent-ink, #0b1015);
    border: var(--bw) solid var(--outline);
    box-shadow: 0 5px 0 var(--shadow-hard);
    transition:
      transform var(--dur-1) var(--ease-out),
      box-shadow var(--dur-1);
  }
  .primary-step:hover {
    transform: translateY(-2px);
    box-shadow: 0 7px 0 var(--shadow-hard);
  }
  .primary-step:active {
    transform: translateY(3px);
    box-shadow: 0 2px 0 var(--shadow-hard);
  }
  .primary-step .eyebrow,
  .primary-step .muted {
    color: inherit;
    opacity: 0.75;
  }
  .ps-icon {
    width: 46px;
    height: 46px;
    display: grid;
    place-items: center;
    border-radius: 14px;
    background: rgb(0 0 0 / 0.12);
    flex: none;
  }
  .ps-text {
    flex: 1;
    display: grid;
    gap: 1px;
  }
  .ps-text strong {
    font-family: var(--font-display);
    font-size: var(--text-xl);
  }

  .garden {
    display: grid;
    gap: 10px;
  }
  .stages {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 4px;
    padding: 8px 4px 0;
    border-bottom: 3px solid color-mix(in oklab, var(--accent) 35%, var(--line));
  }
  .stage {
    display: grid;
    justify-items: center;
    gap: 2px;
    padding-bottom: 6px;
  }
  .stage.locked .pot {
    filter: grayscale(1) brightness(0.35) contrast(0.8);
    opacity: 0.7;
  }
  .stage.current .pot {
    filter: drop-shadow(0 0 18px color-mix(in oklab, var(--accent) 45%, transparent));
  }
  .sname {
    font: 700 var(--text-xs) / 1.1 var(--font-display);
  }
  .locked .sname {
    color: var(--ink-3);
  }
  .slvl {
    font: 600 var(--text-2xs) / 1 var(--font-mono);
    color: var(--ink-3);
  }
  .lvl-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .lvl {
    font: 800 var(--text-sm) / 1 var(--font-display);
  }
  .lvl-bar {
    flex: 1;
    height: 10px;
    border-radius: 10px;
    background: var(--surface-3);
    overflow: hidden;
    border: 1.5px solid var(--line-strong);
  }
  .lvl-bar span {
    display: block;
    height: 100%;
    background: var(--accent);
    transition: width var(--dur-3) var(--ease-out);
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--sp-5);
  }
  .today-body {
    display: flex;
    align-items: center;
    gap: var(--sp-5);
  }
  .ring-in {
    display: grid;
    justify-items: center;
    line-height: 1;
  }
  .ring-in strong {
    font: 800 var(--text-2xl) / 1 var(--font-display);
  }
  .ring-in small {
    font-size: var(--text-2xs);
    color: var(--ink-3);
    margin-top: 3px;
  }
  .facts {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 10px;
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
  }
  .facts :global(svg) {
    color: var(--accent);
  }
  .shield {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    font: 700 var(--text-2xs) / 1 var(--font-mono);
    color: var(--sky);
    border: 1.5px solid currentColor;
    border-radius: var(--r-pill);
    padding: 2px 6px;
  }
  .shield :global(svg) {
    color: inherit;
  }
  .goal-msg {
    margin-top: var(--sp-4);
    font-size: var(--text-sm);
    color: var(--ink-2);
  }

  .next {
    grid-column: span 2;
  }
  .steps {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 8px;
  }
  .step {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    text-align: left;
    padding: 12px 14px;
    border-radius: var(--r-md);
    border: var(--bw) solid var(--line);
    background: var(--surface-2);
    transition:
      transform var(--dur-1) var(--ease-out),
      border-color var(--dur-1);
  }
  .step:hover {
    transform: translateX(4px);
    border-color: var(--line-strong);
  }
  .si {
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    border-radius: 10px;
    background: var(--accent-soft);
    color: var(--accent);
    flex: none;
  }
  .step.review .si {
    background: color-mix(in oklab, var(--sky) 18%, transparent);
    color: var(--sky);
  }
  .st {
    flex: 1;
    display: grid;
    min-width: 0;
  }
  .st strong {
    font-family: var(--font-display);
  }
  .st .muted {
    font-size: var(--text-sm);
  }
  .tag {
    font: 700 var(--text-2xs) / 1 var(--font-mono);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--ink-3);
  }

  .week {
    grid-column: span 1;
  }
  .bars {
    position: relative;
    height: 150px;
    display: flex;
    align-items: stretch;
    gap: 8px;
    padding-bottom: 20px;
  }
  .goal-line {
    position: absolute;
    left: 0;
    right: 0;
    border-top: 2px dashed color-mix(in oklab, var(--accent) 60%, transparent);
    margin-bottom: 20px;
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
    border-radius: 8px 8px 3px 3px;
    background: var(--surface-3);
    border: 1.5px solid var(--line-strong);
    transition: height var(--dur-3) var(--ease-out);
  }
  .bar.met {
    background: var(--accent);
    border-color: var(--outline);
  }
  .dl {
    position: absolute;
    bottom: -20px;
    font: 700 var(--text-2xs) / 1 var(--font-mono);
    color: var(--ink-3);
  }
  .today .dl {
    color: var(--accent);
  }

  .agenda {
    grid-column: span 1;
  }
  .empty {
    display: grid;
    justify-items: center;
    text-align: center;
    gap: 10px;
    padding: 6px 0;
    color: var(--ink-3);
  }
  .events {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 8px;
  }
  .ev {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .date {
    width: 46px;
    flex: none;
    display: grid;
    justify-items: center;
    padding: 6px 0;
    border-radius: 10px;
    background: var(--surface-2);
    border: 1.5px solid var(--line-strong);
    line-height: 1;
  }
  .date b {
    font: 800 var(--text-lg) / 1 var(--font-display);
  }
  .date small {
    font-size: var(--text-2xs);
    text-transform: uppercase;
    color: var(--ink-3);
  }
  .ev.certamen .date {
    border-color: var(--pink);
  }
  .ev.control .date {
    border-color: var(--sun);
  }
  .et {
    flex: 1;
    display: grid;
    min-width: 0;
  }
  .et .muted {
    font-size: var(--text-xs);
    text-transform: capitalize;
  }
  .when {
    font: 700 var(--text-2xs) / 1 var(--font-mono);
    color: var(--ink-3);
    text-transform: uppercase;
  }
  .soon .when {
    color: var(--pink);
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
    font-weight: 700;
    font-size: var(--text-sm);
  }
  .medal {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--tier);
    color: #0b1015;
    border: 2.5px solid var(--outline);
    flex: none;
  }

  .langs {
    grid-column: 1 / -1;
  }
  .lang-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 10px;
  }
  .lang {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
    border-radius: var(--r-md);
    border: var(--bw) solid var(--line);
    text-align: left;
  }
  button.lang:hover {
    border-color: var(--line-strong);
    background: var(--surface-2);
  }
  .lang.current {
    border-color: var(--accent);
  }
  .lang.soon {
    border-style: dashed;
    color: var(--ink-3);
  }
  .badge {
    width: 34px;
    height: 34px;
    display: grid;
    place-items: center;
    border-radius: 10px;
    font: 800 var(--text-sm) / 1 var(--font-mono);
    background: var(--surface-3);
    color: var(--ink-2);
    flex: none;
  }
  .badge[data-lang='c'] {
    background: var(--sky);
    color: #0b1015;
  }
  .badge[data-lang='python'] {
    background: var(--sun);
    color: #0b1015;
  }
  .lt {
    flex: 1;
    display: grid;
    min-width: 0;
  }
  .lt .muted {
    font-size: var(--text-xs);
  }
  .pct {
    font: 700 var(--text-xs) / 1 var(--font-mono);
    color: var(--ink-3);
  }

  @media (max-width: 1100px) {
    .grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .next {
      grid-column: span 2;
    }
  }
  @media (max-width: 860px) {
    .hero {
      grid-template-columns: 1fr;
    }
  }
  @media (max-width: 700px) {
    .home {
      padding: var(--sp-4) var(--sp-3) var(--sp-16);
    }
    .grid {
      grid-template-columns: 1fr;
    }
    .next {
      grid-column: span 1;
    }
    .hello h1 {
      font-size: var(--text-3xl);
    }
  }
</style>
