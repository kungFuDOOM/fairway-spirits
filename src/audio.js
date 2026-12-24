// All sound is synthesised with Web Audio. No files.
import { clamp } from './util.js';
const N = (m) => 440 * Math.pow(2, (m - 69) / 12);
// One tune per hole: tempo, scale, bass roots, lead voice.
const SCORE = {
  title: [92, [57, 60, 62, 64, 67, 69, 72, 74, 76], [45, 41, 48, 43], 'triangle'],
  sakura: [100, [62, 64, 67, 69, 71, 74, 76, 79, 81], [50, 47, 43, 45], 'triangle'],
  cliff: [112, [57, 58, 62, 64, 65, 69, 70, 74, 76], [45, 46, 41, 38], 'triangle'],
  neon: [122, [57, 60, 62, 63, 67, 69, 72, 75, 79], [45, 45, 41, 43], 'square'],
  maple: [88, [57, 60, 62, 64, 67, 69, 72, 74, 79], [45, 43, 41, 40], 'triangle'],
  marsh: [80, [60, 62, 65, 67, 70, 72, 74, 77, 79], [48, 46, 41, 43], 'triangle'],
  frost: [96, [64, 66, 69, 71, 73, 76, 78, 81, 83], [45, 40, 42, 38], 'triangle'],
  dune: [108, [57, 58, 61, 62, 64, 69, 70, 73, 76], [45, 46, 45, 43], 'triangle'],
  ember: [128, [52, 55, 57, 58, 60, 64, 67, 69, 70], [40, 40, 43, 41], 'square'],
  crown: [132, [60, 62, 64, 67, 69, 72, 74, 76, 79, 84], [48, 43, 45, 41], 'triangle'],
  koi: [94, [62, 64, 66, 69, 71, 74, 76, 78, 81], [50, 47, 43, 45], 'triangle'],
  raijin: [138, [50, 53, 55, 57, 60, 62, 65, 67, 69], [38, 38, 41, 36], 'square'],
  coral: [70, [65, 67, 69, 71, 72, 76, 77, 79, 84], [41, 45, 43, 48], 'triangle'],
  clock: [120, [60, 62, 63, 67, 68, 72, 74, 75, 79], [48, 44, 41, 43], 'triangle'],
  castle: [102, [52, 54, 55, 59, 60, 64, 66, 67, 71], [40, 36, 45, 47], 'triangle'],
  glow: [76, [61, 64, 66, 68, 71, 73, 76, 78, 80], [49, 45, 42, 44], 'triangle'],
  bone: [84, [50, 51, 54, 55, 57, 62, 63, 66, 67], [38, 39, 38, 36], 'triangle'],
  eclipse: [66, [59, 61, 62, 66, 67, 71, 73, 74, 78], [47, 43, 40, 42], 'triangle'],
  root: [126, [60, 64, 67, 69, 71, 72, 76, 79, 81, 84], [48, 53, 45, 43], 'triangle'],
};
const SEED = { maple: 11, marsh: 14, frost: 17, dune: 19, ember: 23, crown: 29, koi: 31, raijin: 37, coral: 41, clock: 43, castle: 47, glow: 53, bone: 59, eclipse: 61, root: 67 };
const MAJOR = ['sakura', 'frost', 'crown', 'koi', 'coral', 'root'], DRUMS = { raijin: 1, castle: 1 }; // DRUMS: a taiko line under the tune
const PULSE = { neon: 1, ember: 1, raijin: 1 }; // driving saw bass
class Audio {
  constructor() { this.muted = false; this.music = true; try { this.muted = localStorage.getItem('fs-mute') === '1'; this.music = localStorage.getItem('fs-music') !== '0'; } catch { /* storage blocked */ } this.theme = 'title'; this.step = 0; }
  unlock() {
    if (this.ctx) { if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {}); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = (this.ctx = new C());
    this.master = c.createGain(); this.master.gain.value = this.muted ? 0 : 0.8; const cp = c.createDynamicsCompressor(); cp.threshold.value = -14; cp.ratio.value = 5; this.master.connect(cp); cp.connect(c.destination);
    this.sfx = c.createGain(); this.sfx.connect(this.master); this.mus = c.createGain(); this.mus.gain.value = this.music ? 0.32 : 0; this.mus.connect(this.master);
    const len = c.sampleRate * 2, b = (this.nb = c.createBuffer(1, len, c.sampleRate)), d = b.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const ir = c.createBuffer(2, c.sampleRate * 1.6, c.sampleRate); for (let k = 0; k < 2; k++) { const q = ir.getChannelData(k); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 3); } this.rev = c.createConvolver(); this.rev.buffer = ir; const rg = c.createGain(); rg.gain.value = 0.35; this.rev.connect(rg); rg.connect(this.master);
    // looping weather beds
    const bed = (f, q, type) => { const s = c.createBufferSource(); s.buffer = b; s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(this.sfx); s.start(); return { g, fl }; };
    this.windBed = bed(420, 1.6, 'bandpass'); this.rainBed = bed(2600, 0.4, 'highpass'); this.next = c.currentTime + 0.1; if (c.state !== 'running') c.resume().catch(() => {});
  }
  setMute(m) { this.muted = m; try { localStorage.setItem('fs-mute', m ? '1' : '0'); } catch { /* */ } if (this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.8, this.ctx.currentTime, 0.03); }
  setMusic(m) { this.music = m; if (this.ctx) this.mus.gain.cancelScheduledValues(this.ctx.currentTime); try { localStorage.setItem('fs-music', m ? '1' : '0'); } catch { /* */ } if (this.ctx) this.mus.gain.setTargetAtTime(m ? 0.32 : 0, this.ctx.currentTime, 0.1); }
  weather(wind, rain) { if (!this.ctx) return; const t = this.ctx.currentTime; this.windBed.g.gain.setTargetAtTime(clamp((wind - 2) / 14, 0, 0.5) * 0.35, t, 0.3); this.windBed.fl.frequency.setTargetAtTime(300 + wind * 45, t, 0.4); this.rainBed.g.gain.setTargetAtTime(rain * 0.07, t, 0.4); }
  tone(f, d, o = {}) { const c = this.ctx; if (!c) return; const t = c.currentTime + (o.at || 0), s = c.createOscillator(), g = c.createGain(); s.type = o.type || 'sine'; s.frequency.setValueAtTime(f, t); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + d); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(o.v ?? 0.3, t + (o.a ?? 0.004)); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(g); g.connect(o.bus || this.sfx); if (o.rev) g.connect(this.rev); s.start(t); s.stop(t + d + 0.02); }
  noise(d, o = {}) { const c = this.ctx; if (!c) return; const t = c.currentTime + (o.at || 0), s = c.createBufferSource(); s.buffer = this.nb; s.loop = true; const f = c.createBiquadFilter(); f.type = o.type || 'bandpass'; f.Q.value = o.q ?? 1; f.frequency.setValueAtTime(o.f || 1000, t); if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + d); const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(o.v ?? 0.3, t + (o.a ?? 0.003)); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(f); f.connect(g); g.connect(o.bus || this.sfx); if (o.rev) g.connect(this.rev); s.start(t, Math.random()); s.stop(t + d + 0.02); }
  // Filtered saw pair: a small synth brass section.
  brass(m, d, o = {}) {
    const c = this.ctx; if (!c) return; const t = c.currentTime + (o.at || 0), g = c.createGain(), f = c.createBiquadFilter(), v = o.v ?? 0.12, cut = o.cut ?? 2600; f.type = 'lowpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(cut * 0.25, t); f.frequency.linearRampToValueAtTime(cut, t + 0.05); f.frequency.exponentialRampToValueAtTime(cut * 0.4, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.02); g.gain.setValueAtTime(v * 0.85, t + d * 0.55); g.gain.exponentialRampToValueAtTime(0.0001, t + d); f.connect(g); g.connect(this.sfx); if (o.rev) g.connect(this.rev);
    for (const cents of [-7, 7]) { const s = c.createOscillator(); s.type = 'sawtooth'; s.detune.value = cents; s.frequency.setValueAtTime(N(m), t); if (o.bend) s.frequency.linearRampToValueAtTime(N(m + o.bend), t + d); s.connect(f); s.start(t); s.stop(t + d + 0.02); }
  }
  // Dip the score under a fanfare, then bring it back.
  duck(s) { if (!this.ctx || !this.music) return; const t = this.ctx.currentTime, g = this.mus.gain; g.cancelScheduledValues(t); g.setTargetAtTime(0.07, t, 0.05); g.setTargetAtTime(0.32, t + s, 0.35); }
  // Hole-out jingle. k is holeCall().hype: 0 is a wry little trombone, 4 is the full parade.
  fanfare(k) {
    if (!this.ctx) return; const B = (...a) => this.brass(...a), T = (...a) => this.tone(...a), Z = (...a) => this.noise(...a);
    const chime = (ms, at, gap, v) => ms.forEach((m, i) => { T(N(m), 0.5, { type: 'triangle', v, at: at + i * gap, rev: 1 }); T(N(m + 12), 0.22, { v: v * 0.4, at: at + i * gap, rev: 1 }); });
    const chord = (ms, at, d, v) => ms.forEach((m) => B(m, d, { at, v, rev: 1 })), boom = (at, v) => { T(130, 0.32, { to: 48, v, at }); Z(0.05, { f: 1800, v: v * 0.4, at }); }, crash = (at, v) => Z(1.1, { f: 6200, to: 3800, q: 0.4, v, at, type: 'highpass' });
    this.duck([0.9, 1, 1.7, 2.1, 3][k]);
    if (k === 0) { B(62, 0.17, { v: 0.09, cut: 1300 }); B(61, 0.17, { v: 0.09, cut: 1200, at: 0.2 }); B(60, 0.5, { v: 0.1, cut: 1100, at: 0.4, bend: -1.6 }); T(320, 0.16, { type: 'triangle', to: 640, v: 0.12, at: 0.98 }); return; }
    if (k === 1) { chord([67, 71], 0, 0.14, 0.06); chord([67, 72, 76], 0.16, 0.6, 0.06); chime([84, 88, 91], 0.18, 0.07, 0.12); return; }
    boom(0, 0.4); [67, 67, 67].forEach((m, i) => chord([m, m + 5], i * 0.1, 0.1, 0.07)); chord([72, 76, 79], 0.32, k > 2 ? 0.42 : 0.85, 0.075); boom(0.32, 0.5); crash(0.32, 0.05 + k * 0.02); chime([84, 88, 91, 96], 0.36, 0.06, 0.12);
    if (k > 2) { chord([74, 77, 81], 0.74, 0.2, 0.075); chord([76, 79, 84], 0.96, k > 3 ? 0.5 : 1, 0.085); boom(0.96, 0.5); chime([88, 91, 96, 100, 103], 1, 0.055, 0.12); }
    if (k > 3) { chord([77, 81, 84], 1.46, 0.22, 0.08); chord([79, 83, 86], 1.7, 0.22, 0.08); chord([72, 79, 84, 88], 1.94, 1.3, 0.085); B(48, 1.3, { at: 1.94, v: 0.12 }); boom(1.94, 0.6); boom(2.12, 0.35); crash(1.94, 0.14); chime([84, 88, 91, 96, 100, 103, 108], 1.98, 0.06, 0.12); }
  }
  play(n, k = 1) {
    if (!this.ctx) return; const T = (...a) => this.tone(...a), Z = (...a) => this.noise(...a), r = 0.95 + Math.random() * 0.1;
    switch (n) {
      case 'hit': Z(0.05, { f: 3800 * r, q: 0.8, v: 0.8 * k }); T(1650 * r, 0.09, { type: 'triangle', to: 700, v: 0.5 * k }); T(210, 0.14, { to: 70, v: 0.6 * k }); Z(0.35, { f: 2400, to: 500, v: 0.12 * k, at: 0.03, rev: 1 }); break;
      case 'spirit': T(120, 0.7, { type: 'sawtooth', to: 40, v: 0.4 }); Z(0.9, { f: 600, to: 5200, v: 0.35, rev: 1 }); for (const m of [64, 71, 76, 83]) T(N(m), 0.9, { type: 'triangle', v: 0.14, rev: 1 }); break;
      case 'putt': T(950 * r, 0.06, { type: 'triangle', to: 520, v: 0.45 }); Z(0.03, { f: 2600, v: 0.3 }); break;
      case 'whoosh': Z(0.32, { f: 500, to: 2600, q: 1.4, v: 0.4, a: 0.12 }); break;
      case 'gale': Z(1.5, { f: 240, to: 1500, q: 2.2, v: 0.6, a: 0.45, rev: 1 }); Z(1.1, { f: 900, to: 400, q: 3, v: 0.25, a: 0.5, at: 0.3 }); break;
      case 'bounce': T(230 * r, 0.09, { to: 110, v: 0.35 * k }); Z(0.05, { f: 900, v: 0.2 * k }); break;
      case 'sand': Z(0.28, { f: 1500, to: 420, q: 0.6, v: 0.6 }); T(110, 0.18, { to: 45, v: 0.5 }); break;
      case 'splash': Z(0.55, { f: 1800, to: 380, q: 0.6, v: 0.65, rev: 1 }); for (let i = 0; i < 6; i++) T(500 + Math.random() * 900, 0.09, { to: 1500, v: 0.1, at: 0.12 + i * 0.07 }); break;
      case 'sizzle': Z(1.1, { f: 5200, to: 1500, q: 0.5, v: 0.5, rev: 1 }); Z(0.4, { f: 300, to: 90, q: 0.7, v: 0.6 }); T(140, 0.4, { to: 46, v: 0.4 }); break;
      case 'tree': for (let i = 0; i < 4; i++) Z(0.09, { f: 2400 + Math.random() * 2200, v: 0.3, at: i * 0.045 }); T(320, 0.07, { type: 'square', to: 150, v: 0.12 }); break;
      case 'pin': T(1900, 0.5, { type: 'triangle', v: 0.3, rev: 1 }); T(2850, 0.35, { v: 0.15, rev: 1 }); break;
      case 'cup': [0, 0.085, 0.155, 0.21, 0.255, 0.29].forEach((a, i) => { const q = 1 - i * 0.14, f = (i % 2 ? 1720 : 2080) * r; T(f, 0.09, { type: 'triangle', v: 0.24 * q, at: a }); T(f * 1.52, 0.05, { type: 'square', v: 0.045 * q, at: a }); Z(0.02, { f: 3400, q: 1.6, v: 0.34 * q, at: a }); T(520 - i * 30, 0.05, { type: 'triangle', v: 0.16 * q, at: a }); }); T(190, 0.2, { to: 88, v: 0.5, at: 0.33 }); if (k > 1) T(96, 0.5, { to: 34, v: 0.16 * k }); break;
      case 'lip': T(1300, 0.09, { type: 'triangle', v: 0.3 }); T(880, 0.14, { type: 'triangle', v: 0.25, at: 0.08 }); break;
      case 'tick': T(1100, 0.035, { type: 'square', v: 0.07 }); break;
      case 'tap': T(720, 0.06, { type: 'triangle', to: 1050, v: 0.2 }); break;
      case 'lock': T(880, 0.08, { type: 'square', v: 0.13 }); T(1320, 0.1, { type: 'square', v: 0.1, at: 0.04 }); break;
      case 'perfect': [76, 83, 88].forEach((m, i) => T(N(m), 0.4, { type: 'triangle', v: 0.2, at: i * 0.05, rev: 1 })); break;
      case 'power': [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => T(N(m), 0.45, { type: 'sawtooth', v: 0.055, at: i * 0.035, rev: 1 })); T(70, 0.6, { type: 'sawtooth', to: 280, v: 0.2 }); break;
      case 'bloom': T(55, 0.9, { type: 'sawtooth', to: 95, v: 0.4 }); Z(0.9, { f: 180, to: 700, q: 0.8, v: 0.5, a: 0.25 }); break;
      case 'grow': for (let i = 0; i < 8; i++) T(180 + i * 75, 0.16, { type: 'triangle', to: 260 + i * 110, v: 0.13, at: i * 0.055 }); Z(0.7, { f: 2600, to: 4200, v: 0.16, a: 0.3 }); break;
      case 'warp': T(150, 1.1, { to: 420, v: 0.35, a: 0.2 }); T(156, 1.1, { to: 400, v: 0.3, a: 0.2, type: 'triangle' }); break;
      case 'thunder': Z(0.12, { f: 3200, q: 0.5, v: 0.8 }); Z(1.8, { f: 260, to: 60, q: 0.6, v: 0.9, a: 0.04, rev: 1, type: 'lowpass' }); break;
      case 'cheer': Z(1.9, { f: 1150, to: 1500, q: 0.7, v: 0.32 * k, a: 0.35, rev: 1 }); for (let i = 0; i < 14; i++) T(420 + Math.random() * 520, 0.35, { type: 'sawtooth', to: 600 + Math.random() * 400, v: 0.018 * k, at: 0.1 + Math.random() * 0.8, rev: 1 }); for (let i = 0; i < 22; i++) Z(0.03, { f: 1500 + Math.random() * 900, v: 0.13 * k, at: 0.2 + Math.random() * 1.6 }); break;
      case 'gasp': Z(0.75, { f: 700, to: 1700, q: 1.6, v: 0.32, a: 0.3, rev: 1 }); for (let i = 0; i < 6; i++) T(330 + i * 35, 0.7, { type: 'sawtooth', to: 240 + i * 22, v: 0.02, a: 0.15, at: 0.2 }); break;
      case 'win': [67, 72, 76, 79, 84].forEach((m, i) => { T(N(m), 0.55, { type: 'square', v: 0.07, at: i * 0.1, rev: 1 }); T(N(m - 12), 0.55, { type: 'triangle', v: 0.16, at: i * 0.1 }); }); break;
      case 'lose': [67, 63, 60, 55].forEach((m, i) => T(N(m), 0.6, { type: 'triangle', v: 0.2, at: i * 0.17, rev: 1 })); break;
      case 'break': Z(0.5, { f: 5200, to: 1500, q: 0.8, v: 0.55, rev: 1 }); for (let i = 0; i < 9; i++) T(1800 + Math.random() * 2600, 0.25, { type: 'triangle', v: 0.1, at: Math.random() * 0.25, rev: 1 }); T(90, 0.8, { to: 32, v: 0.6 }); break;
      case 'deny': T(200, 0.12, { type: 'square', v: 0.1 }); T(150, 0.16, { type: 'square', v: 0.1, at: 0.09 }); break;
    }
  }
  // Generative score: plucked pentatonic lead over a soft bass; scale + tempo per theme.
  tick() {
    const c = this.ctx; if (!c || !this.music || this.muted || c.state !== 'running') { if (c) this.next = Math.max(this.next || 0, c.currentTime + 0.05); return; }
    const TH = SCORE[this.theme];
    const [bpm, sc, bass, ty] = TH, seed = SEED[this.theme] || this.theme.length, st = 60 / bpm / 2;
    while (this.next < c.currentTime + 0.25) {
      const at = Math.max(0, this.next - c.currentTime), s = this.step++, bar = Math.floor(s / 8) % 4, q = s % 8, B = this.mus, h = (n) => { const x = Math.sin(n * 127.1 + seed * 31) * 43758.5; return x - Math.floor(x); };
      const phrase = (Math.floor(s / 32) % 4) * 32 + (s % 16);
      if (h(phrase) < (q % 2 ? 0.34 : 0.66)) { const m = sc[Math.floor(h(phrase + 77) * sc.length)]; this.tone(N(m), 0.7, { type: ty, v: ty === 'square' ? 0.09 : 0.26, at, bus: B, rev: 1 }); if (ty === 'triangle') this.tone(N(m + 12), 0.25, { v: 0.08, at, bus: B }); }
      if (q === 0 || q === 5 || (PULSE[this.theme] && q % 2 === 0)) this.tone(N(bass[bar]), 0.42, { type: PULSE[this.theme] ? 'sawtooth' : 'triangle', v: PULSE[this.theme] ? 0.14 : 0.32, at, bus: B });
      if (this.theme !== 'title') { if (q === 0 || (q === 4 && PULSE[this.theme])) this.tone(120, 0.14, { to: 45, v: 0.42, at, bus: B }); if (q === 4) this.noise(0.09, { f: 1900, v: 0.18, at, bus: B }); if (q % 2) this.noise(0.03, { f: 7000, v: 0.07, at, bus: B, type: 'highpass' }); }
      if (DRUMS[this.theme] && (q === 0 || q === 3 || q === 6 || (bar === 3 && q > 3))) { this.tone(q ? 104 : 82, 0.3, { to: q ? 58 : 40, v: q ? 0.34 : 0.5, at, bus: B, rev: 1 }); this.noise(0.05, { f: 480, v: 0.2, at, bus: B }); }
      if (this.theme === 'clock') this.tone(q % 2 ? 1480 : 1960, 0.03, { type: 'square', v: 0.035, at, bus: B }); // tick, tock
      if (q === 0) for (const k of [0, 7, 12, 15 + (MAJOR.includes(this.theme) ? 1 : 0)]) this.tone(N(bass[bar] + 12 + k), st * 8, { v: 0.05, a: 0.3, at, bus: B, rev: 1 });
      this.next += st;
    }
  }
}
export const audio = new Audio();
