<script lang="ts">
  import { tick } from 'svelte';
  import Icon from '$lib/components/Icon.svelte';
  import type { RunOutcome } from '$lib/runtimes/types';
  import { buildTranscript } from './transcript';
  import Output from './Output.svelte';
  import { packagesNote, type PackagesStatus } from './packages-note';

  interface Props {
    outcome: RunOutcome | null;
    live: string;
    running: boolean;
    /** The program asked for more input than it had. */
    waiting: boolean;
    input: string;
    oninput: (value: string) => void;
    onsubmitline: (line: string) => void;
    oneof: () => void;
    onclear: () => void;
    ongotoline?: (line: number) => void;
    /** Files the program started with, to tell which ones it created or changed. */
    inputFiles?: Record<string, string>;
    /** Long lines scroll sideways instead of wrapping (worlds whose output is tables). */
    tables?: boolean;
    /** Libraries downloading or loading before the program starts. */
    packages?: PackagesStatus | null;
  }

  let {
    outcome,
    live,
    running,
    waiting,
    input,
    oninput,
    onsubmitline,
    oneof,
    onclear,
    ongotoline,
    inputFiles,
    tables = false,
    packages = null,
  }: Props = $props();

  const finished = $derived(!!outcome && (outcome.status === 'ok' || outcome.status === 'runtime-error'));
  const written = $derived(
    finished
      ? Object.entries(outcome!.files ?? {}).filter(([name, text]) => inputFiles?.[name] !== text)
      : [],
  );
  /** Charts go where the program showed them; images it saved go with the files it wrote. */
  const charts = $derived(outcome?.figures.filter((f) => !f.name) ?? []);
  const images = $derived(finished ? outcome!.figures.filter((f) => f.name) : []);

  let screen: HTMLDivElement;
  let lineInput: HTMLInputElement | undefined = $state();
  let line = $state('');
  let showInput = $state(true);

  const segments = $derived(
    outcome ? buildTranscript(outcome.stdout, outcome.echoes, waiting ? outcome.eofAt : -1, charts) : [],
  );

  const statusText = $derived.by(() => {
    if (running) return 'Ejecutando…';
    if (!outcome) return '';
    if (waiting) return 'Esperando datos';
    const ms = outcome.ms < 1 ? 'menos de 1 ms' : `${Math.round(outcome.ms)} ms`;
    switch (outcome.status) {
      case 'ok':
        return outcome.exitCode && outcome.exitCode !== 0
          ? `Terminó con código ${outcome.exitCode} en ${ms}`
          : `Terminó bien en ${ms}`;
      case 'compile-error':
        return 'No compiló';
      case 'runtime-error':
        return 'Error durante la ejecución';
      case 'timeout':
        return 'Tiempo agotado';
      case 'stopped':
        return 'Detenido';
      case 'output-limit':
        return 'Demasiada salida';
      default:
        return 'No se pudo ejecutar';
    }
  });

  const tone = $derived(
    running || waiting
      ? 'info'
      : !outcome
        ? 'neutral'
        : outcome.status === 'ok' && !outcome.exitCode
          ? 'success'
          : outcome.status === 'ok'
            ? 'warning'
            : 'danger',
  );

  $effect(() => {
    void segments;
    void live;
    tick().then(() => screen?.scrollTo({ top: screen.scrollHeight }));
  });

  $effect(() => {
    if (waiting) tick().then(() => lineInput?.focus());
  });

  function submit(e: SubmitEvent) {
    e.preventDefault();
    onsubmitline(line);
    line = '';
  }
</script>

<div class="console">
  <div class="screen" bind:this={screen} role="log" aria-live="polite" aria-label="Salida del programa">
    {#if running && !outcome}
      {#if packages && !live}
        <p class="note"><span class="spin" aria-hidden="true"></span> {packagesNote(packages)}</p>
      {/if}
      <Output segments={live ? [{ kind: 'out', text: live }] : []} cursor {tables} />
    {:else if outcome}
      {#if outcome.status === 'compile-error'}
        <div class="err-card">
          <p class="err-title"><Icon name="warning-circle" size={18} /> El programa no compiló</p>
          <ul class="diag-list">
            {#each outcome.diagnostics.filter((d) => d.severity === 'error') as d, i (i)}
              <li>
                <button class="line-link" onclick={() => ongotoline?.(d.line)}>Línea {d.line}</button>
                <span>{d.message}</span>
                {#if d.tip}<span class="tip">{d.tip}</span>{/if}
              </li>
            {/each}
          </ul>
        </div>
      {:else}
        <Output {segments} cursor={running} {tables} />
        {#if waiting}
          <form class="ask" onsubmit={submit}>
            <Icon name="caret-right" size={16} />
            <input
              bind:this={lineInput}
              bind:value={line}
              placeholder="Escribe un dato y presiona Enter"
              aria-label="Dato para el programa"
              autocomplete="off"
              spellcheck="false"
            />
            <button
              type="button"
              class="eof"
              onclick={oneof}
              title="Avisa al programa que no hay más datos (Ctrl+D)"
            >
              Fin de datos
            </button>
          </form>
        {/if}
        {#if outcome.stderr && outcome.status === 'ok'}
          <pre class="stderr">{outcome.stderr}</pre>
        {/if}
        {#each written as [name, text] (name)}
          <details class="file" open>
            <summary>
              <Icon name="file-code" size={15} />
              <span class="file-name">{name}</span>
              <span class="file-tag">
                {inputFiles?.[name] === undefined ? 'archivo creado' : 'archivo modificado'}
              </span>
            </summary>
            <pre>{text || '(vacío)'}</pre>
          </details>
        {/each}
        {#each images as f (f.name)}
          <details class="file" open>
            <summary>
              <Icon name="file-image" size={15} />
              <span class="file-name">{f.name}</span>
              <span class="file-tag">imagen creada</span>
            </summary>
            <img
              class="file-img"
              src={f.src}
              width={f.width}
              height={f.height}
              alt="Imagen guardada en {f.name}"
            />
          </details>
        {/each}
        {#if outcome.error && !waiting}
          <div class="err-card">
            <p class="err-title"><Icon name="warning-circle" size={18} /> {outcome.error.title}</p>
            <p>{outcome.error.detail}</p>
            {#if outcome.error.line}
              <button class="line-link" onclick={() => ongotoline?.(outcome!.error!.line!)}>
                Ver línea {outcome.error.line}
              </button>
            {/if}
            {#if outcome.error.raw && outcome.status === 'runtime-error'}
              <details>
                <summary>Mensaje original</summary>
                <pre>{outcome.error.raw}</pre>
              </details>
            {/if}
          </div>
        {/if}
        {#if outcome.status === 'ok' && outcome.diagnostics.some((d) => d.severity === 'warning')}
          <p class="warn-note">
            <Icon name="warning" size={16} />
            El compilador dejó {outcome.diagnostics.filter((d) => d.severity === 'warning').length} advertencia(s):
            míralas subrayadas en amarillo.
          </p>
        {/if}
      {/if}
    {:else}
      <p class="empty">
        La salida de tu programa aparece aquí. Ejecuta con <kbd>Ctrl</kbd> + <kbd>Enter</kbd>.
      </p>
    {/if}
  </div>

  <div class="bar">
    {#if statusText}<span class="status {tone}">{statusText}</span>{/if}
    <span class="grow"></span>
    <button class="mini" onclick={() => (showInput = !showInput)} aria-expanded={showInput}>
      <Icon name={showInput ? 'caret-down' : 'caret-right'} size={14} /> Entrada
    </button>
    <button class="mini" onclick={onclear} disabled={!outcome && !live}>
      <Icon name="trash" size={14} /> Limpiar
    </button>
  </div>

  {#if showInput}
    <label class="stdin">
      <span class="sr-only">Datos de entrada</span>
      <textarea
        value={input}
        oninput={(e) => oninput(e.currentTarget.value)}
        placeholder="Datos de entrada (stdin), uno por línea. Si los dejas vacíos, el programa te los pedirá al ejecutar."
        spellcheck="false"
        rows="2"></textarea>
    </label>
  {/if}
</div>

<style>
  .console {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 0;
    background: var(--code-bg);
  }
  .screen {
    flex: 1;
    overflow: auto;
    padding: 12px 16px;
    font-family: var(--font-code);
    font-size: calc(var(--code-size) * 0.95);
    line-height: 1.5;
  }
  pre {
    margin: 0;
    font-family: inherit;
    white-space: pre-wrap;
    word-break: break-word;
  }
  .note {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 6px;
    color: var(--ink-3);
    font: 600 var(--text-xs) / 1.4 var(--font-body);
  }
  .spin {
    flex: none;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: 2px solid var(--line);
    border-top-color: var(--accent);
    animation: spin 0.8s linear infinite;
  }
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
  .stderr {
    color: var(--danger);
    margin-top: 6px;
  }
  .empty {
    color: var(--ink-3);
    font-family: var(--font-body);
  }
  .ask {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 4px;
    color: var(--accent-text);
  }
  .ask input {
    flex: 1;
    min-width: 0;
    background: transparent;
    border: 0;
    border-bottom: 2px dashed var(--accent);
    color: var(--ink);
    font: inherit;
    padding: 2px 0;
    outline: none;
  }
  .eof {
    font: 600 var(--text-2xs) / 1 var(--font-body);
    padding: 5px 8px;
    border-radius: var(--r-xs);
    border: 1px solid var(--line-strong);
    color: var(--ink-2);
    background: var(--surface-2);
  }
  .err-card {
    margin-top: 10px;
    padding: 10px 14px;
    border-radius: 14px;
    background: var(--danger-bg);
    box-shadow: inset 0 0 0 var(--bw) var(--pink-line);
    font-family: var(--font-body);
    font-size: var(--text-sm);
    display: grid;
    gap: 6px;
  }
  .err-title {
    display: flex;
    align-items: center;
    gap: 6px;
    font-weight: 800;
    color: var(--danger);
  }
  .err-card details pre {
    font-family: var(--font-mono);
    font-size: var(--text-2xs);
    color: var(--ink-2);
    margin-top: 4px;
  }
  .err-card summary {
    cursor: pointer;
    color: var(--ink-2);
    font-size: var(--text-xs);
  }
  .diag-list {
    list-style: none;
    padding: 0;
    display: grid;
    gap: 8px;
  }
  .diag-list li {
    display: grid;
    gap: 2px;
  }
  .tip {
    color: var(--ink-2);
  }
  .line-link {
    justify-self: start;
    font: 700 var(--text-2xs) / 1 var(--font-display);
    padding: 4px 7px;
    border-radius: var(--r-xs);
    background: var(--surface-1);
    border: 1px solid var(--line-strong);
    color: var(--ink);
  }
  .line-link:hover {
    border-color: var(--accent);
  }
  .warn-note {
    margin-top: 8px;
    display: flex;
    gap: 6px;
    align-items: center;
    color: var(--warning);
    font-family: var(--font-body);
    font-size: var(--text-xs);
  }
  .bar {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 10px;
    border-top: 2px solid var(--line);
    background: var(--surface-1);
  }
  .grow {
    flex: 1;
  }
  .status {
    font: 750 var(--text-xs) / 1 var(--font-display);
    padding: 5px 10px;
    border-radius: var(--r-pill);
    background: var(--surface-3);
    color: var(--ink-2);
  }
  .status.success {
    background: var(--success-bg);
    color: var(--success);
  }
  .status.danger {
    background: var(--danger-bg);
    color: var(--danger);
  }
  .status.warning {
    background: var(--warning-bg);
    color: var(--warning);
  }
  .status.info {
    background: var(--info-bg);
    color: var(--info);
  }
  .mini {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font: 600 var(--text-xs) / 1 var(--font-body);
    padding: 6px 8px;
    border-radius: var(--r-xs);
    color: var(--ink-2);
  }
  .mini:hover:not(:disabled) {
    background: var(--surface-3);
    color: var(--ink);
  }
  .mini:disabled {
    opacity: 0.4;
  }
  .stdin {
    display: block;
    border-top: 2px solid var(--line);
  }
  .stdin textarea {
    width: 100%;
    resize: vertical;
    min-height: 52px;
    max-height: 200px;
    border: 0;
    padding: 10px 14px;
    background: var(--surface-1);
    color: var(--ink);
    font: var(--text-sm) / 1.5 var(--font-code);
    outline: none;
  }
  .stdin textarea:focus {
    box-shadow: inset 0 0 0 2px var(--accent);
  }

  .file {
    margin-top: var(--sp-3);
    border: var(--bw) solid var(--line-strong);
    border-radius: var(--r-sm);
    background: var(--surface-1);
    overflow: hidden;
  }
  .file summary {
    display: flex;
    align-items: center;
    gap: var(--sp-2);
    padding: var(--sp-2) var(--sp-3);
    cursor: pointer;
    font-size: 0.85rem;
    color: var(--ink-2);
  }
  .file-name {
    font-family: var(--font-mono);
    color: var(--ink);
  }
  .file-tag {
    margin-left: auto;
    font-size: 0.75rem;
    color: var(--ink-3);
  }
  .file-img {
    display: block;
    max-width: 100%;
    height: auto;
    border-top: 1px solid var(--line);
    background: #fff;
  }
  .file pre {
    margin: 0;
    padding: var(--sp-2) var(--sp-3) var(--sp-3);
    border-top: 1px solid var(--line);
    font-family: var(--font-mono);
    font-size: 0.85rem;
    white-space: pre-wrap;
    max-height: 14rem;
    overflow: auto;
  }
</style>
