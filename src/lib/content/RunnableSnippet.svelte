<script lang="ts">
  import CodeEditor from '$lib/editor/CodeEditor.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import type { LangId } from './types';
  import type { RunOutcome } from '$lib/runtimes/types';
  import { runCode, preload } from '$lib/runtimes/manager.svelte';
  import { buildTranscript } from '$lib/workspace/transcript';
  import Output from '$lib/workspace/Output.svelte';
  import { nextStatus, packagesNote, type PackagesStatus } from '$lib/workspace/packages-note';
  import { languages } from '$lib/languages/registry';
  import { emit } from '$lib/events';

  interface Props {
    lang: LangId;
    code: string;
    /** Data files of the lesson, in the program's folder. */
    files?: Record<string, string>;
  }
  let { lang, code: original, files = {} }: Props = $props();

  let code = $state(original);
  let outcome = $state<RunOutcome | null>(null);
  let running = $state(false);
  let typed = $state<string[]>([]);
  let eofSent = $state(false);
  let line = $state('');
  let packages = $state<PackagesStatus | null>(null);

  const waiting = $derived(!!outcome && outcome.eofAt >= 0 && !eofSent && outcome.status !== 'timeout');
  const segments = $derived(
    outcome
      ? buildTranscript(
          outcome.stdout,
          outcome.echoes,
          waiting ? outcome.eofAt : -1,
          outcome.figures.filter((f) => !f.name),
        )
      : [],
  );
  const charts = $derived(outcome?.figures.length ?? 0);
  const images = $derived(outcome?.figures.filter((f) => f.name) ?? []);

  async function run(fresh = true) {
    if (running) return;
    if (fresh) {
      typed = [];
      eofSent = false;
    }
    running = true;
    packages = null;
    outcome = await runCode(lang, code, {
      input: typed.join(''),
      files,
      timeoutMs: languages[lang].snippetTimeoutMs ?? 4000,
      onPackages: (names, step) => (packages = nextStatus(packages, names, step)),
    });
    running = false;
    emit('code:ran', { lang, ok: outcome.status === 'ok', where: 'lesson' });
  }

  function submit(e: SubmitEvent) {
    e.preventDefault();
    typed = [...typed, `${line}\n`];
    line = '';
    run(false);
  }
</script>

<div class="snippet" onpointerenter={() => preload(lang)}>
  <div class="editor">
    <CodeEditor value={code} {lang} compact onchange={(v) => (code = v)} onrun={() => run()} label="Ejemplo editable" />
  </div>
  <div class="tools">
    <button class="run" onclick={() => run()} disabled={running}>
      <Icon name={running ? 'hourglass-medium' : 'play'} size={15} />
      {running ? 'Ejecutando' : 'Ejecutar'}
    </button>
    {#if code !== original}
      <button class="ghost" onclick={() => (code = original)}>
        <Icon name="arrow-counter-clockwise" size={15} /> Restaurar
      </button>
    {/if}
    <span class="hint">Puedes editar el ejemplo</span>
  </div>
  {#if running && packages}
    <p class="loading">{packagesNote(packages)}</p>
  {/if}
  {#if outcome}
    <div class="out" class:bad={outcome.status !== 'ok'} class:charts={charts > 0}>
      {#if outcome.status === 'compile-error'}
        {#each outcome.diagnostics.filter((d) => d.severity === 'error') as d, i (i)}
          <p class="err">Línea {d.line}: {d.message}</p>
        {/each}
      {:else}
        <Output {segments} tables={languages[lang].tables} />
        {#if waiting}
          <form class="ask" onsubmit={submit}>
            <Icon name="caret-right" size={14} />
            <input bind:value={line} placeholder="El programa espera un dato" aria-label="Dato para el programa" />
            <button type="button" onclick={() => (eofSent = true)}>Fin</button>
          </form>
        {/if}
        {#if outcome.error && !waiting}
          <p class="err"><strong>{outcome.error.title}.</strong> {outcome.error.detail}</p>
        {/if}
        {#each Object.entries(outcome.files ?? {}).filter(([name, text]) => files[name] !== text) as [name, text] (name)}
          <div class="file">
            <p class="file-name">{name}</p>
            <pre>{text || '(vacío)'}</pre>
          </div>
        {/each}
        {#each images as f (f.name)}
          <div class="file">
            <p class="file-name">{f.name}</p>
            <img class="file-img" src={f.src} width={f.width} height={f.height} alt="Imagen guardada en {f.name}" />
          </div>
        {/each}
      {/if}
    </div>
  {/if}
</div>

<style>
  .snippet {
    border: var(--bw) solid var(--line);
    border-radius: var(--r-md);
    overflow: hidden;
    background: var(--code-bg);
  }
  .editor {
    max-height: 420px;
    overflow: auto;
  }
  .tools {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    border-top: 2px solid var(--line);
    background: var(--surface-1);
  }
  .run,
  .ghost {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font: 700 var(--text-xs) / 1 var(--font-body);
    padding: 7px 12px;
    border-radius: var(--r-pill);
  }
  .run {
    background: var(--accent);
    color: var(--accent-ink);
    box-shadow: 0 3px 0 var(--accent-deep);
  }
  .run:active {
    transform: translateY(2px);
    box-shadow: 0 1px 0 var(--accent-deep);
  }
  .ghost {
    color: var(--ink-2);
  }
  .ghost:hover {
    background: var(--surface-3);
  }
  .hint {
    margin-left: auto;
    font-size: var(--text-2xs);
    color: var(--ink-3);
  }
  .out {
    border-top: 2px solid var(--line);
    padding: 10px 14px;
    font: var(--text-sm) / 1.5 var(--font-code);
    max-height: 260px;
    overflow: auto;
  }
  /* Room for a chart without scrolling inside the lesson. */
  .out.charts {
    max-height: 640px;
  }
  .loading {
    border-top: 2px solid var(--line);
    padding: 8px 14px;
    color: var(--ink-3);
    font: 600 var(--text-xs) / 1.4 var(--font-body);
  }
  pre {
    margin: 0;
    white-space: pre-wrap;
    font: inherit;
  }
  .err {
    color: var(--danger);
    font-family: var(--font-body);
  }
  .ask {
    display: flex;
    gap: 6px;
    align-items: center;
    color: var(--accent-text);
  }
  .ask input {
    flex: 1;
    background: transparent;
    border: 0;
    border-bottom: 2px dashed var(--accent);
    color: var(--ink);
    font: inherit;
    outline: none;
  }
  .ask button {
    font-size: var(--text-2xs);
    padding: 3px 8px;
    border: 1px solid var(--line-strong);
    border-radius: var(--r-xs);
    color: var(--ink-2);
  }

  .file {
    margin-top: var(--sp-2);
    border-top: 1px dashed var(--line-strong);
    padding-top: var(--sp-2);
  }
  .file-name {
    margin: 0 0 var(--sp-1);
    font-family: var(--font-mono);
    font-size: 0.78rem;
    color: var(--ink-3);
  }
  .file-img {
    display: block;
    max-width: 100%;
    height: auto;
    border-radius: 10px;
    background: #fff;
  }
</style>
