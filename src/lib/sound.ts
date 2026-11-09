/**
 * Portfolio sound system (no dependencies, no external audio).
 *
 * - Background music: public/audio/ambient-loop.mp3, a 32 s seamless loop made for
 *   this site. OFF by default; it only starts from a click on the music toggle
 *   (browsers block audio before a user gesture).
 * - UI effects (click / navigation / theme / toggle) are tiny synthesised tones,
 *   so there are no extra files to load.
 * - One shared AudioContext, one music source at a time, and at most one effect
 *   at a time (a newer, higher-priority effect cuts the older one), so nothing
 *   stacks or doubles up.
 * - A global mute silences both music and effects. The mute choice is remembered;
 *   the music state is deliberately not (music is always off on a fresh visit).
 */
import { useSyncExternalStore } from "react";

export type SfxKind = "click" | "nav" | "theme" | "on" | "off";

type State = { music: boolean; muted: boolean; loading: boolean; error: boolean };

const MUSIC_URL = "/audio/ambient-loop.mp3";
const MUSIC_GAIN = 0.32;
const MUTE_KEY = "sound-muted";

let state: State = { music: false, muted: false, loading: false, error: false };
const listeners = new Set<() => void>();
const set = (patch: Partial<State>) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let musicGain: GainNode | null = null;
let sfxGain: GainNode | null = null;
let musicBuffer: AudioBuffer | null = null;
let musicSource: AudioBufferSourceNode | null = null;
let loadPromise: Promise<AudioBuffer | null> | null = null;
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
  musicGain = ctx.createGain();
  musicGain.gain.value = 0;
  sfxGain = ctx.createGain();
  sfxGain.gain.value = 0.9;
  musicGain.connect(master);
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

function loadMusic(): Promise<AudioBuffer | null> {
  if (musicBuffer) return Promise.resolve(musicBuffer);
  if (loadPromise) return loadPromise;
  const c = ensureContext();
  if (!c) return Promise.resolve(null);
  loadPromise = fetch(MUSIC_URL)
    .then((r) => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.arrayBuffer();
    })
    .then((data) => c.decodeAudioData(data))
    .then((buf) => (musicBuffer = buf))
    .catch(() => {
      loadPromise = null;
      return null;
    });
  return loadPromise;
}

function startMusic() {
  const c = ctx;
  if (!c || !musicGain || !musicBuffer || musicSource) return; // never two sources
  const src = c.createBufferSource();
  src.buffer = musicBuffer;
  src.loop = true;
  src.connect(musicGain);
  src.start();
  musicSource = src;
  const t = c.currentTime;
  musicGain.gain.cancelScheduledValues(t);
  musicGain.gain.setValueAtTime(musicGain.gain.value, t);
  musicGain.gain.linearRampToValueAtTime(MUSIC_GAIN, t + 1.6);
}

function stopMusic() {
  const c = ctx;
  const src = musicSource;
  if (!c || !musicGain || !src) return;
  musicSource = null;
  const t = c.currentTime;
  musicGain.gain.cancelScheduledValues(t);
  musicGain.gain.setValueAtTime(musicGain.gain.value, t);
  musicGain.gain.linearRampToValueAtTime(0, t + 0.6);
  window.setTimeout(() => {
    try {
      src.stop();
      src.disconnect();
    } catch {
      /* already stopped */
    }
  }, 700);
}

function setMasterMuted(muted: boolean) {
  if (!ctx || !master) return;
  const t = ctx.currentTime;
  master.gain.cancelScheduledValues(t);
  master.gain.setValueAtTime(master.gain.value, t);
  master.gain.linearRampToValueAtTime(muted ? 0 : 1, t + 0.12);
}

export async function toggleMusic() {
  hydrate();
  const c = ensureContext();
  if (!c) {
    set({ error: true });
    return;
  }
  if (state.music) {
    set({ music: false });
    stopMusic();
    sfx("off");
    return;
  }
  // Turning music on is an explicit request, so it also un-mutes.
  if (state.muted) setMuted(false);
  set({ music: true, loading: !musicBuffer, error: false });
  try {
    await c.resume();
  } catch {
    /* resume can fail outside a gesture; handled by the state check below */
  }
  const buf = await loadMusic();
  if (!state.music) return; // switched off while loading
  if (!buf || c.state !== "running") {
    set({ music: false, loading: false, error: true });
    return;
  }
  set({ loading: false });
  startMusic();
  sfx("on");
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

const PRIORITY: Record<SfxKind, number> = { click: 1, on: 2, off: 2, nav: 2, theme: 3 };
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

export function sfx(kind: SfxKind) {
  hydrate();
  if (state.muted || !ctx || !sfxGain || ctx.state !== "running") return;
  const c = ctx;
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
    oscs.push(tone(c, voice, t, 1500, 900, 0.05, 0.05));
  } else if (kind === "nav") {
    oscs.push(tone(c, voice, t, 320, 640, 0.22, 0.035, "triangle"));
    oscs.push(tone(c, voice, t + 0.05, 960, 1280, 0.14, 0.018));
  } else if (kind === "theme") {
    oscs.push(tone(c, voice, t, 660, 660, 0.14, 0.05));
    oscs.push(tone(c, voice, t + 0.09, 990, 990, 0.2, 0.045));
  } else if (kind === "on") {
    oscs.push(tone(c, voice, t, 520, 520, 0.12, 0.045));
    oscs.push(tone(c, voice, t + 0.08, 780, 780, 0.16, 0.045));
  } else {
    oscs.push(tone(c, voice, t, 780, 780, 0.1, 0.04));
    oscs.push(tone(c, voice, t + 0.07, 520, 520, 0.14, 0.04));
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
const serverState: State = { music: false, muted: false, loading: false, error: false };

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
