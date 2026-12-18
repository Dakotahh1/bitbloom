<script lang="ts">
  import Icon from '$lib/components/Icon.svelte';
  import Bloom from '$lib/components/Bloom.svelte';
  import Button from '$lib/components/Button.svelte';
  import Logo from '$lib/brand/Logo.svelte';
  import { closeGlobal } from '$lib/state/nav.svelte';
  import { comingSoon, languages, languageOrder } from '$lib/languages/registry';
  import { install, isAppleMobile, promptInstall } from '$lib/install.svelte';
  import { toast } from '$lib/ui/toast.svelte';

  const AUTHOR = 'Dakotahh1';
  const REPO = 'https://github.com/Dakotahh1/bitbloom';
  const built = new Date(`${__BUILD_DATE__}T12:00:00`).toLocaleDateString('es-CL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const apple = isAppleMobile();

  async function installApp() {
    if (await promptInstall())
      toast({
        title: 'Bitbloom quedó instalada',
        message: 'Ya la puedes abrir como cualquier app.',
        tone: 'success',
      });
  }

  const CREDITS: { name: string; what: string; license: string; url: string }[] = [
    { name: 'Svelte', what: 'Interfaz reactiva', license: 'MIT', url: 'https://svelte.dev' },
    { name: 'CodeMirror 6', what: 'Editor de código', license: 'MIT', url: 'https://codemirror.net' },
    {
      name: 'YoWASP Clang',
      what: 'Clang y LLVM compilados a WebAssembly',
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
    {
      name: 'NumPy, pandas, matplotlib y plotnine',
      what: 'Análisis de datos y gráficos en Python',
      license: 'BSD-3-Clause, PSF y MIT',
      url: 'https://pandas.pydata.org',
    },
    {
      name: 'java-wasm de LiveCodes',
      what: 'javac de OpenJDK y TeaVM compilados a WebAssembly',
      license: 'Apache-2.0 y GPL-2.0 con Classpath Exception',
      url: 'https://github.com/live-codes/java',
    },
    { name: 'Lezer', what: 'Resaltado de sintaxis', license: 'MIT', url: 'https://lezer.codemirror.net' },
    { name: 'Phosphor Icons', what: 'Íconos', license: 'MIT', url: 'https://phosphoricons.com' },
    {
      name: 'Atkinson Hyperlegible',
      what: 'Tipografía de la interfaz y del código',
      license: 'OFL-1.1',
      url: 'https://www.brailleinstitute.org/freefont/',
    },
    {
      name: 'Recursive',
      what: 'Logo y tipografías de código opcionales',
      license: 'OFL-1.1',
      url: 'https://github.com/arrowtype/recursive',
    },
    {
      name: 'Monocraft',
      what: 'Tipografía de código opcional',
      license: 'OFL-1.1',
      url: 'https://github.com/IdreesInc/Monocraft',
    },
    {
      name: 'marked, js-yaml e idb-keyval',
      what: 'Contenido y almacenamiento',
      license: 'MIT',
      url: 'https://github.com/markedjs/marked',
    },
  ];

  const BITS = ['sky', 'sun', 'lime', 'tangerine', 'grape', 'sky'];
</script>

<div class="about">
  <div class="inner">
    <button class="back" onclick={closeGlobal}><Icon name="arrow-left" size={16} /> Volver</button>

    <header class="hero">
      <Logo size={96} animated />
      <div>
        <h1>Bitbloom</h1>
        <p class="tagline">Aprende a programar, un bit a la vez.</p>
        <p class="ver"><span>Versión {__APP_VERSION__}</span> compilada el {built}</p>
      </div>
    </header>

    <section class="credit" aria-label="Créditos" data-pip-perch>
      <span class="bits" aria-hidden="true">
        {#each BITS as c, i (i)}<i class="b{i}" style="--c: var(--{c}); --cd: var(--{c}-deep)"></i>{/each}
      </span>
      <div class="mono" aria-hidden="true">
        <Bloom value={1} max={1} size={112}><span class="d">D</span></Bloom>
      </div>
      <div class="who">
        <p class="by">Hecho por</p>
        <strong class="name">{AUTHOR}</strong>
      </div>
      <div class="links">
        <a class="toy c-sky" href="https://github.com/{AUTHOR}" target="_blank" rel="noopener noreferrer">
          <Icon name="github-logo" size={18} /> Perfil
        </a>
        <a class="toy c-sun" href={REPO} target="_blank" rel="noopener noreferrer">
          <Icon name="code" size={18} /> Código fuente
        </a>
        <a class="toy c-lime" href="{REPO}/issues/new/choose" target="_blank" rel="noopener noreferrer">
          <Icon name="chat-circle-dots" size={18} /> Sugerencias
        </a>
      </div>
    </section>

    <section class="card">
      <h2>Preguntas frecuentes</h2>
      <dl class="faq">
        <div class="c-lime">
          <dt><span class="petal"><Icon name="download-simple" size={18} /></span>¿Se puede descargar?</dt>
          <dd>
            {#if install.installed}
              Ya la tienes instalada: se abre en su propia ventana y funciona sin internet.
            {:else}
              Sí. Bitbloom se instala como una app desde el navegador, sin pasar por una tienda, y después
              funciona sin internet.
              {#if apple}
                En iPhone o iPad, ábrela en Safari, toca Compartir y elige Agregar a inicio.
              {:else}
                En Chrome o Edge usa el botón de abajo o el ícono de instalar de la barra de direcciones; en
                el celular, busca Instalar app en el menú del navegador.
              {/if}
              {#if install.available}
                <span class="act">
                  <Button size="sm" icon="download-simple" onclick={installApp}>Instalar Bitbloom</Button>
                </span>
              {/if}
            {/if}
          </dd>
        </div>
        <div class="c-sky">
          <dt><span class="petal"><Icon name="cube" size={18} /></span>¿El código corre de verdad?</dt>
          <dd>
            Sí. C se compila con Clang, Python corre en CPython y Java se compila con javac y TeaVM, todo
            dentro de tu navegador gracias a WebAssembly. El mundo de datos suma NumPy, pandas, matplotlib y
            plotnine, el de estructuras compila tu programa junto a una biblioteca de listas, pilas, colas,
            mapas y montículos, y el de algoritmos usa el mismo Python para medir y comparar. Ningún servidor
            ve tu código.
          </dd>
        </div>
        <div class="c-pink">
          <dt><span class="petal"><Icon name="lock-simple" size={18} /></span>¿Dónde queda mi progreso?</dt>
          <dd>
            En este equipo. No hay cuentas: si cambias de computador, exporta tu progreso en Ajustes y cárgalo
            en el otro.
          </dd>
        </div>
        <div class="c-grape">
          <dt>
            <span class="petal"><Icon name="puzzle-piece" size={18} /></span>¿Van a llegar más lenguajes?
          </dt>
          <dd>
            Esa es la idea: después de Java, Python para datos, Estructuras en C y Algoritmos en Python vienen
            C++, SQL y JavaScript. Cada lenguaje es un módulo con su contenido y su ejecutor, así que sumar
            uno no toca el resto.
          </dd>
        </div>
      </dl>
    </section>

    <section class="card">
      <h2>Lenguajes disponibles</h2>
      <ul class="langs">
        {#each languageOrder as l (l)}
          <li class="c-{languages[l].petal}">
            <span class="badge">{languages[l].badge}</span>
            <strong>{languages[l].name}</strong>
            <span class="rt">{languages[l].runtimeLabel}</span>
          </li>
        {/each}
        <li class="soon">
          <span class="badge">+</span><strong>Más lenguajes próximamente…</strong>
          <span class="rt">{comingSoon.map((c) => c.name).join(', ')}</span>
        </li>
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
        El compañero Pip, el logo y todas las ilustraciones son originales de este proyecto. Los sonidos se
        sintetizan en el momento; no hay grabaciones.
      </p>
    </section>

    <p class="foot">
      Hecho en Valparaíso, Chile, en {new Date().getFullYear()}.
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
    font: 700 var(--text-sm) / 1 var(--font-display);
    color: var(--ink-3);
    padding: 8px 10px;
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
    font-family: var(--font-brand);
    font-size: var(--text-5xl);
    font-weight: 900;
    letter-spacing: -0.03em;
    line-height: 1;
  }
  .tagline {
    font-size: var(--text-lg);
    color: var(--ink-2);
    margin-top: 6px;
  }
  .ver {
    margin-top: 12px;
    font-size: var(--text-xs);
    color: var(--ink-3);
    display: flex;
    gap: 8px;
    align-items: center;
  }
  .ver span {
    padding: 5px 10px;
    border-radius: var(--r-pill);
    background: var(--grape-soft);
    color: var(--grape-text);
    font: 800 var(--text-xs) / 1 var(--font-display);
  }

  /* ---------- Credits: a pink sticker with the logo's petals scattered around ---------- */
  .credit {
    --plum: var(--pink-ink);
    position: relative;
    overflow: hidden;
    isolation: isolate;
    display: grid;
    grid-template-columns: auto 1fr;
    grid-template-areas:
      'mono who'
      'mono links';
    column-gap: var(--sp-6);
    row-gap: var(--sp-4);
    align-items: center;
    padding: var(--sp-6) var(--sp-8) calc(var(--sp-6) + 4px) var(--sp-6);
    border-radius: var(--r-xl);
    background: var(--pink);
    color: var(--plum);
    box-shadow:
      inset 0 0 0 2px color-mix(in oklab, var(--plum) 70%, transparent),
      inset 0 -7px 0 var(--pink-deep);
  }

  .bits i {
    position: absolute;
    z-index: -1;
    width: var(--s, 56px);
    height: var(--s, 56px);
    border-radius: 32%;
    background: var(--c);
    box-shadow: 0 5px 0 var(--cd);
    rotate: 45deg;
    animation: drift 7s ease-in-out infinite alternate;
  }
  .b0 {
    --s: 92px;
    top: -38px;
    right: 18%;
  }
  .b1 {
    --s: 70px;
    bottom: -30px;
    right: -16px;
    animation-delay: -2s;
  }
  .b2 {
    --s: 34px;
    top: 22px;
    right: 6%;
    animation-delay: -4s;
  }
  .b3 {
    --s: 46px;
    bottom: -18px;
    left: 34%;
    animation-delay: -1s;
  }
  .b4 {
    --s: 26px;
    top: 16px;
    left: 42%;
    animation-delay: -3s;
  }
  .b5 {
    --s: 30px;
    bottom: 30px;
    right: 26%;
    animation-delay: -5s;
  }
  @keyframes drift {
    from {
      translate: 0 0;
      rotate: 38deg;
    }
    to {
      translate: 0 -7px;
      rotate: 54deg;
    }
  }

  .mono {
    grid-area: mono;
    display: grid;
    place-items: center;
    width: 132px;
    height: 132px;
    border-radius: 50%;
    background: color-mix(in oklab, var(--plum) 16%, var(--pink));
    animation: spin-in 900ms var(--ease-spring) both;
  }
  .mono :global(.bloom) {
    --stroke: var(--plum);
  }
  .mono :global(.line),
  .mono :global(.center) {
    stroke: var(--plum) !important;
  }
  .mono :global(.center) {
    fill: #fff;
  }
  .d {
    font: 900 26px / 1 var(--font-display);
    color: var(--plum);
  }
  @keyframes spin-in {
    from {
      transform: rotate(-120deg) scale(0.5);
      opacity: 0;
    }
  }

  .who {
    grid-area: who;
    align-self: end;
  }
  .by {
    font: 750 var(--text-md) / 1 var(--font-display);
    opacity: 0.85;
    margin-bottom: 6px;
  }
  /* White face, plum outline and depth, and a sun echo behind. */
  .name {
    display: block;
    font: 900 clamp(2.5rem, 7vw, 4.2rem) / 1 var(--font-display);
    letter-spacing: -0.02em;
    color: #fff;
    text-shadow:
      -2px -2px 0 var(--plum),
      0 -2px 0 var(--plum),
      2px -2px 0 var(--plum),
      2px 0 0 var(--plum),
      -2px 0 0 var(--plum),
      -2px 2px 0 var(--plum),
      0 2px 0 var(--plum),
      2px 2px 0 var(--plum),
      3px 4px 0 var(--plum),
      4px 5px 0 var(--plum),
      5px 6px 0 var(--plum),
      9px 9px 0 var(--sun);
  }

  .links {
    grid-area: links;
    align-self: start;
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }
  .toy {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 10px 16px;
    border-radius: 14px;
    background: var(--petal);
    color: var(--petal-ink);
    font: 750 var(--text-sm) / 1 var(--font-display);
    text-decoration: none;
    box-shadow:
      inset 0 0 0 2px var(--plum),
      0 4px 0 var(--plum);
    transition:
      transform var(--dur-1) var(--ease-out),
      box-shadow var(--dur-1);
  }
  .toy:hover {
    transform: translateY(-2px);
    box-shadow:
      inset 0 0 0 2px var(--plum),
      0 6px 0 var(--plum);
  }
  .toy:active {
    transform: translateY(4px);
    box-shadow: inset 0 0 0 2px var(--plum);
  }

  /* ---------- Cards ---------- */
  .card {
    padding: var(--sp-6);
    border-radius: var(--r-lg);
    background: var(--surface-1);
    box-shadow: 0 0 0 var(--bw) var(--line);
    display: grid;
    gap: 14px;
  }
  h2 {
    font-size: var(--text-xl);
    font-weight: 850;
  }

  .faq {
    margin: 0;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
  .faq > div {
    padding: var(--sp-4);
    border-radius: 18px;
    background: var(--petal-soft);
  }
  .faq > div:first-child {
    grid-column: 1 / -1;
  }
  dt {
    display: flex;
    align-items: center;
    gap: 10px;
    font: 800 var(--text-lg) / 1.2 var(--font-display);
    margin-bottom: 8px;
  }
  dt .petal {
    width: 38px;
    height: 38px;
  }
  dd {
    margin: 0;
    font-size: var(--text-sm);
    color: var(--ink-2);
  }
  .act {
    display: block;
    margin-top: 12px;
  }

  .langs {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 10px;
  }
  .langs li {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .langs strong {
    font-family: var(--font-display);
    font-weight: 800;
  }
  .rt {
    margin-left: auto;
    font-size: var(--text-xs);
    color: var(--petal-text);
    font-weight: 650;
  }
  .langs .soon {
    color: var(--ink-3);
  }
  .badge {
    width: 36px;
    height: 36px;
    border-radius: 11px;
    display: grid;
    place-items: center;
    font: 900 var(--text-sm) / 1 var(--font-display);
    background: var(--petal, var(--surface-3));
    color: var(--petal-ink, var(--ink-2));
    box-shadow: inset 0 -3px 0 var(--petal-deep, transparent);
  }

  .credits {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
  }
  .credits li {
    display: grid;
    grid-template-columns: 220px 1fr auto;
    gap: 12px;
    padding: 9px 0;
    border-bottom: 1px solid var(--line);
    font-size: var(--text-sm);
    align-items: baseline;
  }
  .credits li:last-child {
    border-bottom: none;
  }
  .credits a {
    font-family: var(--font-display);
    font-weight: 750;
    color: var(--ink);
  }
  .credits a:hover {
    color: var(--accent-text);
  }
  .lic {
    font-size: var(--text-2xs);
    font-weight: 650;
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
    color: var(--pink-text);
    font-weight: 650;
  }

  @media (max-width: 700px) {
    .hero {
      flex-direction: column;
      text-align: center;
    }
    .ver {
      justify-content: center;
    }
    .credit {
      grid-template-columns: 1fr;
      grid-template-areas: 'mono' 'who' 'links';
      justify-items: center;
      text-align: center;
      padding: var(--sp-6) var(--sp-5);
    }
    .links {
      justify-content: center;
    }
    .faq {
      grid-template-columns: 1fr;
    }
    .credits li {
      grid-template-columns: 1fr;
      gap: 2px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .bits i,
    .mono {
      animation: none;
    }
  }
</style>
