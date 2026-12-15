<script lang="ts">
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import type { CheckReport, TestKind, TestResult } from '$lib/runtimes/judge';
  import { lineDiff } from '$lib/runtimes/judge';
  import type { TestCase } from '$lib/content/types';

  interface Props {
    tests: TestCase[];
    report: CheckReport | null;
    checking: boolean;
    progress: { done: number; total: number };
    ongotoline?: (line: number) => void;
    /** Opens the reference solution; offered once the exercise is solved. */
    onsolution?: () => void;
  }
  let { tests, report, checking, progress, ongotoline, onsolution }: Props = $props();

  const LABEL: Record<TestKind, string> = {
    ok: 'Correcta',
    'ok-prompts': 'Correcta',
    format: 'Espacios o saltos de línea distintos',
    case: 'Mayúsculas o minúsculas distintas',
    wrong: 'Salida distinta',
    empty: 'No mostró nada',
    files: 'Archivo incorrecto',
    figures: 'Falta el gráfico',
    error: 'Error al ejecutar',
    timeout: 'Tiempo agotado',
    skipped: 'No se ejecutó',
  };

  let open = $state<number | null>(null);

  $effect(() => {
    const r = report;
    open = r?.results.find((x) => !x.pass && !x.test.hidden && x.kind !== 'skipped')?.index ?? null;
  });

  const show = (s: string) => (s === '' ? '(vacío)' : s.replace(/\n$/, ''));
  const visible = $derived(tests.filter((t) => !t.hidden));
</script>

<div class="tests">
  {#if checking}
    <div class="checking">
      <p>Revisando prueba {Math.min(progress.done + 1, progress.total)} de {progress.total}…</p>
      <ProgressBar value={progress.done} max={progress.total} striped />
    </div>
  {:else if report?.compileError}
    <p class="msg danger">
      <Icon name="warning-circle" size={18} /> No compiló, así que no se pudieron revisar las pruebas. Mira la consola.
    </p>
  {:else if report}
    {@const allTests = report.passed === report.total}
    <div class="summary" class:ok={report.pass} class:warn={!report.pass && allTests && !!report.restriction}>
      <strong>{report.passed} de {report.total}</strong>
      <span>
        {report.pass
          ? 'pruebas correctas. Bien hecho.'
          : allTests && report.restriction
            ? 'pruebas correctas, pero todavía no cuenta como resuelto.'
            : 'pruebas correctas'}
      </span>
      {#if report.restriction}
        <span class="note restriction">
          <Icon name="books" size={14} />
          {report.restriction} Inténtalo solo con lo que el curso ya enseñó.
        </span>
      {/if}
      {#if report.usedPrompts}
        <span class="note">Se ignoraron los mensajes para pedir datos.</span>
      {/if}
      {#if report.pass && onsolution}
        <div class="next">
          <Button size="sm" variant="secondary" icon="key" onclick={onsolution}>
            Ver la solución de referencia
          </Button>
          <span class="note-inline">Compárala con la tuya: hay muchas formas correctas.</span>
        </div>
      {/if}
    </div>
    <ul class="list">
      {#each report.results as r (r.index)}
        {@render row(r)}
      {/each}
    </ul>
  {:else}
    <p class="msg">
      Usa <strong>Comprobar</strong> (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Enter</kbd>) para correr tu
      programa con
      {tests.length} prueba{tests.length === 1 ? '' : 's'}. {visible.length < tests.length
        ? `${tests.length - visible.length} son ocultas: verás si pasan, pero no sus datos.`
        : ''}
    </p>
    <ul class="list">
      {#each visible as t, i (i)}
        <li class="item pending">
          <div class="head static"><Icon name="circle" size={16} /> Prueba {i + 1}</div>
          <div class="detail">
            <span class="lbl">Entrada</span>
            <pre>{show(t.input)}</pre>
          </div>
        </li>
      {/each}
    </ul>
  {/if}
</div>

{#snippet row(r: TestResult)}
  <li class="item" class:pass={r.pass} class:fail={!r.pass && r.kind !== 'skipped'}>
    <button
      class="head"
      onclick={() => (open = open === r.index ? null : r.index)}
      aria-expanded={open === r.index}
    >
      <Icon name={r.pass ? 'check-circle' : r.kind === 'skipped' ? 'circle' : 'x-circle'} size={18} />
      <span>{r.test.hidden ? `Prueba oculta ${r.index + 1}` : `Prueba ${r.index + 1}`}</span>
      <span class="kind">{LABEL[r.kind]}</span>
      {#if !r.test.hidden}<Icon name={open === r.index ? 'caret-down' : 'caret-right'} size={14} />{/if}
    </button>
    {#if open === r.index && !r.test.hidden}
      <div class="detail">
        <span class="lbl">Entrada</span>
        <pre>{show(r.test.input)}</pre>
        {#if r.kind === 'error' || r.kind === 'timeout'}
          <span class="lbl">Qué pasó</span>
          <p class="why">
            <strong>{r.outcome?.error?.title}.</strong>
            {r.outcome?.error?.detail}
            {#if r.outcome?.error?.line}
              <button class="link" onclick={() => ongotoline?.(r.outcome!.error!.line!)}>
                Ver línea {r.outcome.error.line}
              </button>
            {/if}
          </p>
        {/if}
        {#if !r.pass && r.kind !== 'error' && r.kind !== 'timeout'}
          <span class="lbl">Esperado vs. tu salida</span>
          <div class="diff">
            {#each lineDiff(r.test.expected, r.actual) as d, i (i)}
              <div class="dl {d.type}">
                <span class="sign">{d.type === 'add' ? '+' : d.type === 'del' ? '-' : ' '}</span>{d.text ===
                ''
                  ? ' '
                  : d.text}
              </div>
            {/each}
          </div>
          <p class="legend"><span class="del">- esperado</span> <span class="add">+ tu programa</span></p>
          {#if r.kind === 'format'}
            <p class="why">Los valores están bien, pero cambian los espacios o los saltos de línea.</p>
          {/if}
        {/if}
        {#each r.fileIssues as f, i (i)}<p class="why">{f}</p>{/each}
        {#if r.pass}
          <span class="lbl">Salida</span>
          <pre>{show(r.test.expected)}</pre>
        {/if}
      </div>
    {/if}
  </li>
{/snippet}

<style>
  .tests {
    height: 100%;
    overflow: auto;
    padding: 12px 14px;
    background: var(--surface-1);
  }
  .checking {
    display: grid;
    gap: 10px;
    color: var(--ink-2);
  }
  .msg {
    color: var(--ink-2);
    font-size: var(--text-sm);
    display: flex;
    gap: 8px;
    align-items: flex-start;
    flex-wrap: wrap;
  }
  .msg.danger {
    color: var(--danger);
  }
  .summary {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 8px;
    padding: 10px 14px;
    border-radius: var(--r-sm);
    border: var(--bw) solid var(--danger);
    background: var(--danger-bg);
    margin-bottom: 10px;
  }
  .summary.ok {
    border-color: var(--success);
    background: var(--success-bg);
  }
  .summary.warn {
    border-color: var(--warning);
    background: var(--warning-bg);
  }
  .restriction {
    display: flex;
    gap: 6px;
    align-items: flex-start;
    color: var(--ink);
    font-size: var(--text-sm);
  }
  .restriction :global(svg) {
    flex: none;
    margin-top: 2px;
  }
  .next {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    margin-top: 4px;
  }
  .note-inline {
    color: var(--ink-2);
    font-size: var(--text-xs);
  }
  .summary strong {
    font-family: var(--font-display);
    font-size: var(--text-lg);
  }
  .note {
    width: 100%;
    color: var(--ink-2);
    font-size: var(--text-xs);
  }
  .list {
    list-style: none;
    padding: 0;
    display: grid;
    gap: 8px;
    margin-top: 10px;
  }
  .item {
    border: var(--bw) solid var(--line);
    border-radius: var(--r-sm);
    background: var(--surface-2);
    overflow: hidden;
  }
  .item.pass {
    border-color: color-mix(in oklab, var(--success) 50%, var(--line));
  }
  .item.fail {
    border-color: color-mix(in oklab, var(--danger) 60%, var(--line));
  }
  .head {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 9px 12px;
    font-weight: 700;
    text-align: left;
  }
  .head.static {
    font-weight: 600;
    color: var(--ink-2);
  }
  .pass .head {
    color: var(--success);
  }
  .fail .head {
    color: var(--danger);
  }
  .kind {
    margin-left: auto;
    font-weight: 500;
    font-size: var(--text-xs);
    color: var(--ink-2);
  }
  .detail {
    padding: 4px 12px 12px;
    display: grid;
    gap: 4px;
  }
  .lbl {
    font: 750 var(--text-xs) / 1.4 var(--font-display);
    color: var(--ink-3);
    margin-top: 6px;
  }
  pre,
  .diff {
    margin: 0;
    font: var(--text-sm) / 1.5 var(--font-code);
    background: var(--code-bg);
    border: 1px solid var(--line);
    border-radius: var(--r-xs);
    padding: 8px 10px;
    white-space: pre-wrap;
    word-break: break-word;
    max-height: 220px;
    overflow: auto;
  }
  .dl {
    white-space: pre-wrap;
  }
  .dl.add {
    background: color-mix(in oklab, var(--sky) 18%, transparent);
  }
  .dl.del {
    background: color-mix(in oklab, var(--pink) 18%, transparent);
  }
  .sign {
    display: inline-block;
    width: 1.4em;
    color: var(--ink-3);
    user-select: none;
  }
  .legend {
    display: flex;
    gap: 14px;
    font-size: var(--text-2xs);
    font-family: var(--font-display);
  }
  .legend .del {
    color: var(--pink-text);
  }
  .legend .add {
    color: var(--sky-text);
  }
  .why {
    font-size: var(--text-sm);
    color: var(--ink-2);
  }
  .link {
    color: var(--accent-text);
    text-decoration: underline;
    font-weight: 700;
    margin-left: 4px;
  }
</style>
