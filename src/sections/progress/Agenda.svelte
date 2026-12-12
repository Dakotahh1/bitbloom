<script lang="ts">
  // Study agenda: a month calendar with exams, quizzes and study sessions, a countdown
  // to the next evaluation and a short review plan for it.
  import Icon from '$lib/components/Icon.svelte';
  import Button from '$lib/components/Button.svelte';
  import Modal from '$lib/components/Modal.svelte';
  import type { LangId } from '$lib/content/types';
  import { courses } from '$lib/content/loader.svelte';
  import { languages, languageOrder } from '$lib/languages/registry';
  import { openLesson } from '$lib/state/nav.svelte';
  import { progress, solvedCount, type AgendaEvent } from '$lib/state/progress.svelte';
  import { addDays, dayKey, daysBetween, parseDay } from '$lib/gamification/dates';
  import { settings } from '$lib/state/settings.svelte';

  interface Props {
    lang: LangId;
  }
  let { lang }: Props = $props();

  // Each kind of event takes one petal of the logo; "otro" stays neutral.
  const KINDS: { id: AgendaEvent['kind']; label: string; petal: string | null }[] = [
    { id: 'certamen', label: 'Certamen', petal: 'pink' },
    { id: 'control', label: 'Control', petal: 'sun' },
    { id: 'tarea', label: 'Tarea', petal: 'sky' },
    { id: 'estudio', label: 'Estudio', petal: 'grape' },
    { id: 'otro', label: 'Otro', petal: null },
  ];
  const kindOf = (k: string) => KINDS.find((x) => x.id === k) ?? KINDS[4];
  /** CSS variables for a kind's colors: --k (fill), --k-deep, --k-ink, --k-text and --k-soft. */
  const kvars = (k: string) => {
    const p = kindOf(k).petal;
    return p
      ? `--k: var(--${p}); --k-deep: var(--${p}-deep); --k-ink: var(--${p}-ink); --k-text: var(--${p}-text); --k-soft: var(--${p}-soft)`
      : '--k: var(--surface-3); --k-deep: var(--line-strong); --k-ink: var(--ink-2); --k-text: var(--ink-2); --k-soft: var(--surface-2)';
  };

  const today = dayKey();
  let cursor = $state(today.slice(0, 7)); // YYYY-MM

  const monthLabel = $derived.by(() => {
    const s = parseDay(`${cursor}-01`).toLocaleDateString('es-CL', { month: 'long', year: 'numeric' });
    return s.charAt(0).toUpperCase() + s.slice(1);
  });

  const cells = $derived.by(() => {
    const first = parseDay(`${cursor}-01`);
    const offset = (first.getDay() + 6) % 7; // Monday first
    const start = addDays(`${cursor}-01`, -offset);
    return Array.from({ length: 42 }, (_, i) => {
      const k = addDays(start, i);
      return {
        k,
        day: parseDay(k).getDate(),
        inMonth: k.startsWith(cursor),
        isToday: k === today,
        past: k < today,
        xp: progress.activity[k]?.xp ?? 0,
        events: progress.agenda.filter((e) => e.date === k),
      };
    });
  });

  function shift(n: number) {
    const d = parseDay(`${cursor}-01`);
    d.setMonth(d.getMonth() + n);
    cursor = dayKey(d).slice(0, 7);
  }

  const upcoming = $derived(
    progress.agenda
      .filter((e) => e.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date) || Number(a.done) - Number(b.done)),
  );
  const past = $derived(
    progress.agenda
      .filter((e) => e.date < today)
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 5),
  );
  const nextExam = $derived(upcoming.find((e) => !e.done && (e.kind === 'certamen' || e.kind === 'control')));
  const examDays = $derived(nextExam ? daysBetween(today, nextExam.date) : 0);

  // Weakest topics of the exam's language: a simple review plan.
  const plan = $derived.by(() => {
    if (!nextExam) return [];
    const l = nextExam.lang ?? lang;
    const c = courses[l];
    if (!c) return [];
    return c.modules
      .flatMap((m) => m.topics)
      .map((t) => {
        const read = t.lessons.filter((x) => progress.langs[l].lessons[x.id]).length;
        const total = t.lessons.length + t.exercises.length;
        return { t, l, pct: total ? (read + solvedCount(l, t.exercises)) / total : 1 };
      })
      .filter((x) => x.pct < 1)
      .sort((a, b) => a.pct - b.pct)
      .slice(0, 3);
  });

  // ---- editor ----
  let open = $state(false);
  let editing = $state<AgendaEvent | null>(null);
  let form = $state({
    title: '',
    date: today,
    kind: 'certamen' as AgendaEvent['kind'],
    lang: '' as LangId | '',
    notes: '',
  });

  function newEvent(date = today) {
    editing = null;
    form = { title: '', date, kind: 'certamen', lang, notes: '' };
    open = true;
  }

  function edit(e: AgendaEvent) {
    editing = e;
    form = { title: e.title, date: e.date, kind: e.kind, lang: e.lang ?? '', notes: e.notes };
    open = true;
  }

  function save(ev: SubmitEvent) {
    ev.preventDefault();
    const title = form.title.trim() || kindOf(form.kind).label;
    if (editing) {
      Object.assign(editing, {
        title,
        date: form.date,
        kind: form.kind,
        lang: form.lang || null,
        notes: form.notes,
      });
    } else {
      progress.agenda.push({
        id: crypto.randomUUID(),
        title,
        date: form.date,
        kind: form.kind,
        lang: form.lang || null,
        notes: form.notes,
        done: false,
      });
    }
    open = false;
  }

  function remove() {
    if (!editing) return;
    const i = progress.agenda.findIndex((e) => e.id === editing!.id);
    if (i >= 0) progress.agenda.splice(i, 1);
    open = false;
  }

  function when(date: string) {
    const d = daysBetween(today, date);
    if (d === 0) return 'Hoy';
    if (d === 1) return 'Mañana';
    if (d < 0) return `Hace ${-d} días`;
    return `En ${d} días`;
  }

  const fmt = (k: string) =>
    parseDay(k).toLocaleDateString('es-CL', { weekday: 'short', day: 'numeric', month: 'short' });
</script>

<div class="agenda">
  <section class="card cal">
    <header class="cal-head">
      <h2 class="month">{monthLabel}</h2>
      <div class="nav">
        <button onclick={() => shift(-1)} aria-label="Mes anterior">
          <Icon name="caret-left" size={18} />
        </button>
        <button class="today-btn" onclick={() => (cursor = today.slice(0, 7))}>Hoy</button>
        <button onclick={() => shift(1)} aria-label="Mes siguiente">
          <Icon name="caret-right" size={18} />
        </button>
      </div>
      <Button variant="primary" size="sm" icon="plus" onclick={() => newEvent()}>Nuevo evento</Button>
    </header>

    <div class="dow" aria-hidden="true">
      {#each ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'] as d (d)}<span>{d}</span>{/each}
    </div>
    <div class="grid" role="grid" aria-label="Calendario de {monthLabel}">
      {#each cells as c (c.k)}
        <div
          class="day"
          class:out={!c.inMonth}
          class:today={c.isToday}
          class:past={c.past}
          role="gridcell"
          tabindex="0"
          aria-label="{fmt(c.k)}{c.events.length ? `, ${c.events.length} eventos` : ''}"
          ondblclick={() => newEvent(c.k)}
          onkeydown={(e) => e.key === 'Enter' && newEvent(c.k)}
        >
          <span class="num">
            {c.day}
            {#if c.xp > 0}<span class="studied" title="{c.xp} XP ese día"></span>{/if}
          </span>
          <div class="chips">
            {#each c.events.slice(0, 3) as e (e.id)}
              <button
                class="chip"
                class:done={e.done}
                style={kvars(e.kind)}
                onclick={(ev) => {
                  ev.stopPropagation();
                  edit(e);
                }}
                title={e.title}
              >
                {e.title}
              </button>
            {/each}
            {#if c.events.length > 3}<span class="more">+{c.events.length - 3}</span>{/if}
          </div>
          <button class="add" onclick={() => newEvent(c.k)} aria-label="Agregar evento el {fmt(c.k)}">
            <Icon name="plus" size={14} />
          </button>
        </div>
      {/each}
    </div>
    <div class="legend">
      {#each KINDS as k (k.id)}<span><i style={kvars(k.id)}></i>{k.label}</span>{/each}
      <span><i class="dot"></i>Día con práctica</span>
    </div>
  </section>

  <aside class="side">
    {#if nextExam}
      <section class="card countdown" style={kvars(nextExam.kind)}>
        <p class="cd-label">Próxima evaluación</p>
        <div class="cd">
          <span class="big">{examDays}</span>
          <span class="unit">{examDays === 1 ? 'día' : 'días'}</span>
        </div>
        <strong>{nextExam.title}</strong>
        <span class="meta">
          <span>{fmt(nextExam.date)}</span>{#if nextExam.lang}<span>
              {languages[nextExam.lang].name}
            </span>{/if}
        </span>
        {#if plan.length}
          <p class="plan-title">Para repasar</p>
          <ul class="plan">
            {#each plan as p (p.t.id)}
              <li>
                <button onclick={() => openLesson(p.t.id, null, p.l)}>
                  <span>{p.t.title}</span><span class="pct">{Math.round(p.pct * 100)}%</span>
                </button>
              </li>
            {/each}
          </ul>
        {/if}
      </section>
    {/if}

    <section class="card">
      <h2>Próximos</h2>
      {#if upcoming.length === 0}
        <p class="muted empty">
          Nada agendado. Anota tus certámenes para que {settings.companion.name} te los recuerde.
        </p>
      {:else}
        <ul class="list">
          {#each upcoming as e (e.id)}
            <li class:done={e.done} style={kvars(e.kind)}>
              <input type="checkbox" bind:checked={e.done} aria-label="Marcar {e.title} como hecho" />
              <button class="ev" onclick={() => edit(e)}>
                <strong>{e.title}</strong>
                <span class="meta"><span class="k">{kindOf(e.kind).label}</span>{fmt(e.date)}</span>
              </button>
              <span class="when">{when(e.date)}</span>
            </li>
          {/each}
        </ul>
      {/if}
      {#if past.length}
        <p class="plan-title">Pasados</p>
        <ul class="list past">
          {#each past as e (e.id)}
            <li style={kvars(e.kind)}>
              <span class="pdot"></span>
              <button class="ev" onclick={() => edit(e)}>
                <strong>{e.title}</strong><span class="muted">{fmt(e.date)}</span>
              </button>
            </li>
          {/each}
        </ul>
      {/if}
    </section>
  </aside>
</div>

<Modal bind:open title={editing ? 'Editar evento' : 'Nuevo evento'} width="460px">
  <form class="form" onsubmit={save} id="agenda-form">
    <label>
      <span>Título</span>
      <input
        bind:value={form.title}
        placeholder="Certamen 1, Control de punteros…"
        maxlength="80"
        autofocus
      />
    </label>
    <div class="row">
      <label>
        <span>Fecha</span>
        <input type="date" bind:value={form.date} required />
      </label>
      <label>
        <span>Tipo</span>
        <select bind:value={form.kind}>
          {#each KINDS as k (k.id)}<option value={k.id}>{k.label}</option>{/each}
        </select>
      </label>
    </div>
    <label>
      <span>Lenguaje</span>
      <select bind:value={form.lang}>
        <option value="">Ninguno</option>
        {#each languageOrder as l (l)}<option value={l}>{languages[l].name}</option>{/each}
      </select>
    </label>
    <label>
      <span>Notas</span>
      <textarea bind:value={form.notes} rows="3" placeholder="Temas que entran, sala, materiales permitidos…"
      ></textarea>
    </label>
  </form>
  {#snippet footer()}
    {#if editing}<Button variant="danger" icon="trash" onclick={remove}>Eliminar</Button>{/if}
    <span style="flex: 1"></span>
    <Button variant="ghost" onclick={() => (open = false)}>Cancelar</Button>
    <Button variant="primary" type="submit" form="agenda-form" icon="check">Guardar</Button>
  {/snippet}
</Modal>

<style>
  .agenda {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 320px;
    gap: var(--sp-5);
    align-items: start;
  }
  .card {
    background: var(--surface-1);
    border-radius: var(--r-lg);
    padding: var(--sp-5);
    box-shadow: 0 0 0 var(--bw) var(--line);
    min-width: 0;
  }
  h2 {
    font-size: var(--text-lg);
  }
  .cal-head {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: var(--sp-4);
  }
  .month {
    font-size: var(--text-2xl);
    flex: 1;
  }
  .nav {
    display: flex;
    align-items: center;
    gap: 2px;
    border: var(--bw) solid var(--line);
    border-radius: var(--r-pill);
    padding: 2px;
  }
  .nav button {
    padding: 5px 9px;
    border-radius: var(--r-pill);
    display: grid;
    place-items: center;
    font-size: var(--text-sm);
    font-weight: 700;
  }
  .nav button:hover {
    background: var(--surface-3);
  }
  .dow {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 6px;
    margin-bottom: 6px;
    font: 750 var(--text-xs) / 1 var(--font-display);
    color: var(--ink-3);
    text-align: center;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 6px;
  }
  .day {
    position: relative;
    min-height: 92px;
    padding: 6px;
    border-radius: var(--r-md);
    border: 1.5px solid var(--line);
    background: var(--surface-2);
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
    transition: border-color var(--dur-1);
  }
  .day:hover,
  .day:focus-visible {
    border-color: var(--line-strong);
  }
  .day.out {
    background: transparent;
    opacity: 0.45;
  }
  .day.past .num {
    color: var(--ink-3);
  }
  .day.today {
    border: 2px solid var(--accent);
    box-shadow: 0 0 0 3px var(--accent-soft);
  }
  .num {
    display: flex;
    align-items: center;
    gap: 5px;
    font: 700 var(--text-sm) / 1 var(--font-display);
  }
  .today .num {
    color: var(--accent-text);
  }
  .studied {
    width: 7px;
    height: 7px;
    border-radius: 30%;
    rotate: 45deg;
    background: var(--lime);
    box-shadow: 0 1.5px 0 var(--lime-deep);
  }
  .chips {
    display: grid;
    gap: 3px;
    min-width: 0;
  }
  .chip {
    font: 750 var(--text-2xs) / 1.25 var(--font-display);
    text-align: left;
    padding: 3px 7px 4px;
    border-radius: 7px;
    background: var(--k);
    color: var(--k-ink);
    box-shadow: inset 0 -2px 0 var(--k-deep);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .chip.done {
    text-decoration: line-through;
    opacity: 0.6;
  }
  .more {
    font: 750 var(--text-2xs) / 1 var(--font-display);
    color: var(--ink-3);
  }
  .add {
    position: absolute;
    top: 4px;
    right: 4px;
    width: 22px;
    height: 22px;
    border-radius: 6px;
    display: grid;
    place-items: center;
    color: var(--ink-3);
    opacity: 0;
    transition: opacity var(--dur-1);
  }
  .day:hover .add,
  .day:focus-within .add {
    opacity: 1;
  }
  .add:hover {
    background: var(--surface-3);
    color: var(--ink);
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin-top: var(--sp-4);
    font-size: var(--text-xs);
    color: var(--ink-2);
  }
  .legend span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .legend i {
    width: 11px;
    height: 11px;
    border-radius: 30%;
    rotate: 45deg;
    background: var(--k);
    box-shadow: 0 1.5px 0 var(--k-deep);
  }
  .legend i.dot {
    background: var(--lime);
    box-shadow: 0 1.5px 0 var(--lime-deep);
    width: 7px;
    height: 7px;
  }

  .side {
    display: grid;
    gap: var(--sp-5);
  }
  .countdown {
    background: var(--k-soft);
    box-shadow: inset 0 0 0 var(--bw) color-mix(in oklab, var(--k) 45%, var(--surface-1));
    border: none;
    display: grid;
    gap: 4px;
  }
  .cd-label {
    font: 800 var(--text-md) / 1.2 var(--font-display);
    color: var(--k-text);
  }
  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: 2px 10px;
    font-size: var(--text-xs);
    color: var(--ink-2);
  }
  .meta .k {
    font-family: var(--font-display);
    font-weight: 750;
    color: var(--k-text);
  }
  .cd {
    display: flex;
    align-items: baseline;
    gap: 8px;
  }
  .big {
    font: 900 64px / 1 var(--font-display);
    color: var(--k-text);
  }
  .unit {
    font: 700 var(--text-lg) / 1 var(--font-display);
  }
  .countdown strong {
    font-family: var(--font-display);
    font-size: var(--text-lg);
  }
  .plan-title {
    font: 800 var(--text-sm) / 1 var(--font-display);
    color: var(--ink-2);
    margin: var(--sp-4) 0 8px;
  }
  .plan {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 4px;
  }
  .plan button {
    width: 100%;
    display: flex;
    justify-content: space-between;
    padding: 7px 10px;
    border-radius: var(--r-sm);
    background: var(--surface-2);
    font-size: var(--text-sm);
    font-weight: 600;
  }
  .plan button:hover {
    background: var(--surface-3);
  }
  .pct {
    font: 750 var(--text-xs) / 1.4 var(--font-display);
    color: var(--ink-3);
  }
  .empty {
    margin-top: 8px;
    font-size: var(--text-sm);
  }
  .list {
    list-style: none;
    padding: 0;
    margin: 10px 0 0;
    display: grid;
    gap: 6px;
  }
  .list li {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 12px;
    border-radius: 14px;
    background: var(--k-soft);
  }
  .list li.done {
    opacity: 0.55;
  }
  .list li.done strong {
    text-decoration: line-through;
  }
  .list input {
    accent-color: var(--k-deep);
    width: 16px;
    height: 16px;
  }
  .ev {
    flex: 1;
    display: grid;
    text-align: left;
    min-width: 0;
  }
  .ev strong {
    font-family: var(--font-display);
    font-weight: 800;
    font-size: var(--text-sm);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .ev .muted {
    font-size: var(--text-xs);
  }
  .when {
    font: 750 var(--text-xs) / 1 var(--font-display);
    color: var(--ink-3);
    white-space: nowrap;
  }
  .past li {
    background: transparent;
    padding: 4px 6px;
  }
  .pdot {
    width: 9px;
    height: 9px;
    border-radius: 30%;
    rotate: 45deg;
    background: var(--k);
  }

  .form {
    display: grid;
    gap: 12px;
  }
  .form label {
    display: grid;
    gap: 5px;
    font-size: var(--text-sm);
    font-weight: 600;
  }
  .form label > span {
    color: var(--ink-2);
  }
  .form input,
  .form select,
  .form textarea {
    padding: 9px 12px;
    border-radius: var(--r-md);
    border: var(--bw) solid var(--line);
    background: var(--surface-2);
    color: var(--ink);
    font: inherit;
    font-weight: 500;
  }
  .form input:focus,
  .form select:focus,
  .form textarea:focus {
    outline: none;
    border-color: var(--grape);
  }
  .form textarea {
    resize: vertical;
  }
  .row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  @media (max-width: 1000px) {
    .agenda {
      grid-template-columns: 1fr;
    }
  }
  @media (max-width: 640px) {
    .day {
      min-height: 58px;
      padding: 4px;
    }
    .chip {
      font-size: 0;
      padding: 0;
      height: 6px;
      box-shadow: none;
    }
    .add {
      display: none;
    }
  }
</style>
