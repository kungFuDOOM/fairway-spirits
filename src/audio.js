// The sound engine: context, buses, recorded clips, synth voices and the generative score.
// What things sound like lives in sfx.js, who speaks when in voice.js. Every clip has a synth stand-in, so nothing waits on the network.
import { clamp } from './util.js';
import { playSfx, strike, cast, fanfare, Ambience } from './sfx.js';
import { Voice } from './voice.js';
import { WHO, extraClips } from './voice-bank.js';
const N = (m) => 440 * Math.pow(2, (m - 69) / 12);
// Every recorded clip, in loading order: strikes first, then the original voices, then the extra reaction lines.
const SFX_CLIPS = {
  'sfx-driver': './audio/sfx-driver.mp3',
  'sfx-iron': './audio/sfx-iron.mp3',
  'sfx-putt': './audio/sfx-putt.mp3',
  'sfx-cup': './audio/sfx-cup.mp3',
  'sfx-splash': './audio/sfx-splash.mp3',
  'sfx-bunker': './audio/sfx-bunker.mp3',
  'sfx-power': './audio/sfx-power.mp3',
};
const CORE_VOICES = {
  'hana-birdie': './audio/hana-birdie.mp3',
  'hana-eagle': './audio/hana-eagle.mp3',
  'hana-hio': './audio/hana-hio.mp3',
  'hana-hazard': './audio/hana-hazard.mp3',
  'daichi-birdie': './audio/daichi-birdie.mp3',
  'daichi-eagle': './audio/daichi-eagle.mp3',
  'daichi-hio': './audio/daichi-hio.mp3',
  'daichi-hazard': './audio/daichi-hazard.mp3',
  'ren-birdie': './audio/ren-birdie.mp3',
  'ren-hazard': './audio/ren-hazard.mp3',
};
const CORE = { ...SFX_CLIPS, ...CORE_VOICES };
const EXTRA = extraClips();
export const CLIPS = { ...CORE, ...EXTRA };
export const voiceClipsFor = (who) => ({
  core: Object.keys(CORE_VOICES).filter((k) => k.startsWith(who + '-')),
  extra: Object.keys(EXTRA).filter((k) => k.startsWith(who + '-')),
});
const LEVEL = { master: 0.8, music: 0.32, sfx: 1, voice: 1.15 }; // bus gains when switched on
const saved = (k) => { try { return localStorage.getItem(k); } catch { return null; } }, save = (k, on) => { try { localStorage.setItem(k, on ? '1' : '0'); } catch { /* storage blocked */ } };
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
  constructor() {
    this.muted = saved('fs-mute') === '1'; this.music = saved('fs-music') !== '0'; this.sfx = saved('fs-sfx') !== '0'; this.voice = saved('fs-voice') !== '0';
    this.theme = 'title'; this.step = 0; this.bufs = {}; this.jobs = {}; this.dips = {};
    this.wanted = new Set(['hana', 'ren']); this.voiceQueued = new Set(); this.ready = Promise.resolve();
  }
  // Set which speakers to preload before unlock() runs (chosen golfer + Ren).
  wantVoices(...list) {
    const valid = list.filter((w) => WHO.includes(w));
    if (!valid.length) return;
    if (!this.ctx) this.wanted = new Set(valid);
    else this.loadVoices(...valid);
  }
  // Safe to call on any gesture, any number of times. It waits for one the browser counts, so it never trips an autoplay warning.
  unlock() {
    if (this.ctx) { if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {}); return; }
    const C = window.AudioContext || window.webkitAudioContext, ua = navigator.userActivation; if (!C || (ua && !ua.hasBeenActive)) return; const c = (this.ctx = new C());
    const gain = (v, to) => { const g = c.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
    const cp = c.createDynamicsCompressor(); cp.threshold.value = -14; cp.ratio.value = 5; cp.connect(c.destination); this.master = gain(this.muted ? 0 : LEVEL.master, cp);
    // Buses hold the player's settings. Dips sit beside them, so ducking never fights a toggle.
    const sfx = gain(this.sfx ? LEVEL.sfx : 0, this.master); this.dip = { mus: gain(1, this.master), amb: gain(1, sfx) };
    this.bus = { sfx, amb: this.dip.amb, mus: gain(this.music ? LEVEL.music : 0, this.dip.mus), voice: gain(this.voice ? LEVEL.voice : 0, this.master) };
    const len = c.sampleRate * 2, b = (this.nb = c.createBuffer(1, len, c.sampleRate)), d = b.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const ir = c.createBuffer(2, c.sampleRate * 1.6, c.sampleRate); for (let k = 0; k < 2; k++) { const q = ir.getChannelData(k); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 3); } this.rev = c.createConvolver(); this.rev.buffer = ir; const rg = c.createGain(); rg.gain.value = 0.35; this.rev.connect(rg); rg.connect(this.master);
    this.send = { sfx: gain(+this.sfx, this.rev), mus: gain(+this.music, this.rev) }; // reverb follows the toggles too
    // looping weather beds
    const bed = (f, q, type) => { const s = c.createBufferSource(); s.buffer = b; s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = gain(0, this.bus.amb); s.connect(fl); fl.connect(g); s.start(); return { g, fl }; };
    this.windBed = bed(420, 1.6, 'bandpass'); this.rainBed = bed(2600, 0.4, 'highpass'); this.next = c.currentTime + 0.1; if (c.state !== 'running') c.resume().catch(() => {});
    this.amb = new Ambience(this); this.vox = new Voice(this); this.ready = this.preload();
  }
  async _batch(keys, n) {
    let i = 0;
    await Promise.all(Array.from({ length: Math.min(n, keys.length) }, async () => { while (i < keys.length) await this.load(keys[i++]); }));
  }
  // SFX + only the wanted speakers' voices (core first, then extras a few at a time).
  async preload() {
    const speakers = [...this.wanted];
    for (const w of speakers) this.voiceQueued.add(w);
    const coreVoices = speakers.flatMap((w) => voiceClipsFor(w).core);
    const extraVoices = speakers.flatMap((w) => voiceClipsFor(w).extra);
    await this._batch([...Object.keys(SFX_CLIPS), ...coreVoices], 4);
    await this._batch(extraVoices, 2);
  }
  // Lazily load voices for additional speakers once unlocked (e.g. switching golfer or starting two-player).
  loadVoices(...list) {
    const fresh = [];
    for (const w of list) {
      if (!WHO.includes(w)) continue;
      this.wanted.add(w);
      if (this.ctx && !this.voiceQueued.has(w)) { this.voiceQueued.add(w); fresh.push(w); }
    }
    if (!fresh.length) return this.ready;
    const core = fresh.flatMap((w) => voiceClipsFor(w).core);
    const extra = fresh.flatMap((w) => voiceClipsFor(w).extra);
    const job = (async () => { await this._batch(core, 4); await this._batch(extra, 2); })();
    this.ready = Promise.all([this.ready, job]).then(() => {});
    return job;
  }

  // ---- recorded clips ----
  // Fetch and decode once. Resolves either way: a clip that cannot be had just stays on its synth stand-in.
  load(k) {
    return (this.jobs[k] ||= fetch(CLIPS[k]).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then((a) => new Promise((ok, no) => { const p = this.ctx.decodeAudioData(a, ok, no); if (p) p.catch(no); })).then((b) => { this.bufs[k] = b; }).catch(() => {}));
  }
  // Play a clip now, or return null if it is not decoded yet so the caller can synthesise instead. `from` skips a quiet lead-in.
  clip(k, o = {}) {
    const c = this.ctx, b = this.bufs[k]; if (!c || !b) return null; const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = o.rate ?? 1; g.gain.value = o.v ?? 1;
    s.connect(g); g.connect(o.bus || this.bus.sfx); if (o.rev) g.connect(this.wet(o.bus)); s.start(0, o.from || 0); return { s, g, d: b.duration / s.playbackRate.value };
  }

  // ---- settings ----
  fade(g, v, k = 0.03) { const t = this.ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(v, t, k); }
  setMute(m) { this.muted = m; save('fs-mute', m); if (this.ctx) this.fade(this.master, m ? 0 : LEVEL.master); }
  setMusic(on) { this.music = on; save('fs-music', on); if (this.ctx) { this.fade(this.bus.mus, on ? LEVEL.music : 0, 0.1); this.fade(this.send.mus, +on, 0.1); } }
  setSfx(on) { this.sfx = on; save('fs-sfx', on); if (this.ctx) { this.fade(this.bus.sfx, on ? LEVEL.sfx : 0); this.fade(this.send.sfx, +on); } }
  setVoice(on) { this.voice = on; save('fs-voice', on); if (this.ctx) { if (!on) this.vox.stop(); this.fade(this.bus.voice, on ? LEVEL.voice : 0); } }

  // ---- mixing ----
  wet(bus) { return bus === this.bus.mus ? this.send.mus : this.send.sfx; }
  // Dip a layer ('mus' or 'amb') for s seconds, then bring it back. Overlapping dips keep the deepest level and the latest end.
  lower(n, s, to) {
    const t = this.ctx.currentTime, p = this.dips[n], on = p && t < p.end, d = (this.dips[n] = { to: on ? Math.min(to, p.to) : to, end: on ? Math.max(p.end, t + s) : t + s }), g = this.dip[n].gain;
    g.cancelScheduledValues(t); g.setTargetAtTime(d.to, t, 0.05); g.setTargetAtTime(1, d.end, 0.35);
  }
  duck(s, to = 0.22) { this.lower('mus', s, to); this.lower('amb', s, Math.max(to, 0.35)); }
  weather(wind, rain) { if (!this.ctx) return; const t = this.ctx.currentTime; this.windBed.g.gain.setTargetAtTime(clamp((wind - 2) / 14, 0, 0.5) * 0.35, t, 0.3); this.windBed.fl.frequency.setTargetAtTime(300 + wind * 45, t, 0.4); this.rainBed.g.gain.setTargetAtTime(rain * 0.07, t, 0.4); }

  // ---- synth voices ----
  tone(f, d, o = {}) { const c = this.ctx; if (!c) return; const t = c.currentTime + (o.at || 0), s = c.createOscillator(), g = c.createGain(); s.type = o.type || 'sine'; s.frequency.setValueAtTime(f, t); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + d); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(o.v ?? 0.3, t + (o.a ?? 0.004)); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(g); g.connect(o.bus || this.bus.sfx); if (o.rev) g.connect(this.wet(o.bus)); s.start(t); s.stop(t + d + 0.02); }
  noise(d, o = {}) { const c = this.ctx; if (!c) return; const t = c.currentTime + (o.at || 0), s = c.createBufferSource(); s.buffer = this.nb; s.loop = true; const f = c.createBiquadFilter(); f.type = o.type || 'bandpass'; f.Q.value = o.q ?? 1; f.frequency.setValueAtTime(o.f || 1000, t); if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + d); const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(o.v ?? 0.3, t + (o.a ?? 0.003)); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(f); f.connect(g); g.connect(o.bus || this.bus.sfx); if (o.rev) g.connect(this.wet(o.bus)); s.start(t, Math.random()); s.stop(t + d + 0.02); }
  // Filtered saw pair: a small synth brass section.
  brass(m, d, o = {}) {
    const c = this.ctx; if (!c) return; const t = c.currentTime + (o.at || 0), g = c.createGain(), f = c.createBiquadFilter(), v = o.v ?? 0.12, cut = o.cut ?? 2600; f.type = 'lowpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(cut * 0.25, t); f.frequency.linearRampToValueAtTime(cut, t + 0.05); f.frequency.exponentialRampToValueAtTime(cut * 0.4, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.02); g.gain.setValueAtTime(v * 0.85, t + d * 0.55); g.gain.exponentialRampToValueAtTime(0.0001, t + d); f.connect(g); g.connect(this.bus.sfx); if (o.rev) g.connect(this.wet(o.bus));
    for (const cents of [-7, 7]) { const s = c.createOscillator(); s.type = 'sawtooth'; s.detune.value = cents; s.frequency.setValueAtTime(N(m), t); if (o.bend) s.frequency.linearRampToValueAtTime(N(m + o.bend), t + d); s.connect(f); s.start(t); s.stop(t + d + 0.02); }
  }

  // ---- what the game calls ----
  play(n, k = 1, x) { if (this.ctx && this.sfx) playSfx(this, n, k, x); }
  strike(club, v = 1, spirit = false) { if (this.ctx && this.sfx) strike(this, club, v, spirit); }
  cast(id) { if (this.ctx && this.sfx) cast(this, id); }
  fanfare(k) { if (this.ctx && this.sfx) fanfare(this, k); }
  newRound() { this.vox?.newRound(); } // lines kept to one a round may be said again
  say(who, kind) { if (this.ctx && WHO.includes(who) && !this.voiceQueued.has(who)) this.loadVoices(who); return !!this.vox && this.vox.say(who, kind); }

  // Generative score: plucked pentatonic lead over a soft bass; scale + tempo per theme.
  tick() {
    this.amb?.tick(); const c = this.ctx; if (!c || !this.music || this.muted || c.state !== 'running') { if (c) this.next = Math.max(this.next || 0, c.currentTime + 0.05); return; }
    const TH = SCORE[this.theme];
    const [bpm, sc, bass, ty] = TH, seed = SEED[this.theme] || this.theme.length, st = 60 / bpm / 2;
    while (this.next < c.currentTime + 0.25) {
      const at = Math.max(0, this.next - c.currentTime), s = this.step++, bar = Math.floor(s / 8) % 4, q = s % 8, B = this.bus.mus, h = (n) => { const x = Math.sin(n * 127.1 + seed * 31) * 43758.5; return x - Math.floor(x); };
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
