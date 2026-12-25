// What the game sounds like: recorded clips with a little synth punch on top, pure synth for the rest, and the air of each hole.
// Every function takes the engine (audio.js) as E. A clip that is not decoded yet falls back to synthesis on the spot.
const N = (m) => 440 * Math.pow(2, (m - 69) / 12), vary = (a) => 1 - a + Math.random() * a * 2, R = (a, b) => a + Math.random() * (b - a);

// ---- club on ball ----
export function strike(E, club, v = 1, spirit = false) {
  const T = (...a) => E.tone(...a), Z = (...a) => E.noise(...a), r = vary(0.05); E.lower('amb', 1.1, 0.4);
  if (club === 'putter') { if (!E.clip('sfx-putt', { from: 0.01, v: 0.85 * v * vary(0.08), rate: vary(0.04) })) { T(950 * r, 0.06, { type: 'triangle', to: 520, v: 0.45 }); Z(0.03, { f: 2600, v: 0.3 }); } return; }
  const wood = club === 'driver' || club === 'wood', wedge = club === 'wedge';
  if (E.clip(wood ? 'sfx-driver' : 'sfx-iron', { from: wood ? 0.02 : 0.032, v: (wood ? 0.9 : wedge ? 0.72 : 0.95) * v * vary(0.06), rate: (wedge ? 1.13 : 1) * vary(0.035), rev: spirit })) T(wood ? 165 : 210, 0.12, { to: 62, v: (wood ? 0.3 : 0.18) * v });
  else { const k = v * (wedge ? 0.75 : 1); Z(0.05, { f: 3800 * r, q: 0.8, v: 0.8 * k }); T(1650 * r, 0.09, { type: 'triangle', to: 700, v: 0.5 * k }); T(210, 0.14, { to: 70, v: 0.6 * k }); Z(0.35, { f: 2400, to: 500, v: 0.12 * k, at: 0.03, rev: 1 }); }
  if (spirit) { T(88, 0.55, { to: 32, v: 0.5 }); Z(0.5, { f: 900, to: 4200, v: 0.12, a: 0.06, rev: 1 }); }
}

// ---- Shibahime's powers ---- the shared whoosh and a temple chime. play() adds each power's own layer: wind, sand, growth and so on.
const CAST = { gale: [1.12, [76, 81, 88]], bunker: [0.84, [64, 65, 71]], warp: [0.95, [71, 72, 77]], growth: [1.04, [69, 76, 83]], tempest: [0.76, [64, 69, 70]] };
export function cast(E, id) {
  const [rate, chime] = CAST[id] || [1, [71, 76, 83]]; E.lower('mus', 1.1, 0.6);
  if (!E.clip('sfx-power', { v: 0.5 * vary(0.06), rate: rate * vary(0.03), rev: 1 })) { E.noise(1, { f: 260 * rate, to: 1900 * rate, q: 1.1, v: 0.35, a: 0.3, rev: 1 }); E.tone(62, 0.9, { to: 110 * rate, v: 0.25, a: 0.15 }); }
  chime.forEach((m, i) => { E.tone(N(m), 1.2, { v: 0.09, at: i * 0.09, rev: 1 }); E.tone(N(m) * 2.76, 0.5, { v: 0.025, at: i * 0.09, rev: 1 }); });
}

// ---- ball on ground ---- thump from, thump to, length, scuff pitch, scuff level, scuff length, ring
const GROUND = { fairway: [230, 110, 0.09, 900, 0.2, 0.05], green: [310, 170, 0.06, 1500, 0.1, 0.04], rough: [150, 80, 0.08, 2600, 0.3, 0.12], jungle: [130, 70, 0.1, 3200, 0.36, 0.16], stone: [980, 620, 0.07, 4200, 0.24, 0.03, 2350] };
function bounce(E, k, surf) {
  const [a, b, d, f, n, l, ring] = GROUND[surf] || GROUND.fairway, r = vary(0.06); E.tone(a * r, d, { to: b, v: 0.35 * k }); E.noise(l, { f: f * r, v: n * k }); if (ring) E.tone(ring * r, 0.16, { type: 'triangle', v: 0.12 * k, rev: 1 });
}

// ---- everything else, by name ---- k is loudness (hype for 'cup'). x is an extra: the surface for 'bounce', a hit on the hard trunk for 'tree'.
export function playSfx(E, n, k = 1, x) {
  const T = (...a) => E.tone(...a), Z = (...a) => E.noise(...a), r = vary(0.05), clip = (key, v) => E.clip(key, { v: v * vary(0.06), rate: vary(0.04) });
  switch (n) {
    case 'hit': strike(E, 'driver', k); break;
    case 'putt': strike(E, 'putter', k); break;
    case 'bounce': bounce(E, k, x); break;
    case 'sand': if (clip('sfx-bunker', 1.1)) T(105, 0.16, { to: 45, v: 0.28 }); else { Z(0.28, { f: 1500, to: 420, q: 0.6, v: 0.6 }); T(110, 0.18, { to: 45, v: 0.5 }); } break;
    case 'splash': if (clip('sfx-splash', 0.95)) T(170, 0.22, { to: 60, v: 0.2 }); else { Z(0.55, { f: 1800, to: 380, q: 0.6, v: 0.65, rev: 1 }); for (let i = 0; i < 6; i++) T(500 + Math.random() * 900, 0.09, { to: 1500, v: 0.1, at: 0.12 + i * 0.07 }); } break;
    case 'cup': if (!clip('sfx-cup', 0.85)) { [0, 0.085, 0.155, 0.21, 0.255, 0.29].forEach((a, i) => { const q = 1 - i * 0.14, f = (i % 2 ? 1720 : 2080) * r; T(f, 0.09, { type: 'triangle', v: 0.24 * q, at: a }); T(f * 1.52, 0.05, { type: 'square', v: 0.045 * q, at: a }); Z(0.02, { f: 3400, q: 1.6, v: 0.34 * q, at: a }); T(520 - i * 30, 0.05, { type: 'triangle', v: 0.16 * q, at: a }); }); T(190, 0.2, { to: 88, v: 0.5, at: 0.33 }); } if (k > 1) T(96, 0.5, { to: 34, v: 0.16 * k }); break;
    case 'tree': for (let i = 0; i < 4; i++) Z(0.09, { f: 2400 + Math.random() * 2200, v: 0.3, at: i * 0.045 }); T(320, 0.07, { type: 'square', to: 150, v: 0.12 }); if (x) bounce(E, 0.8, 'stone'); break;
    case 'spirit': T(120, 0.7, { type: 'sawtooth', to: 40, v: 0.4 }); Z(0.9, { f: 600, to: 5200, v: 0.35, rev: 1 }); for (const m of [64, 71, 76, 83]) T(N(m), 0.9, { type: 'triangle', v: 0.14, rev: 1 }); break;
    case 'whoosh': Z(0.32, { f: 500, to: 2600, q: 1.4, v: 0.4, a: 0.12 }); break;
    case 'gale': Z(1.5, { f: 240, to: 1500, q: 2.2, v: 0.6, a: 0.45, rev: 1 }); Z(1.1, { f: 900, to: 400, q: 3, v: 0.25, a: 0.5, at: 0.3 }); break;
    case 'sizzle': Z(1.1, { f: 5200, to: 1500, q: 0.5, v: 0.5, rev: 1 }); Z(0.4, { f: 300, to: 90, q: 0.7, v: 0.6 }); T(140, 0.4, { to: 46, v: 0.4 }); break;
    case 'pin': T(1900, 0.5, { type: 'triangle', v: 0.3, rev: 1 }); T(2850, 0.35, { v: 0.15, rev: 1 }); break;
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

// Hole-out jingle. k is holeCall().hype: 0 is a wry little trombone, 4 is the full parade.
export function fanfare(E, k) {
  const B = (...a) => E.brass(...a), T = (...a) => E.tone(...a), Z = (...a) => E.noise(...a);
  const chime = (ms, at, gap, v) => ms.forEach((m, i) => { T(N(m), 0.5, { type: 'triangle', v, at: at + i * gap, rev: 1 }); T(N(m + 12), 0.22, { v: v * 0.4, at: at + i * gap, rev: 1 }); });
  const chord = (ms, at, d, v) => ms.forEach((m) => B(m, d, { at, v, rev: 1 })), boom = (at, v) => { T(130, 0.32, { to: 48, v, at }); Z(0.05, { f: 1800, v: v * 0.4, at }); }, crash = (at, v) => Z(1.1, { f: 6200, to: 3800, q: 0.4, v, at, type: 'highpass' });
  E.duck([0.9, 1, 1.7, 2.1, 3][k]);
  if (k === 0) { B(62, 0.17, { v: 0.09, cut: 1300 }); B(61, 0.17, { v: 0.09, cut: 1200, at: 0.2 }); B(60, 0.5, { v: 0.1, cut: 1100, at: 0.4, bend: -1.6 }); T(320, 0.16, { type: 'triangle', to: 640, v: 0.12, at: 0.98 }); return; }
  if (k === 1) { chord([67, 71], 0, 0.14, 0.06); chord([67, 72, 76], 0.16, 0.6, 0.06); chime([84, 88, 91], 0.18, 0.07, 0.12); return; }
  boom(0, 0.4); [67, 67, 67].forEach((m, i) => chord([m, m + 5], i * 0.1, 0.1, 0.07)); chord([72, 76, 79], 0.32, k > 2 ? 0.42 : 0.85, 0.075); boom(0.32, 0.5); crash(0.32, 0.05 + k * 0.02); chime([84, 88, 91, 96], 0.36, 0.06, 0.12);
  if (k > 2) { chord([74, 77, 81], 0.74, 0.2, 0.075); chord([76, 79, 84], 0.96, k > 3 ? 0.5 : 1, 0.085); boom(0.96, 0.5); chime([88, 91, 96, 100, 103], 1, 0.055, 0.12); }
  if (k > 3) { chord([77, 81, 84], 1.46, 0.22, 0.08); chord([79, 83, 86], 1.7, 0.22, 0.08); chord([72, 79, 84, 88], 1.94, 1.3, 0.085); B(48, 1.3, { at: 1.94, v: 0.12 }); boom(1.94, 0.6); boom(2.12, 0.35); crash(1.94, 0.14); chime([84, 88, 91, 96, 100, 103, 108], 1.98, 0.06, 0.12); }
}

// ---- the air of each hole ----
// bed: noise [filter, Hz, Q, level]. sway: slow swell [Hz, share of the level, filter travel in Hz]. pad: quiet drone [notes, wave, level].
// now: a small sound every [min, max] seconds. All of it sits far below the shots.
const bird = ({ T }) => { const f = R(2100, 2900); T(f, 0.35, { v: 0.012, a: 0.12, rev: 1 }); T(f * 1.2, 0.12, { to: f * 1.5, v: 0.014, at: 0.4, rev: 1 }); T(f * 1.45, 0.16, { to: f * 1.1, v: 0.012, at: 0.54, rev: 1 }); };
const glint = (...ms) => ({ T }) => T(N(ms[Math.floor(Math.random() * ms.length)]), 1.8, { v: 0.014, a: 0.03, rev: 1 });
export const AIR = {
  title: { bed: ['bandpass', 520, 0.6, 0.03], sway: [0.09, 0.6, 160], now: [7, 14, bird] },
  sakura: { bed: ['bandpass', 560, 0.6, 0.035], sway: [0.1, 0.6, 180], now: [6, 13, bird] }, // breeze and a small bird
  cliff: { bed: ['lowpass', 620, 0.3, 0.075], sway: [0.11, 0.8, 320], now: [9, 17, ({ Z }) => Z(2.6, { f: 2600, to: 900, q: 0.4, v: 0.022, a: 1.1 })] }, // surf
  neon: { bed: ['bandpass', 2400, 0.8, 0.006], sway: [0.2, 0.3, 200], pad: [[33, 45.06], 'sawtooth', 0.005], now: [5, 12, ({ Z }) => { for (const at of [0, 0.07, 0.19]) Z(0.03, { f: 5200, v: 0.018, at }); }] }, // tube hum and a flicker
  maple: { bed: ['bandpass', 1500, 0.5, 0.014], sway: [0.14, 0.7, 500], now: [4, 9, ({ Z }) => { for (let i = 0; i < 4; i++) Z(0.12, { f: R(2400, 4200), v: 0.014, a: 0.04, at: i * R(0.06, 0.13) }); }] }, // dry leaves
  marsh: { bed: ['lowpass', 380, 0.4, 0.05], sway: [0.07, 0.4, 80], now: [3, 8, ({ T }) => { const f = R(105, 150); for (const at of [0, 0.2]) T(f, 0.14, { type: 'triangle', to: f * 0.8, v: 0.03, a: 0.03, at, rev: 1 }); }] }, // the toad
  frost: { bed: ['bandpass', 1250, 2.2, 0.016], sway: [0.08, 0.7, 380], now: [5, 11, glint(88, 91, 93, 95, 100)] }, // thin wind, ice bells
  dune: { bed: ['bandpass', 700, 0.9, 0.034], sway: [0.06, 0.8, 300] }, // blown sand
  ember: { bed: ['lowpass', 150, 0.6, 0.15], sway: [0.13, 0.5, 40], now: [1.2, 4, ({ Z }) => { for (let i = 0; i < 3; i++) Z(0.02, { f: R(1800, 4200), v: 0.022, at: R(0, 0.4) }); }] }, // rumble and crackle
  crown: { bed: ['bandpass', 900, 0.5, 0.018], sway: [0.07, 0.6, 260], pad: [[60, 67], 'sine', 0.007], now: [4, 9, glint(84, 88, 91, 96)] }, // high air, stars
  koi: { bed: ['bandpass', 1100, 0.3, 0.036], sway: [0.16, 0.2, 120], now: [5, 11, ({ T }) => T(R(480, 760), 0.11, { to: 1300, v: 0.02, rev: 1 })] }, // waterfall mist
  raijin: { bed: ['lowpass', 260, 0.5, 0.09], sway: [0.08, 0.6, 90], now: [9, 20, ({ Z }) => { Z(3.4, { f: 190, to: 55, q: 0.5, v: 0.16, a: 0.5, type: 'lowpass', rev: 1 }); Z(2, { f: 120, to: 50, q: 0.5, v: 0.12, a: 0.3, at: 1.3, type: 'lowpass' }); }] }, // distant thunder
  coral: { bed: ['lowpass', 280, 1.2, 0.1], sway: [0.09, 0.5, 110], pad: [[53, 60.05], 'sine', 0.007], now: [2.5, 7, ({ T }) => { for (let i = 0; i < 3; i++) T(R(420, 900), 0.1, { to: R(1200, 1900), v: 0.012, at: i * 0.09, rev: 1 }); }] }, // underwater, bubbles
  clock: { bed: ['lowpass', 240, 0.6, 0.05], sway: [0.12, 0.3, 40], now: [1, 1, ({ Z }, i) => Z(0.025, { f: i % 2 ? 2300 : 3100, q: 5, v: 0.05 })] }, // soft tick
  castle: { bed: ['bandpass', 460, 5, 0.05], sway: [0.07, 0.6, 210], pad: [[40, 46], 'sine', 0.008] }, // eerie wind
  glow: { bed: ['lowpass', 420, 0.4, 0.035], sway: [0.06, 0.5, 100], pad: [[49, 56], 'sine', 0.008], now: [3.5, 8, glint(80, 83, 85, 88)] }, // spores
  bone: { bed: ['bandpass', 300, 3.5, 0.06], sway: [0.05, 0.7, 120], now: [8, 16, ({ Z }) => { for (let i = 0; i < 3; i++) Z(0.04, { f: R(900, 1500), q: 6, v: 0.05, at: i * R(0.09, 0.16), rev: 1 }); }] }, // hollow wind, a rattle
  eclipse: { bed: ['bandpass', 640, 1.4, 0.014], sway: [0.04, 0.7, 260], pad: [[47, 47.12, 54], 'sine', 0.007], now: [8, 16, glint(78, 83, 85)] }, // slow beating drone
  root: { bed: ['lowpass', 520, 0.4, 0.035], sway: [0.07, 0.5, 140], pad: [[48, 55, 64], 'sine', 0.007], now: [7, 14, glint(84, 88, 91)] }, // warm pad
};
export class Ambience {
  constructor(E) { const bus = E.bus.amb; this.E = E; this.id = this.cur = null; this.at = this.n = 0; this.on = { T: (f, d, o) => E.tone(f, d, { ...o, bus }), Z: (d, o) => E.noise(d, { ...o, bus }) }; }
  // Called every frame: follow the hole, and drop in the odd bird, bubble or rumble.
  tick() {
    const E = this.E, c = E.ctx; if (c.state !== 'running') return; if (E.theme !== this.id) this.swap(E.theme);
    const now = AIR[this.id]?.now; if (!now || c.currentTime < this.at) return; this.at = c.currentTime + R(now[0], now[1]); if (E.sfx && !E.muted) now[2](this.on, this.n++);
  }
  // Crossfade to another hole's air. The old one fades out, then its sources stop and are let go.
  swap(id) {
    const E = this.E, c = E.ctx, t = c.currentTime, S = AIR[id], old = this.cur; this.id = id; this.at = t + R(2, 5); this.cur = null;
    if (old) { old.g.gain.cancelScheduledValues(t); old.g.gain.setTargetAtTime(0, t, 0.9); for (const n of old.src) n.stop(t + 6); old.src[0].onended = () => old.g.disconnect(); }
    if (!S) return; const [type, f, q, v] = S.bed, [hz, deep, travel] = S.sway, gain = (k, to) => { const g = c.createGain(); g.gain.value = k; g.connect(to); return g; }, osc = (w, fr) => { const o = c.createOscillator(); o.type = w; o.frequency.value = fr; o.start(t); src.push(o); return o; }, src = [];
    const g = gain(0, E.bus.amb), lv = gain(v, g), fl = c.createBiquadFilter(), s = c.createBufferSource(); g.gain.setTargetAtTime(1, t, 1.4); fl.type = type; fl.frequency.value = f; fl.Q.value = q; fl.connect(lv); s.buffer = E.nb; s.loop = true; s.connect(fl); s.start(t, Math.random()); src.push(s);
    const lfo = osc('sine', hz); lfo.connect(gain(v * deep, lv.gain)); lfo.connect(gain(travel, fl.frequency)); if (S.pad) for (const m of S.pad[0]) osc(S.pad[1], N(m)).connect(gain(S.pad[2], g));
    this.cur = { g, src };
  }
}
