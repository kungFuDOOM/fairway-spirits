// Golfer voice lines: who says what, and when to hold their tongue.
const N = (m) => 440 * Math.pow(2, (m - 69) / 12);
const LINES = {
  hana: { hio: 'hana-hio', eagle: 'hana-eagle', birdie: 'hana-birdie', hazard: 'hana-hazard' },
  daichi: { hio: 'daichi-hio', eagle: 'daichi-eagle', birdie: 'daichi-birdie', hazard: 'daichi-hazard' },
  ren: { hio: 'ren-birdie', eagle: 'ren-birdie', birdie: 'ren-birdie', hazard: 'ren-hazard' }, // "Calculated." does for all of Ren's triumphs
};
const RANK = { hazard: 1, birdie: 2, eagle: 3, hio: 4 }, TRIM = { ren: 1.4 }; // Ren was recorded quieter
const ONCE = new Set(['ren-hazard']); // "Tch, clever course." Funny once a round, grating after that: every later cue for it is met with silence
const GAP = 1.8; // seconds from one line to the next, or the length of the line if that is longer

export class Voice {
  constructor(E) { this.E = E; this.now = null; this.rank = 0; this.free = 0; this.last = null; this.spent = new Set(); }
  newRound() { this.spent.clear(); }
  // Speak, unless something as important was said a moment ago. A bigger moment cuts a smaller one off. True if a line (or its stand-in) played.
  say(who, kind) {
    const E = this.E, c = E.ctx, key = LINES[who]?.[kind]; if (!key || !E.voice || E.muted || c.state !== 'running') return false;
    const t = c.currentTime, rank = RANK[kind]; if (this.spent.has(key) || (t < this.free && rank <= this.rank)) return false; if (ONCE.has(key)) this.spent.add(key);
    this.stop(); const n = E.clip(key, { v: TRIM[who] || 1, bus: E.bus.voice }), d = n ? n.d : this.sting(kind);
    this.now = n; this.rank = rank; this.free = t + Math.max(GAP, d + 0.1); this.last = { key, clip: !!n }; E.duck(d, 0.45); return true;
  }
  stop() {
    const n = this.now, t = this.E.ctx.currentTime; this.now = null; this.free = 0; if (!n) return;
    n.g.gain.setTargetAtTime(0, t, 0.015); n.s.stop(t + 0.1); // harmless if the line has already finished
  }
  // Stand-in while a line is still loading: a bright rising flick, or a wary falling one. Returns its length.
  sting(kind) {
    const E = this.E, bad = kind === 'hazard', ms = bad ? [76, 70] : { birdie: [79, 84, 88], eagle: [79, 84, 88, 91], hio: [79, 84, 88, 91, 96] }[kind], gap = bad ? 0.13 : 0.06, bus = E.bus.voice;
    ms.forEach((m, i) => { E.tone(N(m), bad ? 0.28 : 0.22, { type: 'triangle', v: 0.13, at: i * gap, bus }); E.tone(N(m + 12), 0.12, { v: 0.04, at: i * gap, bus }); });
    return 0.6;
  }
}
