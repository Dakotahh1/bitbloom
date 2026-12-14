// Static syntax highlighting for small snippets (previews, games). Uses the same Lezer
// parsers and token classes as the editor and the build-time lesson renderer.
import { highlightCode as lezerHighlight, classHighlighter } from '@lezer/highlight';
import { parser as cppParser } from '@lezer/cpp';
import { parser as javaParser } from '@lezer/java';
import { parser as pythonParser } from '@lezer/python';
import type { LangId, RuntimeId } from '$lib/content/types';
import { runtimeOf } from '$lib/languages/registry';

const PARSERS: Record<RuntimeId, typeof cppParser> = { c: cppParser, python: pythonParser, java: javaParser };

export function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function highlightCode(code: string, lang: LangId): string {
  const parser = PARSERS[runtimeOf(lang)];
  if (!parser) return escapeHtml(code);
  let out = '';
  lezerHighlight(
    code,
    parser.parse(code),
    classHighlighter,
    (text, classes) => {
      out += classes ? `<span class="${classes}">${escapeHtml(text)}</span>` : escapeHtml(text);
    },
    () => {
      out += '\n';
    },
  );
  return out;
}
