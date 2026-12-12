<script lang="ts">
  import Icon from '$lib/components/Icon.svelte';
  import Logo from '$lib/brand/Logo.svelte';
  import { closeGlobal } from '$lib/state/nav.svelte';
  import { languages, languageOrder } from '$lib/languages/registry';
  import type { IconName } from '$lib/icons';

  const AUTHOR = 'Dakotahh1';
  const REPO = 'https://github.com/Dakotahh1/bitbloom';
  const built = new Date(`${__BUILD_DATE__}T12:00:00`).toLocaleDateString('es-CL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const FEATURES: { icon: IconName; title: string; text: string }[] = [
    {
      icon: 'cube',
      title: 'Compiladores reales',
      text: 'C se compila con Clang y Python corre en CPython, los dos dentro de tu navegador gracias a WebAssembly.',
    },
    {
      icon: 'wifi-slash',
      title: 'Funciona sin conexión',
      text: 'Después de la primera visita puedes instalar la app y practicar sin internet.',
    },
    {
      icon: 'lock-simple',
      title: 'Privado por diseño',
      text: 'No hay cuentas ni servidores: tu código y tu progreso se guardan solo en este equipo.',
    },
    {
      icon: 'puzzle-piece',
      title: 'Listo para crecer',
      text: 'Cada lenguaje es un módulo con su contenido y su ejecutor. Agregar uno nuevo no toca el resto.',
    },
  ];

  const CREDITS: { name: string; what: string; license: string; url: string }[] = [
    { name: 'Svelte', what: 'Interfaz reactiva', license: 'MIT', url: 'https://svelte.dev' },
    { name: 'CodeMirror 6', what: 'Editor de código', license: 'MIT', url: 'https://codemirror.net' },
    {
      name: 'YoWASP Clang',
      what: 'Clang/LLVM compilado a WebAssembly',
      license: 'Apache-2.0 WITH LLVM-exception',
      url: 'https://yowasp.org',
    },
    {
      name: 'browser_wasi_shim',
      what: 'Ejecuta los programas de C',
      license: 'MIT / Apache-2.0',
      url: 'https://github.com/bjorn3/browser_wasi_shim',
    },
    { name: 'Pyodide', what: 'CPython en WebAssembly', license: 'MPL-2.0', url: 'https://pyodide.org' },
    { name: 'Lezer', what: 'Resaltado de sintaxis', license: 'MIT', url: 'https://lezer.codemirror.net' },
    { name: 'Phosphor Icons', what: 'Íconos', license: 'MIT', url: 'https://phosphoricons.com' },
    {
      name: 'Bricolage Grotesque',
      what: 'Tipografía de títulos',
      license: 'OFL-1.1',
      url: 'https://github.com/ateliertriay/bricolage',
    },
    {
      name: 'Atkinson Hyperlegible Next',
      what: 'Tipografía de lectura',
      license: 'OFL-1.1',
      url: 'https://www.brailleinstitute.org/freefont/',
    },
    {
      name: 'JetBrains Mono',
      what: 'Tipografía de código',
      license: 'OFL-1.1',
      url: 'https://www.jetbrains.com/lp/mono/',
    },
    {
      name: 'Monocraft',
      what: 'Tipografía de código opcional',
      license: 'OFL-1.1',
      url: 'https://github.com/IdreesInc/Monocraft',
    },
    {
      name: 'marked · js-yaml · idb-keyval',
      what: 'Contenido y almacenamiento',
      license: 'MIT',
      url: 'https://github.com/markedjs/marked',
    },
  ];
</script>

<div class="about">
  <div class="inner">
    <button class="back" onclick={closeGlobal}><Icon name="arrow-left" size={16} /> Volver</button>

    <header class="hero">
      <Logo size={96} animated />
      <div>
        <h1>Bitbloom</h1>
        <p class="tagline">Aprende C y Python, un bit a la vez.</p>
        <p class="ver"><span>v{__APP_VERSION__}</span> compilada el {built}</p>
      </div>
    </header>

    <section class="credit">
      <span class="avatar" aria-hidden="true">D</span>
      <div class="who">
        <p class="eyebrow">Hecho por</p>
        <strong>{AUTHOR}</strong>
        <p class="muted">Estudiante de Ingeniería Civil Informática en la PUCV.</p>
      </div>
      <div class="links">
        <a href="https://github.com/{AUTHOR}" target="_blank" rel="noopener noreferrer">
          <Icon name="github-logo" size={18} /> Perfil
        </a>
        <a href={REPO} target="_blank" rel="noopener noreferrer">
          <Icon name="code" size={18} /> Código fuente
        </a>
        <a href="{REPO}/issues/new/choose" target="_blank" rel="noopener noreferrer">
          <Icon name="chat-circle-dots" size={18} /> Sugerencias
        </a>
      </div>
    </section>

    <section class="features">
      {#each FEATURES as f (f.title)}
        <article>
          <span class="fi"><Icon name={f.icon} size={22} /></span>
          <h3>{f.title}</h3>
          <p class="muted">{f.text}</p>
        </article>
      {/each}
    </section>

    <section class="card">
      <h2>Lenguajes disponibles</h2>
      <ul class="langs">
        {#each languageOrder as l (l)}
          <li>
            <span class="badge" data-lang={l}>{languages[l].badge}</span><strong>
              {languages[l].name}
            </strong><span class="muted">{languages[l].runtimeLabel}</span>
          </li>
        {/each}
        <li class="soon"><span class="badge">+</span><strong>Más lenguajes próximamente…</strong></li>
      </ul>
    </section>

    <section class="card">
      <h2>Créditos y licencias</h2>
      <p class="muted">
        Bitbloom es software libre bajo licencia MIT y existe gracias a estos proyectos de código abierto:
      </p>
      <ul class="credits">
        {#each CREDITS as c (c.name)}
          <li>
            <a href={c.url} target="_blank" rel="noopener noreferrer">{c.name}</a>
            <span class="muted">{c.what}</span>
            <span class="lic">{c.license}</span>
          </li>
        {/each}
      </ul>
      <p class="muted small">
        El compañero Pip, el logo y todas las ilustraciones son originales de este proyecto. La voz de Pip se
        sintetiza en el momento; no usa grabaciones.
      </p>
    </section>

    <p class="foot">
      Hecho en Valparaíso, Chile · {new Date().getFullYear()} ·
      <a href={REPO} target="_blank" rel="noopener noreferrer">github.com/{AUTHOR}/bitbloom</a>
    </p>
  </div>
</div>

<style>
  .about {
    position: absolute;
    inset: 0;
    overflow: auto;
    background: var(--bg);
    z-index: 5;
  }
  .inner {
    max-width: 860px;
    margin: 0 auto;
    padding: var(--sp-6) var(--sp-6) var(--sp-16);
    display: grid;
    gap: var(--sp-6);
  }
  .back {
    justify-self: start;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-weight: 600;
    font-size: var(--text-sm);
    color: var(--ink-3);
    padding: 6px 8px;
    border-radius: var(--r-sm);
  }
  .back:hover {
    color: var(--ink);
    background: var(--surface-2);
  }
  .hero {
    display: flex;
    align-items: center;
    gap: var(--sp-6);
  }
  h1 {
    font-size: 56px;
    line-height: 1;
  }
  .tagline {
    font-size: var(--text-lg);
    color: var(--ink-2);
    margin-top: 6px;
  }
  .ver {
    margin-top: 10px;
    font: 600 var(--text-xs) / 1 var(--font-mono);
    color: var(--ink-3);
    display: flex;
    gap: 8px;
    align-items: center;
  }
  .ver span {
    padding: 4px 8px;
    border-radius: var(--r-pill);
    background: var(--accent);
    color: var(--accent-ink, #0b1015);
    font-weight: 800;
  }
  .credit {
    display: flex;
    align-items: center;
    gap: var(--sp-5);
    padding: var(--sp-5);
    border-radius: var(--r-xl);
    border: var(--bw) solid var(--outline);
    background: var(--accent);
    color: var(--accent-ink, #0b1015);
    box-shadow: 0 6px 0 var(--shadow-hard);
    flex-wrap: wrap;
  }
  .avatar {
    width: 64px;
    height: 64px;
    border-radius: 18px;
    display: grid;
    place-items: center;
    background: #0b1015;
    color: var(--accent);
    font: 800 32px / 1 var(--font-display);
    transform: rotate(-5deg);
  }
  .who {
    flex: 1;
    min-width: 200px;
  }
  .who .eyebrow,
  .who .muted {
    color: inherit;
    opacity: 0.75;
  }
  .who strong {
    font: 800 var(--text-3xl) / 1.1 var(--font-display);
  }
  .links {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
  .links a {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 12px;
    border-radius: var(--r-pill);
    background: #0b1015;
    color: #eef4f7;
    font-weight: 700;
    font-size: var(--text-sm);
    text-decoration: none;
    transition: transform var(--dur-1) var(--ease-out);
  }
  .links a:hover {
    transform: translateY(-2px);
  }
  .features {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
  .features article {
    padding: var(--sp-4);
    border-radius: var(--r-lg);
    border: var(--bw) solid var(--line);
    background: var(--surface-1);
    display: grid;
    gap: 6px;
  }
  .fi {
    width: 40px;
    height: 40px;
    display: grid;
    place-items: center;
    border-radius: 12px;
    background: var(--accent-soft);
    color: var(--accent);
  }
  h3 {
    font-size: var(--text-md);
  }
  .features .muted {
    font-size: var(--text-sm);
  }
  .card {
    padding: var(--sp-5);
    border-radius: var(--r-xl);
    border: var(--bw) solid var(--line);
    background: var(--surface-1);
    box-shadow: 0 4px 0 var(--shadow-hard);
    display: grid;
    gap: 12px;
  }
  h2 {
    font-size: var(--text-xl);
  }
  .langs {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 8px;
  }
  .langs li {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .langs .soon {
    color: var(--ink-3);
  }
  .langs .muted {
    margin-left: auto;
    font: 600 var(--text-xs) / 1 var(--font-mono);
  }
  .badge {
    width: 32px;
    height: 32px;
    border-radius: 9px;
    display: grid;
    place-items: center;
    font: 800 var(--text-sm) / 1 var(--font-mono);
    background: var(--surface-3);
  }
  .badge[data-lang='c'] {
    background: var(--sky);
    color: #0b1015;
  }
  .badge[data-lang='python'] {
    background: var(--sun);
    color: #0b1015;
  }
  .credits {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 2px;
  }
  .credits li {
    display: grid;
    grid-template-columns: 220px 1fr auto;
    gap: 12px;
    padding: 8px 0;
    border-bottom: 1px solid var(--line);
    font-size: var(--text-sm);
    align-items: baseline;
  }
  .credits a {
    font-weight: 700;
    color: var(--ink);
  }
  .lic {
    font: 600 var(--text-2xs) / 1 var(--font-mono);
    color: var(--ink-3);
  }
  .small {
    font-size: var(--text-xs);
  }
  .foot {
    text-align: center;
    font-size: var(--text-sm);
    color: var(--ink-3);
  }
  .foot a {
    color: var(--accent);
  }
  @media (max-width: 700px) {
    .hero {
      flex-direction: column;
      text-align: center;
    }
    .ver {
      justify-content: center;
    }
    .features {
      grid-template-columns: 1fr;
    }
    .credits li {
      grid-template-columns: 1fr;
      gap: 2px;
    }
  }
</style>
