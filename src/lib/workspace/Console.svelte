<script lang="ts">
  import { tick } from 'svelte';
  import Icon from '$lib/components/Icon.svelte';
  import type { RunOutcome } from '$lib/runtimes/types';
  import { buildTranscript } from './transcript';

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
  }: Props = $props();

  const written = $derived(
    outcome && (outcome.status === 'ok' || outcome.status === 'runtime-error')
      ? Object.entries(outcome.files ?? {}).filter(([name, text]) => inputFiles?.[name] !== text)
      : [],
  );

  let screen: HTMLDivElement;
  let lineInput: HTMLInputElement | undefined = $state();
  let line = $state('');
  let showInput = $state(true);

  const segments = $derived(
    outcome ? buildTranscript(outcome.stdout, outcome.echoes, waiting ? outcome.eofAt : -1) : [],
  );

  const statusText = $derived.by(() => {
    if (running) return 'Ejecutando...';
    if (!outcome) return '';
    if (waiting) return 'Esperando datos';
    const ms = outcome.ms < 1 ? '<1 ms' : `${Math.round(outcome.ms)} ms`;
    switch (outcome.status) {
      case 'ok':
        return outcome.exitCode && outcome.exitCode !== 0
          ? `Terminó con código ${outcome.exitCode} · ${ms}`
          : `Terminó bien · ${ms}`;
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
      <pre class="out">{live}<span class="cursor"></span></pre>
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
        <pre class="out">{#each segments as s, i (i)}{#if s.kind === 'in'}<span class="echo">{s.text}</span
              >{:else}{s.text}{/if}{/each}{#if running}<span class="cursor"></span>{/if}</pre>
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
  .echo {
    color: var(--accent);
    font-weight: 700;
  }
  .stderr {
    color: var(--danger);
    margin-top: 6px;
  }
  .cursor {
    display: inline-block;
    width: 0.6em;
    height: 1.1em;
    vertical-align: text-bottom;
    background: var(--accent);
    animation: blink 1s steps(1) infinite;
  }
  @keyframes blink {
    50% {
      opacity: 0;
    }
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
    color: var(--accent);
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
    border: var(--bw) solid var(--danger);
    border-left-width: 6px;
    border-radius: var(--r-sm);
    background: var(--danger-bg);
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
    font: 700 var(--text-2xs) / 1 var(--font-mono);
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
    font: 700 var(--text-2xs) / 1 var(--font-mono);
    text-transform: uppercase;
    letter-spacing: 0.04em;
    padding: 5px 8px;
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
