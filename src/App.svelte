<script lang="ts">
  import { onMount, untrack } from 'svelte';
  import { fade } from 'svelte/transition';
  import Rail from '$lib/shell/Rail.svelte';
  import Topbar from '$lib/shell/Topbar.svelte';
  import World from '$lib/shell/World.svelte';
  import Toaster from '$lib/components/Toaster.svelte';
  import Logo from '$lib/brand/Logo.svelte';
  import { initSettings, settings } from '$lib/state/settings.svelte';
  import { initNav, nav, mounted } from '$lib/state/nav.svelte';
  import { initProgressPersistence, loadProgress } from '$lib/state/progress.svelte';
  import { loadDrafts } from '$lib/state/drafts';
  import { loadAttempts } from '$lib/state/attempts';
  import { emit } from '$lib/events';
  import { world } from '$lib/state/nav.svelte';
  import { loadCourse } from '$lib/content/loader.svelte';
  import { languageOrder } from '$lib/languages/registry';
  import { initEngine } from '$lib/gamification/engine.svelte';
  import { initBrain } from '$lib/companion/brain.svelte';
  import { unlockAudioOnGesture, sfx } from '$lib/ui/audio';
  import { on } from '$lib/events';
  import Companion from '$lib/companion/Companion.svelte';
  import Celebrations from '$lib/shell/Celebrations.svelte';
  import Deferred from '$lib/components/Deferred.svelte';
  import Backdrop from '$lib/ui/Backdrop.svelte';
  import { initLiveThemes } from '$lib/ui/live-themes.svelte';
  import { tour, openTour } from '$lib/tour/tour.svelte';

  initSettings();
  initLiveThemes();
  initNav();
  initProgressPersistence();

  let ready = $state(false);

  onMount(() => {
    const offEngine = initEngine();
    const offBrain = initBrain();
    unlockAudioOnGesture();
    const offSfx = [
      on('exercise:checked', (e) => sfx(e.passed ? 'success' : 'fail')),
      on('achievement:unlocked', () => sfx('achievement')),
    ];
    boot();
    return () => {
      offEngine();
      offBrain();
      offSfx.forEach((f) => f());
    };
  });

  // Tell the companion which section is on screen (it explains each one the first time).
  $effect(() => {
    if (!ready || !settings.profile.onboarded) return;
    const section = nav.global ?? world().section;
    const lang = nav.lang;
    // Untracked, so the state its listeners read (like the tips already seen) doesn't re-run it.
    untrack(() => emit('section:visited', { section, lang, first: false }));
  });

  // People who used Bitbloom before the tour existed get one invitation to see it.
  let invite = $state(false);
  // Stays mounted once loaded, so the dialog can animate out.
  let inviteLoaded = $state(false);
  $effect(() => {
    if (!ready || !settings.profile.onboarded || settings.profile.toured || tour.open) return;
    const t = setTimeout(() => (invite = inviteLoaded = true), 1500);
    return () => clearTimeout(t);
  });

  function answerInvite(see: boolean) {
    invite = false;
    if (see) openTour({ intro: true });
    else settings.profile.toured = true;
  }

  async function boot() {
    const started = performance.now();
    await Promise.all([loadProgress(), loadDrafts(), loadAttempts()]);
    for (const lang of languageOrder) loadCourse(lang).catch(() => {});
    // Keep the splash visible just long enough to avoid a flash on fast machines.
    const wait = Math.max(0, 450 - (performance.now() - started));
    setTimeout(() => {
      ready = true;
      emit('app:ready', { firstRun: !settings.profile.onboarded });
    }, wait);
  }
</script>

{#if !ready}
  <div class="splash" out:fade={{ duration: 220 }}>
    <Logo size={92} animated />
    <p class="splash-word">bitbloom</p>
  </div>
{:else if !settings.profile.onboarded}
  <Deferred load={() => import('$sections/onboarding/Onboarding.svelte')}>
    {#snippet children(Onboarding)}<Onboarding />{/snippet}
  </Deferred>
{:else}
  <Backdrop id={settings.backdrop} />
  <div class="app" data-lang={nav.lang} inert={tour.open} in:fade={{ duration: 260 }}>
    <Rail />
    <div class="column">
      <Topbar />
      <main class="main">
        {#each mounted.worlds as lang (lang)}
          <World {lang} />
        {/each}
        {#if nav.global === 'ajustes'}
          <Deferred load={() => import('$sections/settings/Settings.svelte')}>
            {#snippet children(Settings)}<Settings />{/snippet}
          </Deferred>
        {:else if nav.global === 'acerca'}
          <Deferred load={() => import('$sections/about/About.svelte')}>
            {#snippet children(About)}<About />{/snippet}
          </Deferred>
        {/if}
      </main>
    </div>
  </div>
  {#if tour.open}
    <Deferred load={() => import('$sections/tour/Tour.svelte')}>
      {#snippet children(Tour)}<Tour />{/snippet}
    </Deferred>
  {:else}
    <Companion />
  {/if}
  <Celebrations />
  {#if inviteLoaded}
    <Deferred load={() => import('$sections/tour/TourInvite.svelte')}>
      {#snippet children(TourInvite)}<TourInvite open={invite} onanswer={answerInvite} />{/snippet}
    </Deferred>
  {/if}
{/if}

<Toaster />

<style>
  .splash {
    position: fixed;
    inset: 0;
    z-index: 100;
    pointer-events: none;
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 18px;
    background: var(--bg);
  }

  .splash-word {
    font: 900 1.7rem / 1 var(--font-brand);
    letter-spacing: -0.035em;
    animation: word-in 500ms var(--ease-spring) 250ms both;
  }

  @keyframes word-in {
    from {
      opacity: 0;
      transform: translateY(8px) scale(0.92);
    }
  }

  .app {
    display: flex;
    height: 100dvh;
    overflow: hidden;
  }

  .column {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
  }

  .main {
    position: relative;
    flex: 1;
    min-height: 0;
    view-transition-name: main-view;
  }

  /*
   * The transition name makes this a layer of its own, below the top bar. A dialog or the
   * material drawer opened in here has to cover the bar too, or it hides their close button.
   */
  .main:has(:global(.drawer), :global([aria-modal='true'])) {
    z-index: var(--z-overlay);
  }

  @media (max-width: 760px) {
    .main {
      padding-bottom: 68px;
    }
  }
</style>
