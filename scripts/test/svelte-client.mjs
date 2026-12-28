// The environment of the *.svelte.test.ts files: the browser build of Svelte, where effects run,
// and no DOM.
export default {
  name: 'svelte-client',
  viteEnvironment: 'client',
  setup(global) {
    global.document ??= { activeElement: null };
    return { teardown() {} };
  },
};
