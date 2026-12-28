<script lang="ts">
  // One open exercise: statement, editor, console and tests. It stays mounted while its
  // tab is open, so code, output and scroll positions survive any navigation.
  import { onMount, tick } from 'svelte';
  import CodeEditor from '$lib/editor/CodeEditor.svelte';
  import Button from '$lib/components/Button.svelte';
  import Chip from '$lib/components/Chip.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Modal from '$lib/components/Modal.svelte';
  import SplitPane from '$lib/components/SplitPane.svelte';
  import Segmented from '$lib/components/Segmented.svelte';
  import LessonContent from '$lib/content/LessonContent.svelte';
  import Console from '$lib/workspace/Console.svelte';
  import TestsPanel from '$lib/workspace/TestsPanel.svelte';
  import MaterialDrawer from '$lib/workspace/MaterialDrawer.svelte';
  import type { Exercise, LangId } from '$lib/content/types';
  import { courses, loadCourse, loadExercise } from '$lib/content/loader.svelte';
  import { breaches, describeBreaches, topicOrder } from '$lib/content/restrictions.js';
  import { checkCode, preload, runCode, runtimeState, stop } from '$lib/runtimes/manager.svelte';
  import { languages } from '$lib/languages/registry';
  import { nextStatus, type PackagesStatus } from '$lib/workspace/packages-note';
  import { checkExercise, type CheckReport } from '$lib/runtimes/judge';
  import type { Diagnostic, RunOutcome } from '$lib/runtimes/types';
  import { getDraft, setDraft } from '$lib/state/drafts';
  import { addAttempt, getAttempts, type Attempt } from '$lib/state/attempts';
  import { exerciseState, progress, recordCheck, today } from '$lib/state/progress.svelte';
  import { settings } from '$lib/state/settings.svelte';
  import { emit } from '$lib/events';
  import { DIFFICULTY } from '$lib/content/labels';
  import { clearBench, closeHelp, help, openHelp, setBench } from '$lib/companion/help/help.svelte';

  interface Props {
    lang: LangId;
    id: string;
    active: boolean;
    /** Exam mode (timed challenges): no hints, no solution, no material. */
    exam?: boolean;
    /** After each check. A program that does not compile is not a failed attempt. */
    onchecked?: (passed: boolean, compileError: boolean) => void;
  }
  let { lang, id, active, exam = false, onchecked }: Props = $props();

  type LeftTab = 'enunciado' | 'pistas' | 'intentos' | 'notas' | 'solucion';
  type MobileView = 'enunciado' | 'codigo' | 'salida';

  let exercise = $state<Exercise | null>(null);
  let failed = $state(false);
  let code = $state('');
  let input = $state('');
  let typed = $state<string[]>([]);
  let eofSent = $state(false);
  let outcome = $state<RunOutcome | null>(null);
  /** Files of the first visible test: the program finds them in its folder when you press Ejecutar. */
  const sampleFiles = $derived(exercise?.tests.find((t) => !t.hidden)?.files);
  let live = $state('');
  let running = $state(false);
  let packages = $state<PackagesStatus | null>(null);
  let report = $state<CheckReport | null>(null);
  let checking = $state(false);
  let checkProgress = $state({ done: 0, total: 0 });
  let leftTab = $state<LeftTab>('enunciado');
  let bottomTab = $state<'consola' | 'pruebas'>('consola');
  let mobileView = $state<MobileView>('codigo');
  let runDiagnostics = $state<Diagnostic[]>([]);
  let liveDiagnostics = $state<Diagnostic[]>([]);
  let drawer = $state(false);
  /** The lesson the drawer opens on; null for the first one of the topic. */
  let drawerTarget = $state<{ lessonId: string; section?: string } | null>(null);
  /** The program of the last check, to know whether it changed since. */
  let checkedCode = $state('');
  const changed = $derived(code !== checkedCode);
  let confirmReset = $state(false);
  let attempts = $state<Attempt[]>([]);
  let cursor = $state({ line: 1, col: 1 });
  let narrow = $state(false);
  let editor: CodeEditor | undefined = $state();
  let solutionTab: HTMLButtonElement | undefined = $state();

  const key = $derived(`${lang}:${id}`);
  const rec = $derived(exerciseState(lang, id));
  const solved = $derived(rec?.status === 'resuelto');
  const fails = $derived(rec?.fails ?? 0);
  const revealed = $derived(rec?.hintsUsed ?? 0);
  const waiting = $derived(
    !!outcome &&
      outcome.eofAt >= 0 &&
      !eofSent &&
      !running &&
      (outcome.status === 'ok' || outcome.status === 'runtime-error'),
  );
  const diagnostics = $derived(liveDiagnostics.length ? liveDiagnostics : runDiagnostics);
  const errorCount = $derived(diagnostics.filter((d) => d.severity === 'error').length);
  const warnCount = $derived(diagnostics.filter((d) => d.severity === 'warning').length);
  const canSeeSolution = $derived(
    solved ||
      settings.learning.solutionPolicy === 'siempre' ||
      (settings.learning.solutionPolicy === 'intentos' && fails >= 3),
  );
  // What the exercise may use: what the course taught up to its topic or, in a challenge, up
  // to the end of its module.
  const scope = $derived.by(() => {
    const index = courses[lang];
    if (!index || !exercise) return '';
    const topic = index.modules.flatMap((m) => m.topics).find((t) => t.id === exercise!.topicId);
    if (topic) return `Resuélvelo con lo visto hasta «${topic.title}».`;
    const at = index.modules.findIndex((m) => m.id === exercise!.moduleId);
    if (at < 0) return '';
    return at === index.modules.length - 1
      ? 'Puedes usar todo lo visto en el curso.'
      : `Resuélvelo con lo visto hasta el módulo «${index.modules[at].title}».`;
  });
  const rt = $derived(runtimeState(lang));
  const busy = $derived(running || checking);

  onMount(() => {
    loadExercise(lang, id)
      .then((ex) => {
        if (!ex) {
          failed = true;
          return;
        }
        exercise = ex;
        code = getDraft(key) ?? ex.template;
        input = ex.tests.find((t) => !t.hidden)?.input ?? '';
        attempts = getAttempts(key);
        emit('exercise:opened', { id, lang, title: ex.title, minutes: ex.minutes });
      })
      .catch(() => (failed = true));

    const mq = window.matchMedia('(max-width: 900px)');
    narrow = mq.matches;
    const onMq = (e: MediaQueryListEvent) => (narrow = e.matches);
    mq.addEventListener('change', onMq);
    return () => mq.removeEventListener('change', onMq);
  });

  $effect(() => {
    if (active) preload(lang);
  });

  // Pip helps with the exercise on screen, except in a timed challenge.
  $effect(() => {
    if (!active || exam || !exercise) return;
    setBench({
      lang,
      exercise,
      solved,
      checking,
      report,
      changed,
      check,
      write,
      goToLine: gotoLine,
      openLesson: (lessonId, section) => openMaterial({ lessonId, section }),
    });
  });
  $effect(() => {
    if (active && !exam) return () => clearBench(lang, id);
  });

  function openMaterial(target: typeof drawerTarget = null) {
    drawerTarget = target;
    drawer = true;
  }

  // Live check while typing (syntax and compiler warnings), only when the runtime is ready.
  let liveTimer: ReturnType<typeof setTimeout> | undefined;
  function onCode(v: string) {
    code = v;
    setDraft(key, v);
    runDiagnostics = [];
    clearTimeout(liveTimer);
    if (!settings.editor.liveCheck) {
      liveDiagnostics = [];
      return;
    }
    liveTimer = setTimeout(async () => {
      const d = await checkCode(lang, v);
      if (d && v === code) liveDiagnostics = d;
    }, 900);
  }

  function withNewline(s: string) {
    return s && !s.endsWith('\n') ? `${s}\n` : s;
  }

  async function run(fresh = true) {
    if (!exercise || checking) return;
    if (running) {
      stop(lang);
      return;
    }
    if (fresh) {
      typed = [];
      eofSent = false;
    }
    bottomTab = 'consola';
    if (narrow) mobileView = 'salida';
    running = true;
    live = '';
    packages = null;
    if (fresh) outcome = null;
    const result = await runCode(lang, code, {
      input: withNewline(input) + typed.join(''),
      files: sampleFiles,
      timeoutMs: Math.max(exercise.timeoutMs, 8000),
      onOutput: (c) => (live += c),
      onPackages: (names, step) => (packages = nextStatus(packages, names, step)),
    });
    running = false;
    outcome = result;
    runDiagnostics = result.diagnostics;
    liveDiagnostics = [];
    today().runs += 1;
    emit('code:ran', {
      lang,
      ok: result.status === 'ok',
      where: 'workspace',
      errorKind:
        result.status === 'compile-error'
          ? 'compile'
          : result.status === 'timeout'
            ? 'timeout'
            : result.status === 'runtime-error'
              ? 'runtime'
              : undefined,
      title: result.error?.title ?? result.diagnostics.find((d) => d.severity === 'error')?.message,
      detail: result.error?.detail,
      line: result.error?.line ?? result.diagnostics.find((d) => d.severity === 'error')?.line,
    });
  }

  function submitLine(line: string) {
    typed = [...typed, `${line}\n`];
    run(false);
  }

  async function check() {
    if (!exercise || busy) return;
    checking = true;
    bottomTab = 'pruebas';
    if (narrow) mobileView = 'salida';
    checkProgress = { done: 0, total: exercise.tests.length };
    checkedCode = code;
    const tested = await checkExercise(
      lang,
      code,
      exercise,
      (done, total) => (checkProgress = { done, total }),
    );
    // Passing the tests is not enough: the code may only use what the course has taught by then.
    const index = await loadCourse(lang);
    const broken = tested.compileError ? [] : breaches(lang, code, exercise, topicOrder(index.modules));
    const r: CheckReport = broken.length
      ? {
          ...tested,
          pass: false,
          restriction: describeBreaches(broken),
          errorKind: tested.pass ? 'restriction' : tested.errorKind,
        }
      : tested;
    checking = false;
    report = r;
    if (r.compileError) {
      outcome = r.compileError;
      runDiagnostics = r.compileError.diagnostics;
      bottomTab = 'consola';
    } else {
      runDiagnostics = r.results.find((x) => x.outcome)?.outcome?.diagnostics ?? [];
    }
    liveDiagnostics = [];
    const record = recordCheck(lang, id, r.pass);
    attempts = addAttempt(key, {
      at: new Date().toISOString(),
      passed: r.passed,
      total: r.total,
      ok: r.pass,
      code,
    });
    const firstFail = r.results.find((x) => !x.pass && x.kind !== 'skipped');
    emit('exercise:checked', {
      id,
      lang,
      passed: r.pass,
      passedCount: r.passed,
      total: r.total,
      attempt: record.checks,
      errorKind: r.errorKind ?? undefined,
      detail: firstFail?.outcome?.error?.title,
      title: exercise.title,
      difficulty: exercise.difficulty,
      hintsUsed: record.hintsUsed,
      usedPrompts: r.usedPrompts,
    });
    onchecked?.(r.pass, r.compileError !== null);
  }

  async function showSolution() {
    leftTab = 'solucion';
    if (narrow) mobileView = 'enunciado';
    await tick();
    solutionTab?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  function revealHint(i: number) {
    const r = progress.langs[lang].exercises[id];
    if (!r) return;
    if (i + 1 > r.hintsUsed) {
      r.hintsUsed = i + 1;
      emit('hint:revealed', { id, lang, index: i });
    }
  }

  function hintUnlocked(after: number) {
    return fails >= after || solved;
  }

  function resetCode() {
    if (!exercise) return;
    code = exercise.template;
    setDraft(key, code);
    runDiagnostics = [];
    liveDiagnostics = [];
    confirmReset = false;
  }

  function restore(a: Attempt) {
    code = a.code;
    setDraft(key, code);
    leftTab = 'enunciado';
  }

  async function gotoLine(line: number) {
    if (narrow) mobileView = 'codigo';
    await tick();
    editor?.goToLine(line);
  }

  /** Back to the program. On a phone only the view changes: the keyboard would cover it. */
  function write() {
    if (narrow) mobileView = 'codigo';
    else editor?.focus();
  }

  function noteChange(v: string) {
    progress.notes[key] = v;
  }

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleString('es-CL', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
</script>

{#if failed}
  <div class="state">
    <Icon name="warning-circle" size={28} />
    <p>No encontramos este ejercicio. Puede que haya cambiado de nombre en una actualización.</p>
  </div>
{:else if !exercise}
  <div class="state"><span class="spinner"></span> Cargando ejercicio…</div>
{:else}
  <div class="workspace" class:narrow data-view={mobileView}>
    {#if narrow}
      <div class="mobile-switch">
        <Segmented
          bind:value={mobileView}
          size="sm"
          label="Vista"
          options={[
            { value: 'enunciado', label: 'Enunciado', icon: 'book-open-text' },
            { value: 'codigo', label: 'Código', icon: 'code' },
            { value: 'salida', label: 'Salida', icon: 'terminal-window' },
          ]}
        />
      </div>
      <div class="mobile-body">
        {#if mobileView === 'enunciado'}{@render left()}{:else if mobileView === 'codigo'}{@render editorArea()}{:else}{@render bottom()}{/if}
      </div>
    {:else}
      <SplitPane id="ws-main" initial={0.38} min={0.24} max={0.6}>
        {#snippet a()}{@render left()}{/snippet}
        {#snippet b()}
          <SplitPane id="ws-right" direction="column" initial={0.62} min={0.25} max={0.85}>
            {#snippet a()}{@render editorArea()}{/snippet}
            {#snippet b()}{@render bottom()}{/snippet}
          </SplitPane>
        {/snippet}
      </SplitPane>
    {/if}
  </div>

  <MaterialDrawer
    open={drawer}
    {lang}
    topicId={exercise.topicId}
    target={drawerTarget}
    onclose={() => (drawer = false)}
  />

  <Modal bind:open={confirmReset} title="¿Volver a la plantilla?" width="420px">
    <p>
      Se reemplaza tu código por la plantilla inicial. Las versiones que comprobaste siguen en la pestaña
      Intentos.
    </p>
    {#snippet footer()}
      <Button variant="ghost" onclick={() => (confirmReset = false)}>Cancelar</Button>
      <Button variant="danger" icon="arrow-counter-clockwise" onclick={resetCode}>
        Volver a la plantilla
      </Button>
    {/snippet}
  </Modal>
{/if}

{#snippet left()}
  {#if exercise}
    <section class="panel left">
      <nav class="tabs" aria-label="Información del ejercicio">
        <button class:active={leftTab === 'enunciado'} onclick={() => (leftTab = 'enunciado')}>
          <Icon name="book-open-text" size={16} /> Enunciado
        </button>
        {#if !exam}
          <button class:active={leftTab === 'pistas'} onclick={() => (leftTab = 'pistas')}>
            <Icon name="lightbulb" size={16} /> Pistas
            {#if exercise.hints.length}<span class="count">
                {exercise.hints.filter((h) => hintUnlocked(h.after)).length}/{exercise.hints.length}
              </span>{/if}
          </button>
        {/if}
        <button class:active={leftTab === 'intentos'} onclick={() => (leftTab = 'intentos')}>
          <Icon name="clock" size={16} /> Intentos
        </button>
        <button class:active={leftTab === 'notas'} onclick={() => (leftTab = 'notas')}>
          <Icon name="note-pencil" size={16} /> Notas
        </button>
        {#if !exam}
          <button
            bind:this={solutionTab}
            class:active={leftTab === 'solucion'}
            onclick={() => (leftTab = 'solucion')}
          >
            <Icon name={canSeeSolution ? 'key' : 'lock-simple'} size={16} /> Solución
          </button>
        {/if}
      </nav>
      <div class="panel-body">
        {#if leftTab === 'enunciado'}
          <header class="ex-head">
            <div class="chips">
              <Chip tone={DIFFICULTY[exercise.difficulty].tone} size="sm">
                {DIFFICULTY[exercise.difficulty].label}
              </Chip>
              <Chip size="sm" icon="timer">{exercise.minutes} min</Chip>
              <Chip size="sm" icon="star" tone="sun">+{exercise.xp} XP</Chip>
              {#if solved}<Chip size="sm" icon="seal-check" tone="success">Resuelto</Chip>{/if}
            </div>
            <h2>{exercise.title}</h2>
          </header>
          <LessonContent html={exercise.statementHtml} {lang} />
          {#if scope}
            <p class="judge-note">
              <Icon name="books" size={15} />
              {scope} Si usas materia de más adelante, el ejercicio no cuenta como resuelto.
            </p>
          {/if}
          <p class="judge-note">
            <Icon name="info" size={15} />
            El corrector compara tu salida con la esperada. Los mensajes para pedir datos, como "Ingrese un número:",
            se ignoran.
          </p>
          {#if exam}
            <p class="judge-note exam-note">
              <Icon name="clipboard-text" size={15} />
              Modo examen: no hay pistas ni solución. Puedes ejecutar y comprobar todas las veces que quieras.
            </p>
          {/if}
        {:else if leftTab === 'pistas'}
          {#if exercise.hints.length === 0}
            <p class="muted">Este ejercicio no tiene pistas. Revisa el material si te quedas pegado.</p>
          {/if}
          <ol class="hints">
            {#each exercise.hints as h, i (i)}
              <li class="hint" class:locked={!hintUnlocked(h.after)}>
                <span class="hint-n">Pista {i + 1}</span>
                {#if !hintUnlocked(h.after)}
                  <p class="muted">
                    <Icon name="lock-simple" size={14} /> Se desbloquea después de {h.after} intento{h.after ===
                    1
                      ? ''
                      : 's'} sin pasar las pruebas.
                  </p>
                {:else if i < revealed || solved}
                  <div class="prose">{@html h.html}</div>
                {:else}
                  <Button size="sm" variant="secondary" icon="eye" onclick={() => revealHint(i)}>
                    Ver pista
                  </Button>
                {/if}
              </li>
            {/each}
          </ol>
          <Button variant="ghost" size="sm" icon="books" onclick={() => openMaterial()}>
            Abrir el material del tema
          </Button>
        {:else if leftTab === 'intentos'}
          {#if attempts.length === 0}
            <p class="muted">
              Cada vez que comprobaste tu código queda guardado aquí, para que puedas volver a cualquier
              versión.
            </p>
          {:else}
            <ul class="attempts">
              {#each attempts as a, i (a.at + i)}
                <li>
                  <Icon name={a.ok ? 'check-circle' : 'x-circle'} size={18} />
                  <div>
                    <strong>{a.passed}/{a.total} pruebas</strong>
                    <span class="muted">{fmtDate(a.at)}</span>
                  </div>
                  <Button size="sm" variant="ghost" icon="arrow-counter-clockwise" onclick={() => restore(a)}>
                    Restaurar
                  </Button>
                </li>
              {/each}
            </ul>
          {/if}
        {:else if leftTab === 'notas'}
          <label class="notes">
            <span class="eyebrow">Tus apuntes de este ejercicio</span>
            <textarea
              value={progress.notes[key] ?? ''}
              oninput={(e) => noteChange(e.currentTarget.value)}
              placeholder="Ideas, dudas, lo que aprendiste... Se guarda solo."></textarea>
          </label>
        {:else if leftTab === 'solucion'}
          {#if canSeeSolution}
            <h3>Una solución posible</h3>
            <p class="muted">Hay muchas formas correctas. Compárala con la tuya.</p>
            <div class="sol-editor">
              <CodeEditor value={exercise.solution} {lang} readonly compact label="Solución de referencia" />
            </div>
            {#if exercise.explanationHtml}
              <h3>Por qué funciona</h3>
              <div class="prose">{@html exercise.explanationHtml}</div>
            {/if}
          {:else}
            <div class="locked-sol">
              <Icon name="lock-simple" size={28} />
              <p>
                {settings.learning.solutionPolicy === 'intentos'
                  ? `La solución se abre después de 3 intentos (llevas ${fails}) o al resolverlo.`
                  : 'La solución se abre cuando resuelves el ejercicio.'}
              </p>
              <p class="muted">Puedes cambiar esto en Ajustes, en la sección Aprendizaje.</p>
            </div>
          {/if}
        {/if}
      </div>
    </section>
  {/if}
{/snippet}

{#snippet editorArea()}
  <section class="panel editor-area">
    <div class="toolbar">
      <Button
        variant="primary"
        size="sm"
        icon={running ? 'stop' : 'play'}
        onclick={() => run()}
        disabled={checking}
        title="Ejecutar (Ctrl + Enter)"
      >
        {running ? 'Detener' : 'Ejecutar'}
      </Button>
      <Button
        variant="accent"
        size="sm"
        icon="check-circle"
        onclick={check}
        loading={checking}
        disabled={running}
        title="Comprobar con las pruebas (Ctrl + Shift + Enter)"
      >
        Comprobar
      </Button>
      <span class="grow"></span>
      {#if rt.phase === 'loading'}
        <span class="rt loading" title={rt.message}>
          <span class="spinner small"></span>
          <span class="step">{rt.progress > 0 ? `${Math.round(rt.progress * 100)}%` : 'Preparando'}</span>
        </span>
      {:else if rt.phase === 'error'}
        <span class="rt error" title={rt.message}>
          <Icon name="wifi-slash" size={14} /> <span class="step">Sin conexión</span>
        </span>
      {/if}
      {#if !exam}
        <button
          class="tool"
          onclick={() => (help.view ? closeHelp() : openHelp())}
          title="Pedir ayuda a {settings.companion.name}"
          aria-label="Ayuda"
          aria-expanded={!!help.view}
        >
          <Icon name="plant" size={17} /><span>Ayuda</span>
        </button>
        <button class="tool" onclick={() => openMaterial()} title="Material del tema" aria-label="Material">
          <Icon name="books" size={17} /><span>Material</span>
        </button>
      {/if}
      <button
        class="tool"
        onclick={() => (confirmReset = true)}
        title="Volver a la plantilla"
        aria-label="Volver a la plantilla"
      >
        <Icon name="arrow-counter-clockwise" size={17} />
      </button>
    </div>
    <div class="editor-host">
      <CodeEditor
        bind:this={editor}
        value={code}
        {lang}
        {diagnostics}
        label="Tu solución"
        onchange={onCode}
        onrun={() => run()}
        oncheck={check}
        oncursor={(line, col) => (cursor = { line, col })}
      />
    </div>
    <div class="statusbar">
      <span>Ln {cursor.line}, Col {cursor.col}</span>
      {#if errorCount}<span class="st err"><Icon name="x-circle" size={13} /> {errorCount}</span>{/if}
      {#if warnCount}<span class="st warn"><Icon name="warning" size={13} /> {warnCount}</span>{/if}
      <span class="grow"></span>
      <span>{languages[lang].engineNote}</span>
    </div>
  </section>
{/snippet}

{#snippet bottom()}
  {#if exercise}
    <section class="panel bottom">
      <nav class="tabs small" aria-label="Resultados">
        <button class:active={bottomTab === 'consola'} onclick={() => (bottomTab = 'consola')}>
          <Icon name="terminal-window" size={15} /> Consola
        </button>
        <button class:active={bottomTab === 'pruebas'} onclick={() => (bottomTab = 'pruebas')}>
          <Icon name="flask" size={15} /> Pruebas
          {#if report && !report.compileError}<span class="count" class:ok={report.pass}>
              {report.passed}/{report.total}
            </span>{/if}
        </button>
      </nav>
      <div class="bottom-body">
        {#if bottomTab === 'consola'}
          <Console
            {outcome}
            inputFiles={sampleFiles}
            {live}
            {running}
            {waiting}
            {input}
            oninput={(v) => (input = v)}
            onsubmitline={submitLine}
            oneof={() => (eofSent = true)}
            onclear={() => {
              outcome = null;
              live = '';
            }}
            ongotoline={gotoLine}
            tables={languages[lang].tables}
            {packages}
          />
        {:else}
          <TestsPanel
            tests={exercise.tests}
            {report}
            {checking}
            progress={checkProgress}
            ongotoline={gotoLine}
            onsolution={exam ? undefined : showSolution}
          />
        {/if}
      </div>
    </section>
  {/if}
{/snippet}

<style>
  .workspace {
    height: 100%;
    min-height: 0;
    padding: 0 var(--sp-3) var(--sp-3);
  }
  .workspace.narrow {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 0 8px 8px;
  }
  .mobile-body {
    flex: 1;
    min-height: 0;
  }
  .state {
    height: 100%;
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 10px;
    color: var(--ink-2);
    text-align: center;
    padding: 20px;
  }
  .panel {
    height: 100%;
    display: flex;
    flex-direction: column;
    min-height: 0;
    border: var(--bw) solid var(--line-strong);
    border-radius: var(--r-lg);
    background: var(--surface-1);
    overflow: hidden;
  }
  .tabs {
    display: flex;
    gap: 2px;
    padding: 6px 6px 0;
    border-bottom: 2px solid var(--line);
    background: var(--surface-2);
    /* The buttons hang 2px over the border: without hidden, that alone shows a vertical scrollbar. */
    overflow: auto hidden;
    scrollbar-width: none;
    flex-shrink: 0;
  }
  .tabs button {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
    padding: 8px 11px 9px;
    font-size: var(--text-xs);
    font-weight: 700;
    color: var(--ink-2);
    border-radius: var(--r-sm) var(--r-sm) 0 0;
    border-bottom: 3px solid transparent;
    margin-bottom: -2px;
  }
  .tabs button:hover {
    color: var(--ink);
    background: var(--surface-3);
  }
  .tabs button.active {
    color: var(--ink);
    border-bottom-color: var(--accent);
    background: var(--surface-1);
  }
  .tabs.small button {
    padding: 6px 10px 7px;
  }
  .count {
    font: 700 var(--text-2xs) / 1 var(--font-display);
    padding: 3px 6px;
    border-radius: var(--r-pill);
    background: var(--surface-3);
  }
  .count.ok {
    background: var(--success-bg);
    color: var(--success);
  }
  .panel-body {
    flex: 1;
    overflow: auto;
    padding: 18px 20px 28px;
  }
  .ex-head {
    margin-bottom: 14px;
    display: grid;
    gap: 10px;
  }
  .ex-head h2 {
    font-size: var(--text-2xl);
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .judge-note {
    margin-top: 22px;
    display: flex;
    gap: 8px;
    font-size: var(--text-xs);
    color: var(--ink-3);
  }
  .exam-note {
    margin-top: 10px;
    padding: 8px 10px;
    border-radius: 12px;
    background: var(--sun-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--sun-line);
    color: var(--ink-2);
  }
  .hints {
    list-style: none;
    padding: 0;
    display: grid;
    gap: 10px;
    margin-bottom: 16px;
  }
  .hint {
    border: var(--bw) solid var(--line);
    border-radius: var(--r-md);
    padding: 12px 14px;
    display: grid;
    gap: 8px;
    background: var(--surface-2);
  }
  .hint.locked {
    border-style: dashed;
    background: transparent;
  }
  .hint-n {
    font: 800 var(--text-xs) / 1 var(--font-display);
    color: var(--sun-text);
  }
  .hint .muted {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .attempts {
    list-style: none;
    padding: 0;
    display: grid;
    gap: 6px;
  }
  .attempts li {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: var(--r-sm);
    border: 1px solid var(--line);
  }
  .attempts li > div {
    flex: 1;
    display: grid;
  }
  .attempts .muted {
    font-size: var(--text-xs);
  }
  .notes {
    display: grid;
    gap: 8px;
    height: 100%;
  }
  .notes textarea {
    min-height: 260px;
    resize: vertical;
    padding: 12px;
    border-radius: var(--r-md);
    border: var(--bw) solid var(--line);
    background: var(--surface-2);
    color: var(--ink);
    font: inherit;
    line-height: 1.6;
  }
  .notes textarea:focus {
    outline: none;
    border-color: var(--accent);
  }
  .sol-editor {
    margin: 12px 0 18px;
    border: var(--bw) solid var(--line-strong);
    border-radius: var(--r-md);
    overflow: hidden;
  }
  .locked-sol {
    display: grid;
    justify-items: center;
    text-align: center;
    gap: 10px;
    padding: 40px 10px;
    color: var(--ink-2);
  }
  .toolbar {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    border-bottom: 2px solid var(--line);
    background: var(--surface-2);
    flex-shrink: 0;
  }
  .grow {
    flex: 1;
  }
  .tool {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 9px;
    border-radius: var(--r-sm);
    color: var(--ink-2);
    font-size: var(--text-xs);
    font-weight: 700;
  }
  .tool:hover {
    background: var(--surface-3);
    color: var(--ink);
  }
  /* On a phone the tools keep only their icon and the two main buttons only their name. */
  @media (max-width: 560px) {
    .toolbar {
      gap: 4px;
    }
    .toolbar .tool > :global(span:not(.icon)),
    .toolbar .step,
    .toolbar :global(.btn .icon) {
      display: none;
    }
  }
  .rt {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font: 700 var(--text-2xs) / 1 var(--font-display);
    color: var(--info);
  }
  .rt.error {
    color: var(--danger);
  }
  .editor-host {
    flex: 1;
    min-height: 0;
  }
  .statusbar {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 4px 12px;
    font: 600 var(--text-2xs) / 1.6 var(--font-mono);
    color: var(--ink-3);
    border-top: 2px solid var(--line);
    background: var(--surface-2);
    flex-shrink: 0;
  }
  .st {
    display: inline-flex;
    align-items: center;
    gap: 3px;
  }
  .st.err {
    color: var(--danger);
  }
  .st.warn {
    color: var(--warning);
  }
  .bottom-body {
    flex: 1;
    min-height: 0;
  }
  .spinner {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    border: 3px solid var(--line);
    border-top-color: var(--accent);
    animation: spin 0.8s linear infinite;
    display: inline-block;
  }
  .spinner.small {
    width: 12px;
    height: 12px;
    border-width: 2px;
  }
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
</style>
