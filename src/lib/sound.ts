type SoundName = "roll" | "tick" | "bust" | "hold" | "win";

const STORAGE_KEY = "sound-muted";
const listeners = new Set<() => void>();

let ctx: AudioContext | null = null;

function readMuted(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

let muted = typeof window !== "undefined" ? readMuted() : false;

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getMuted(): boolean {
  return muted;
}

export function setMuted(value: boolean): void {
  muted = value;
  try {
    localStorage.setItem(STORAGE_KEY, value ? "1" : "0");
  } catch {
    // ذخیره‌سازی در دسترس نیست؛ فقط تا بستن صفحه یادش می‌ماند
  }
  listeners.forEach((listener) => listener());
}

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;

  if (!ctx) {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }

  if (ctx.state === "suspended") {
    void ctx.resume();
  }
  return ctx;
}

type ToneOptions = {
  freq: number;
  start?: number;
  duration: number;
  type?: OscillatorType;
  gain?: number;
  endFreq?: number;
};

function tone(
  c: AudioContext,
  { freq, start = 0, duration, type = "sine", gain = 0.15, endFreq }: ToneOptions,
) {
  const t = c.currentTime + start;
  const osc = c.createOscillator();
  const amp = c.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (endFreq) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, t + duration);
  }

  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.01);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + duration);

  osc.connect(amp).connect(c.destination);
  osc.start(t);
  osc.stop(t + duration + 0.02);
}

function click(c: AudioContext, start: number) {
  const t = c.currentTime + start;
  const length = Math.floor(c.sampleRate * 0.03);
  const buffer = c.createBuffer(1, length, c.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < length; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  }

  const source = c.createBufferSource();
  const filter = c.createBiquadFilter();
  const amp = c.createGain();

  source.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.value = 1800;
  amp.gain.value = 0.35;

  source.connect(filter).connect(amp).connect(c.destination);
  source.start(t);
}

export function playSound(name: SoundName): void {
  if (muted) return;
  const c = getContext();
  if (!c) return;

  switch (name) {
    case "roll":
      [0, 0.08, 0.16, 0.25, 0.35, 0.47, 0.6].forEach((t) => click(c, t));
      break;

    case "tick":
      tone(c, { freq: 520, duration: 0.12, type: "triangle", gain: 0.18 });
      tone(c, { freq: 780, start: 0.07, duration: 0.14, type: "triangle", gain: 0.14 });
      break;

    case "bust":
      tone(c, { freq: 320, endFreq: 80, duration: 0.5, type: "sawtooth", gain: 0.12 });
      break;

    case "hold":
      tone(c, { freq: 988, duration: 0.1, type: "square", gain: 0.07 });
      tone(c, { freq: 1319, start: 0.09, duration: 0.3, type: "square", gain: 0.07 });
      break;

    case "win":
      [523, 659, 784, 1047].forEach((freq, i) => {
        tone(c, { freq, start: i * 0.14, duration: 0.25, type: "triangle", gain: 0.18 });
      });
      tone(c, { freq: 1047, start: 0.6, duration: 0.7, type: "triangle", gain: 0.2 });
      break;
  }
}
