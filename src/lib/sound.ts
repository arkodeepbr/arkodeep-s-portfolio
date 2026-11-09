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
    // Very short, quiet letter-lock tick. Many of these play in a row, so they
    // skip the one-effect-at-a-time rule and are not tracked as a voice.
    const t = c.currentTime + 0.003;
    const o = tone(c, sfxGain, t, 1400 + step * 70, 900 + step * 40, 0.035, 0.07, "triangle");
    window.setTimeout(() => o.disconnect(), 200);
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
    oscs.push(tone(c, voice, t, 140, 560, 0.85, 0.12, "triangle"));
    oscs.push(tone(c, voice, t + 0.1, 280, 1120, 0.75, 0.05));
  } else if (kind === "settle") {
    // Soft chime when the last letter locks.
    oscs.push(tone(c, voice, t, 523, 523, 0.5, 0.14));
    oscs.push(tone(c, voice, t + 0.09, 784, 784, 0.55, 0.12));
    oscs.push(tone(c, voice, t + 0.18, 1047, 1047, 0.6, 0.09));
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
