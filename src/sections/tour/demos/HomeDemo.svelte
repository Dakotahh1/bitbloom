<script lang="ts">
  // Inicio: the next step card and the daily goal that fills as you solve things.
  import Bloom from '$lib/components/Bloom.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Ticket from '$lib/components/Ticket.svelte';

  interface Props {
    name: string;
    ondone: () => void;
  }
  let { name, ondone }: Props = $props();

  const GOAL = 40;
  const NEXT = [
    'Hola, Bitbloom',
    'Cohete de texto',
    'Ruta con comillas',
    'Superficie de un terreno',
    'Todo listo',
  ];
  let xp = $state(0);
  const solved = $derived(xp / 10);

  function solve() {
    if (xp >= GOAL) return;
    if (xp === 0) ondone();
    xp += 10;
  }
</script>

<div class="demo">
  <div class="hello">
    <p class="day">Hoy</p>
    <p class="hi">Hola{name ? `, ${name}` : ''}.</p>
    <Ticket
      icon={xp >= GOAL ? 'trophy' : 'code'}
      kind={xp >= GOAL ? 'Meta cumplida' : 'Siguiente paso'}
      title={NEXT[solved]}
      color="c-tangerine"
      onColor
      onclick={solve}
    >
      <span>{xp >= GOAL ? 'Puedes seguir sumando extra' : 'Primeros pasos, 10 XP'}</span>
    </Ticket>
  </div>

  <div class="goal">
    <Bloom value={xp} max={GOAL} size={88} label="Meta de hoy">
      {#if xp >= GOAL}<Icon name="check" size={16} />{/if}
    </Bloom>
    <p role="status">
      {#if xp === 0}
        Tu meta de hoy es de {GOAL} XP. Cada ejercicio resuelto llena un pétalo.
      {:else if xp < GOAL}
        <strong>+10 XP.</strong> Te faltan {GOAL - xp} para la meta. La tarjeta ya muestra lo siguiente.
      {:else}
        <strong>Meta cumplida.</strong> Mañana la flor empieza de nuevo y tu racha sube un día.
      {/if}
    </p>
  </div>
</div>

<style>
  .demo {
    display: grid;
    gap: 14px;
  }
  .hello {
    display: grid;
    gap: 2px;
    padding: 16px 16px 18px;
    border-radius: 20px;
    background: var(--sky);
    color: var(--sky-ink);
  }
  .day {
    font-weight: 650;
    font-size: var(--text-sm);
    opacity: 0.8;
  }
  .hi {
    font: 800 var(--text-2xl) / 1.1 var(--font-display);
    margin-bottom: 10px;
  }
  .goal {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 12px 14px;
    border-radius: 18px;
    background: var(--lime-soft);
    box-shadow: inset 0 0 0 var(--bw) var(--lime-line);
  }
  .goal p {
    font-size: var(--text-sm);
    color: var(--ink-2);
    text-wrap: pretty;
  }
  .goal strong {
    color: var(--lime-text);
  }
  .goal :global(.bloom .inner) {
    color: var(--ink);
  }
</style>
