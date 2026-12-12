<script lang="ts">
  interface Props {
    value: number;
    max?: number;
    tone?: 'accent' | 'lime' | 'sun' | 'sky' | 'pink' | 'success';
    height?: number;
    label?: string;
    striped?: boolean;
  }

  let { value, max = 1, tone = 'accent', height = 10, label, striped = false }: Props = $props();
  const pct = $derived(max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0);
</script>

<div
  class="track"
  style:height="{height}px"
  role="progressbar"
  aria-label={label}
  aria-valuemin={0}
  aria-valuemax={max}
  aria-valuenow={value}
>
  <div class="fill {tone}" class:striped style:width="{pct}%"></div>
</div>

<style>
  .track {
    position: relative;
    width: 100%;
    border-radius: var(--r-pill);
    background: var(--surface-3);
    overflow: hidden;
    box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--line-strong) 50%, transparent);
  }

  .fill {
    --f: var(--accent);
    height: 100%;
    border-radius: inherit;
    background: var(--f);
    box-shadow: inset 0 -3px 0 rgb(0 0 0 / 0.18);
    transition: width var(--dur-4) var(--ease-spring);
  }

  .lime {
    --f: var(--lime);
  }
  .sun {
    --f: var(--sun);
  }
  .sky {
    --f: var(--sky);
  }
  .pink {
    --f: var(--pink);
  }
  .success {
    --f: var(--success);
  }

  .striped {
    background-image: repeating-linear-gradient(
      -45deg,
      rgb(255 255 255 / 0.22) 0 8px,
      transparent 8px 16px
    );
    background-color: var(--f);
    background-size: 22px 22px;
    animation: slide 1s linear infinite;
  }

  @keyframes slide {
    to {
      background-position: 22px 0;
    }
  }
</style>
