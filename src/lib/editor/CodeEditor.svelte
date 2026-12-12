<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import { Compartment, EditorState, type Extension } from '@codemirror/state';
  import {
    EditorView,
    drawSelection,
    dropCursor,
    highlightActiveLine,
    highlightActiveLineGutter,
    highlightSpecialChars,
    keymap,
    lineNumbers,
    rectangularSelection,
  } from '@codemirror/view';
  import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
  import { bracketMatching, indentOnInput, indentUnit, syntaxHighlighting } from '@codemirror/language';
  import { classHighlighter } from '@lezer/highlight';
  import { closeBrackets, closeBracketsKeymap, completionKeymap } from '@codemirror/autocomplete';
  import { highlightSelectionMatches, searchKeymap } from '@codemirror/search';
  import { lintGutter, setDiagnostics } from '@codemirror/lint';
  import type { LangId } from '$lib/content/types';
  import type { Diagnostic } from '$lib/runtimes/types';
  import { languages } from '$lib/languages/registry';
  import { settings } from '$lib/state/settings.svelte';
  import { bitbloomTheme, completions, toCmDiagnostics } from './setup';

  interface Props {
    value: string;
    lang: LangId;
    diagnostics?: Diagnostic[];
    readonly?: boolean;
    /** Lesson snippets: no gutters, auto height. */
    compact?: boolean;
    label?: string;
    onchange?: (value: string) => void;
    onrun?: () => void;
    oncheck?: () => void;
    oncursor?: (line: number, col: number) => void;
  }

  let {
    value,
    lang,
    diagnostics = [],
    readonly = false,
    compact = false,
    label = 'Editor de código',
    onchange,
    onrun,
    oncheck,
    oncursor,
  }: Props = $props();

  let host: HTMLDivElement;
  let view: EditorView | undefined = $state();
  let langExt: Extension = [];

  const language = new Compartment();
  const behavior = new Compartment();
  const editable = new Compartment();

  function behaviorExtensions(): Extension {
    const e = settings.editor;
    const list: Extension[] = [EditorState.tabSize.of(e.tabSize), indentUnit.of(' '.repeat(e.tabSize))];
    if (!compact && e.lineNumbers) list.push(lineNumbers(), highlightActiveLineGutter());
    if (!compact) list.push(lintGutter());
    if (e.highlightLine && !compact) list.push(highlightActiveLine());
    if (e.autoClose) list.push(closeBrackets());
    if (e.wrap) list.push(EditorView.lineWrapping);
    return list;
  }

  const runKeys = keymap.of([
    {
      key: 'Mod-Enter',
      preventDefault: true,
      run: () => {
        onrun?.();
        return true;
      },
    },
    {
      key: 'Shift-Mod-Enter',
      preventDefault: true,
      run: () => {
        oncheck?.();
        return true;
      },
    },
    { key: 'Mod-s', preventDefault: true, run: () => true },
  ]);

  onMount(() => {
    view = new EditorView({
      parent: host,
      state: EditorState.create({
        doc: value,
        extensions: [
          runKeys,
          highlightSpecialChars(),
          history(),
          drawSelection(),
          dropCursor(),
          rectangularSelection(),
          indentOnInput(),
          bracketMatching(),
          highlightSelectionMatches(),
          syntaxHighlighting(classHighlighter),
          completions(lang),
          keymap.of([
            ...closeBracketsKeymap,
            ...defaultKeymap,
            ...searchKeymap,
            ...historyKeymap,
            ...completionKeymap,
            indentWithTab,
          ]),
          bitbloomTheme,
          language.of([]),
          behavior.of(behaviorExtensions()),
          editable.of([EditorState.readOnly.of(readonly), EditorView.editable.of(!readonly)]),
          EditorView.contentAttributes.of({
            'aria-label': label,
            spellcheck: 'false',
            autocapitalize: 'off',
          }),
          EditorView.updateListener.of((u) => {
            if (u.docChanged) onchange?.(u.state.doc.toString());
            if (u.selectionSet || u.docChanged) {
              const head = u.state.selection.main.head;
              const line = u.state.doc.lineAt(head);
              oncursor?.(line.number, head - line.from + 1);
            }
          }),
        ],
      }),
    });
    languages[lang].editorLanguage().then((ext) => {
      langExt = ext;
      view?.dispatch({ effects: language.reconfigure(langExt) });
    });
  });

  onDestroy(() => view?.destroy());

  // Settings changes (tab size, wrapping, line numbers...) reconfigure live.
  $effect(() => {
    const ext = behaviorExtensions();
    view?.dispatch({ effects: behavior.reconfigure(ext) });
  });

  $effect(() => {
    const ro = readonly;
    view?.dispatch({
      effects: editable.reconfigure([EditorState.readOnly.of(ro), EditorView.editable.of(!ro)]),
    });
  });

  $effect(() => {
    const list = diagnostics;
    if (!view) return;
    view.dispatch(setDiagnostics(view.state, toCmDiagnostics(view.state.doc, list)));
  });

  // External value changes (reset, restoring an attempt) replace the document.
  $effect(() => {
    const v = value;
    if (view && v !== view.state.doc.toString()) {
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: v } });
    }
  });

  export function focus() {
    view?.focus();
  }

  export function goToLine(line: number) {
    if (!view) return;
    const l = view.state.doc.line(Math.max(1, Math.min(line, view.state.doc.lines)));
    view.dispatch({ selection: { anchor: l.from }, scrollIntoView: true });
    view.focus();
  }

  export function getValue() {
    return view?.state.doc.toString() ?? value;
  }
</script>

<div class="code-editor" class:compact bind:this={host}></div>

<style>
  .code-editor {
    height: 100%;
    min-height: 0;
    overflow: hidden;
    background: var(--code-bg);
  }
  .code-editor.compact {
    height: auto;
  }
  .code-editor :global(.cm-editor) {
    height: 100%;
  }
  .code-editor.compact :global(.cm-editor) {
    height: auto;
  }
  .code-editor.compact :global(.cm-content) {
    padding: 12px 4px;
  }
</style>
