<script lang="ts">
  // The guided tour: one step per section, each with an example you can try right there.
  // Every step can be skipped; trying the example only adds a check, it never blocks.
  import { tick } from 'svelte';
  import { fly } from 'svelte/transition';
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Intro from './Intro.svelte';
  import HomeDemo from './demos/HomeDemo.svelte';
  import LearnDemo from './demos/LearnDemo.svelte';
  import PracticeDemo from './demos/PracticeDemo.svelte';
  import ChallengeDemo from './demos/ChallengeDemo.svelte';
  import GameDemo from './demos/GameDemo.svelte';
  import ProgressDemo from './demos/ProgressDemo.svelte';
  import PipDemo from './demos/PipDemo.svelte';
  import { tour, closeTour } from '$lib/tour/tour.svelte';
  import { go, nav, openLesson } from '$lib/state/nav.svelte';
  import { progress } from '$lib/state/progress.svelte';
  import { reducedMotion, settings } from '$lib/state/settings.svelte';
  import { courses } from '$lib/content/loader.svelte';
  import type { IconName } from '$lib/icons';

  type StepId = 'inicio' | 'aprender' | 'practicar' | 'desafios' | 'juegos' | 'progreso' | 'pip';
  const STEPS: {
    id: StepId;
    petal: string;
    icon: IconName;
    name: string;
    title: string;
    text: string;
    task: string;
    done: string;
  }[] = [
    {
      id: 'inicio',
      petal: 'c-sky',
      icon: 'house',
      name: 'Inicio',
      title: 'Empieza cada día aquí',
      text: 'Inicio te muestra lo siguiente que conviene hacer y cuánto llevas de tu meta del día.',
      task: 'Toca la tarjeta para resolver el ejercicio y mira cómo se llena la flor.',
      done: 'Eso es: cada ejercicio suma a la meta y la tarjeta pasa al siguiente.',
    },
    {
      id: 'aprender',
      petal: 'c-grape',
      icon: 'book-open-text',
      name: 'Aprender',
      title: 'Lee poco y ejecuta mucho',
      text: 'Las lecciones son cortas y cada ejemplo se puede cambiar y ejecutar ahí mismo, sin instalar nada.',
      task: 'Presiona Ejecutar. Después cambia el número y ejecuta otra vez.',
      done: 'Eso es: así se prueba una idea, cambiando y ejecutando.',
    },
    {
      id: 'practicar',
      petal: 'c-tangerine',
      icon: 'code',
      name: 'Practicar',
      title: 'Ejercicios que se corrigen solos',
      text: 'Escribes tu solución y unas pruebas la revisan. Si una falla, ves con qué dato y qué mostró tu programa.',
      task: 'Completa el espacio para que muestre el doble y presiona Revisar.',
      done: 'Eso es: con las tres pruebas en verde, el ejercicio queda resuelto.',
    },
    {
      id: 'desafios',
      petal: 'c-sun',
      icon: 'timer',
      name: 'Desafíos',
      title: 'Simulacros con reloj',
      text: 'Controles y certámenes con tiempo y sin pistas, como una prueba de verdad. Cada ejercicio resuelto es una estrella.',
      task: 'Empieza el simulacro, marca los que resolviste y entrégalo.',
      done: 'Eso es: al entregar ves tus estrellas y cuánto te demoraste.',
    },
    {
      id: 'juegos',
      petal: 'c-pink',
      icon: 'game-controller',
      name: 'Juegos',
      title: 'Entrena el ojo en pocos minutos',
      text: 'Rondas cortas para leer código rápido: predecir qué imprime, cazar el error u ordenar las líneas.',
      task: '¿Qué imprime este programa? Elige una opción antes de que se acabe el tiempo.',
      done: 'Eso es: después de cada respuesta ves por qué, con el reloj en pausa.',
    },
    {
      id: 'progreso',
      petal: 'c-sky',
      icon: 'chart-line-up',
      name: 'Progreso',
      title: 'Tu avance de un vistazo',
      text: 'Cada día que cumples tu meta suma a la racha. Aquí también están tus logros y la agenda de pruebas.',
      task: 'Toca el día de hoy para marcar la meta como cumplida.',
      done: 'Eso es: un día más de racha.',
    },
    {
      id: 'pip',
      petal: 'c-lime',
      icon: 'plant',
      name: 'Pip',
      title: 'Pip te acompaña',
      text: 'Pip te ayuda con los ejercicios y con la materia, sin darte la respuesta. Puedes cambiar su aspecto y cuándo habla en Ajustes.',
      task: 'Toca a Pip y pídele algo.',
      done: 'Eso es: Pip responde cuando le preguntas.',
    },
  ];

  let index = $state(tour.intro ? -1 : 0);
  let dir = $state(1);
  let done = $state<Partial<Record<StepId, boolean>>>({});
  const step = $derived(index >= 0 ? STEPS[index] : null);
  const following = $derived(STEPS[index + 1]);
  const lang = $derived(nav.lang);
  const name = $derived(settings.profile.name.trim());
  let heading = $state<HTMLElement>();

  function goTo(i: number) {
    dir = i >= index ? 1 : -1;
    index = i;
  }
  const next = () => (index < STEPS.length - 1 ? goTo(index + 1) : finish('aprender'));
  const back = () => index > 0 && goTo(index - 1);
  const mark = (id: StepId) => () => (done[id] = true);

  function finish(where: 'aprender' | 'inicio') {
    closeTour({ restore: false });
    if (where === 'inicio') return go('inicio');
    const lp = progress.langs[lang];
    const course = courses[lang];
    const topic =
      course?.modules.flatMap((m) => m.topics).find((t) => t.id === lp.lastLesson?.topicId) ??
      course?.modules[0]?.topics[0];
    if (!topic) return go('aprender');
    const lesson = topic.lessons.find((l) => !lp.lessons[l.id]) ?? topic.lessons[0];
    openLesson(topic.id, lesson?.id ?? null, lang);
  }

  // Each step announces itself: the focus moves to its title.
  $effect(() => {
    if (index < 0) return;
    void index;
    tick().then(() => heading?.focus({ preventScroll: true }));
  });

  function onkeydown(e: KeyboardEvent) {
    if (index < 0) return;
    const t = e.target;
    const typing = t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeTour();
    } else if (!typing && e.key === 'ArrowRight') next();
    else if (!typing && e.key === 'ArrowLeft') back();
  }
</script>

<svelte:window {onkeydown} />

<div class="tour" role="dialog" aria-modal="true" aria-label="Recorrido por Bitbloom">
  {#if index < 0}
    <div class="intro-wrap">
      <Intro cta="Ver cómo funciona" onfinish={() => goTo(0)} />
    </div>
  {:else if step}
    <div class="frame">
      <header class="bar">
        <ol class="dots" aria-label="Pasos del recorrido">
          {#each STEPS as s, i (s.id)}
            <li>
              <button
                class="dot {s.petal}"
                class:on={i === index}
                class:seen={i < index || done[s.id]}
                aria-label="{s.name}{done[s.id] ? ', probado' : ''}"
                aria-current={i === index ? 'step' : undefined}
                onclick={() => goTo(i)}
              >
                <Icon name={s.icon} size={15} />
              </button>
            </li>
          {/each}
        </ol>
        <button class="skip" onclick={() => closeTour()}>Saltar recorrido</button>
      </header>

      <div class="body">
        {#key index}
          <section
            class="step {step.petal}"
            in:fly={{ x: 36 * dir, duration: reducedMotion() ? 0 : 280, opacity: 0 }}
          >
            <div class="copy">
              <p class="where">
                <span class="petal"><Icon name={step.icon} size={20} /></span>
                {step.name}
                <span class="count">{index + 1} de {STEPS.length}</span>
              </p>
              <h2 bind:this={heading} tabindex="-1">{step.title}</h2>
              <p class="text">{step.text}</p>
              <p class="task" class:done={done[step.id]} role="status">
                <Icon name={done[step.id] ? 'check-circle' : 'hand-pointing'} size={20} />
                <span>{done[step.id] ? step.done : step.task}</span>
              </p>
            </div>

            <div class="stage">
              {#if step.id === 'inicio'}
                <HomeDemo {name} ondone={mark('inicio')} />
              {:else if step.id === 'aprender'}
                <LearnDemo {lang} ondone={mark('aprender')} />
              {:else if step.id === 'practicar'}
                <PracticeDemo {lang} ondone={mark('practicar')} />
              {:else if step.id === 'desafios'}
                <ChallengeDemo ondone={mark('desafios')} />
              {:else if step.id === 'juegos'}
                <GameDemo {lang} ondone={mark('juegos')} />
              {:else if step.id === 'progreso'}
                <ProgressDemo ondone={mark('progreso')} />
              {:else}
                <PipDemo ondone={mark('pip')} />
              {/if}
            </div>
          </section>
        {/key}
      </div>

      <footer class="nav {step.petal}" class:last={!following}>
        <Button variant="ghost" icon="arrow-left" disabled={index === 0} onclick={back}>Atrás</Button>
        {#if following}
          <Button variant="primary" icon={following.icon} onclick={next}>Siguiente: {following.name}</Button>
        {:else}
          <div class="end">
            <Button variant="secondary" icon="house" onclick={() => finish('inicio')}>Ir al inicio</Button>
            <Button variant="primary" icon="book-open-text" onclick={() => finish('aprender')}>
              Empezar a aprender
            </Button>
          </div>
        {/if}
      </footer>
    </div>
  {/if}
</div>

<style>
  .tour {
    position: fixed;
    inset: 0;
    z-index: 60;
    overflow: auto;
    overscroll-behavior: contain;
    background: var(--bg);
    color: var(--ink);
  }
  .intro-wrap {
    min-height: 100%;
    display: grid;
    place-items: center;
    padding: var(--sp-6);
  }
  .frame {
    min-height: 100%;
    max-width: 1080px;
    margin: 0 auto;
    padding: var(--sp-5) var(--sp-6) 0;
    display: grid;
    grid-template-rows: auto 1fr auto;
  }

  .bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .dots {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    gap: 6px;
  }
  .dot {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 12px;
    color: var(--ink-3);
    background: var(--surface-2);
    box-shadow: inset 0 0 0 var(--bw) var(--line);
    transition:
      background-color var(--dur-2),
      color var(--dur-2),
      transform var(--dur-2) var(--ease-spring);
  }
  .dot.seen {
    color: var(--petal-text);
    background: var(--petal-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--petal-line);
  }
  .dot.on {
    color: var(--petal-ink);
    background: var(--petal);
    box-shadow: inset 0 -3px 0 var(--petal-deep);
    transform: scale(1.08);
  }
  .dot:hover:not(.on) {
    transform: translateY(-1px);
  }
  .skip {
    padding: 8px 14px;
    border-radius: var(--r-pill);
    font-size: var(--text-sm);
    font-weight: 700;
    color: var(--ink-2);
  }
  .skip:hover {
    color: var(--ink);
    background: var(--surface-2);
  }

  .body {
    display: grid;
    align-items: center;
    padding: var(--sp-6) 0;
  }
  .step {
    grid-area: 1 / 1;
    display: grid;
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: var(--sp-8);
    align-items: center;
    /* Primary buttons inside take the step's petal. */
    --accent: var(--petal);
    --accent-deep: var(--petal-deep);
    --accent-ink: var(--petal-ink);
  }
  .copy {
    display: grid;
    gap: 12px;
    align-content: start;
  }
  .where {
    display: flex;
    align-items: center;
    gap: 10px;
    font: 800 var(--text-md) / 1 var(--font-display);
    color: var(--petal-text);
  }
  .where .petal {
    width: 40px;
    height: 40px;
  }
  .count {
    margin-left: auto;
    font: 650 var(--text-xs) / 1 var(--font-body);
    color: var(--ink-3);
  }
  h2 {
    font-size: clamp(1.8rem, 3.6vw, var(--text-4xl));
    font-weight: 800;
    letter-spacing: -0.02em;
    line-height: 1.05;
    text-wrap: balance;
    outline: none;
  }
  .text {
    font-size: var(--text-lg);
    color: var(--ink-2);
    text-wrap: pretty;
  }
  .task {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    margin-top: 6px;
    padding: 12px 14px;
    border-radius: 16px;
    background: var(--petal-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--petal-line);
    color: var(--ink);
    font-size: var(--text-sm);
    font-weight: 650;
    text-wrap: pretty;
  }
  .task :global(svg) {
    flex: none;
    color: var(--petal-text);
  }
  .task.done {
    background: var(--lime-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--lime-line);
  }
  .task.done :global(svg) {
    color: var(--lime-text);
  }
  .stage {
    padding: var(--sp-5);
    border-radius: var(--r-xl);
    background: var(--surface-1);
    box-shadow: 0 0 0 var(--bw) var(--line);
    min-width: 0;
  }

  .nav {
    position: sticky;
    bottom: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    padding: var(--sp-4) 0 var(--sp-5);
    background: var(--bg);
    --accent: var(--petal);
    --accent-deep: var(--petal-deep);
    --accent-ink: var(--petal-ink);
  }
  .end {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    justify-content: flex-end;
  }

  @media (max-width: 860px) {
    .frame {
      padding: var(--sp-3) var(--sp-4) 0;
    }
    .step {
      grid-template-columns: minmax(0, 1fr);
      gap: var(--sp-5);
      align-items: start;
    }
    .body {
      align-items: start;
      padding: var(--sp-4) 0;
    }
    .stage {
      padding: var(--sp-4);
    }
    .text {
      font-size: var(--text-md);
    }
  }
  @media (max-width: 560px) {
    /* Three buttons do not fit in one row: the main one goes on top, full width. */
    .nav.last {
      display: grid;
      grid-template-columns: auto auto;
      justify-content: space-between;
    }
    .nav.last .end {
      display: contents;
    }
    .nav.last :global(.btn.primary) {
      grid-column: 1 / -1;
      order: -1;
    }
  }
  @media (max-width: 520px) {
    .dots {
      gap: 4px;
    }
    .dot {
      width: 30px;
      height: 30px;
      border-radius: 10px;
    }
    .skip {
      padding: 8px 6px;
    }
  }
</style>
