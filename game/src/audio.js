// audio.js — tiny WebAudio synth: card snap, counter chime, win flourish. No files.
let ctx = null;
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
function tone(freq, dur = 0.12, type = "triangle", gain = 0.08, when = 0) {
  const a = ac(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + when;
  o.type = type; o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur);
}
export const sfx = {
  play: () => { tone(520, 0.09, "square", 0.05); tone(780, 0.12, "triangle", 0.07, 0.05); },
  counter: () => { [660, 880, 1320].forEach((f, i) => tone(f, 0.16, "triangle", 0.09, i * 0.07)); },
  hurt: () => tone(160, 0.22, "sawtooth", 0.06),
  win: () => { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.28, "triangle", 0.1, i * 0.12)); },
  lose: () => { [392, 330, 262].forEach((f, i) => tone(f, 0.3, "triangle", 0.09, i * 0.16)); },
  boon: () => { [784, 988, 1175].forEach((f, i) => tone(f, 0.2, "sine", 0.1, i * 0.09)); },
};
