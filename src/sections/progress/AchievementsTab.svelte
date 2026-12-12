<script lang="ts">
  import Icon from '$lib/components/Icon.svelte';
  import Pip from '$lib/companion/Pip.svelte';
  import { ACHIEVEMENTS, TIER_COLOR, type Tier } from '$lib/gamification/achievements';
  import { UNLOCKS, type Unlock } from '$lib/gamification/rewards';
  import { progress } from '$lib/state/progress.svelte';
  import { settings, type ThemeId } from '$lib/state/settings.svelte';
  import { companionStage } from '$lib/companion/brain.svelte';
  import type { AccessoryId, BodyId, LeafId } from '$lib/companion/looks';
  import { toast } from '$lib/ui/toast.svelte';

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
  ];

  function isActive(u: Unlock) {
    if (u.kind === 'theme') return settings.theme === u.id;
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
    else if (u.kind === 'body') settings.companion.body = u.id;
    else if (u.kind === 'leaf') settings.companion.leaf = u.id;
    else settings.companion.accessory = u.id;
  }

  const THEME_SWATCH: Record<string, string[]> = {
    neon: ['#0a0612', '#ff3df2', '#3df2ff'],
    bosque: ['#0e1a14', '#7ed957', '#e8c26b'],
  };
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
          <button class:on={filter === f} onclick={() => (filter = f as typeof filter)}>{f}</button>
        {/each}
      </div>
    </header>
    <div class="bar"><span style="width: {(unlockedCount / ACHIEVEMENTS.length) * 100}%"></span></div>
    <ul class="grid">
      {#each list as { a, at } (a.id)}
        {@const hidden = a.secret && !at}
        <li class="ach" class:got={!!at} style="--tier: {TIER_COLOR[a.tier]}">
          <span class="medal"><Icon name={hidden ? 'question' : a.icon} size={24} /></span>
          <span class="txt">
            <strong>{hidden ? 'Logro secreto' : a.title}</strong>
            <span class="muted">{hidden ? 'Sigue explorando para descubrirlo.' : a.description}</span>
            {#if at}<span class="date">{fmt(at)}</span>{:else}<span class="tier">{a.tier}</span>{/if}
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
                  {#each THEME_SWATCH[u.id] ?? ['#111', '#888', '#eee'] as c (c)}<span style="background: {c}"
                    ></span>{/each}
                </span>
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
    border: var(--bw) solid var(--line);
    border-radius: var(--r-xl);
    padding: var(--sp-5);
    box-shadow: 0 4px 0 var(--shadow-hard);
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
    padding: 6px 12px;
    border-radius: var(--r-pill);
    font-size: var(--text-xs);
    font-weight: 700;
    text-transform: capitalize;
    color: var(--ink-2);
    border: 1.5px solid var(--line);
  }
  .filters button.on {
    background: var(--accent);
    color: var(--accent-ink, #0b1015);
    border-color: var(--outline);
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
    background: linear-gradient(90deg, var(--tangerine), var(--sun));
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
    border-radius: var(--r-md);
    border: var(--bw) dashed var(--line);
    opacity: 0.75;
  }
  .ach.got {
    border-style: solid;
    border-color: color-mix(in oklab, var(--tier) 60%, var(--line));
    background: color-mix(in oklab, var(--tier) 7%, transparent);
    opacity: 1;
  }
  .medal {
    flex: none;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--surface-3);
    color: var(--ink-3);
    border: 2.5px solid var(--line-strong);
  }
  .got .medal {
    background: var(--tier);
    color: #0b1015;
    border-color: var(--outline);
    box-shadow: inset 0 -5px 0 rgb(0 0 0 / 0.15);
  }
  .txt {
    display: grid;
    gap: 2px;
    min-width: 0;
  }
  .txt strong {
    font-family: var(--font-display);
  }
  .txt .muted {
    font-size: var(--text-xs);
  }
  .date,
  .tier {
    font: 600 var(--text-2xs) / 1.4 var(--font-mono);
    color: var(--ink-3);
    text-transform: uppercase;
  }
  .got .date {
    color: var(--tier);
  }
  .group {
    font: 700 var(--text-2xs) / 1 var(--font-mono);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--ink-3);
    margin: var(--sp-4) 0 10px;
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
    border-radius: var(--r-md);
    border: var(--bw) solid var(--line);
    background: var(--surface-2);
    text-align: center;
    transition:
      transform var(--dur-1) var(--ease-out),
      border-color var(--dur-1);
  }
  .unlock:hover {
    transform: translateY(-2px);
    border-color: var(--line-strong);
  }
  .unlock.active {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-soft);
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
    border: 2px solid var(--line-strong);
    color: var(--ink-2);
  }
  .swatch {
    display: flex;
    width: 64px;
    height: 44px;
    border-radius: 10px;
    overflow: hidden;
    border: 2px solid var(--outline);
  }
  .swatch span {
    flex: 1;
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
    color: var(--accent);
    font-weight: 700;
  }
</style>
