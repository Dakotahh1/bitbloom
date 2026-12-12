<script lang="ts">
  import Icon from '$lib/components/Icon.svelte';
  import Button from '$lib/components/Button.svelte';
  import type { LangId } from '$lib/content/types';
  import { courses } from '$lib/content/loader.svelte';
  import { languages, languageOrder } from '$lib/languages/registry';
  import { openExercise, openLesson } from '$lib/state/nav.svelte';
  import { progress, solvedCount } from '$lib/state/progress.svelte';
  import { dueReviews } from '$lib/gamification/engine.svelte';
  import { levelInfo, stageForLevel } from '$lib/gamification/levels';
  import { visibleStreak } from '$lib/gamification/streak';
  import { dayKey, daysBetween } from '$lib/gamification/dates';
  import type { IconName } from '$lib/icons';
  import Heatmap from './Heatmap.svelte';

  interface Props {
    lang: LangId;
  }
  let { lang }: Props = $props();

  const today = dayKey();
  const lvl = $derived(levelInfo(progress.xp));
  const stage = $derived(stageForLevel(lvl.level));
  const totals = $derived.by(() => {
    const acts = Object.values(progress.activity);
    const all = [
      ...Object.values(progress.langs.c.exercises),
      ...Object.values(progress.langs.python.exercises),
    ];
    const solved = all.filter((e) => e.status === 'resuelto');
    return {
      minutes: Math.round(acts.reduce((n, a) => n + a.minutes, 0)),
      runs: acts.reduce((n, a) => n + a.runs, 0),
      solved: solved.length,
      firstTry: solved.filter((e) => e.firstTry).length,
      lessons:
        Object.keys(progress.langs.c.lessons).length + Object.keys(progress.langs.python.lessons).length,
    };
  });

  const tiles = $derived<{ icon: IconName; value: string; label: string; tone: string }[]>([
    {
      icon: 'star',
      value: String(progress.xp),
      label: `XP · nivel ${lvl.level} (${stage.name})`,
      tone: 'var(--sun)',
    },
    {
      icon: 'fire',
      value: String(visibleStreak(progress.streak, today)),
      label: `días de racha · mejor: ${progress.streak.best}`,
      tone: 'var(--tangerine)',
    },
    {
      icon: 'check-circle',
      value: String(totals.solved),
      label: `ejercicios resueltos · ${totals.firstTry} a la primera`,
      tone: 'var(--success)',
    },
    { icon: 'book-open-text', value: String(totals.lessons), label: 'lecciones leídas', tone: 'var(--sky)' },
    {
      icon: 'timer',
      value: totals.minutes >= 120 ? `${Math.floor(totals.minutes / 60)} h` : `${totals.minutes} min`,
      label: 'de estudio activo',
      tone: 'var(--pink)',
    },
  ]);

  const course = $derived(courses[lang]);
  const reviews = $derived(
    course
      ? Object.entries(progress.langs[lang].review)
          .sort((a, b) => a[1].due.localeCompare(b[1].due))
          .map(([id, r]) => ({ id, ex: course.exercises[id], due: r.due, box: r.box }))
          .filter((r) => r.ex)
      : [],
  );
  const dueCount = $derived(dueReviews(lang).length);

  function topicPct(t: { lessons: { id: string }[]; exercises: string[] }) {
    const read = t.lessons.filter((l) => progress.langs[lang].lessons[l.id]).length;
    const solved = solvedCount(lang, t.exercises);
    const total = t.lessons.length + t.exercises.length;
    return total ? (read + solved) / total : 0;
  }

  function dueLabel(due: string) {
    const d = daysBetween(today, due);
    return d <= 0 ? 'hoy' : d === 1 ? 'mañana' : `en ${d} días`;
  }

  const log = $derived(progress.xpLog.slice(0, 8));
  const fmtTime = (iso: string) =>
    new Date(iso).toLocaleString('es-CL', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
</script>

<div class="overview">
  <div class="tiles">
    {#each tiles as t (t.label)}
      <div class="tile" style="--tone: {t.tone}">
        <span class="ti"><Icon name={t.icon} size={20} /></span>
        <strong>{t.value}</strong>
        <span class="muted">{t.label}</span>
      </div>
    {/each}
  </div>

  <section class="card">
    <header>
      <h2>Actividad</h2>
      <span class="muted small">Cada cuadro es un día; se llena según tu meta diaria</span>
    </header>
    <Heatmap />
  </section>

  <div class="two">
    <section class="card">
      <header>
        <h2>Avance por tema</h2>
        <span class="muted small">{languages[lang].name}</span>
      </header>
      {#if course}
        {#each course.modules as m (m.id)}
          <p class="mod">{m.title}</p>
          <ul class="topics">
            {#each m.topics as t (t.id)}
              {@const pct = topicPct(t)}
              <li>
                <button onclick={() => openLesson(t.id, null, lang)}>
                  <span class="tn">{t.title}</span>
                  <span class="tb"><span style="width: {pct * 100}%" class:full={pct >= 1}></span></span>
                  <span class="tp">{Math.round(pct * 100)}%</span>
                </button>
              </li>
            {/each}
          </ul>
        {/each}
      {/if}
      <div class="langs">
        {#each languageOrder as l (l)}
          {@const c = courses[l]}
          {#if c}
            {@const ids = Object.keys(c.exercises).filter((id) => !id.startsWith('desafio-'))}
            <span class="lang-pill">
              <b>{languages[l].name}</b>
              {solvedCount(l, ids)}/{ids.length} ejercicios
            </span>
          {/if}
        {/each}
      </div>
    </section>

    <section class="card">
      <header>
        <h2>Repasos</h2>
        <span class="muted small">{dueCount ? `${dueCount} para hoy` : 'Al día'}</span>
      </header>
      <p class="muted small explain">
        Los ejercicios que te costaron más de 3 intentos vuelven después de unos días, para que la idea quede
        firme.
      </p>
      {#if reviews.length === 0}
        <p class="empty"><Icon name="seal-check" size={22} /> No tienes repasos pendientes.</p>
      {:else}
        <ul class="reviews">
          {#each reviews as r (r.id)}
            <li class:due={r.due <= today}>
              <span class="rt">
                <strong>{r.ex.title}</strong><span class="muted">
                  Caja {r.box + 1} de 5 · {dueLabel(r.due)}
                </span>
              </span>
              <Button
                size="sm"
                variant={r.due <= today ? 'primary' : 'ghost'}
                onclick={() => openExercise(r.id, lang)}
              >
                Repasar
              </Button>
            </li>
          {/each}
        </ul>
      {/if}

      <header class="log-head"><h2>Últimos puntos</h2></header>
      {#if log.length === 0}
        <p class="muted">Aquí aparecerá cada XP que ganes.</p>
      {:else}
        <ul class="log">
          {#each log as e, i (e.at + i)}
            <li>
              <span class="amt">+{e.amount}</span><span class="why">{e.reason}</span><span class="when">
                {fmtTime(e.at)}
              </span>
            </li>
          {/each}
        </ul>
      {/if}
    </section>
  </div>
</div>

<style>
  .overview {
    display: grid;
    gap: var(--sp-5);
  }
  .tiles {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 12px;
  }
  .tile {
    display: grid;
    gap: 4px;
    padding: 14px 16px;
    border-radius: var(--r-lg);
    border: var(--bw) solid var(--line);
    background: var(--surface-1);
    box-shadow: 0 3px 0 var(--shadow-hard);
  }
  .ti {
    width: 34px;
    height: 34px;
    display: grid;
    place-items: center;
    border-radius: 10px;
    color: var(--tone);
    background: color-mix(in oklab, var(--tone) 16%, transparent);
  }
  .tile strong {
    font: 800 var(--text-2xl) / 1.1 var(--font-display);
  }
  .tile .muted {
    font-size: var(--text-xs);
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
    justify-content: space-between;
    align-items: baseline;
    gap: 10px;
    margin-bottom: var(--sp-4);
    flex-wrap: wrap;
  }
  h2 {
    font-size: var(--text-lg);
  }
  .small {
    font-size: var(--text-xs);
  }
  .two {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    gap: var(--sp-5);
  }
  .mod {
    font: 700 var(--text-2xs) / 1 var(--font-mono);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--ink-3);
    margin: 12px 0 6px;
  }
  .topics {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 2px;
  }
  .topics button {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1.2fr 44px;
    align-items: center;
    gap: 12px;
    padding: 7px 8px;
    border-radius: var(--r-sm);
    text-align: left;
    font-size: var(--text-sm);
  }
  .topics button:hover {
    background: var(--surface-2);
  }
  .tb {
    height: 8px;
    border-radius: 8px;
    background: var(--surface-3);
    overflow: hidden;
  }
  .tb span {
    display: block;
    height: 100%;
    background: var(--accent);
    border-radius: inherit;
  }
  .tb span.full {
    background: var(--success);
  }
  .tp {
    font: 700 var(--text-xs) / 1 var(--font-mono);
    color: var(--ink-3);
    text-align: right;
  }
  .langs {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: var(--sp-4);
  }
  .lang-pill {
    font-size: var(--text-xs);
    padding: 5px 10px;
    border-radius: var(--r-pill);
    border: 1.5px solid var(--line-strong);
    color: var(--ink-2);
  }
  .explain {
    margin: -6px 0 12px;
  }
  .empty {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--success);
    font-weight: 600;
  }
  .reviews {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 8px;
  }
  .reviews li {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border-radius: var(--r-md);
    border: var(--bw) solid var(--line);
  }
  .reviews li.due {
    border-color: color-mix(in oklab, var(--sky) 60%, var(--line));
  }
  .rt {
    flex: 1;
    display: grid;
  }
  .rt .muted {
    font-size: var(--text-xs);
  }
  .log-head {
    margin-top: var(--sp-6);
  }
  .log {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 6px;
    font-size: var(--text-sm);
  }
  .log li {
    display: grid;
    grid-template-columns: 44px 1fr auto;
    gap: 10px;
    align-items: baseline;
  }
  .amt {
    font: 700 var(--text-sm) / 1 var(--font-mono);
    color: var(--sun);
  }
  .why {
    color: var(--ink-2);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .when {
    font: 500 var(--text-2xs) / 1 var(--font-mono);
    color: var(--ink-3);
  }
  @media (max-width: 1050px) {
    .tiles {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .two {
      grid-template-columns: 1fr;
    }
  }
  @media (max-width: 600px) {
    .tiles {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
</style>
