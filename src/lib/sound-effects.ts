let audioContext: AudioContext | null = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  audioContext ??= new AudioContext();
  return audioContext;
}

export function unlockSound() {
  const context = getAudioContext();
  if (context?.state === "suspended") void context.resume();
}

function tone(frequency: number, duration: number, volume: number, type: OscillatorType) {
  const context = getAudioContext();
  if (!context || context.state !== "running") return;

  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const now = context.currentTime;

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + duration + 0.02);
}

export function playClickSound() {
  tone(520, 0.055, 0.025, "sine");
}

export function playTypingSound(index = 0) {
  tone(170 + (index % 3) * 22, 0.045, 0.018, "square");
}
