import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/atkinson-hyperlegible-next';
import '@fontsource-variable/jetbrains-mono';
import './styles/tokens.css';
import './styles/themes.css';
import './styles/base.css';
import './styles/code.css';
import './styles/prose.css';

import { mount } from 'svelte';
import App from './App.svelte';
import { initPwa } from '$lib/pwa';

const app = mount(App, { target: document.getElementById('app')! });
initPwa();

console.info(
  `%cbitbloom%c v${__APP_VERSION__} · hecho por Dakotahh1 · https://github.com/Dakotahh1/bitbloom`,
  'font: 700 15px "Bricolage Grotesque Variable", system-ui, sans-serif; color: #c6f24e; background: #0b1015; padding: 3px 8px; border-radius: 4px',
  'color: inherit',
);

export default app;
