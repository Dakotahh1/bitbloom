// Shared Web Audio context and the small synthesized sound effects of the app.
// Everything is generated on the fly: no audio files are downloaded.
import { settings } from '$lib/state/settings.svelte';

let ctx: AudioContext | null = null;
let master: GainNode | null = null;

export function audio(): { ctx: AudioContext; out: GainNode } | null {
  if (typeof window === 'undefined' || !('AudioContext' in window)) return null;
  if (!ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') void ctx.resume();
  master!.gain.value = settings.volume;
  return { ctx, out: master! };
}

/** Browsers only allow audio after a user gesture: unlock on the first one. */
export function unlockAudioOnGesture() {
  const unlock = () => {
    audio();
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('keydown', unlock);
  };
  window.addEventListener('pointerdown', unlock);
  window.addEventListener('keydown', unlock);
}

function tone(freq: number, start: number, dur: number, type: OscillatorType, gain: number) {
  const a = audio();
  if (!a) return;
  const t = a.ctx.currentTime + start;
  const o = a.ctx.createOscillator();
  const g = a.ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.out);
  o.start(t);
  o.stop(t + dur + 0.02);
}

export type Sfx = 'success' | 'fail' | 'pop' | 'level' | 'achievement' | 'tick' | 'start';

export function sfx(name: Sfx) {
  if (!settings.sound) return;
  switch (name) {
    case 'success':
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.07, 0.22, 'triangle', 0.18));
      break;
    case 'fail':
      // A soft falling "oh-oh" instead of a buzzer: mistakes are part of learning.
      tone(392, 0, 0.16, 'triangle', 0.11);
      tone(311.13, 0.13, 0.26, 'triangle', 0.1);
      break;
    case 'pop':
      tone(880, 0, 0.06, 'sine', 0.12);
      break;
    case 'tick':
      tone(1175, 0, 0.035, 'sine', 0.05);
      break;
    case 'start':
      tone(392, 0, 0.1, 'triangle', 0.12);
      tone(587.33, 0.09, 0.16, 'triangle', 0.12);
      break;
    case 'level':
      [392, 523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
        tone(f, i * 0.08, 0.3, 'triangle', 0.16),
      );
      break;
    case 'achievement':
      [783.99, 987.77, 1174.66, 1567.98].forEach((f, i) => tone(f, i * 0.06, 0.35, 'sine', 0.14));
      break;
  }
}
