// "Animalese"-style babble: every letter becomes a tiny synthesized syllable.
// A square wave goes through two band-pass filters tuned to the formants of the
// nearest vowel, with a quick pitch glide, so it sounds like chirpy speech.
// Original synthesis, no recorded samples.
import { audio } from '$lib/ui/audio';
import { settings } from '$lib/state/settings.svelte';

const FORMANTS: Record<string, [number, number]> = {
  a: [800, 1250],
  e: [450, 1950],
  i: [300, 2300],
  o: [500, 900],
  u: [330, 800],
};
const VOWEL_PITCH: Record<string, number> = { a: 1, e: 1.12, i: 1.24, o: 0.92, u: 0.86 };
const NOISY = new Set(['s', 'z', 'c', 'f', 'j', 'x', 'ç']);

let scheduled: AudioScheduledSourceNode[] = [];

export function stopVoice() {
  for (const n of scheduled) {
    try {
      n.stop();
    } catch {
      /* already stopped */
    }
  }
  scheduled = [];
}

function nextVowel(text: string, i: number): string {
  for (let k = i; k < Math.min(text.length, i + 4); k++) {
    const ch = text[k];
    if (FORMANTS[ch]) return ch;
  }
  return 'a';
}

/** Milliseconds each character takes, shared with the speech bubble typing effect. */
export function charDelay(): number {
  return 62 / settings.companion.speed;
}

/** Speaks `text`. Returns the duration in ms (0 if muted). */
export function speak(text: string): number {
  if (!settings.sound || !settings.companion.voice) return 0;
  const a = audio();
  if (!a) return 0;
  stopVoice();
  const clean = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
  const step = charDelay() / 1000;
  const base = 330 * settings.companion.pitch;
  const t0 = a.ctx.currentTime + 0.03;
  let t = t0;
  let seed = 7;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (ch === ' ') {
      t += step * 0.9;
      continue;
    }
    if (/[.,;:!?]/.test(ch)) {
      t += step * (ch === ',' ? 2 : 4);
      continue;
    }
    if (!/[a-z0-9]/.test(ch)) continue;
    const v = nextVowel(clean, i);
    const [f1, f2] = FORMANTS[v];
    const isVowel = !!FORMANTS[ch];
    const pitch = base * (isVowel ? VOWEL_PITCH[ch] : 0.95 + rand() * 0.25) * (1 + (rand() - 0.5) * 0.08);
    const dur = step * (isVowel ? 1.05 : 0.8);

    const osc = a.ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(pitch * 1.18, t);
    osc.frequency.exponentialRampToValueAtTime(pitch, t + dur * 0.6);

    const b1 = a.ctx.createBiquadFilter();
    b1.type = 'bandpass';
    b1.frequency.value = f1;
    b1.Q.value = 6;
    const b2 = a.ctx.createBiquadFilter();
    b2.type = 'bandpass';
    b2.frequency.value = f2;
    b2.Q.value = 8;

    const g = a.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.5, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(b1).connect(g);
    osc.connect(b2).connect(g);
    g.connect(a.out);
    osc.start(t);
    osc.stop(t + dur + 0.02);
    scheduled.push(osc);

    if (NOISY.has(ch)) {
      const len = Math.floor(a.ctx.sampleRate * dur * 0.5);
      const buf = a.ctx.createBuffer(1, len, a.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let k = 0; k < len; k++) data[k] = (Math.random() * 2 - 1) * (1 - k / len);
      const n = a.ctx.createBufferSource();
      n.buffer = buf;
      const hp = a.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 3500;
      const ng = a.ctx.createGain();
      ng.gain.value = 0.08;
      n.connect(hp).connect(ng).connect(a.out);
      n.start(t);
      scheduled.push(n);
    }
    t += step;
  }
  return (t - t0) * 1000;
}
