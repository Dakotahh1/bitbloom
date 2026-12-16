// The data-structure library a C program can include: #include "list.h", "stack.h", "queue.h",
// "map.h" or "heap.h". Its files live in ./tdas. The browser and the content validator each load
// their text their own way and pass it to clangFiles, so both compile exactly the same thing.
// Plain JS on purpose: Node imports it directly.

/** Library modules, each a header (.h) and its implementation (.c). */
export const LIBRARY_MODULES = ['list', 'stack', 'queue', 'map', 'heap'];

/**
 * The library modules a program includes, in a fixed order. Only those are compiled with it, so
 * a program that writes its own list_create still links when it doesn't include list.h.
 * @param {string} code
 */
export function includedModules(code) {
  const found = new Set();
  for (const m of code.matchAll(/^[ \t]*#[ \t]*include[ \t]*"(\w+)\.h"/gm)) found.add(m[1]);
  return LIBRARY_MODULES.filter((name) => found.has(name));
}

/**
 * The library sources to compile next to the program.
 * @param {string} code
 */
export function librarySources(code) {
  return includedModules(code).map((name) => `${name}.c`);
}
