// Clang invocation shared by the in-browser compiler and the content validator.
// Plain JS on purpose: Node imports it directly in scripts/content/validate.mjs.
import { librarySources } from './library.js';

export const CLANG_VERSION = '22.0.0-git20695-13';
export const CLANG_CDN = `https://cdn.jsdelivr.net/npm/@yowasp/clang@${CLANG_VERSION}/gen/bundle.js`;

export const SOURCE_NAME = 'main.c';
export const OUTPUT_NAME = 'main.wasm';
const RUNTIME_NAME = 'zz_bitbloom_rt.c';

// Compiled next to the student's file: makes stdout unbuffered so prompts show
// up before each read, exactly like in a terminal.
const RUNTIME_SOURCE = `#include <stdio.h>
__attribute__((constructor)) static void bitbloom_rt_init(void) { setvbuf(stdout, 0, _IONBF, 0); }
`;

/** @param {{ syntaxOnly?: boolean, sources?: string[] }} [opts] `sources`: library files to compile too */
export function clangArgs(opts = {}) {
  if (opts.syntaxOnly) {
    return [
      'clang',
      '-std=gnu17',
      '-Wall',
      '-Wextra',
      '-Wno-unused-parameter',
      '-fno-color-diagnostics',
      '-fno-caret-diagnostics',
      '-fsyntax-only',
      SOURCE_NAME,
    ];
  }
  return [
    'clang',
    '-std=gnu17',
    '-O0',
    '-Wall',
    '-Wextra',
    '-Wno-unused-parameter',
    '-fno-color-diagnostics',
    '-fno-caret-diagnostics',
    '-fsanitize=null,bounds,vla-bound',
    '-fsanitize-trap=all',
    SOURCE_NAME,
    RUNTIME_NAME,
    ...(opts.sources ?? []),
    '-o',
    OUTPUT_NAME,
    '-lm',
    '-Wl,-z,stack-size=8388608',
    '-Wl,--stack-first',
  ];
}

/**
 * The files of one compilation: the program, the runtime, every library header (so any of them
 * can be included) and the sources of the headers the program includes.
 * @param {string} code
 * @param {Record<string, string>} [library] file name (list.h, list.c...) -> text
 */
export function clangFiles(code, library = {}) {
  /** @type {Record<string, string>} */
  const files = { [SOURCE_NAME]: code, [RUNTIME_NAME]: RUNTIME_SOURCE };
  for (const [name, text] of Object.entries(library)) if (name.endsWith('.h')) files[name] = text;
  for (const name of librarySources(code)) if (library[name] !== undefined) files[name] = library[name];
  return files;
}

/**
 * Arguments and files to compile one program.
 * @param {string} code
 * @param {Record<string, string>} [library]
 * @param {{ syntaxOnly?: boolean }} [opts]
 */
export function clangJob(code, library = {}, opts = {}) {
  const sources = librarySources(code).filter((name) => library[name] !== undefined);
  return { args: clangArgs({ syntaxOnly: opts.syntaxOnly, sources }), files: clangFiles(code, library) };
}
