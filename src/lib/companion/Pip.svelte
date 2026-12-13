<script lang="ts">
  // Pip, the seed that grows with you. Pure SVG + CSS animations, no images.
  import { onMount } from 'svelte';
  import { BODIES, INK, type AccessoryId, type BodyId, type LeafId, type Mood } from './looks';

  interface Props {
    size?: number;
    mood?: Mood;
    talking?: boolean;
    stage?: number;
    body?: BodyId;
    leaf?: LeafId;
    accessory?: AccessoryId;
    track?: boolean;
    title?: string;
    /** Feet step and arms swing (the dock moves Pip; this only animates the body). */
    walking?: boolean;
    /** Held by the pointer: feet dangle and arms go up. */
    dangling?: boolean;
    /** Something else is moving Pip, so mood jumps are skipped. */
    busy?: boolean;
    /** A small idle gesture: look, stretch, twirl, hop or wiggle. */
    fidget?: string;
    /** Where the pupils point on purpose; null follows the pointer. */
    lookAt?: { x: number; y: number } | null;
  }

  let {
    size = 96,
    mood = 'idle',
    talking = false,
    stage = 0,
    body = 'lima',
    leaf = 'hoja',
    accessory = 'ninguno',
    track = true,
    title = 'Pip',
    walking = false,
    dangling = false,
    busy = false,
    fidget = '',
    lookAt = null,
  }: Props = $props();

  const c = $derived(BODIES[body] ?? BODIES.lima);
  const uid = `pip${Math.random().toString(36).slice(2, 8)}`;
  let svg: SVGSVGElement;
  let look = $state({ x: 0, y: 0 });
  let mouthOpen = $state(false);

  // Stem height grows with each stage; the top decoration depends on stage and leaf type.
  const stem = $derived([14, 22, 28, 30, 30][Math.max(0, Math.min(4, stage))]);
  const top = $derived(64 - stem);
  const showArms = $derived(stage >= 2);
  const decoration = $derived(
    leaf === 'flor' || stage >= 4 ? 'flor' : leaf !== 'hoja' ? leaf : stage === 3 ? 'capullo' : 'hoja',
  );
  const leafScale = $derived(0.65 + Math.min(stage, 3) * 0.13);

  onMount(() => {
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (!track || document.documentElement.dataset.motion === 'reduced') return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = svg?.getBoundingClientRect();
        if (!r || r.width === 0) return;
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height * 0.6;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 260);
        look = { x: (dx / d) * 5 * k, y: (dy / d) * 4 * k };
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  });

  $effect(() => {
    if (!talking) {
      mouthOpen = false;
      return;
    }
    const t = setInterval(() => (mouthOpen = !mouthOpen), 110);
    return () => clearInterval(t);
  });

  const eyesClosed = $derived(mood === 'sleep');
  const happyEyes = $derived(mood === 'happy' || mood === 'celebrate');
  const pupil = $derived(
    lookAt ?? (mood === 'thinking' ? { x: 3, y: -5 } : mood === 'sad' ? { x: 0, y: 3 } : look),
  );
</script>

<svg
  bind:this={svg}
  class="pip mood-{mood} {fidget ? `fidget-${fidget}` : ''}"
  class:talking
  class:walking
  class:dangling
  class:busy
  width={size}
  height={size * 1.1}
  viewBox="0 0 200 220"
  role="img"
  aria-label={title}
>
  <defs>
    <radialGradient id="{uid}-body" cx="0.38" cy="0.32" r="0.8">
      <stop offset="0" stop-color={c.light} />
      <stop offset="0.55" stop-color={c.base} />
      <stop offset="1" stop-color={c.deep} />
    </radialGradient>
  </defs>

  <ellipse class="shadow" cx="100" cy="210" rx="52" ry="7" fill={INK} opacity="0.25" />

  <g class="bob">
    <g class="squash">
      <!-- feet -->
      <ellipse class="foot l" cx="80" cy="201" rx="15" ry="9" fill={c.deep} stroke={INK} stroke-width="5" />
      <ellipse class="foot r" cx="120" cy="201" rx="15" ry="9" fill={c.deep} stroke={INK} stroke-width="5" />

      <!-- arms -->
      {#if showArms}
        <g class="arm left">
          <path
            d="M40 138 C 22 132, 14 146, 22 156 C 30 162, 40 156, 44 150"
            fill={c.base}
            stroke={INK}
            stroke-width="5"
            stroke-linejoin="round"
          />
        </g>
        <g class="arm right">
          <path
            d="M160 138 C 178 132, 186 146, 178 156 C 170 162, 160 156, 156 150"
            fill={c.base}
            stroke={INK}
            stroke-width="5"
            stroke-linejoin="round"
          />
        </g>
      {/if}

      <!-- sprout / top -->
      <g class="sprout" style="transform-origin: 100px 64px">
        {#if accessory !== 'gorro' && accessory !== 'birrete' && accessory !== 'corona'}
          <path
            d="M100 66 C 98 {64 - stem * 0.5}, 103 {top + 6}, 100 {top}"
            fill="none"
            stroke={INK}
            stroke-width="5"
            stroke-linecap="round"
          />
          {#if decoration === 'hoja'}
            <g transform="translate(100 {top + 6}) scale({leafScale})">
              <path
                d="M0 0 C -10 -22, -38 -24, -44 -10 C -34 4, -12 6, 0 0 Z"
                fill="#7ed957"
                stroke={INK}
                stroke-width="5"
                stroke-linejoin="round"
              />
              <path
                d="M0 0 C 10 -26, 40 -30, 46 -14 C 36 2, 12 6, 0 0 Z"
                fill="#9be86e"
                stroke={INK}
                stroke-width="5"
                stroke-linejoin="round"
              />
              {#if stage >= 2}
                <path
                  d="M0 -2 C -6 -20, 2 -40, 12 -44 C 18 -30, 12 -10, 0 -2 Z"
                  fill="#b6f58a"
                  stroke={INK}
                  stroke-width="5"
                  stroke-linejoin="round"
                />
              {/if}
            </g>
          {:else if decoration === 'trebol'}
            <g transform="translate(100 {top}) scale({leafScale})">
              {#each [-90, 30, 150] as a (a)}
                <g transform="rotate({a})">
                  <path
                    d="M0 0 C 8 -6, 28 -6, 26 10 C 24 22, 8 18, 0 0 Z"
                    transform="rotate(-38)"
                    fill="#7ed957"
                    stroke={INK}
                    stroke-width="5"
                    stroke-linejoin="round"
                  />
                </g>
              {/each}
              <circle r="5" fill="#5cb83b" stroke={INK} stroke-width="3" />
            </g>
          {:else if decoration === 'antena'}
            <circle cx="100" cy={top - 6} r="11" fill="#ff5c8a" stroke={INK} stroke-width="5" />
            <circle cx="96" cy={top - 10} r="3.5" fill="#fff" opacity="0.8" />
          {:else if decoration === 'capullo'}
            <g transform="translate(100 {top + 6}) scale({leafScale})">
              <path
                d="M0 0 C -10 -14, -34 -16, -40 -6 C -30 6, -10 6, 0 0 Z"
                fill="#7ed957"
                stroke={INK}
                stroke-width="5"
                stroke-linejoin="round"
              />
              <path
                d="M0 0 C 10 -14, 34 -16, 40 -6 C 30 6, 10 6, 0 0 Z"
                fill="#9be86e"
                stroke={INK}
                stroke-width="5"
                stroke-linejoin="round"
              />
            </g>
            <path
              d="M100 {top + 4} C 84 {top - 6}, 88 {top - 32}, 100 {top - 40} C 112 {top - 32}, 116 {top -
                6}, 100 {top + 4} Z"
              fill="#ff7a9c"
              stroke={INK}
              stroke-width="5"
              stroke-linejoin="round"
            />
            <path
              d="M100 {top + 2} C 96 {top - 10}, 97 {top - 26}, 100 {top - 34}"
              fill="none"
              stroke={INK}
              stroke-width="3"
              opacity="0.5"
            />
          {:else}
            <g class="flower" transform="translate(100 {top - 14})">
              {#each [['#c6f24e', 0], ['#3cc8f5', 72], ['#ffc53d', 144], ['#ff8a3d', 216], ['#ff5c8a', 288]] as [col, a] (a)}
                <g transform="rotate({a}) translate(0 -17)">
                  <rect
                    x="-11"
                    y="-11"
                    width="22"
                    height="22"
                    rx="7"
                    transform="rotate(45)"
                    fill={String(col)}
                    stroke={INK}
                    stroke-width="4.5"
                  />
                </g>
              {/each}
              <circle r="10" fill="#eef4f7" stroke={INK} stroke-width="4.5" />
            </g>
          {/if}
        {/if}
      </g>

      <!-- body -->
      <path
        class="body"
        d="M100 62 C 146 62, 168 102, 168 140 C 168 180, 138 202, 100 202 C 62 202, 32 180, 32 140 C 32 102, 54 62, 100 62 Z"
        fill="url(#{uid}-body)"
        stroke={INK}
        stroke-width="6"
      />
      <ellipse cx="100" cy="168" rx="40" ry="24" fill={c.light} opacity="0.55" />
      <ellipse cx="68" cy="98" rx="9" ry="15" transform="rotate(-28 68 98)" fill="#fff" opacity="0.75" />
      <ellipse cx="80" cy="84" rx="3.5" ry="5" transform="rotate(-28 80 84)" fill="#fff" opacity="0.7" />

      <!-- scarf goes over the body -->
      {#if accessory === 'bufanda'}
        <path
          d="M44 166 C 70 182, 130 182, 156 166 L 158 180 C 130 196, 70 196, 42 180 Z"
          fill="#ff5c8a"
          stroke={INK}
          stroke-width="5"
          stroke-linejoin="round"
        />
        <path
          d="M126 184 L 132 212 L 146 208 L 140 180 Z"
          fill="#ff5c8a"
          stroke={INK}
          stroke-width="5"
          stroke-linejoin="round"
        />
        <path
          d="M60 176 L 64 186 M80 180 L 82 190 M100 181 L 100 191 M120 180 L 118 190"
          stroke="#fff"
          stroke-width="3"
          opacity="0.6"
        />
      {/if}

      <!-- cheeks -->
      <ellipse cx="60" cy="152" rx="10" ry="6" fill="#ff5c8a" opacity="0.45" />
      <ellipse cx="140" cy="152" rx="10" ry="6" fill="#ff5c8a" opacity="0.45" />

      <!-- eyes -->
      <g class="eyes">
        {#if eyesClosed}
          <path
            d="M64 130 Q 78 138 92 130"
            fill="none"
            stroke={INK}
            stroke-width="5"
            stroke-linecap="round"
          />
          <path
            d="M108 130 Q 122 138 136 130"
            fill="none"
            stroke={INK}
            stroke-width="5"
            stroke-linecap="round"
          />
        {:else if happyEyes}
          <path
            d="M64 134 Q 78 116 92 134"
            fill="none"
            stroke={INK}
            stroke-width="6"
            stroke-linecap="round"
          />
          <path
            d="M108 134 Q 122 116 136 134"
            fill="none"
            stroke={INK}
            stroke-width="6"
            stroke-linecap="round"
          />
        {:else}
          <g class="eye" style="transform-origin: 78px 128px">
            <ellipse
              cx="78"
              cy="128"
              rx="15"
              ry={mood === 'surprised' ? 20 : 18}
              fill="#fff"
              stroke={INK}
              stroke-width="4.5"
            />
            <g class="pupil" style="transform: translate({pupil.x}px, {pupil.y}px)">
              <circle cx="79" cy="130" r={mood === 'surprised' ? 6 : 8.5} fill={INK} />
              <circle cx="82" cy="126" r="3" fill="#fff" />
            </g>
          </g>
          <g class="eye" style="transform-origin: 122px 128px">
            <ellipse
              cx="122"
              cy="128"
              rx="15"
              ry={mood === 'surprised' ? 20 : 18}
              fill="#fff"
              stroke={INK}
              stroke-width="4.5"
            />
            <g class="pupil" style="transform: translate({pupil.x}px, {pupil.y}px)">
              <circle cx="121" cy="130" r={mood === 'surprised' ? 6 : 8.5} fill={INK} />
              <circle cx="124" cy="126" r="3" fill="#fff" />
            </g>
          </g>
          {#if mood === 'sad'}
            <path d="M62 108 L 90 114" stroke={INK} stroke-width="5" stroke-linecap="round" />
            <path d="M138 108 L 110 114" stroke={INK} stroke-width="5" stroke-linecap="round" />
          {/if}
        {/if}
      </g>

      <!-- mouth -->
      {#if talking && mouthOpen}
        <ellipse cx="100" cy="161" rx="8" ry="7" fill={INK} />
        <ellipse cx="100" cy="164" rx="5" ry="3" fill="#ff7a9c" />
      {:else if mood === 'surprised'}
        <circle cx="100" cy="162" r="6" fill={INK} />
      {:else if mood === 'sad'}
        <path
          d="M90 166 Q 100 158 110 166"
          fill="none"
          stroke={INK}
          stroke-width="5"
          stroke-linecap="round"
        />
      {:else if mood === 'happy' || mood === 'celebrate'}
        <path
          d="M86 156 Q 100 174 114 156 Z"
          fill={INK}
          stroke={INK}
          stroke-width="4"
          stroke-linejoin="round"
        />
        <path d="M93 164 Q 100 170 107 164" fill="#ff7a9c" />
      {:else if mood === 'thinking'}
        <path d="M92 162 L 108 160" fill="none" stroke={INK} stroke-width="5" stroke-linecap="round" />
      {:else}
        <path
          d="M90 157 Q 100 167 110 157"
          fill="none"
          stroke={INK}
          stroke-width="5"
          stroke-linecap="round"
        />
      {/if}

      <!-- accessories on the head -->
      {#if accessory === 'lentes'}
        <g fill="rgba(255,255,255,0.12)" stroke={INK} stroke-width="4.5">
          <circle cx="78" cy="128" r="21" />
          <circle cx="122" cy="128" r="21" />
        </g>
        <path d="M99 126 Q 100 122 101 126" stroke={INK} stroke-width="4.5" fill="none" />
        <path
          d="M57 124 L 38 116 M143 124 L 162 116"
          stroke={INK}
          stroke-width="4.5"
          stroke-linecap="round"
        />
      {:else if accessory === 'audifonos'}
        <path
          d="M40 132 C 36 64, 164 64, 160 132"
          fill="none"
          stroke={INK}
          stroke-width="9"
          stroke-linecap="round"
        />
        <path
          d="M40 132 C 36 64, 164 64, 160 132"
          fill="none"
          stroke="#3cc8f5"
          stroke-width="4"
          stroke-linecap="round"
        />
        <rect x="24" y="118" width="22" height="36" rx="9" fill="#3cc8f5" stroke={INK} stroke-width="5" />
        <rect x="154" y="118" width="22" height="36" rx="9" fill="#3cc8f5" stroke={INK} stroke-width="5" />
      {:else if accessory === 'gorro'}
        <path
          d="M46 102 C 52 50, 148 50, 154 102 Z"
          fill="#ff8a3d"
          stroke={INK}
          stroke-width="5"
          stroke-linejoin="round"
        />
        <path d="M58 72 L 142 72 M52 86 L 148 86" stroke="#ffc53d" stroke-width="5" />
        <rect x="40" y="96" width="120" height="16" rx="8" fill="#ffc53d" stroke={INK} stroke-width="5" />
        <circle cx="100" cy="46" r="11" fill="#fff" stroke={INK} stroke-width="5" />
      {:else if accessory === 'birrete'}
        <path
          d="M64 84 L 64 70 C 80 62, 120 62, 136 70 L 136 84 Z"
          fill="#1d2731"
          stroke={INK}
          stroke-width="5"
          stroke-linejoin="round"
        />
        <path
          d="M100 42 L 160 62 L 100 82 L 40 62 Z"
          fill="#26323d"
          stroke={INK}
          stroke-width="5"
          stroke-linejoin="round"
        />
        <path
          d="M100 62 L 148 70 L 150 96"
          fill="none"
          stroke="#ffc53d"
          stroke-width="4"
          stroke-linecap="round"
        />
        <circle cx="150" cy="100" r="5" fill="#ffc53d" stroke={INK} stroke-width="3" />
      {:else if accessory === 'corona'}
        <path
          d="M66 76 L 62 46 L 82 60 L 100 38 L 118 60 L 138 46 L 134 76 Z"
          fill="#ffc53d"
          stroke={INK}
          stroke-width="5"
          stroke-linejoin="round"
        />
        <circle cx="100" cy="62" r="5" fill="#ff5c8a" stroke={INK} stroke-width="3" />
      {/if}
    </g>
  </g>

  {#if mood === 'sleep'}
    <g class="zzz" fill={INK} font-family="var(--font-display)" font-weight="800">
      <text x="150" y="70" font-size="22">z</text>
      <text x="166" y="50" font-size="16">z</text>
    </g>
  {/if}
  {#if mood === 'celebrate'}
    <g class="sparks">
      <path
        d="M30 60 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 Z"
        fill="#ffc53d"
        stroke={INK}
        stroke-width="3"
      />
      <path
        d="M170 40 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 Z"
        fill="#3cc8f5"
        stroke={INK}
        stroke-width="3"
      />
      <path
        d="M176 110 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 Z"
        fill="#ff5c8a"
        stroke={INK}
        stroke-width="3"
      />
    </g>
  {/if}
</svg>

<style>
  .pip {
    overflow: visible;
    display: block;
  }
  .bob {
    animation: bob 3.2s var(--ease-in-out, ease-in-out) infinite;
  }
  .squash {
    transform-origin: 100px 205px;
    transform-box: view-box;
  }
  .sprout {
    animation: sway 4.5s ease-in-out infinite;
    transform-box: view-box;
  }
  .eye {
    animation: blink 5.5s infinite;
    transform-box: view-box;
  }
  .eye:nth-of-type(2) {
    animation-delay: 0.02s;
  }
  .pupil {
    transition: transform 0.25s var(--ease-out, ease-out);
  }
  .arm {
    transform-box: view-box;
  }
  .arm.left {
    transform-origin: 44px 146px;
  }
  .arm.right {
    transform-origin: 156px 146px;
  }
  .mood-celebrate .squash {
    animation: jump 0.7s var(--ease-spring, ease) 3;
  }
  .mood-celebrate .arm.left,
  .mood-wave .arm.left {
    animation: wave-l 0.5s ease-in-out infinite alternate;
  }
  .mood-celebrate .arm.right {
    animation: wave-r 0.5s ease-in-out infinite alternate;
  }
  .mood-wave .arm.right {
    animation: wave-r 0.35s ease-in-out infinite alternate;
  }
  .mood-happy .squash {
    animation: hop 0.6s var(--ease-spring, ease) 1;
  }
  .mood-sad .bob {
    animation-duration: 5s;
  }
  .mood-sleep .bob {
    animation: breathe 4s ease-in-out infinite;
  }
  .mood-thinking .sprout {
    animation-duration: 2s;
  }
  .zzz text {
    animation: float 2.4s ease-in-out infinite;
  }
  .zzz text:nth-child(2) {
    animation-delay: 0.6s;
  }
  .sparks path {
    animation: twinkle 0.8s ease-in-out infinite alternate;
    transform-box: fill-box;
    transform-origin: center;
  }
  .sparks path:nth-child(2) {
    animation-delay: 0.25s;
  }
  .sparks path:nth-child(3) {
    animation-delay: 0.5s;
  }
  @keyframes bob {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-5px);
    }
  }
  @keyframes breathe {
    0%,
    100% {
      transform: scale(1, 1);
    }
    50% {
      transform: translateY(2px) scale(1.02, 0.98);
    }
  }
  @keyframes sway {
    0%,
    100% {
      transform: rotate(-5deg);
    }
    50% {
      transform: rotate(5deg);
    }
  }
  @keyframes blink {
    0%,
    95%,
    100% {
      transform: scaleY(1);
    }
    97% {
      transform: scaleY(0.08);
    }
  }
  @keyframes jump {
    0% {
      transform: translateY(0) scale(1.08, 0.9);
    }
    35% {
      transform: translateY(-26px) scale(0.94, 1.08);
    }
    70% {
      transform: translateY(0) scale(1.1, 0.88);
    }
    100% {
      transform: translateY(0) scale(1, 1);
    }
  }
  @keyframes hop {
    0% {
      transform: translateY(0);
    }
    40% {
      transform: translateY(-12px) scale(0.97, 1.04);
    }
    100% {
      transform: translateY(0);
    }
  }
  @keyframes wave-l {
    from {
      transform: rotate(10deg);
    }
    to {
      transform: rotate(-35deg);
    }
  }
  @keyframes wave-r {
    from {
      transform: rotate(-10deg);
    }
    to {
      transform: rotate(35deg);
    }
  }
  @keyframes float {
    0% {
      transform: translateY(4px);
      opacity: 0;
    }
    40% {
      opacity: 1;
    }
    100% {
      transform: translateY(-10px);
      opacity: 0;
    }
  }
  @keyframes twinkle {
    from {
      transform: scale(0.7) rotate(0deg);
    }
    to {
      transform: scale(1.15) rotate(20deg);
    }
  }

  /* ---------- On the move (driven by motion.svelte.ts) ---------- */
  .foot {
    transform-box: view-box;
  }
  .foot.l {
    transform-origin: 80px 206px;
  }
  .foot.r {
    transform-origin: 120px 206px;
  }
  .walking .bob,
  .dangling .bob,
  .busy .squash {
    animation: none;
  }
  .walking .foot.l,
  .walking .foot.r {
    animation: step 0.34s ease-in-out infinite;
  }
  .walking .foot.r {
    animation-delay: -0.17s;
  }
  .walking .arm.left {
    animation: swing-l 0.34s ease-in-out infinite alternate;
  }
  .walking .arm.right {
    animation: swing-r 0.34s ease-in-out infinite alternate;
  }
  .dangling .foot.l {
    animation: dangle 0.7s ease-in-out infinite alternate;
  }
  .dangling .foot.r {
    animation: dangle 0.7s ease-in-out infinite alternate-reverse;
  }
  .dangling .arm.left {
    transform: rotate(48deg);
  }
  .dangling .arm.right {
    transform: rotate(-48deg);
  }
  .arm {
    transition: transform 0.25s var(--ease-spring, ease);
  }
  @keyframes step {
    0%,
    100% {
      transform: translateY(0) rotate(0deg);
    }
    50% {
      transform: translateY(-8px) rotate(-8deg);
    }
  }
  @keyframes swing-l {
    from {
      transform: rotate(10deg);
    }
    to {
      transform: rotate(-12deg);
    }
  }
  @keyframes swing-r {
    from {
      transform: rotate(12deg);
    }
    to {
      transform: rotate(-10deg);
    }
  }
  @keyframes dangle {
    from {
      transform: translateY(2px) rotate(-14deg);
    }
    to {
      transform: translateY(4px) rotate(14deg);
    }
  }

  /* ---------- Idle gestures ---------- */
  .fidget-stretch .squash {
    animation: stretch 1.2s var(--ease-in-out, ease-in-out) 1;
  }
  .fidget-stretch .arm.left {
    animation: reach-l 1.2s var(--ease-in-out, ease-in-out) 1;
  }
  .fidget-stretch .arm.right {
    animation: reach-r 1.2s var(--ease-in-out, ease-in-out) 1;
  }
  .fidget-twirl .sprout {
    animation: twirl 0.9s ease-in-out 1;
  }
  .fidget-hop .squash {
    animation: hop 0.6s var(--ease-spring, ease) 1;
  }
  .fidget-wiggle .squash {
    animation: wiggle 0.85s ease-in-out 1;
  }
  @keyframes stretch {
    0%,
    100% {
      transform: scale(1, 1);
    }
    30% {
      transform: scale(0.92, 1.12);
    }
    55% {
      transform: scale(0.93, 1.1);
    }
    78% {
      transform: scale(1.07, 0.94);
    }
  }
  @keyframes reach-l {
    0%,
    100% {
      transform: rotate(0deg);
    }
    35%,
    60% {
      transform: rotate(70deg);
    }
  }
  @keyframes reach-r {
    0%,
    100% {
      transform: rotate(0deg);
    }
    35%,
    60% {
      transform: rotate(-70deg);
    }
  }
  /* The leaf spins on its stem like a little propeller. */
  @keyframes twirl {
    0%,
    50%,
    100% {
      transform: scaleX(1);
    }
    25%,
    75% {
      transform: scaleX(-1);
    }
  }
  @keyframes wiggle {
    0%,
    100% {
      transform: rotate(0deg);
    }
    20% {
      transform: rotate(-7deg);
    }
    40% {
      transform: rotate(6deg);
    }
    60% {
      transform: rotate(-4deg);
    }
    80% {
      transform: rotate(2deg);
    }
  }

  :global([data-motion='reduced']) .pip * {
    animation: none !important;
  }
</style>
