/**
 * Portfolio sound system (no dependencies, no audio files).
 *
 * - Short synthesised effects: a sweep, per-letter ticks and a chime while the
 *   hero name reveals, plus a click effect and a theme-change chime.
 * - One shared AudioContext and at most one effect at a time (a newer,
 *   higher-priority effect cuts the older one), so nothing stacks.
 * - A global mute silences everything and is remembered.
 * - Browsers only allow audio after a click, tap or key press, so nothing plays
 *   before the visitor's first interaction.
 */
import { useSyncExternalStore } from "react";

export type SfxKind = "click" | "theme" | "on" | "off" | "charge" | "tick" | "settle";

type State = { muted: boolean };

const MUTE_KEY = "sound-muted";

let state: State = { muted: false };
const listeners = new Set<() => void>();
const set = (patch: Partial<State>) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let sfxGain: GainNode | null = null;
let hydrated = false;

function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    if (localStorage.getItem(MUTE_KEY) === "1") state = { ...state, muted: true };
  } catch {
    /* storage unavailable */
  }
}

function ensureContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (ctx) return ctx;
  const Ctor: typeof AudioContext | undefined =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  // iOS / Safari: use the "playback" audio category so the hardware silent
  // switch does not mute Web Audio.
  try {
    const session = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
    if (session) session.type = "playback";
  } catch {
    /* not supported */
  }
  ctx = new Ctor();
  master = ctx.createGain();
  master.gain.value = state.muted ? 0 : 1;
  sfxGain = ctx.createGain();
  sfxGain.gain.value = 1;
  sfxGain.connect(master);
  master.connect(ctx.destination);
  document.addEventListener("visibilitychange", () => {
    if (!ctx) return;
    if (document.hidden) void ctx.suspend();
    else void ctx.resume();
  });
  return ctx;
}

/** Call from a user gesture. Creates/resumes the context. */
export function unlockAudio() {
  const c = ensureContext();
  if (c && c.state === "suspended" && !document.hidden) void c.resume();
}

function setMasterMuted(muted: boolean) {
  if (!ctx || !master) return;
  const t = ctx.currentTime;
  master.gain.cancelScheduledValues(t);
  master.gain.setValueAtTime(master.gain.value, t);
  master.gain.linearRampToValueAtTime(muted ? 0 : 1, t + 0.12);
}

function setMuted(muted: boolean) {
  set({ muted });
  setMasterMuted(muted);
  try {
    localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
  } catch {
    /* storage unavailable */
  }
}

export function toggleMute() {
  hydrate();
  ensureContext();
  const next = !state.muted;
  setMuted(next);
  if (!next) window.setTimeout(() => sfx("on"), 40);
}

// ---------- per-letter tick ----------

/** "keyboard" = a key press, "coin" = a small metal ting, "card" = a card flick. */
const TICK_STYLE: "keyboard" | "coin" | "card" = "card";

let noise: AudioBuffer | null = null;
function noiseBuffer(c: AudioContext) {
  if (noise) return noise;
  noise = c.createBuffer(1, Math.floor(c.sampleRate * 0.2), c.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return noise;
}

function burst(
  c: AudioContext,
  out: AudioNode,
  t: number,
  dur: number,
  type: BiquadFilterType,
  freq: number,
  q: number,
  peak: number,
) {
  const src = c.createBufferSource();
  src.buffer = noiseBuffer(c);
  const f = c.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  const g = c.createGain();
  g.gain.setValueAtTime(peak, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(out);
  src.start(t, Math.random() * 0.1, dur + 0.02);
  window.setTimeout(() => g.disconnect(), (dur + 0.2) * 1000);
}

function playTick(c: AudioContext, out: AudioNode, step: number) {
  const t = c.currentTime + 0.003;
  const jitter = 0.9 + Math.random() * 0.2;
  if (TICK_STYLE === "keyboard") {
    // Key press: a sharp click plus a short low "thock".
    burst(c, out, t, 0.03, "bandpass", 2600 * jitter, 1.2, 0.5);
    burst(c, out, t + 0.004, 0.05, "lowpass", 900, 0.8, 0.35);
    const o = tone(c, out, t, 190 * jitter, 110, 0.05, 0.22, "sine");
    window.setTimeout(() => o.disconnect(), 300);
  } else if (TICK_STYLE === "coin") {
    // Small metal ting, slightly higher for later letters.
    const base = (2900 + step * 40) * jitter;
    const a = tone(c, out, t, base, base, 0.11, 0.1, "sine");
    const b = tone(c, out, t, base * 1.5, base * 1.5, 0.08, 0.06, "sine");
    window.setTimeout(() => {
      a.disconnect();
      b.disconnect();
    }, 300);
  } else {
    // Card flick, like a deck being riffled: two very short airy swishes per
    // letter, the second one softer, so it feels quick and light.
    burst(c, out, t, 0.028, "highpass", 3400 * jitter, 0.7, 0.2);
    burst(c, out, t + 0.055, 0.024, "highpass", 3800 * jitter, 0.7, 0.12);
  }
}

// ---------- UI effects ----------

const PRIORITY: Record<SfxKind, number> = {
  click: 1,
  on: 2,
  off: 2,
  charge: 2,
  settle: 3,
  theme: 3,
  tick: 0,
};
let current: { gain: GainNode; stop: () => void; at: number; priority: number } | null = null;

function tone(
  c: AudioContext,
  out: AudioNode,
  t0: number,
  freq: number,
  to: number,
  dur: number,
  peak: number,
  type: OscillatorType = "sine",
) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  o.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(out);
  o.start(t0);
  o.stop(t0 + dur + 0.02);
  return o;
}

export function sfx(kind: SfxKind, step = 0) {
  hydrate();
  if (state.muted || !ctx || !sfxGain || ctx.state !== "running") return;
  const c = ctx;
  if (kind === "tick") {
    // Per-letter sound. These play in a quick run, so they skip the
    // one-effect-at-a-time rule and are not tracked as a voice.
    playTick(c, sfxGain, step);
    return;
  }
  const now = performance.now();
  const priority = PRIORITY[kind];
  if (current && now - current.at < 140) {
    if (priority <= current.priority) return; // don't stack effects
    current.stop();
  }
  const voice = c.createGain();
  voice.gain.value = 1;
  voice.connect(sfxGain);
  const t = c.currentTime + 0.005;
  const oscs: OscillatorNode[] = [];
  if (kind === "click") {
    oscs.push(tone(c, voice, t, 1500, 900, 0.06, 0.16));
  } else if (kind === "charge") {
    // Rising sweep while the name is still scrambling.
    oscs.push(tone(c, voice, t, 140, 560, 0.85, 0.07, "triangle"));
    oscs.push(tone(c, voice, t + 0.1, 280, 1120, 0.75, 0.03));
  } else if (kind === "settle") {
    // Soft chime when the last letter locks.
    oscs.push(tone(c, voice, t, 523, 523, 0.5, 0.09));
    oscs.push(tone(c, voice, t + 0.09, 784, 784, 0.55, 0.08));
    oscs.push(tone(c, voice, t + 0.18, 1047, 1047, 0.6, 0.06));
  } else if (kind === "theme") {
    oscs.push(tone(c, voice, t, 660, 660, 0.16, 0.16));
    oscs.push(tone(c, voice, t + 0.09, 990, 990, 0.22, 0.14));
  } else if (kind === "on") {
    oscs.push(tone(c, voice, t, 520, 520, 0.13, 0.14));
    oscs.push(tone(c, voice, t + 0.08, 780, 780, 0.17, 0.14));
  } else {
    oscs.push(tone(c, voice, t, 780, 780, 0.11, 0.13));
    oscs.push(tone(c, voice, t + 0.07, 520, 520, 0.15, 0.13));
  }
  const entry = {
    gain: voice,
    at: now,
    priority,
    stop: () => {
      const tt = c.currentTime;
      voice.gain.cancelScheduledValues(tt);
      voice.gain.setValueAtTime(voice.gain.value, tt);
      voice.gain.linearRampToValueAtTime(0, tt + 0.02);
      oscs.forEach((o) => {
        try {
          o.stop(tt + 0.03);
        } catch {
          /* already stopped */
        }
      });
    },
  };
  current = entry;
  window.setTimeout(() => {
    voice.disconnect();
    if (current === entry) current = null;
  }, 600);
}

// ---------- React binding ----------

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const serverState: State = { muted: false };

export function useSound(): State {
  return useSyncExternalStore(
    subscribe,
    () => {
      hydrate();
      return state;
    },
    () => serverState,
  );
}
