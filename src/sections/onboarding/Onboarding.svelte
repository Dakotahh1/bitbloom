<script lang="ts">
  // First run: meet Pip, say your name, pick a language and a daily goal. Five short steps.
  import { fly, fade, scale } from 'svelte/transition';
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Logo from '$lib/brand/Logo.svelte';
  import Pip from '$lib/companion/Pip.svelte';
  import type { Mood } from '$lib/companion/looks';
  import { speak, stopVoice, charDelay } from '$lib/companion/voice';
  import { say } from '$lib/companion/brain.svelte';
  import { settings } from '$lib/state/settings.svelte';
  import { nav } from '$lib/state/nav.svelte';
  import { languages, languageOrder, comingSoon } from '$lib/languages/registry';
  import { STAGES } from '$lib/gamification/levels';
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
    x: 5 + ((i * 41) % 90),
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
    const ms = Math.max(speak(text), text.length * charDelay());
    setTimeout(() => {
      if (line === text) talking = false;
    }, ms);
  }

  // Typewriter effect for Pip's line.
  $effect(() => {
    const full = line;
    shown = '';
    let i = 0;
    const t = setInterval(
      () => {
        i += 1;
        shown = full.slice(0, i);
        if (i >= full.length) clearInterval(t);
      },
      Math.max(12, charDelay()),
    );
    return () => clearInterval(t);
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
      pipSays('¡Listo! Cada vez que aprendes algo, yo crezco un poquito. Vamos.', 'celebrate');
  });

  function next() {
    if (step === 1 && !name.trim()) return;
    dir = 1;
    if (step < STEPS - 1) step += 1;
    else finish();
  }

  function back() {
    dir = -1;
    if (step > 0) step -= 1;
  }

  function finish() {
    stopVoice();
    settings.profile.name = name.trim();
    settings.learning.dailyGoal = goal;
    nav.lang = lang;
    nav.worlds[lang].section = 'inicio';
    settings.profile.onboarded = true;
    setTimeout(
      () => say(`Esta es tu base, ${name.trim()}. Si me necesitas, haz clic en mí.`, 'wave', 3),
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

  <div class="frame">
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
          <div class="welcome">
            <div in:scale={{ start: 0.6, duration: 600 }}><Logo size={132} animated /></div>
            <h1>Bitbloom</h1>
            <p class="tagline">Aprende C y Python, un bit a la vez.</p>
            <ul class="pitch">
              <li><Icon name="terminal-window" size={18} /> Compiladores reales en tu navegador</li>
              <li><Icon name="target" size={18} /> Ejercicios que se corrigen solos</li>
              <li><Icon name="plant" size={18} /> Un compañero que crece contigo</li>
            </ul>
            <Button variant="primary" size="lg" iconRight="arrow-right" onclick={next}>Empezar</Button>
            <p class="muted small">Sin cuentas: todo se guarda en este equipo.</p>
          </div>
        {:else}
          <div class="talk">
            <div class="pip">
              <Pip size={150} {mood} {talking} stage={step === 4 ? 1 : 0} />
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
                iconRight="arrow-right"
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
            <Button variant="primary" size="lg" iconRight="arrow-right" onclick={next}>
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
            <Button variant="primary" size="lg" iconRight="arrow-right" onclick={next}>Continuar</Button>
          {:else}
            <div class="growth">
              {#each STAGES as s, i (s.index)}
                <div class="g-stage" style="--i: {i}">
                  <Pip size={64} stage={s.index} track={false} mood={i === 0 ? 'happy' : 'idle'} />
                  <span>{s.name}</span>
                </div>
                {#if i < STAGES.length - 1}<span class="arrow">
                    <Icon name="caret-right" size={14} />
                  </span>{/if}
              {/each}
            </div>
            <ul class="tour">
              <li>
                <Icon name="book-open-text" size={18} /><span>
                  <b>Aprender</b> lecciones cortas con ejemplos que puedes ejecutar
                </span>
              </li>
              <li>
                <Icon name="code" size={18} /><span><b>Practicar</b> ejercicios corregidos al instante</span>
              </li>
              <li><Icon name="timer" size={18} /><span><b>Desafíos</b> con tiempo, como un control</span></li>
              <li>
                <Icon name="game-controller" size={18} /><span>
                  <b>Juegos</b> para entrenar el ojo en minutos
                </span>
              </li>
            </ul>
            <Button variant="primary" size="lg" icon="rocket-launch" onclick={finish}>Comenzar</Button>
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
    background:
      radial-gradient(
        60% 50% at 50% 0%,
        color-mix(in oklab, var(--accent) 18%, transparent),
        transparent 70%
      ),
      var(--bg);
  }
  .glyphs {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
  }
  .glyphs span {
    position: absolute;
    font: 700 22px / 1 var(--font-mono);
    color: color-mix(in oklab, var(--accent) 40%, transparent);
    opacity: 0.35;
    animation: drift 9s ease-in-out infinite;
    animation-delay: calc(var(--i) * -0.8s);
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
  }
  .step {
    display: grid;
    gap: var(--sp-5);
    justify-items: center;
  }
  .welcome {
    display: grid;
    justify-items: center;
    text-align: center;
    gap: 14px;
  }
  .welcome h1 {
    font-size: 64px;
    line-height: 1;
    letter-spacing: -0.02em;
  }
  .tagline {
    font-size: var(--text-xl);
    color: var(--ink-2);
  }
  .pitch {
    list-style: none;
    padding: 0;
    margin: 6px 0 10px;
    display: grid;
    gap: 8px;
    text-align: left;
  }
  .pitch li {
    display: flex;
    gap: 10px;
    align-items: center;
    color: var(--ink-2);
  }
  .pitch :global(svg) {
    color: var(--accent);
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
    border: var(--bw) solid var(--outline);
    border-radius: 22px;
    padding: 16px 18px;
    box-shadow: 0 5px 0 var(--shadow-hard);
    font-size: var(--text-lg);
    line-height: 1.45;
  }
  .bubble::before {
    content: '';
    position: absolute;
    left: -12px;
    top: 50%;
    width: 20px;
    height: 20px;
    background: var(--surface-1);
    border-left: var(--bw) solid var(--outline);
    border-bottom: var(--bw) solid var(--outline);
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
    border-radius: var(--r-lg);
    border: var(--bw) solid var(--line);
    background: var(--surface-1);
    text-align: left;
    transition:
      transform var(--dur-1) var(--ease-out),
      border-color var(--dur-1);
  }
  button.lang:hover {
    transform: translateY(-2px);
    border-color: var(--line-strong);
  }
  .lang.on {
    border-color: var(--accent);
    box-shadow: 0 0 0 4px var(--accent-soft);
  }
  .lang.soon {
    border-style: dashed;
    color: var(--ink-3);
  }
  .badge {
    width: 48px;
    height: 48px;
    border-radius: 14px;
    display: grid;
    place-items: center;
    font: 800 var(--text-lg) / 1 var(--font-mono);
    background: var(--surface-3);
    flex: none;
  }
  .lang[data-lang='c'] .badge {
    background: var(--sky);
    color: #0b1015;
  }
  .lang[data-lang='python'] .badge {
    background: var(--sun);
    color: #0b1015;
  }
  .lt {
    flex: 1;
    display: grid;
  }
  .lt strong {
    font: 800 var(--text-xl) / 1.1 var(--font-display);
  }
  .course {
    font: 600 var(--text-xs) / 1.5 var(--font-mono);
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
    border-color: var(--outline);
    color: var(--accent-ink, #0b1015);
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
    border-radius: var(--r-lg);
    border: var(--bw) solid var(--line);
    background: var(--surface-1);
    text-align: left;
  }
  .goal :global(svg) {
    color: var(--accent);
  }
  .goal strong {
    font: 800 var(--text-lg) / 1.1 var(--font-display);
  }
  .goal .xp {
    font: 700 var(--text-sm) / 1 var(--font-mono);
    color: var(--sun);
  }
  .goal .muted {
    font-size: var(--text-sm);
  }
  .goal.on {
    border-color: var(--accent);
    box-shadow: 0 0 0 4px var(--accent-soft);
  }
  .growth {
    display: flex;
    align-items: flex-end;
    gap: 4px;
    padding: 10px 0;
  }
  .g-stage {
    display: grid;
    justify-items: center;
    gap: 2px;
    font: 700 var(--text-xs) / 1 var(--font-display);
    animation: pop 0.5s var(--ease-spring) both;
    animation-delay: calc(var(--i) * 120ms + 200ms);
  }
  .arrow {
    color: var(--ink-3);
    padding-bottom: 18px;
  }
  @keyframes pop {
    from {
      opacity: 0;
      transform: translateY(10px) scale(0.6);
    }
  }
  .tour {
    list-style: none;
    padding: 0;
    margin: 0;
    width: 100%;
    display: grid;
    gap: 8px;
  }
  .tour li {
    display: flex;
    gap: 12px;
    align-items: center;
    padding: 10px 14px;
    border-radius: var(--r-md);
    background: var(--surface-1);
    border: var(--bw) solid var(--line);
    color: var(--ink-2);
  }
  .tour :global(svg) {
    color: var(--accent);
    flex: none;
  }
  .tour b {
    color: var(--ink);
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
    .welcome h1 {
      font-size: 48px;
    }
  }
</style>
