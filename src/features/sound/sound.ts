/**
 * Game-style sound effects, synthesized with the Web Audio API (no files).
 *
 * The AudioContext is created on the first user gesture, as browsers require.
 * Everything is silent while muted; the choice is remembered in localStorage.
 */

const STORAGE_KEY = "sound";

let context: AudioContext | null = null;
let master: GainNode | null = null;
let muted = false;
const listeners = new Set<() => void>();

if (typeof window !== "undefined") {
  try {
    muted = window.localStorage.getItem(STORAGE_KEY) === "off";
  } catch {
    // Storage unavailable: keep the default.
  }
}

function audio(): { context: AudioContext; master: GainNode } | null {
  if (typeof window === "undefined" || muted) return null;
  if (!context) {
    const Constructor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Constructor) return null;
    context = new Constructor();
    // A compressor keeps loud hits from clipping while lifting quiet ones.
    const compressor = context.createDynamicsCompressor();
    compressor.threshold.value = -16;
    compressor.knee.value = 12;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.003;
    compressor.release.value = 0.2;
    master = context.createGain();
    master.gain.value = 1.4;
    master.connect(compressor).connect(context.destination);
  }
  if (context.state === "suspended") void context.resume();
  return master ? { context, master } : null;
}

/* ---------------- mute state (external store for React) ---------------- */

export function subscribeSound(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function isMuted(): boolean {
  return muted;
}

export function isMutedOnServer(): boolean {
  return false;
}

export function setMuted(next: boolean): void {
  muted = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next ? "off" : "on");
  } catch {
    // Ignore storage failures.
  }
  if (next) stopEngine();
  for (const listener of listeners) listener();
  if (!next) playBlip();
}

/* ---------------- one-shot effects ---------------- */

function tone(frequency: number, endFrequency: number, duration: number, type: OscillatorType, volume: number, delay = 0) {
  const nodes = audio();
  if (!nodes) return;
  const { context: ctx, master: out } = nodes;
  const start = ctx.currentTime + delay;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  oscillator.frequency.exponentialRampToValueAtTime(endFrequency, start + duration);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(out);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

/** Button press: short square-wave blip. */
export function playBlip(): void {
  tone(620, 1040, 0.11, "square", 0.26);
  tone(310, 520, 0.08, "triangle", 0.18);
}

/** Link or tab: softer tick. */
export function playTick(): void {
  tone(1180, 820, 0.07, "square", 0.16);
}

/** Hover: very short, quiet tick so moving around feels responsive. */
export function playHover(): void {
  tone(1500, 1700, 0.035, "triangle", 0.09);
}

/** Start / confirm: rising two-note chime. */
export function playStart(): void {
  tone(523, 784, 0.13, "square", 0.24);
  tone(784, 1046, 0.13, "square", 0.24, 0.1);
  tone(1046, 1568, 0.24, "square", 0.24, 0.2);
}

/** Collision: filtered noise burst, louder for harder hits. */
export function playImpact(strength: number): void {
  const nodes = audio();
  if (!nodes) return;
  const { context: ctx, master: out } = nodes;
  const duration = 0.18;
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 2;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 900;
  const gain = ctx.createGain();
  gain.gain.value = Math.min(1.2, 0.4 + strength * 0.1);
  source.connect(filter).connect(gain).connect(out);
  source.start();
  tone(150, 55, 0.2, "sine", Math.min(0.9, 0.35 + strength * 0.08));
}

/* ---------------- engine (continuous while driving) ---------------- */

let engine: { oscillator: OscillatorNode; sub: OscillatorNode; gain: GainNode; filter: BiquadFilterNode } | null = null;

export function startEngine(): void {
  const nodes = audio();
  if (!nodes || engine) return;
  const { context: ctx, master: out } = nodes;
  const oscillator = ctx.createOscillator();
  const sub = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  oscillator.type = "sawtooth";
  sub.type = "square";
  oscillator.frequency.value = 48;
  sub.frequency.value = 24;
  filter.type = "lowpass";
  filter.frequency.value = 420;
  gain.gain.value = 0.0001;
  gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.25);
  oscillator.connect(filter);
  sub.connect(filter);
  filter.connect(gain).connect(out);
  oscillator.start();
  sub.start();
  engine = { oscillator, sub, gain, filter };
}

/** speed and throttle are 0–1. */
export function updateEngine(speed: number, throttle: number): void {
  if (!engine || !context) return;
  const now = context.currentTime;
  const pitch = 46 + speed * 120 + throttle * 14;
  engine.oscillator.frequency.setTargetAtTime(pitch, now, 0.06);
  engine.sub.frequency.setTargetAtTime(pitch / 2, now, 0.06);
  engine.filter.frequency.setTargetAtTime(380 + speed * 1400 + throttle * 300, now, 0.08);
  engine.gain.gain.setTargetAtTime(0.16 + throttle * 0.14 + speed * 0.12, now, 0.1);
}

export function stopEngine(): void {
  if (!engine || !context) return;
  const { oscillator, sub, gain } = engine;
  const now = context.currentTime;
  gain.gain.setTargetAtTime(0.0001, now, 0.08);
  oscillator.stop(now + 0.4);
  sub.stop(now + 0.4);
  engine = null;
}
