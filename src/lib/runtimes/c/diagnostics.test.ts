import { describe, expect, it } from 'vitest';
import { parseClang } from './diagnostics';
import { clangJob } from './flags.js';
import { includedModules } from './library.js';

describe('the data-structure library', () => {
  const library = {
    'list.h': 'h',
    'list.c': 'c',
    'map.h': 'h',
    'map.c': 'c',
    'stack.h': 'h',
    'stack.c': 'c',
  };

  it('compiles only the modules the program includes', () => {
    const code = '#include <stdio.h>\n#include "map.h"\n  #  include "list.h"\nint main(void){}\n';
    expect(includedModules(code)).toEqual(['list', 'map']);
    const job = clangJob(code, library);
    expect(job.args).toContain('list.c');
    expect(job.args).toContain('map.c');
    expect(job.args).not.toContain('stack.c');
    expect(Object.keys(job.files)).toEqual(
      expect.arrayContaining(['main.c', 'list.h', 'list.c', 'map.h', 'map.c', 'stack.h']),
    );
    expect(job.files['stack.c']).toBeUndefined();
  });

  it('leaves programs without library includes as they were', () => {
    const job = clangJob('#include <stdio.h>\nint main(void){}\n', library);
    expect(job.args.filter((a) => a.endsWith('.c'))).toEqual(['main.c', 'zz_bitbloom_rt.c']);
  });

  it('does not compile library sources when only checking the syntax', () => {
    const job = clangJob('#include "list.h"\n', library, { syntaxOnly: true });
    expect(job.args).not.toContain('list.c');
    expect(job.args).toContain('-fsyntax-only');
  });
});

describe('linker errors', () => {
  it('points a missing function body at its prototype', () => {
    const source = '#include <stdio.h>\n// doble\nint doble(int x);\nint main(void) { return doble(2); }\n';
    const [d] = parseClang('wasm-ld: error: /tmp/main-62bf3f.o: undefined symbol: doble\n', source);
    expect(d.severity).toBe('error');
    expect(d.line).toBe(3);
    expect(d.message).toContain('falta escribir su cuerpo');
  });

  it('names the library that already defines a function', () => {
    const out =
      'wasm-ld: error: duplicate symbol: list_size\n>>> defined in /tmp/main-62bf3f.o\n>>> defined in /tmp/list-c15c92.o\n';
    const [d] = parseClang(out, '#include "list.h"\nint list_size(List *L) { return 0; }\n');
    expect(d.line).toBe(2);
    expect(d.message).toContain('list.h');
  });

  it('suggests the library header for its functions and types', () => {
    const [f] = parseClang(
      "main.c:3:15: error: call to undeclared function 'list_create'; ISO C99 and later do not support implicit function declarations",
    );
    expect(f.tip).toContain('#include "list.h"');
    const [t] = parseClang("main.c:2:5: error: unknown type name 'Stack'");
    expect(t.tip).toContain('#include "stack.h"');
    const [s] = parseClang(
      "main.c:2:5: error: call to undeclared library function 'malloc' with type 'void *(unsigned long)'",
    );
    expect(s.tip).toContain('#include <stdlib.h>');
  });
});
