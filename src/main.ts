import './styles/tokens.css';
import './styles/themes.css';
import './styles/base.css';
import './styles/code.css';
import './styles/prose.css';

import { mount } from 'svelte';
import App from './App.svelte';
import { initPwa } from '$lib/pwa';
import { initInstall } from '$lib/install.svelte';

const app = mount(App, { target: document.getElementById('app')! });
initPwa();
initInstall();

console.info(
  `%cbitbloom%c v${__APP_VERSION__}, hecho por Dakotahh1: https://github.com/Dakotahh1/bitbloom`,
  'font: 800 15px "Recursive Casual", system-ui, sans-serif; color: #ff5c8a; background: #17111e; padding: 3px 8px; border-radius: 6px',
  'color: inherit',
);

export default app;
