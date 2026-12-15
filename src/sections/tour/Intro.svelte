<script lang="ts">
  // The presentation: three short scenes of what you do here, then the name and a way in.
  // Tap or press a key to move on; "Saltar" goes straight to the end. With reduced motion it
  // opens on the last scene.
  import { untrack } from 'svelte';
  import { fade, fly } from 'svelte/transition';
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Logo from '$lib/brand/Logo.svelte';
  import Pip from '$lib/companion/Pip.svelte';
  import { highlightCode } from '$lib/editor/highlight';
  import { reducedMotion } from '$lib/state/settings.svelte';
  import examples from './examples.json';

  interface Props {
    cta?: string;
    onfinish: () => void;
  }
  let { cta = 'Empezar', onfinish }: Props = $props();

  const CAPTIONS = [
    {
      title: 'Escribe código de verdad',
      text: 'C, Python y Java corren en tu navegador, sin instalar nada.',
    },
    {
      title: 'Cada ejercicio se revisa solo',
      text: 'Unas pruebas te dicen en segundos si funciona y, si no, qué falló.',
    },
    {
      title: 'Y Pip crece contigo',
      text: 'Lo que aprendes suma experiencia, y con cada nivel tu compañero crece.',
    },
  ];
  /** How long each scene stays before the next one, in ms. */
  const LENGTH = [3600, 3200, 3400];
  const LAST = CAPTIONS.length;
  const still = reducedMotion();

  let scene = $state(still ? LAST : 0);
  let typed = $state(0);
  let grown = $state(false);

  const CODE = [
    { lang: 'c' as const, name: 'C', code: examples.intro.c.code, out: examples.intro.c.output },
    {
      lang: 'python' as const,
      name: 'Python',
      code: examples.intro.python.code,
      out: examples.intro.python.output,
    },
  ];
  const TESTS = examples.practice.python.tests;

  // Move to the next scene on a timer.
  $effect(() => {
    const s = scene;
    if (s >= LAST) return;
    const t = setTimeout(() => (scene = s + 1), LENGTH[s]);
    return () => clearTimeout(t);
  });

  // Scene 1: type both programs, then print.
  $effect(() => {
    if (scene !== 0) return;
    untrack(() => (typed = 0));
    let raf = 0;
    const start = performance.now() + 250;
    const step = (now: number) => {
      typed = Math.min(1, Math.max(0, (now - start) / 1500));
      if (typed < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  });

  // Scene 3: the level bar fills, then Pip sprouts.
  $effect(() => {
    if (scene !== 2) return;
    untrack(() => (grown = false));
    const t = setTimeout(() => (grown = true), 1500);
    return () => clearTimeout(t);
  });

  // On the last scene the way in takes the focus, so Enter continues.
  let titleEl = $state<HTMLElement>();
  $effect(() => {
    if (scene >= LAST && titleEl) titleEl.querySelector('button')?.focus();
  });

  function advance() {
    if (scene < LAST) scene += 1;
  }

  function onkeydown(e: KeyboardEvent) {
    if (scene >= LAST) return;
    if (e.key === 'Escape') scene = LAST;
    else if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
      if (e.target instanceof HTMLButtonElement && e.key !== 'ArrowRight') return;
      e.preventDefault();
      advance();
    }
  }
</script>

<svelte:window {onkeydown} />

<div class="intro">
  {#if scene < LAST}
    <button class="skip" onclick={() => (scene = LAST)}>Saltar</button>
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="scenes" onclick={advance}>
      {#key scene}
        <div class="scene" in:fly={{ y: 16, duration: 380, delay: 120 }} out:fade={{ duration: 160 }}>
          <div class="caption" aria-live="polite">
            <h2>{CAPTIONS[scene].title}</h2>
            <p>{CAPTIONS[scene].text}</p>
          </div>

          {#if scene === 0}
            <div class="codes">
              {#each CODE as c, i (c.lang)}
                {@const shown = c.code.slice(0, Math.round(typed * c.code.length))}
                <div class="code-card" data-lang={c.lang} style:--i={i}>
                  <span class="file">{c.name}</span>
                  <!-- prettier-ignore -->
                  <pre class="code"><code>{@html highlightCode(shown, c.lang)}<span class="caret" class:off={typed >= 1}></span></code></pre>
                  <div class="out" class:show={typed >= 1}><span>Salida</span> {c.out}</div>
                </div>
              {/each}
            </div>
          {:else if scene === 1}
            <ul class="tests">
              {#each TESTS as [n, want], i (i)}
                <li style:--i={i}>
                  <span class="ok"><Icon name="check" size={14} /></span>
                  <span>Con <b>{n}</b> debe mostrar <b>{want}</b></span>
                </li>
              {/each}
              <li class="xp" style:--i={TESTS.length}>+10 XP</li>
            </ul>
          {:else}
            <div class="grow">
              <div class="pot">
                <Pip size={140} stage={grown ? 1 : 0} mood={grown ? 'celebrate' : 'happy'} track={false} />
              </div>
              <div class="lvl">
                <span class="lvl-name">{grown ? 'Brote' : 'Semilla'}</span>
                <span class="lvl-bar"><span></span></span>
                <span class="lvl-text">{grown ? 'Nivel 2' : 'Nivel 1'}</span>
              </div>
            </div>
          {/if}
        </div>
      {/key}
    </div>
    <div class="progress" aria-hidden="true">
      {#each LENGTH as ms, i (i)}
        <span class:done={i < scene}><span class:run={i === scene} style:--ms="{ms}ms"></span></span>
      {/each}
    </div>
  {:else}
    <div class="title" bind:this={titleEl} in:fade={{ duration: still ? 0 : 300 }}>
      <Logo size={128} animated={!still} />
      <h1>bitbloom</h1>
      <p class="tagline">Aprende a programar, un bit a la vez.</p>
      <Button variant="primary" size="lg" icon="plant" onclick={onfinish}>{cta}</Button>
      <p class="muted small">Sin cuentas: todo se guarda en este equipo.</p>
    </div>
  {/if}
</div>

<style>
  .intro {
    position: relative;
    width: min(880px, 100%);
    min-height: min(560px, 86dvh);
    display: grid;
    place-items: center;
  }
  .skip {
    position: absolute;
    top: 0;
    right: 0;
    z-index: 2;
    padding: 8px 14px;
    border-radius: var(--r-pill);
    font-size: var(--text-sm);
    font-weight: 700;
    color: var(--ink-2);
    background: var(--surface-2);
    box-shadow: inset 0 0 0 var(--bw) var(--line);
  }
  .skip:hover {
    color: var(--ink);
    background: var(--surface-3);
  }
  .scenes {
    width: 100%;
    display: grid;
    cursor: pointer;
  }
  .scene {
    grid-area: 1 / 1;
    display: grid;
    justify-items: center;
    gap: var(--sp-6);
    padding: var(--sp-10) 0 var(--sp-8);
  }
  .caption {
    text-align: center;
    display: grid;
    gap: 8px;
  }
  .caption h2 {
    font-size: clamp(1.8rem, 4.4vw, var(--text-4xl));
    font-weight: 800;
    letter-spacing: -0.02em;
    text-wrap: balance;
  }
  .caption p {
    color: var(--ink-2);
    font-size: var(--text-lg);
    text-wrap: balance;
  }

  /* Scene 1: two editors typing */
  .codes {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    width: 100%;
  }
  .code-card {
    display: grid;
    gap: 8px;
    padding: 12px;
    border-radius: 20px;
    background: var(--surface-1);
    box-shadow: 0 0 0 var(--bw) var(--line);
    animation: rise 420ms var(--ease-out) both;
    animation-delay: calc(var(--i) * 120ms);
  }
  .file {
    justify-self: start;
    padding: 4px 10px;
    border-radius: var(--r-pill);
    font: 800 var(--text-xs) / 1 var(--font-display);
    background: var(--sky);
    color: var(--sky-ink);
    box-shadow: inset 0 -2px 0 var(--sky-deep);
  }
  .code-card[data-lang='python'] .file {
    background: var(--sun);
    color: var(--sun-ink);
    box-shadow: inset 0 -2px 0 var(--sun-deep);
  }
  .code {
    margin: 0;
    min-height: 8.6em;
    padding: 12px 14px;
    border-radius: 14px;
    background: var(--code-bg, var(--surface-2));
    font-family: var(--font-code);
    font-size: var(--code-size);
    line-height: var(--code-line-height);
    overflow: hidden;
  }
  .caret {
    display: inline-block;
    width: 0.55ch;
    height: 1.1em;
    margin-left: 1px;
    vertical-align: text-bottom;
    background: var(--ink);
    animation: blink 1s steps(1) infinite;
  }
  .caret.off {
    opacity: 0;
    animation: none;
  }
  .out {
    padding: 8px 12px;
    border-radius: 12px;
    background: var(--surface-3);
    font-family: var(--font-code);
    font-size: var(--code-size);
    opacity: 0;
    transform: translateY(6px);
    transition:
      opacity var(--dur-3),
      transform var(--dur-3) var(--ease-out);
  }
  .out span {
    font: 700 var(--text-2xs) / 1 var(--font-body);
    color: var(--ink-3);
    margin-right: 6px;
  }
  .out.show {
    opacity: 1;
    transform: none;
  }

  /* Scene 2: tests passing one by one */
  .tests {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 8px;
    width: min(420px, 100%);
  }
  .tests li {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    border-radius: 16px;
    background: var(--lime-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--lime-line);
    font-size: var(--text-md);
    animation: rise 380ms var(--ease-out) both;
    animation-delay: calc(400ms + var(--i) * 420ms);
  }
  .tests b {
    font-family: var(--font-code);
  }
  .ok {
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: var(--lime);
    color: var(--lime-ink);
    box-shadow: inset 0 -2px 0 var(--lime-deep);
  }
  .tests .xp {
    justify-self: center;
    justify-content: center;
    padding: 8px 18px;
    border-radius: var(--r-pill);
    background: var(--lime);
    color: var(--lime-ink);
    box-shadow: inset 0 -3px 0 var(--lime-deep);
    font: 800 var(--text-lg) / 1 var(--font-display);
    animation-name: pop-in;
    animation-timing-function: var(--ease-spring);
  }

  /* Scene 3: Pip grows */
  .grow {
    display: grid;
    justify-items: center;
    gap: 14px;
  }
  .lvl {
    display: flex;
    align-items: center;
    gap: 10px;
    width: min(360px, 80vw);
  }
  .lvl-name,
  .lvl-text {
    font: 800 var(--text-sm) / 1 var(--font-display);
    white-space: nowrap;
  }
  .lvl-bar {
    flex: 1;
    height: 12px;
    border-radius: 12px;
    background: var(--surface-3);
    overflow: hidden;
  }
  .lvl-bar span {
    display: block;
    height: 100%;
    width: 64%;
    border-radius: inherit;
    background: var(--lime);
    box-shadow: inset 0 -3px 0 var(--lime-deep);
    animation: fill-up 1.3s var(--ease-out) 200ms forwards;
  }

  /* Scene progress, like a row of short stories */
  .progress {
    position: absolute;
    left: 50%;
    bottom: 0;
    transform: translateX(-50%);
    display: flex;
    gap: 6px;
  }
  .progress > span {
    width: 44px;
    height: 5px;
    border-radius: 5px;
    background: var(--surface-3);
    overflow: hidden;
  }
  .progress > span.done {
    background: var(--ink-3);
  }
  .progress span span {
    display: block;
    height: 100%;
    width: 0;
    background: var(--ink-2);
  }
  .progress span span.run {
    animation: fill-bar var(--ms) linear forwards;
  }

  /* Title */
  .title {
    display: grid;
    justify-items: center;
    gap: var(--sp-3);
    text-align: center;
  }
  h1 {
    font: 900 clamp(2.6rem, 7vw, 4rem) / 1 var(--font-brand);
    letter-spacing: -0.02em;
    margin-top: var(--sp-2);
  }
  .tagline {
    font-size: var(--text-xl);
    color: var(--ink-2);
    margin-bottom: var(--sp-4);
  }
  .small {
    font-size: var(--text-sm);
  }

  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(12px);
    }
  }
  @keyframes pop-in {
    from {
      opacity: 0;
      transform: scale(0.6);
    }
  }
  @keyframes fill-up {
    to {
      width: 100%;
    }
  }
  @keyframes fill-bar {
    to {
      width: 100%;
    }
  }
  @keyframes blink {
    50% {
      opacity: 0;
    }
  }

  @media (max-width: 640px) {
    .codes {
      grid-template-columns: 1fr;
    }
    .code {
      min-height: 0;
    }
    .code-card[data-lang='c'] .code {
      min-height: 8.6em;
    }
    .scene {
      padding-top: var(--sp-12);
    }
  }
</style>
