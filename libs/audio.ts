// ==========================================
// Global Audio Manager (Web Audio API)
// ==========================================

let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let mutedState = false;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (audioCtx) return audioCtx;

  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctor) return null;

  audioCtx = new Ctor();
  masterGain = audioCtx.createGain();
  // மாஸ்டர் வால்யூம் (0.5)
  masterGain.gain.value = mutedState ? 0 : 0.5;
  masterGain.connect(audioCtx.destination);
  return audioCtx;
}

/** யூசர் முதல் தடவை கிளிக் பண்ணும் போது ஆடியோவை ஆன் பண்ண இதை கூப்பிடணும் */
export function unlockAudio() {
  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
}

/** சவுண்டை மியூட் அல்லது அன்மியூட் பண்ண */
export function setSfxMuted(muted: boolean) {
  mutedState = muted;
  if (masterGain) {
    masterGain.gain.value = muted ? 0 : 0.5;
  }
}

// --------------------------------------------------
// சவுண்ட் ஜெனரேட் பண்ற பேசிக் ஃபங்ஷன்
// --------------------------------------------------
interface ToneOptions {
  freq: number;
  duration: number;
  type?: OscillatorType;
  volume?: number;
  delay?: number;
  sweepTo?: number;
}

function playTone({
  freq,
  duration,
  type = "square",
  volume = 0.3,
  delay = 0,
  sweepTo,
}: ToneOptions) {
  const ctx = getCtx();
  if (!ctx || !masterGain) return;
  if (ctx.state === "suspended") ctx.resume().catch(() => {});

  const startAt = ctx.currentTime + delay + 0.01;
  const endAt = startAt + duration;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startAt);
  if (sweepTo !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(1, sweepTo), endAt);
  }

  // சவுண்ட் வால்யூம் அட்டாக் மற்றும் டிகே
  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, endAt);

  osc.connect(gain).connect(masterGain);
  osc.start(startAt);
  osc.stop(endAt + 0.02);
}

// ==========================================
// Public SFX API (கேம்ஸ்ல இதை கூப்பிடலாம்)
// ==========================================
export const sfx = {
  /** காயின் சுத்துறது அல்லது கார்டு பிளிப் ஆகும் போது (Short click) */
  lock() {
    playTone({ freq: 220, duration: 0.06, type: "square", volume: 0.2 });
  },

  /** பொருள் நகரும் போது (Soft click) */
  move() {
    playTone({ freq: 180, duration: 0.03, type: "square", volume: 0.1 });
  },

  /** 2048 டைல்ஸ் மெர்ஜ் ஆகும் போது (Pleasant blip) */
  merge() {
    playTone({ freq: 440, duration: 0.06, type: "triangle", volume: 0.25 });
    playTone({ freq: 660, duration: 0.08, type: "triangle", volume: 0.25, delay: 0.04 });
  },

  /** வெற்றி பெற்றால் (Happy chime) */
  win() {
    playTone({ freq: 523, duration: 0.10, type: "triangle", volume: 0.3 });
    playTone({ freq: 784, duration: 0.15, type: "triangle", volume: 0.3, delay: 0.10 });
    playTone({ freq: 1047, duration: 0.25, type: "triangle", volume: 0.3, delay: 0.22 });
  },

  /** தோற்றால் (Sad beep) */
  lose() {
    playTone({ freq: 300, duration: 0.15, type: "sawtooth", volume: 0.3 });
    playTone({ freq: 200, duration: 0.3, type: "sawtooth", volume: 0.3, delay: 0.15, sweepTo: 100 });
  },

  /** கேம் ஓவர் ஆனால் */
  gameOver() {
    playTone({ freq: 523, duration: 0.15, type: "sawtooth", volume: 0.3 });
    playTone({ freq: 392, duration: 0.15, type: "sawtooth", volume: 0.3, delay: 0.14 });
    playTone({ freq: 261, duration: 0.4, type: "sawtooth", volume: 0.3, delay: 0.28, sweepTo: 130 });
  },
    /** பகடை உருளும் போது வர்ற சவுண்ட் (Rolling clatter) */
  diceRoll() {
    playTone({ freq: 300, duration: 0.05, type: "square", volume: 0.2 });
    playTone({ freq: 400, duration: 0.05, type: "square", volume: 0.2, delay: 0.06 });
    playTone({ freq: 350, duration: 0.05, type: "square", volume: 0.2, delay: 0.12 });
    playTone({ freq: 450, duration: 0.05, type: "square", volume: 0.2, delay: 0.18 });
  },

  /** லக்கி நம்பர் விழுந்தா வர்ற மேஜிகல் சவுண்ட் */
  sparkle() {
    playTone({ freq: 880, duration: 0.08, type: "triangle", volume: 0.25 });
    playTone({ freq: 1108, duration: 0.08, type: "triangle", volume: 0.25, delay: 0.06 });
    playTone({ freq: 1318, duration: 0.15, type: "triangle", volume: 0.25, delay: 0.12 });
  },
    fanfare() {
    playTone({ freq: 523, duration: 0.1, type: "square", volume: 0.3 });
    playTone({ freq: 659, duration: 0.1, type: "square", volume: 0.3, delay: 0.1 });
    playTone({ freq: 784, duration: 0.1, type: "square", volume: 0.3, delay: 0.2 });
    playTone({ freq: 1047, duration: 0.4, type: "square", volume: 0.3, delay: 0.3 });
  },
};