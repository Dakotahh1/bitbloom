<script lang="ts">
  // First run: a short presentation, then meet Pip, say your name, pick a language and a daily
  // goal, and choose whether to take the guided tour.
  import { fly, fade } from 'svelte/transition';
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Pip from '$lib/companion/Pip.svelte';
  import Intro from '$sections/tour/Intro.svelte';
  import type { Mood } from '$lib/companion/looks';
  import { typewriter, typingDuration } from '$lib/companion/typing';
  import { say } from '$lib/companion/brain.svelte';
  import { settings } from '$lib/state/settings.svelte';
  import { nav } from '$lib/state/nav.svelte';
  import { languages, languageOrder, comingSoon } from '$lib/languages/registry';
  import { openTour } from '$lib/tour/tour.svelte';
  import type { LangId } from '$lib/content/types';

  let step = $state(0);
  let dir = $state(1);
  let name = $state(settings.profile.name);
  let lang = $state<LangId>(nav.lang);
  let goal = $state(settings.learning.dailyGoal);

  let line = $state('');
  let shown = $state('');
  let talking = $state(false);
  let mood = $state<Mood>('wave');

  const STEPS = 5;
  const GLYPHS = ['{ }', '( )', ';', '#', '//', '[ ]', '==', '++', '->', '%d', 'def', 'int'].map((t, i) => ({
    t,
    // Along the left and right edges, away from the text in the middle.
    x: i % 2 === 0 ? 3 + ((i * 7) % 11) : 86 + ((i * 5) % 10),
    y: 6 + ((i * 37) % 86),
  }));
  const GOALS = [
    { xp: 20, title: 'Tranquilo', text: 'Unos 10 minutos al día', icon: 'coffee' },
    { xp: 40, title: 'Constante', text: 'Unos 20 minutos al día', icon: 'plant' },
    { xp: 60, title: 'Intenso', text: 'Unos 30 minutos al día', icon: 'fire' },
    { xp: 100, title: 'Maratón', text: 'Una hora o más', icon: 'rocket-launch' },
  ] as const;

  function pipSays(text: string, m: Mood = 'happy') {
    line = text;
    mood = m;
    talking = true;
    const ms = typingDuration(text);
    setTimeout(() => {
      if (line === text) talking = false;
    }, ms);
  }

  // Pip's line appears letter by letter.
  $effect(() => {
    const full = line;
    return typewriter(full, (s) => (shown = s));
  });

  $effect(() => {
    if (step === 1)
      pipSays('¡Hola! Soy Pip, una semilla con muchas ganas de aprender. ¿Cómo te llamas?', 'wave');
    else if (step === 2)
      pipSays(
        `${name.trim() ? `Un gusto, ${name.trim()}. ` : ''}¿Con qué lenguaje quieres empezar? Puedes cambiarlo cuando quieras.`,
        'happy',
      );
    else if (step === 3)
      pipSays('Cada ejercicio te da puntos de experiencia. ¿Cuántos quieres juntar al día?', 'thinking');
    else if (step === 4)
      pipSays(
        '¡Listo! Antes de empezar, ¿te muestro cómo funciona cada sección? Son un par de minutos y puedes probar todo.',
        'celebrate',
      );
  });

  function next() {
    if (step === 1 && !name.trim()) return;
    dir = 1;
    if (step < STEPS - 1) step += 1;
    else finish(true);
  }

  function back() {
    dir = -1;
    if (step > 0) step -= 1;
  }

  function finish(withTour: boolean) {
    settings.profile.name = name.trim();
    settings.learning.dailyGoal = goal;
    nav.lang = lang;
    nav.worlds[lang].section = 'inicio';
    settings.profile.onboarded = true;
    if (withTour) {
      openTour();
      return;
    }
    settings.profile.toured = true;
    setTimeout(
      () => say(`Esta es tu base, ${name.trim()}. Si me necesitas, haz clic en mí.`, 'wave', 3, 'moment'),
      1200,
    );
  }

  // `autofocus` is skipped while the previous step's button still holds focus during its
  // outro, so the field is focused once the step has appeared.
  function focusSoon(el: HTMLElement) {
    const t = setTimeout(() => el.focus(), 250);
    return { destroy: () => clearTimeout(t) };
  }

  function onkey(e: KeyboardEvent) {
    // Buttons and the name form handle Enter themselves; this covers the other steps.
    const t = e.target;
    if (e.key === 'Enter' && !(t instanceof HTMLButtonElement) && !(t instanceof HTMLInputElement)) next();
  }
</script>

<svelte:window onkeydown={onkey} />

<div class="onboarding" data-lang={lang}>
  <div class="glyphs" aria-hidden="true">
    {#each GLYPHS as g, i (i)}
      <span style="--i: {i}; left: {g.x}%; top: {g.y}%">{g.t}</span>
    {/each}
  </div>

  <div class="frame" class:wide={step === 0}>
    {#if step > 0}
      <div class="top">
        <button class="back" onclick={back} aria-label="Volver"><Icon name="arrow-left" size={18} /></button>
        <div class="dots" aria-label="Paso {step} de {STEPS - 1}">
          {#each Array(STEPS - 1) as _, i (i)}<span class:on={i < step}></span>{/each}
        </div>
      </div>
    {/if}

    {#key step}
      <div class="step" in:fly={{ x: 60 * dir, duration: 320, delay: 120 }} out:fade={{ duration: 120 }}>
        {#if step === 0}
          <Intro onfinish={next} />
        {:else}
          <div class="talk">
            <div class="pip">
              <Pip size={150} {mood} {talking} stage={0} />
            </div>
            <div class="bubble" role="status">
              <p>{shown}<span class="ghost">{line.slice(shown.length)}</span></p>
            </div>
          </div>

          {#if step === 1}
            <form
              class="form"
              onsubmit={(e) => {
                e.preventDefault();
                next();
              }}
            >
              <label for="ob-name">Tu nombre o apodo</label>
              <input
                id="ob-name"
                bind:value={name}
                maxlength="24"
                placeholder="Por ejemplo, Cami"
                autocomplete="given-name"
                use:focusSoon
              />
              <Button
                variant="primary"
                size="lg"
                iconRight="caret-right"
                type="submit"
                disabled={!name.trim()}
              >
                Continuar
              </Button>
            </form>
          {:else if step === 2}
            <div class="langs">
              {#each languageOrder as l (l)}
                <button class="lang" class:on={lang === l} data-lang={l} onclick={() => (lang = l)}>
                  <span class="badge">{languages[l].badge}</span>
                  <span class="lt">
                    <strong>{languages[l].name}</strong>
                    <span class="course">{languages[l].course}</span>
                    <span class="muted">{languages[l].tagline}</span>
                  </span>
                  <span class="check"><Icon name="check" size={16} /></span>
                </button>
              {/each}
              <div class="lang soon">
                <span class="badge">+</span>
                <span class="lt">
                  <strong>Más lenguajes próximamente…</strong><span class="muted">
                    {comingSoon.map((c) => c.name).join(', ')}
                  </span>
                </span>
              </div>
            </div>
            <Button variant="primary" size="lg" iconRight="caret-right" onclick={next}>
              Continuar con {languages[lang].name}
            </Button>
          {:else if step === 3}
            <div class="goals">
              {#each GOALS as g (g.xp)}
                <button class="goal" class:on={goal === g.xp} onclick={() => (goal = g.xp)}>
                  <Icon name={g.icon} size={24} />
                  <strong>{g.title}</strong>
                  <span class="xp">{g.xp} XP</span>
                  <span class="muted">{g.text}</span>
                </button>
              {/each}
            </div>
            <Button variant="primary" size="lg" iconRight="caret-right" onclick={next}>Continuar</Button>
          {:else}
            <div class="choice">
              <Button variant="primary" size="lg" icon="compass" onclick={() => finish(true)}>
                Ver el recorrido
              </Button>
              <Button variant="ghost" onclick={() => finish(false)}>Prefiero explorar por mi cuenta</Button>
              <p class="muted small">Lo puedes ver cuando quieras desde Ajustes.</p>
            </div>
          {/if}
        {/if}
      </div>
    {/key}
  </div>
</div>

<style>
  .onboarding {
    position: fixed;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: auto;
    padding: var(--sp-6);
    background-color: var(--bg);
  }
  .glyphs {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
  }
  .glyphs span {
    position: absolute;
    font: 700 24px / 1 var(--font-mono);
    color: var(--g, var(--accent));
    opacity: 0.4;
    animation: drift 9s ease-in-out infinite;
    animation-delay: calc(var(--i) * -0.8s);
  }
  .glyphs span:nth-child(6n + 1) {
    --g: var(--lime);
  }
  .glyphs span:nth-child(6n + 2) {
    --g: var(--sky);
  }
  .glyphs span:nth-child(6n + 3) {
    --g: var(--sun);
  }
  .glyphs span:nth-child(6n + 4) {
    --g: var(--tangerine);
  }
  .glyphs span:nth-child(6n + 5) {
    --g: var(--pink);
  }
  .glyphs span:nth-child(6n) {
    --g: var(--grape);
  }
  @keyframes drift {
    50% {
      transform: translateY(-18px) rotate(6deg);
    }
  }
  .frame {
    position: relative;
    width: min(620px, 100%);
    display: grid;
    gap: var(--sp-5);
  }
  .frame.wide {
    width: min(900px, 100%);
  }
  .choice {
    display: grid;
    justify-items: center;
    gap: 10px;
  }
  .top {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .back {
    width: 38px;
    height: 38px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    border: var(--bw) solid var(--line);
    color: var(--ink-2);
  }
  .back:hover {
    color: var(--ink);
    border-color: var(--line-strong);
  }
  .dots {
    flex: 1;
    display: flex;
    gap: 6px;
  }
  .dots span {
    flex: 1;
    height: 6px;
    border-radius: 6px;
    background: var(--surface-3);
    transition: background var(--dur-2);
  }
  .dots span.on {
    background: var(--accent);
    box-shadow: inset 0 -2px 0 var(--accent-deep);
  }
  .step {
    display: grid;
    gap: var(--sp-5);
    justify-items: center;
  }
  .small {
    font-size: var(--text-xs);
  }
  .talk {
    display: flex;
    align-items: center;
    gap: var(--sp-4);
    width: 100%;
  }
  .pip {
    flex: none;
  }
  .bubble {
    position: relative;
    flex: 1;
    background: var(--surface-1);
    border-radius: 22px;
    padding: 16px 18px;
    box-shadow: 0 var(--base-md) 0 var(--shadow-hard);
    font-size: var(--text-lg);
    line-height: 1.45;
  }
  .bubble::before {
    content: '';
    position: absolute;
    left: -9px;
    top: 50%;
    width: 20px;
    height: 20px;
    border-radius: 4px;
    background: var(--surface-1);
    transform: translateY(-50%) rotate(45deg);
  }
  .ghost {
    color: transparent;
  }
  .form {
    width: 100%;
    display: grid;
    gap: 10px;
  }
  .form label {
    font-weight: 700;
  }
  .form input {
    padding: 14px 16px;
    border-radius: var(--r-lg);
    border: var(--bw) solid var(--line-strong);
    background: var(--surface-1);
    color: var(--ink);
    font: 600 var(--text-xl) / 1.2 var(--font-display);
  }
  .form input:focus {
    outline: none;
    border-color: var(--accent);
    box-shadow: 0 0 0 4px var(--accent-soft);
  }
  .langs {
    width: 100%;
    display: grid;
    gap: 10px;
  }
  .lang {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 16px;
    border-radius: 20px;
    background: var(--surface-1);
    text-align: left;
    box-shadow:
      inset 0 0 0 var(--bw) var(--line),
      0 var(--base-sm) 0 var(--line);
    transition:
      transform var(--dur-1) var(--ease-out),
      box-shadow var(--dur-1);
  }
  button.lang:hover {
    transform: translateY(-2px);
  }
  .lang.on {
    background: var(--accent-soft);
    box-shadow:
      inset 0 0 0 2px var(--accent),
      0 var(--base-sm) 0 var(--accent-deep);
  }
  .lang.soon {
    background: transparent;
    box-shadow: inset 0 0 0 var(--bw) var(--line);
    color: var(--ink-3);
  }
  .badge {
    width: 48px;
    height: 48px;
    border-radius: 14px;
    display: grid;
    place-items: center;
    font: 800 var(--text-lg) / 1 var(--font-display);
    background: var(--surface-3);
    flex: none;
  }
  .lang[data-lang='c'] .badge {
    background: var(--sky);
    color: var(--sky-ink);
    box-shadow: inset 0 -3px 0 var(--sky-deep);
  }
  .lang[data-lang='python'] .badge {
    background: var(--sun);
    color: var(--sun-ink);
    box-shadow: inset 0 -3px 0 var(--sun-deep);
  }
  .lt {
    flex: 1;
    display: grid;
  }
  .lt strong {
    font: 800 var(--text-xl) / 1.1 var(--font-display);
  }
  .course {
    font: 700 var(--text-xs) / 1.5 var(--font-display);
    color: var(--ink-3);
  }
  .lt .muted {
    font-size: var(--text-sm);
  }
  .check {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    border: 2px solid var(--line-strong);
    color: transparent;
  }
  .on .check {
    background: var(--accent);
    border-color: transparent;
    color: var(--accent-ink);
    box-shadow: inset 0 -2px 0 var(--accent-deep);
  }
  .goals {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  .goal {
    display: grid;
    justify-items: start;
    gap: 4px;
    padding: 16px;
    border-radius: 20px;
    background: var(--surface-1);
    text-align: left;
    box-shadow:
      inset 0 0 0 var(--bw) var(--line),
      0 var(--base-sm) 0 var(--line);
  }
  .goal :global(svg) {
    color: var(--accent-text);
  }
  .goal strong {
    font: 800 var(--text-lg) / 1.1 var(--font-display);
  }
  .goal .xp {
    font: 800 var(--text-sm) / 1 var(--font-display);
    color: var(--lime-text);
  }
  .goal .muted {
    font-size: var(--text-sm);
  }
  .goal.on {
    background: var(--accent-soft);
    box-shadow:
      inset 0 0 0 2px var(--accent),
      0 var(--base-sm) 0 var(--accent-deep);
  }
  @media (max-width: 640px) {
    .glyphs {
      display: none;
    }
  }
  @media (max-width: 560px) {
    .talk {
      flex-direction: column;
    }
    .bubble::before {
      display: none;
    }
    .goals {
      grid-template-columns: 1fr;
    }
  }
</style>
