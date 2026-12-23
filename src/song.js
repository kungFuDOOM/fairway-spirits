// The opening theme: 24 bars at 160 BPM, played live by a tiny synthesised rock band. No files.
// The picture is cut to this grid, so BEAT and BAR are shared with opening.js.
export const BPM = 160, BEAT = 60 / BPM, BAR = BEAT * 4;
export const N = (m) => 440 * Math.pow(2, (m - 69) / 12);

export class Band {
  constructor(audio) {
    const c = (this.c = audio.ctx), out = (this.out = c.createGain()); this.nb = audio.nb; this.rev = audio.rev; out.gain.value = audio.music ? 0.6 : 0; out.connect(audio.master);
    // two amps, hard left and right: drive, then a dull speaker cabinet
    const curve = new Float32Array(1024); for (let i = 0; i < 1024; i++) curve[i] = Math.tanh((i / 511.5 - 1) * 14);
    this.amps = [-0.75, 0.75].map((pan) => {
      const pre = c.createBiquadFilter(), ws = c.createWaveShaper(), body = c.createBiquadFilter(), cab = c.createBiquadFilter(), g = c.createGain(); pre.type = 'highpass'; pre.frequency.value = 110; ws.curve = curve; ws.oversample = '2x'; body.type = 'peaking'; body.frequency.value = 900; body.Q.value = 0.7; body.gain.value = 4; cab.type = 'lowpass'; cab.frequency.value = 3900; cab.Q.value = 0.9; g.gain.value = 0.115;
      pre.connect(ws); ws.connect(body); body.connect(cab); cab.connect(g); if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(out); } else g.connect(out); return pre;
    });
    // lead: dotted-eighth echo
    const lead = (this.leadIn = c.createGain()), d = c.createDelay(1), fb = c.createGain(), wet = c.createGain(); d.delayTime.value = BEAT * 0.75; fb.gain.value = 0.3; wet.gain.value = 0.26; lead.connect(out); lead.connect(d); d.connect(fb); fb.connect(d); d.connect(wet); wet.connect(out); lead.connect(this.rev);
    // choir: saws through three "ah" formants
    this.choirIn = c.createGain(); for (const [f, q, v] of [[760, 7, 1], [1180, 8, 0.7], [2850, 9, 0.35]]) { const b = c.createBiquadFilter(), g = c.createGain(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; g.gain.value = v; this.choirIn.connect(b); b.connect(g); g.connect(out); g.connect(this.rev); }
  }
  env(t, d, v, a = 0.004, hold = 0) { const g = this.c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); if (hold) g.gain.setValueAtTime(v, t + Math.max(a, d * hold)); g.gain.exponentialRampToValueAtTime(0.0001, t + d); return g; }
  osc(type, f, t, d, to, det = 0) { const o = this.c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); o.detune.value = det; o.start(t); o.stop(t + d + 0.03); return o; }
  hiss(t, d, f, type, q, v, a, to, rev) { const s = this.c.createBufferSource(), b = this.c.createBiquadFilter(), g = this.env(t, d, v, a); s.buffer = this.nb; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + d); s.connect(b); b.connect(g); g.connect(this.out); if (rev) g.connect(this.rev); s.start(t, Math.random()); s.stop(t + d + 0.03); }
  hit(o, g, rev) { o.connect(g); g.connect(this.out); if (rev) g.connect(this.rev); }

  kick(t, v = 1) { this.hit(this.osc('sine', 170, t, 0.2, 46), this.env(t, 0.22, 0.62 * v)); this.hiss(t, 0.02, 3200, 'bandpass', 0.7, 0.22 * v); }
  snare(t, v = 1) { this.hit(this.osc('triangle', 235, t, 0.12, 165), this.env(t, 0.13, 0.36 * v)); this.hiss(t, 0.19, 2300, 'bandpass', 0.5, 0.5 * v, 0.002, 1500, 1); this.hiss(t, 0.09, 6500, 'highpass', 0.5, 0.16 * v); }
  hat(t, v = 1, open) { this.hiss(t, open ? 0.2 : 0.04, 8200, 'highpass', 0.6, 0.085 * v); }
  crash(t, v = 1) { this.hiss(t, 1.7, 7000, 'highpass', 0.4, 0.2 * v, 0.002, 4200, 1); this.hiss(t, 0.5, 4200, 'bandpass', 0.8, 0.12 * v); }
  taiko(t, v = 1, f = 74) { this.hit(this.osc('sine', f * 2, t, 0.5, f * 0.72), this.env(t, 0.55, 0.62 * v), 1); this.hiss(t, 0.09, 420, 'lowpass', 0.8, 0.7 * v, 0.002, 150, 1); }
  boom(t, v = 1) { this.hit(this.osc('sine', 96, t, 1.5, 27), this.env(t, 1.6, 0.7 * v)); this.hiss(t, 1.3, 900, 'lowpass', 0.6, 0.5 * v, 0.003, 90, 1); }
  bass(t, m, d, v = 1) { const f = this.c.createBiquadFilter(), g = this.env(t, d, 0.3 * v, 0.005, 0.75); f.type = 'lowpass'; f.Q.value = 2; f.frequency.setValueAtTime(1500, t); f.frequency.exponentialRampToValueAtTime(420, t + 0.16); this.osc('sawtooth', N(m), t, d).connect(f); this.osc('square', N(m - 12), t, d).connect(f); f.connect(g); g.connect(this.out); }
  // Power chord on both amps. mute: a palm-muted chug.
  gtr(t, m, d, mute, v = 1) { this.amps.forEach((amp, s) => { const g = this.env(t, mute ? 0.12 : d, 0.26 * v, 0.003, mute ? 0 : 0.8); for (const n of [m, m + 7, m + 12]) this.osc('sawtooth', N(n), t + s * 0.007, mute ? 0.12 : d, 0, s ? 7 : -6).connect(g); if (mute) { const f = this.c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 620; g.connect(f); f.connect(amp); } else g.connect(amp); }); }
  lead(t, m, d, v = 1, from) {
    const g = this.env(t, d + 0.05, 0.1 * v, 0.012, 0.82), f = this.c.createBiquadFilter(), lfo = this.c.createOscillator(), dep = this.c.createGain(); f.type = 'lowpass'; f.frequency.setValueAtTime(6200, t); f.frequency.linearRampToValueAtTime(3600, t + d); lfo.frequency.value = 5.8; dep.gain.setValueAtTime(0, t); dep.gain.linearRampToValueAtTime(d > 0.3 ? 16 : 0, t + Math.min(d, 0.4)); lfo.connect(dep); lfo.start(t); lfo.stop(t + d + 0.1);
    for (const [ty, det, oct] of [['sawtooth', -9, 0], ['sawtooth', 9, 0], ['square', 0, -12]]) { const o = this.osc(ty, N(m + oct), t, d + 0.05, 0, det); dep.connect(o.detune); if (from) { o.frequency.setValueAtTime(N(from + oct), t); o.frequency.exponentialRampToValueAtTime(N(m + oct), t + 0.07); } o.connect(f); } f.connect(g); g.connect(this.leadIn);
  }
  strings(t, ms, d, v = 1, a = 0.06) { const f = this.c.createBiquadFilter(), g = this.env(t, d + 0.12, 0.034 * v, a, 0.85); f.type = 'lowpass'; f.frequency.value = 3400; for (const m of ms) for (const det of [-8, 8]) this.osc('sawtooth', N(m), t, d + 0.12, 0, det).connect(f); f.connect(g); g.connect(this.out); g.connect(this.rev); }
  choir(t, ms, d, v = 1) { const g = this.env(t, d + 0.2, 0.1 * v, 0.12, 0.8); for (const m of ms) for (const det of [-13, 4, 15]) this.osc('sawtooth', N(m), t, d + 0.2, 0, det).connect(g); g.connect(this.choirIn); }
  koto(t, m, v = 1) { const f = this.c.createBiquadFilter(), g = this.env(t, 1.1, 0.3 * v, 0.002); f.type = 'lowpass'; f.Q.value = 3; f.frequency.setValueAtTime(5200, t); f.frequency.exponentialRampToValueAtTime(500, t + 0.35); this.osc('sawtooth', N(m), t, 1.1).connect(f); this.osc('triangle', N(m + 12), t, 0.6, 0, 4).connect(f); f.connect(g); g.connect(this.out); g.connect(this.rev); this.hiss(t, 0.015, 3600, 'bandpass', 1.5, 0.2 * v); }
  piano(t, m, d, v = 1) { [1, 2, 3, 4.02].forEach((k, i) => this.hit(this.osc(i ? 'sine' : 'triangle', N(m) * k, t, d / (1 + i * 0.6)), this.env(t, d / (1 + i * 0.6), (0.24 * v) / (1 + i * 1.7), 0.003), 1)); }
  riser(t, d, v = 1) { const s = this.c.createBufferSource(), b = this.c.createBiquadFilter(), g = this.c.createGain(); s.buffer = this.nb; s.loop = true; b.type = 'bandpass'; b.Q.value = 1.1; b.frequency.setValueAtTime(400, t); b.frequency.exponentialRampToValueAtTime(8500, t + d); g.gain.setValueAtTime(0.0005, t); g.gain.exponentialRampToValueAtTime(0.34 * v, t + d); g.gain.linearRampToValueAtTime(0, t + d + 0.015); s.connect(b); b.connect(g); g.connect(this.out); s.start(t); s.stop(t + d + 0.05); }
}

// [beat, length in beats, midi note, slide from]
const TUNE = {
  6: [[0, 0.5, 76], [0.5, 1, 81, 79], [1.5, 0.5, 79], [2, 0.5, 76], [2.5, 0.5, 74], [3, 1, 76]],
  7: [[0, 0.5, 74], [0.5, 1, 79, 77], [1.5, 0.5, 76], [2, 0.5, 74], [2.5, 0.5, 72], [3, 1, 74]],
  8: [[0, 0.5, 72], [0.5, 1, 77, 76], [1.5, 0.5, 76], [2, 0.5, 72], [2.5, 0.5, 69], [3, 0.5, 72], [3.5, 0.5, 74]],
  9: [[0, 1.5, 74], [1.5, 0.5, 76], [2, 1, 79], [3, 1, 83, 81]],
  10: [[0, 0.5, 81], [0.5, 0.5, 77], [1, 0.5, 74], [1.5, 1, 81, 79], [2.5, 0.5, 79], [3, 1, 77]],
  11: [[0, 0.5, 79], [0.5, 0.5, 76], [1, 0.5, 71], [1.5, 1, 79, 77], [2.5, 0.5, 81], [3, 1, 83]],
  13: [[2, 0.5, 80], [2.5, 0.5, 83], [3, 0.5, 86], [3.5, 0.5, 88]],
  14: [[0, 1, 84, 81], [1, 0.5, 83], [1.5, 1, 81], [2.5, 0.5, 79], [3, 1, 81]],
  15: [[0, 1, 83], [1, 0.5, 81], [1.5, 1, 79], [2.5, 0.5, 74], [3, 1, 79]],
  16: [[0, 1, 79], [1, 0.5, 83], [1.5, 1, 88, 86], [2.5, 0.5, 86], [3, 1, 83]],
  17: [[0, 1.5, 84], [1.5, 0.5, 83], [2, 0.5, 81], [2.5, 0.5, 79], [3, 0.9, 81]],
  20: [[0, 1, 84, 81], [1, 0.5, 83], [1.5, 0.5, 81], [2, 0.5, 83], [2.5, 1, 86], [3.5, 0.5, 88]],
  21: [[0, 1.5, 88], [1.5, 0.5, 86], [2, 1, 84], [3, 0.5, 83], [3.5, 0.5, 84]],
  22: [[0, 0.5, 81], [0.5, 0.5, 84], [1, 1, 89, 88], [2, 1, 86], [3, 0.5, 83], [3.5, 0.5, 86]],
  23: [[0, 4, 88, 86]],
};
// bar: [[beats, guitar root, strings]]
const Am = [57, 64, 69, 72], F = [53, 60, 65, 69], G = [55, 62, 67, 71], Em = [52, 59, 64, 67], Dm = [50, 57, 62, 65], C = [48, 60, 64, 67], A = [57, 61, 64, 69, 73, 76];
const CHORDS = { 4: [[4, 45, Am]], 5: [[2, 41, F], [2, 43, G]], 6: [[4, 45, Am]], 7: [[4, 43, G]], 8: [[4, 41, F]], 9: [[4, 43, G]], 10: [[4, 38, Dm]], 11: [[4, 40, Em]], 14: [[4, 41, F]], 15: [[4, 43, G]], 16: [[4, 40, Em]], 17: [[4, 45, Am]], 20: [[2, 41, F], [2, 43, G]], 21: [[2, 45, Am], [2, 48, C]], 22: [[2, 41, F], [2, 43, G]] };

function theme(b) {
  const E = [], on = (bar, beat, f) => E.push([bar * BAR + beat * BEAT, f]);
  // 0-3: a koto at dawn, taiko closing in
  [[0, 0, 69], [0, 1, 76], [0, 1.5, 77], [0, 2.5, 72], [0, 3, 71], [0, 3.5, 69], [1, 0, 65], [1, 1, 72], [1, 1.5, 76], [1, 2, 77], [1, 3, 76], [1, 3.5, 72], [2, 0, 74], [2, 0.5, 77], [2, 1, 81], [2, 2, 83], [2, 2.5, 81], [2, 3, 77]].forEach(([r, q, m], i) => on(r, q, (t) => { b.koto(t, m, 0.8); if (i % 6 === 0) b.koto(t, m - 12, 0.7); }));
  on(0, 0, (t) => { b.strings(t, [45, 57, 64], BAR * 2, 0.9, 0.9); b.taiko(t, 0.7); }); on(1, 0, (t) => b.taiko(t, 0.7)); on(2, 0, (t) => { b.strings(t, [50, 57, 65], BAR, 1.1, 0.5); b.taiko(t, 0.9); b.boom(t, 0.4); }); on(2, 2, (t) => b.taiko(t, 0.9)); on(2, 3, (t) => b.taiko(t, 0.6, 96));
  on(3, 0, (t) => { b.boom(t, 0.9); b.choir(t, [52, 59, 64, 68], BEAT * 3.2, 1.1); b.riser(t, BEAT * 3.5, 0.9); }); for (let i = 0; i < 14; i++) on(3, i / 4, (t) => b.taiko(t, 0.3 + (i / 14) * 0.65, i % 4 ? 96 : 74));
  // the band
  for (const k in CHORDS) {
    const bar = +k, chorus = bar >= 14, fast = chorus; let at = 0;
    for (const [len, root, ms] of CHORDS[k]) {
      const a = at; if (chorus || bar === 5) { on(bar, a, (t) => { b.gtr(t, root, len * BEAT * 0.98); b.strings(t, ms.map((m) => m + 12), len * BEAT, 1); }); }
      else { on(bar, a, (t) => b.strings(t, ms, len * BEAT, 0.7)); for (let i = 0; i < len * 2; i++) on(bar, a + i / 2, (t) => b.gtr(t, root, BEAT * 0.9, i !== 0 && i !== 3 && i !== 6, i % 2 ? 0.85 : 1)); }
      for (let i = 0; i < len * 2; i++) on(bar, a + i / 2, (t) => b.bass(t, root - (root > 43 ? 12 : 0) + (chorus && i % 4 === 3 ? 12 : 0), BEAT * 0.46)); at += len;
    }
    for (const q of fast ? [0, 0.5, 1.5, 2, 2.5, 3.5] : [0, 1.5, 2, 2.5]) on(bar, q, (t) => b.kick(t)); for (const q of [1, 3]) on(bar, q, (t) => b.snare(t)); for (let i = 0; i < 8; i++) on(bar, i / 2, (t) => b.hat(t, i % 2 ? 0.8 : 1.1, chorus && !(i % 2)));
    if (chorus || bar % 2 === 0) on(bar, 0, (t) => b.crash(t, chorus ? 0.9 : 0.7)); if (bar > 19) on(bar, 2, (t) => b.crash(t, 0.7));
  }
  on(4, 0, (t) => { b.boom(t); b.crash(t, 1.2); }); on(5, 0, (t) => { b.boom(t, 0.9); b.crash(t, 1.2); }); for (const q of [2.5, 3, 3.5]) on(5, q, (t) => b.snare(t, 0.8)); // the title lands
  for (const q of [0, 0.75, 1.5, 2, 2.75, 3.5]) { on(8, q, (t) => b.taiko(t, 0.8)); on(9, q, (t) => b.taiko(t, 0.8)); } // Daichi shakes the ground
  for (let i = 0; i < 4; i++) on(11, 3 + i / 4, (t) => b.snare(t, 0.5 + i * 0.15));
  // 12-13: half time. The Course rises.
  on(12, 0, (t) => { b.boom(t, 1.1); b.crash(t); b.gtr(t, 41, BAR * 0.96); b.bass(t, 29, BAR * 0.9, 1.1); b.choir(t, [53, 60, 65, 72], BAR, 1.5); }); on(13, 0, (t) => { b.boom(t, 0.9); b.gtr(t, 40, BAR * 0.96); b.bass(t, 28, BAR * 0.9, 1.1); b.choir(t, [52, 59, 68, 76], BAR, 1.6); b.riser(t, BAR * 0.98); });
  for (const bar of [12, 13]) { on(bar, 0, (t) => b.taiko(t)); on(bar, 0.75, (t) => b.taiko(t, 0.7)); on(bar, 1.5, (t) => b.taiko(t, 0.8)); on(bar, 3, (t) => b.taiko(t, 0.8)); } on(12, 2, (t) => b.snare(t, 1.2)); for (let i = 0; i < 12; i++) on(13, 1 + i / 4, (t) => b.snare(t, 0.25 + i * 0.075));
  for (const q of [2, 2.5, 3, 3.25, 3.5, 3.75]) on(17, q, (t) => b.snare(t, 0.7));
  // 18-19: everything stops for one putt
  on(18, 0, (t) => { b.boom(t, 0.8); b.crash(t, 0.7); b.strings(t, [53, 60, 67, 69], BAR * 1.5, 0.8, 0.4); }); for (const [bar, q, m] of [[18, 0, 72], [18, 1, 76], [18, 2, 79], [18, 3, 76], [19, 0, 79], [19, 1, 81], [19, 2, 84]]) on(bar, q, (t) => b.piano(t, m, 1.6, 0.9)); on(18, 0, (t) => b.piano(t, 53, 2.6)); on(19, 0, (t) => b.piano(t, 55, 2.2));
  for (const [bar, q] of [[18, 1], [18, 3], [19, 1]]) { on(bar, q, (t) => b.kick(t, 0.75)); on(bar, q + 0.4, (t) => b.kick(t, 0.5)); } on(19, 1, (t) => b.riser(t, BEAT * 2.2, 0.5));
  // 20-23: last chorus, major-chord landing
  on(20, 0, (t) => { b.boom(t); b.crash(t, 1.2); }); for (const bar of [20, 21, 22]) on(bar, 0, (t) => b.choir(t, bar === 21 ? [57, 64, 72] : [53, 60, 69], BAR, 0.8)); for (const q of [3, 3.25, 3.5, 3.75]) on(22, q, (t) => b.snare(t, 0.95));
  on(23, 0, (t) => { b.boom(t, 1.2); b.crash(t, 1.3); b.kick(t); b.gtr(t, 45, BAR * 1.35); b.bass(t, 33, BAR * 1.3); b.strings(t, A, BAR * 1.35, 1.3); b.choir(t, [57, 64, 69, 73], BAR * 1.25, 1.1); }); for (let i = 0; i < 8; i++) on(23, i / 4, (t) => b.taiko(t, 0.7 - i * 0.07)); [81, 85, 88, 93, 97, 100].forEach((m, i) => on(23, 0.5 + i / 4, (t) => b.koto(t, m, 0.55)));
  for (const k in TUNE) for (const [q, d, m, from] of TUNE[k]) on(+k, q, (t) => b.lead(t, m, d * BEAT * 0.96, +k >= 14 ? 1.15 : 1, from));
  return E.sort((x, y) => x[0] - y[0]);
}

export class Song {
  constructor(audio, score = theme) { this.b = new Band(audio); this.c = audio.ctx; this.E = score(this.b); this.i = 0; this.t0 = this.c.currentTime + 0.12; }
  get time() { return this.c.currentTime - this.t0; }
  // Look-ahead scheduler. Notes that are already late (a hitch) are dropped, never bunched up.
  tick() { const n = this.time; while (this.i < this.E.length && this.E[this.i][0] < n + 0.35) { const [t, f] = this.E[this.i++]; if (t > n - 0.06) f(this.t0 + Math.max(t, n)); } }
  stop(s = 0.3) { const g = this.b.out.gain, t = this.c.currentTime; this.i = this.E.length; g.cancelScheduledValues(t); g.setTargetAtTime(0, t, s / 3); setTimeout(() => this.b.out.disconnect(), s * 1000 + 400); }
}
