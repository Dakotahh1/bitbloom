// Pip's voice: a soft, sung babble made on the fly with Web Audio, no recordings.
//
// Every syllable of a line becomes one short note of a pentatonic melody (see
// prosody.ts), sung in the range people find most pleasant for interface sounds
// (roughly 600 Hz to 1.5 kHz). The waves are rounded, every note fades in and out
// so nothing clicks, and the whole voice goes through a gentle low-pass filter and
// a compressor, so it never sounds buzzy or hissy at any volume.
import { audio } from '$lib/ui/audio';
import { settings, type Timbre } from '$lib/state/settings.svelte';
import { melody, typingTimes, type Note, type VoiceMood, type VoicePersonality } from './prosody';

export interface VoiceOptions {
  /** Multiplies the base pitch (the "Tono de voz" setting, 0.6 to 1.6). */
  pitch: number;
  /** Multiplies the speaking speed (the "Velocidad al hablar" setting, 0.6 to 1.6). */
  speed: number;
  personality: VoicePersonality;
  mood: VoiceMood;
  timbre: Timbre;
}

/** D5: high enough to sound light and friendly, low enough to stay warm. */
const BASE_HZ = 587.33;
const TIMBRE_PITCH: Record<Timbre, number> = { burbuja: 1, campanita: 1, silbido: 1.3 };
/**
 * Line level per timbre, measured so all three sit as loud as the "correct answer"
 * chime (about -28 dB A-weighted at full volume): present, never louder than a reward.
 */
const TIMBRE_LEVEL: Record<Timbre, number> = { burbuja: 0.18, campanita: 0.48, silbido: 0.216 };
/** Filter cutoff per vowel: open vowels sound brighter, rounded ones darker. */
const VOWEL_CUTOFF: Record<Note['vowel'], number> = { i: 3600, e: 3000, a: 2500, o: 1800, u: 1500 };

/** Milliseconds each character takes, shared with the speech bubble typing effect. */
export function charDelay(): number {
  return 62 / settings.companion.speed;
}

/** When each character of a line appears (ms), with a short hold after punctuation. */
export function typing(text: string): { times: number[]; total: number } {
  return typingTimes(text, charDelay());
}

/**
 * Reveals `text` in step with the voice, calling `show` with each new prefix.
 * Returns a function that stops it.
 */
export function typewriter(text: string, show: (shown: string) => void): () => void {
  const { times } = typing(text);
  const start = performance.now();
  let i = 0;
  let raf = 0;
  const tick = () => {
    const elapsed = performance.now() - start;
    let n = i;
    while (n < text.length && times[n] <= elapsed) n++;
    if (n !== i) {
      i = n;
      show(text.slice(0, i));
    }
    if (i < text.length) raf = requestAnimationFrame(tick);
  };
  show('');
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}

const waves = new WeakMap<BaseAudioContext, PeriodicWave>();

/** A round wave: a sine with a few soft harmonics, between a flute and a muted square. */
function bubbleWave(ctx: BaseAudioContext): PeriodicWave {
  let w = waves.get(ctx);
  if (!w) {
    const imag = new Float32Array([0, 1, 0.42, 0.18, 0.08, 0.035]);
    w = ctx.createPeriodicWave(new Float32Array(imag.length), imag);
    waves.set(ctx, w);
  }
  return w;
}

const st = (semis: number) => Math.pow(2, semis / 12);

interface Voice {
  sources: AudioScheduledSourceNode[];
  gain: GainNode;
  /** Context time when the last note has faded out. */
  endsAt: number;
}

/**
 * Schedules a line on any audio context (the app's, or an offline one in tests).
 * Returns the nodes so the line can be cut short.
 */
export function renderVoice(
  ctx: BaseAudioContext,
  destination: AudioNode,
  text: string,
  o: VoiceOptions,
  startAt = ctx.currentTime + 0.03,
): Voice {
  const step = 62 / o.speed;
  const { notes } = melody(text, step, o.personality, o.mood);
  const base = BASE_HZ * o.pitch * TIMBRE_PITCH[o.timbre];

  // Voice bus: line gain -> gentle low-pass -> soft compressor -> output.
  const gain = ctx.createGain();
  gain.gain.value = TIMBRE_LEVEL[o.timbre];
  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.value = 4500;
  lowpass.Q.value = 0.5;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -20;
  comp.knee.value = 12;
  comp.ratio.value = 3;
  comp.attack.value = 0.004;
  comp.release.value = 0.2;
  gain.connect(lowpass).connect(comp).connect(destination);

  const sources: AudioScheduledSourceNode[] = [];
  let endsAt = startAt;
  const sing = o.timbre === 'campanita' ? bell : o.timbre === 'silbido' ? null : bubble;

  if (sing) {
    for (const n of notes) {
      const t = startAt + n.at / 1000;
      const end = sing(ctx, gain, n, base * st(n.semis), t, sources);
      endsAt = Math.max(endsAt, end);
    }
  } else {
    endsAt = whistle(ctx, gain, notes, base, startAt, sources);
  }
  return { sources, gain, endsAt };
}

/** "Burbuja": a rounded blip that scoops into its note, colored by the vowel. */
function bubble(
  ctx: BaseAudioContext,
  out: AudioNode,
  n: Note,
  f: number,
  t: number,
  sources: AudioScheduledSourceNode[],
): number {
  const dur = n.dur / 1000;
  const osc = ctx.createOscillator();
  osc.setPeriodicWave(bubbleWave(ctx));
  const glide = Math.min(0.045, dur * 0.4);
  osc.frequency.setValueAtTime(f * st(n.bendIn), t);
  osc.frequency.exponentialRampToValueAtTime(f, t + glide);
  if (n.bendOut) {
    osc.frequency.setValueAtTime(f, t + dur * 0.5);
    osc.frequency.exponentialRampToValueAtTime(f * st(n.bendOut), t + dur);
  }

  const color = ctx.createBiquadFilter();
  color.type = 'lowpass';
  // The cutoff follows the note a little, so high voices stay soft instead of getting sharper.
  color.frequency.value = Math.min(3800, VOWEL_CUTOFF[n.vowel] * n.bright * Math.pow(f / BASE_HZ, 0.25));
  color.Q.value = 1.5;

  const g = ctx.createGain();
  const peak = 0.22 * n.gain;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + 0.012);
  g.gain.setValueAtTime(peak, t + dur * 0.45);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  osc.connect(color).connect(g).connect(out);
  osc.start(t);
  osc.stop(t + dur + 0.03);
  sources.push(osc);
  return t + dur + 0.03;
}

/** "Campanita": a tiny music-box tine, a sine with an octave and a faint shimmer that rings a little. */
function bell(
  ctx: BaseAudioContext,
  out: AudioNode,
  n: Note,
  f: number,
  t: number,
  sources: AudioScheduledSourceNode[],
): number {
  const ring = Math.max(0.18, (n.dur / 1000) * 1.8);
  const g = ctx.createGain();
  const peak = 0.16 * n.gain;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t + ring);
  g.connect(out);
  const f0 = f * st(n.bendIn * 0.25);
  for (const [mult, amp] of [
    [1, 1],
    [2, 0.28],
    [3.98, 0.06],
  ] as const) {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f0 * mult, t);
    osc.frequency.exponentialRampToValueAtTime(f * mult, t + 0.03);
    const a = ctx.createGain();
    a.gain.value = amp;
    osc.connect(a).connect(g);
    osc.start(t);
    osc.stop(t + ring + 0.02);
    sources.push(osc);
  }
  return t + ring + 0.02;
}

/** "Silbido": a soft whistle that slides from syllable to syllable within each word, with a light vibrato. */
function whistle(
  ctx: BaseAudioContext,
  out: AudioNode,
  notes: Note[],
  base: number,
  startAt: number,
  sources: AudioScheduledSourceNode[],
): number {
  let endsAt = startAt;
  let i = 0;
  while (i < notes.length) {
    let j = i + 1;
    while (j < notes.length && notes[j].word === notes[i].word) j++;
    const word = notes.slice(i, j);
    i = j;

    const t0 = startAt + word[0].at / 1000;
    const last = word[word.length - 1];
    const tEnd = startAt + (last.at + last.dur) / 1000;
    const f0 = base * st(word[0].semis);

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f0 * st(word[0].bendIn * 0.5), t0);
    osc.frequency.exponentialRampToValueAtTime(f0, t0 + 0.04);
    const vib = ctx.createOscillator();
    vib.frequency.value = 5.6;
    const depth = ctx.createGain();
    depth.gain.value = f0 * 0.012;
    vib.connect(depth).connect(osc.frequency);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.16 * word[0].gain, t0 + 0.02);
    for (const n of word.slice(1)) {
      const t = startAt + n.at / 1000;
      const peak = 0.16 * n.gain;
      // Each syllable dips and swells again, so the words stay articulated.
      g.gain.linearRampToValueAtTime(peak * 0.5, t);
      g.gain.linearRampToValueAtTime(peak, t + 0.02);
      osc.frequency.setTargetAtTime(base * st(n.semis), t, 0.02);
    }
    if (last.bendOut) {
      const tb = startAt + (last.at + last.dur * 0.4) / 1000;
      osc.frequency.setTargetAtTime(base * st(last.semis + last.bendOut), tb, (last.dur / 1000) * 0.25);
    }
    g.gain.linearRampToValueAtTime(0.16 * last.gain * 0.8, tEnd - 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, tEnd + 0.05);

    osc.connect(g).connect(out);
    osc.start(t0);
    vib.start(t0);
    osc.stop(tEnd + 0.08);
    vib.stop(tEnd + 0.08);
    sources.push(osc, vib);
    endsAt = Math.max(endsAt, tEnd + 0.08);
  }
  return endsAt;
}

let current: Voice | null = null;

/** Cuts the current line short with a quick fade, so it never clicks. */
export function stopVoice() {
  if (!current) return;
  const { gain, sources } = current;
  current = null;
  const ctx = gain.context;
  const now = ctx.currentTime;
  gain.gain.cancelScheduledValues(now);
  gain.gain.setValueAtTime(gain.gain.value, now);
  gain.gain.linearRampToValueAtTime(0, now + 0.03);
  for (const s of sources) {
    try {
      s.stop(now + 0.05);
    } catch {
      /* already stopped */
    }
  }
}

/** Speaks `text`. Returns how long it lasts in ms (0 if muted). */
export function speak(text: string, mood: VoiceMood = 'idle'): number {
  if (!settings.sound || !settings.companion.voice) return 0;
  const a = audio();
  if (!a) return 0;
  stopVoice();
  const c = settings.companion;
  const voice = renderVoice(a.ctx, a.out, text, {
    pitch: c.pitch,
    speed: c.speed,
    personality: c.personality,
    mood,
    timbre: c.timbre,
  });
  current = voice;
  return Math.max(0, (voice.endsAt - a.ctx.currentTime) * 1000);
}
