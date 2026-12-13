<script lang="ts">
  import Icon from '$lib/components/Icon.svelte';
  import Pip from '$lib/companion/Pip.svelte';
  import { ACHIEVEMENTS, TIER_PETAL, type Tier } from '$lib/gamification/achievements';
  import { UNLOCKS, type Unlock } from '$lib/gamification/rewards';
  import { progress } from '$lib/state/progress.svelte';
  import { settings, type ThemeId } from '$lib/state/settings.svelte';
  import { companionStage } from '$lib/companion/brain.svelte';
  import type { AccessoryId, BodyId, LeafId } from '$lib/companion/looks';
  import { toast } from '$lib/ui/toast.svelte';
  import Backdrop from '$lib/ui/Backdrop.svelte';
  import type { BackdropId } from '$lib/ui/backdrops';
  import { THEMES } from '$lib/ui/themes';

  const unlockedCount = $derived(ACHIEVEMENTS.filter((a) => progress.achievements[a.id]).length);
  const stage = $derived((void progress.xp, companionStage()));
  let filter = $state<'todos' | Tier>('todos');

  const list = $derived(
    ACHIEVEMENTS.filter((a) => filter === 'todos' || a.tier === filter).map((a) => ({
      a,
      at: progress.achievements[a.id],
    })),
  );

  const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString('es-CL', { day: 'numeric', month: 'short', year: 'numeric' });

  const GROUPS: { kind: Unlock['kind']; title: string }[] = [
    { kind: 'body', title: 'Colores de Pip' },
    { kind: 'leaf', title: 'Lo que crece en su cabeza' },
    { kind: 'accessory', title: 'Accesorios' },
    { kind: 'theme', title: 'Temas de la app' },
    { kind: 'backdrop', title: 'Fondos' },
  ];

  function isActive(u: Unlock) {
    if (u.kind === 'theme') return settings.theme === u.id;
    if (u.kind === 'backdrop') return settings.backdrop === u.id;
    if (u.kind === 'body') return settings.companion.body === u.id;
    if (u.kind === 'leaf') return settings.companion.leaf === u.id;
    return settings.companion.accessory === u.id;
  }

  function apply(u: Unlock) {
    if (!u.test(progress)) {
      toast({ title: 'Todavía bloqueado', message: u.how, tone: 'info', icon: 'lock-simple' });
      return;
    }
    if (u.kind === 'theme') settings.theme = u.id as ThemeId;
    else if (u.kind === 'backdrop') settings.backdrop = u.id as BackdropId;
    else if (u.kind === 'body') settings.companion.body = u.id;
    else if (u.kind === 'leaf') settings.companion.leaf = u.id;
    else settings.companion.accessory = u.id;
  }

  const swatch = (id: string) => THEMES.find((t) => t.id === id)?.colors ?? [];
</script>

<div class="ach-tab">
  <section class="card">
    <header>
      <div>
        <h2>Logros</h2>
        <p class="muted small">{unlockedCount} de {ACHIEVEMENTS.length} desbloqueados</p>
      </div>
      <div class="filters" role="group" aria-label="Filtrar por nivel">
        {#each ['todos', 'bronce', 'plata', 'oro'] as f (f)}
          <button class:on={filter === f} onclick={() => (filter = f as typeof filter)}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        {/each}
      </div>
    </header>
    <div class="bar"><span style="width: {(unlockedCount / ACHIEVEMENTS.length) * 100}%"></span></div>
    <ul class="grid">
      {#each list as { a, at } (a.id)}
        {@const hidden = a.secret && !at}
        <li class="ach c-{TIER_PETAL[a.tier]}" class:got={!!at}>
          <span class="medal"><Icon name={hidden ? 'question' : a.icon} size={24} /></span>
          <span class="txt">
            <strong>{hidden ? 'Logro secreto' : a.title}</strong>
            <span class="muted">{hidden ? 'Sigue explorando para descubrirlo.' : a.description}</span>
            {#if at}<span class="date">{fmt(at)}</span>{:else}<span class="tier">Logro de {a.tier}</span>{/if}
          </span>
        </li>
      {/each}
    </ul>
  </section>

  <section class="card">
    <header>
      <div>
        <h2>Desbloqueables</h2>
        <p class="muted small">Se ganan subiendo de nivel y con logros. Toca uno desbloqueado para usarlo.</p>
      </div>
    </header>
    {#each GROUPS as g (g.kind)}
      <p class="group">{g.title}</p>
      <div class="unlocks">
        {#each UNLOCKS.filter((u) => u.kind === g.kind) as u (u.id)}
          {@const open = u.test(progress)}
          <button
            class="unlock"
            class:locked={!open}
            class:active={isActive(u)}
            onclick={() => apply(u)}
            title={open ? u.name : u.how}
          >
            <span class="preview">
              {#if u.kind === 'theme'}
                <span class="swatch">
                  {#each swatch(u.id) as c (c)}<span style="background: {c}"></span>{/each}
                </span>
              {:else if u.kind === 'backdrop'}
                <span class="swatch bd"><Backdrop id={u.id as BackdropId} preview /></span>
              {:else}
                <Pip
                  size={52}
                  track={false}
                  {stage}
                  body={(u.kind === 'body' ? u.id : settings.companion.body) as BodyId}
                  leaf={(u.kind === 'leaf'
                    ? u.id
                    : u.kind === 'accessory'
                      ? 'hoja'
                      : settings.companion.leaf) as LeafId}
                  accessory={(u.kind === 'accessory' ? u.id : 'ninguno') as AccessoryId}
                />
              {/if}
              {#if !open}<span class="lock"><Icon name="lock-simple" size={16} /></span>{/if}
            </span>
            <span class="un">{u.name}</span>
            <span class="how">{open ? (isActive(u) ? 'En uso' : 'Usar') : u.how}</span>
          </button>
        {/each}
      </div>
    {/each}
  </section>
</div>

<style>
  .ach-tab {
    display: grid;
    gap: var(--sp-5);
  }
  .card {
    background: var(--surface-1);
    border-radius: var(--r-lg);
    padding: var(--sp-5);
    box-shadow: 0 0 0 var(--bw) var(--line);
  }
  .card header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 10px;
    flex-wrap: wrap;
    margin-bottom: var(--sp-4);
  }
  h2 {
    font-size: var(--text-lg);
  }
  .small {
    font-size: var(--text-xs);
  }
  .filters {
    display: flex;
    gap: 4px;
  }
  .filters button {
    padding: 7px 13px;
    border-radius: var(--r-pill);
    font: 750 var(--text-xs) / 1 var(--font-display);
    color: var(--ink-2);
    background: var(--surface-2);
  }
  .filters button.on {
    background: var(--pink);
    color: var(--pink-ink);
    box-shadow: inset 0 -2px 0 var(--pink-deep);
  }
  .bar {
    height: 8px;
    border-radius: 8px;
    background: var(--surface-3);
    overflow: hidden;
    margin-bottom: var(--sp-5);
  }
  .bar span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--pink);
  }
  .grid {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 10px;
  }
  .ach {
    display: flex;
    gap: 12px;
    padding: 12px;
    border-radius: 16px;
    background: var(--surface-2);
  }
  .ach.got {
    background: var(--petal-soft);
  }
  .medal {
    position: relative;
    flex: none;
    width: 50px;
    height: 50px;
    display: grid;
    place-items: center;
    color: var(--ink-3);
    isolation: isolate;
  }
  .medal::before {
    content: '';
    position: absolute;
    inset: 13%;
    z-index: -1;
    border-radius: 30%;
    background: var(--surface-3);
    transform: rotate(45deg);
  }
  .got .medal {
    color: var(--petal-ink);
  }
  .got .medal::before {
    background: var(--petal);
    box-shadow: 0 var(--base-sm) 0 var(--petal-deep);
  }
  .txt {
    display: grid;
    gap: 2px;
    min-width: 0;
  }
  .txt strong {
    font-family: var(--font-display);
    font-weight: 800;
  }
  .txt .muted {
    font-size: var(--text-xs);
  }
  .date,
  .tier {
    font: 650 var(--text-2xs) / 1.4 var(--font-body);
    color: var(--ink-3);
  }
  .got .date {
    color: var(--petal-text);
  }
  .group {
    font: 800 var(--text-md) / 1 var(--font-display);
    color: var(--ink-2);
    margin: var(--sp-5) 0 12px;
  }
  .unlocks {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
    gap: 10px;
  }
  .unlock {
    display: grid;
    justify-items: center;
    gap: 4px;
    padding: 12px 8px 10px;
    border-radius: 16px;
    background: var(--surface-2);
    text-align: center;
    box-shadow: 0 var(--base-sm) 0 var(--line);
    transition:
      transform var(--dur-1) var(--ease-out),
      box-shadow var(--dur-1);
  }
  .unlock:hover {
    transform: translateY(-2px);
    box-shadow: 0 calc(var(--base-sm) + 2px) 0 var(--line-strong);
  }
  .unlock.active {
    background: var(--pink-soft);
    box-shadow:
      inset 0 0 0 2px var(--pink),
      0 var(--base-sm) 0 var(--pink-deep);
  }
  .preview {
    position: relative;
    height: 64px;
    display: grid;
    place-items: center;
  }
  .locked .preview > :global(svg) {
    filter: grayscale(1) brightness(0.45);
  }
  .lock {
    position: absolute;
    right: -10px;
    bottom: 0;
    width: 26px;
    height: 26px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--surface-1);
    box-shadow: 0 0 0 2px var(--line-strong);
    color: var(--ink-2);
  }
  .swatch {
    display: flex;
    width: 64px;
    height: 44px;
    border-radius: 12px;
    overflow: hidden;
    border: 2px solid color-mix(in oklab, var(--ink) 25%, transparent);
  }
  .swatch span {
    flex: 1;
  }
  .swatch.bd {
    position: relative;
    width: 96px;
    height: 52px;
    background: var(--bg);
  }
  .locked .swatch {
    filter: grayscale(1) brightness(0.5);
  }
  .un {
    font: 700 var(--text-sm) / 1.2 var(--font-display);
  }
  .how {
    font-size: var(--text-2xs);
    color: var(--ink-3);
    line-height: 1.3;
  }
  .active .how {
    color: var(--pink-text);
    font-weight: 750;
  }
</style>
