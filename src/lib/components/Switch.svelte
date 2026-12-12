<script lang="ts">
  interface Props {
    checked: boolean;
    label: string;
    description?: string;
    disabled?: boolean;
    onchange?: (value: boolean) => void;
  }

  let { checked = $bindable(), label, description, disabled = false, onchange }: Props = $props();
  const id = `sw-${Math.random().toString(36).slice(2, 9)}`;

  function toggle() {
    if (disabled) return;
    checked = !checked;
    onchange?.(checked);
  }
</script>

<div class="row" class:disabled>
  <div class="text">
    <label for={id}>{label}</label>
    {#if description}<p class="desc">{description}</p>{/if}
  </div>
  <button
    {id}
    class="switch"
    class:on={checked}
    role="switch"
    aria-checked={checked}
    {disabled}
    onclick={toggle}
  >
    <span class="knob"></span>
  </button>
</div>

<style>
  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--sp-4);
    padding: var(--sp-3) 0;
  }

  .disabled {
    opacity: 0.55;
  }

  label {
    font-weight: 650;
  }

  .desc {
    font-size: var(--text-sm);
    color: var(--ink-3);
  }

  .switch {
    position: relative;
    flex: none;
    width: 52px;
    height: 30px;
    border-radius: var(--r-pill);
    background: var(--surface-3);
    box-shadow: inset 0 0 0 var(--bw) var(--line-strong);
    transition:
      background-color var(--dur-2) var(--ease-out),
      box-shadow var(--dur-2);
  }

  .switch.on {
    background: var(--accent);
    box-shadow: inset 0 -3px 0 var(--accent-deep);
  }

  .knob {
    position: absolute;
    top: 4px;
    left: 4px;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: var(--surface-1);
    box-shadow:
      inset 0 0 0 var(--bw) var(--line-strong),
      0 2px 0 var(--shadow-hard);
    transition: transform var(--dur-3) var(--ease-spring);
  }

  .on .knob {
    transform: translateX(22px);
    box-shadow: 0 2px 0 var(--accent-deep);
  }
</style>
