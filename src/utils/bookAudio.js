// Optional Web Audio sound effects and gentle procedural background music.
// No external audio files or tracking. Created only after an explicit user gesture.

let ctx = null;
let musicNodes = null;
let musicTimer = null;

function ensureContext() {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) ctx = new AudioCtx();
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

export function playChime() {
  const ac = ensureContext();
  if (!ac) return;
  const now = ac.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now + i * 0.085);
    gain.gain.setValueAtTime(0.0001, now + i * 0.085);
    gain.gain.exponentialRampToValueAtTime(0.07, now + i * 0.085 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.085 + 0.75);
    osc.connect(gain).connect(ac.destination);
    osc.start(now + i * 0.085);
    osc.stop(now + i * 0.085 + 0.8);
  });
}

export function playPageTurn() {
  const ac = ensureContext();
  if (!ac) return;
  const now = ac.currentTime;
  const length = Math.floor(ac.sampleRate * 0.28);
  const buffer = ac.createBuffer(1, length, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    const env = Math.sin((i / length) * Math.PI) ** 1.6;
    data[i] = (Math.random() * 2 - 1) * env * 0.28;
  }
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(900, now);
  filter.frequency.exponentialRampToValueAtTime(2600, now + 0.24);
  filter.Q.value = 0.9;
  const gain = ac.createGain();
  gain.gain.setValueAtTime(0.11, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
  src.connect(filter).connect(gain).connect(ac.destination);
  src.start(now);
}

const MELODY = [261.63, 329.63, 392.0, 523.25, 493.88, 392.0, 329.63, 293.66];

function scheduleNote(freq, when) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, when);
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(0.022, when + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + 1.9);
  osc.connect(gain).connect(ctx.destination);
  osc.start(when);
  osc.stop(when + 2);
}

export function startMusic() {
  const ac = ensureContext();
  if (!ac || musicTimer) return;
  let step = 0;
  const tick = () => {
    if (!ctx) return;
    const now = ctx.currentTime + 0.05;
    scheduleNote(MELODY[step % MELODY.length], now);
    if (step % 4 === 0) scheduleNote(MELODY[step % MELODY.length] / 2, now);
    step++;
  };
  tick();
  musicTimer = setInterval(tick, 1750);
}

export function stopMusic() {
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
  if (musicNodes) {
    try { musicNodes.forEach((n) => n.stop()); } catch { /* already stopped */ }
    musicNodes = null;
  }
}
