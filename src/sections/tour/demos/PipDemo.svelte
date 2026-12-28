<script lang="ts">
  // Pip: tap it, ask for something, and see how it grows with you.
  import Icon from '$lib/components/Icon.svelte';
  import Pip from '$lib/companion/Pip.svelte';
  import type { AccessoryId, BodyId, LeafId, Mood } from '$lib/companion/looks';
  import { levelInfo, STAGES, stageForLevel } from '$lib/gamification/levels';
  import { progress } from '$lib/state/progress.svelte';
  import { settings } from '$lib/state/settings.svelte';
  import type { IconName } from '$lib/icons';

  interface Props {
    ondone: () => void;
  }
  let { ondone }: Props = $props();

  const ASK: { id: string; label: string; icon: IconName; reply: string; mood: Mood }[] = [
    {
      id: 'enunciado',
      label: 'No entiendo lo que me piden',
      icon: 'magnifying-glass',
      reply: 'Hagamos un caso a mano. Si sabes qué debería salir, ya entendiste el enunciado.',
      mood: 'thinking',
    },
    {
      id: 'duda',
      label: 'Tengo una duda de la materia',
      icon: 'chat-circle-dots',
      reply: 'Escríbela con tus palabras. Te respondo corto y te muestro la lección donde está.',
      mood: 'happy',
    },
    {
      id: 'crecer',
      label: '¿Cómo creces?',
      icon: 'plant',
      reply: 'Cada vez que subes de nivel crezco un poco. Mira por dónde voy.',
      mood: 'celebrate',
    },
  ];

  let menu = $state(false);
  let asked = $state<(typeof ASK)[number] | null>(null);
  let opened = false;

  function toggle() {
    menu = !menu;
    if (!opened) {
      opened = true;
      ondone();
    }
  }

  function ask(a: (typeof ASK)[number]) {
    asked = a;
    menu = false;
  }

  const name = $derived(settings.companion.name || 'Pip');
  const stage = $derived(stageForLevel(levelInfo(progress.xp).level).index);
</script>

<div class="demo">
  <div class="stage">
    <div class="pip-wrap">
      <button
        class="pip-btn"
        aria-label="Hablar con {name}"
        aria-expanded={menu}
        aria-haspopup="menu"
        onclick={toggle}
      >
        <Pip
          size={112}
          mood={asked?.mood ?? 'wave'}
          {stage}
          body={settings.companion.body as BodyId}
          leaf={settings.companion.leaf as LeafId}
          accessory={settings.companion.accessory as AccessoryId}
          track={false}
        />
      </button>
      {#if menu}
        <div class="menu" role="menu" aria-label="Pedirle algo a {name}">
          {#each ASK as a (a.id)}
            <button role="menuitem" onclick={() => ask(a)}>
              <Icon name={a.icon} size={16} />
              {a.label}
            </button>
          {/each}
        </div>
      {/if}
    </div>
    <div class="bubble" role="status">
      {#if asked}
        <p>{asked.reply}</p>
      {:else}
        <p>Tócame cuando te atasques o tengas una duda. Si no me necesitas, no interrumpo.</p>
      {/if}
    </div>
  </div>

  {#if asked?.id === 'crecer'}
    <ol class="growth" aria-label="Etapas de {name}">
      {#each STAGES as s (s.index)}
        <li class:now={s.index === stage}>
          <Pip size={40} stage={s.index} track={false} mood="idle" />
          <span>{s.name}</span>
        </li>
      {/each}
    </ol>
  {/if}

  <p class="bulb">
    <span class="ico"><Icon name="lightbulb" size={16} /></span>
    Cuando algo falla, {name} enciende una ampolleta y espera a que le preguntes.
  </p>
</div>

<style>
  .demo {
    display: grid;
    gap: 12px;
  }
  .stage {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .pip-wrap {
    position: relative;
    flex: none;
  }
  .pip-btn {
    display: grid;
    place-items: center;
    padding: 6px;
    border-radius: 50%;
    background: var(--surface-2);
    transition: transform var(--dur-2) var(--ease-spring);
  }
  .pip-btn:hover {
    transform: scale(1.04);
  }
  .menu {
    position: absolute;
    left: calc(100% - 16px);
    top: 8px;
    z-index: 2;
    display: grid;
    gap: 2px;
    width: max-content;
    padding: 6px;
    border-radius: 16px;
    background: var(--surface-1);
    box-shadow:
      0 0 0 var(--bw) var(--line),
      var(--shadow-float, 0 12px 28px rgb(0 0 0 / 0.18));
  }
  .menu button {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    border-radius: 10px;
    text-align: left;
    font-size: var(--text-sm);
    font-weight: 650;
  }
  .menu button:hover,
  .menu button:focus-visible {
    background: var(--surface-3);
  }
  .bubble {
    flex: 1;
    padding: 12px 14px;
    border-radius: 18px 18px 18px 6px;
    background: var(--surface-2);
    box-shadow: inset 0 0 0 var(--bw) var(--line);
    font-size: var(--text-sm);
    line-height: 1.5;
    text-wrap: pretty;
  }
  .growth {
    list-style: none;
    margin: 0;
    padding: 10px;
    display: flex;
    justify-content: space-between;
    gap: 4px;
    border-radius: 16px;
    background: var(--lime-soft);
  }
  .growth li {
    display: grid;
    justify-items: center;
    gap: 2px;
    font: 750 var(--text-2xs) / 1.1 var(--font-display);
    color: var(--ink-3);
  }
  .growth li.now {
    color: var(--lime-text);
  }
  .bulb {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: var(--text-sm);
    color: var(--ink-2);
  }
  .ico {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    flex: none;
    border-radius: 50%;
    background: var(--sun);
    color: var(--sun-ink);
    box-shadow: inset 0 -2px 0 var(--sun-deep);
  }
  @media (max-width: 560px) {
    .stage {
      flex-direction: column;
      align-items: stretch;
    }
    .pip-wrap {
      align-self: center;
    }
    .menu {
      left: 50%;
      top: calc(100% - 8px);
      transform: translateX(-50%);
    }
  }
</style>
