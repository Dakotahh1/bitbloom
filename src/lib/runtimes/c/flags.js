// Clang invocation shared by the in-browser compiler and the content validator.
// Plain JS on purpose: Node imports it directly in scripts/content/validate.mjs.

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

/** @param {{ syntaxOnly?: boolean }} [opts] */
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
    '-o',
    OUTPUT_NAME,
    '-lm',
    '-Wl,-z,stack-size=8388608',
    '-Wl,--stack-first',
  ];
}

export function clangFiles(code) {
  return { [SOURCE_NAME]: code, [RUNTIME_NAME]: RUNTIME_SOURCE };
}
