import { usePlayerStore } from "../store/usePlayerStore";

export type SoundName =
  | "tap"
  | "success"
  | "pin-fall"
  | "bubble"
  | "rain"
  | "sticker"
  | "retry"
  | "whoosh";

let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

type Tone = {
  freq: number;
  dur: number;
  type: OscillatorType;
  gain?: number;
  slideTo?: number;
  delay?: number;
};

const recipes: Record<SoundName, Tone[]> = {
  tap: [{ freq: 660, dur: 0.09, type: "sine", gain: 0.16 }],
  success: [
    { freq: 523, dur: 0.12, type: "triangle", gain: 0.18 },
    { freq: 784, dur: 0.16, type: "triangle", gain: 0.18, delay: 0.09 },
  ],
  "pin-fall": [{ freq: 320, dur: 0.12, type: "sine", gain: 0.14, slideTo: 180 }],
  bubble: [{ freq: 440, dur: 0.14, type: "sine", gain: 0.12, slideTo: 720 }],
  rain: [{ freq: 240, dur: 0.3, type: "sine", gain: 0.08, slideTo: 200 }],
  sticker: [
    { freq: 659, dur: 0.12, type: "triangle", gain: 0.2 },
    { freq: 880, dur: 0.12, type: "triangle", gain: 0.2, delay: 0.1 },
    { freq: 1175, dur: 0.22, type: "triangle", gain: 0.2, delay: 0.2 },
  ],
  retry: [{ freq: 392, dur: 0.16, type: "sine", gain: 0.13, slideTo: 440 }],
  whoosh: [{ freq: 180, dur: 0.25, type: "sawtooth", gain: 0.06, slideTo: 520 }],
};

export function playSound(name: SoundName): void {
  const { settings } = usePlayerStore.getState();
  if (!settings.soundEnabled) return;
  const audio = getCtx();
  if (!audio) return;

  for (const tone of recipes[name]) {
    const osc = audio.createOscillator();
    const g = audio.createGain();
    const start = audio.currentTime + (tone.delay ?? 0);
    const peak = tone.gain ?? 0.15;

    osc.type = tone.type;
    osc.frequency.setValueAtTime(tone.freq, start);
    if (tone.slideTo) {
      osc.frequency.exponentialRampToValueAtTime(
        tone.slideTo,
        start + tone.dur
      );
    }
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(peak, start + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, start + tone.dur);

    osc.connect(g).connect(audio.destination);
    osc.start(start);
    osc.stop(start + tone.dur + 0.02);
  }
}

/** Called on first user gesture to unlock audio on mobile. */
export function unlockAudio(): void {
  getCtx();
}
