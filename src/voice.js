// Golfer voice lines: who says what, and when to hold their tongue.
import { ORDINARY, CHANCE, BREATHE, ONCE, GROUP, FALLBACK, Rotation } from './voice-bank.js';
const N = (m) => 440 * Math.pow(2, (m - 69) / 12);
const LINES = {
  hana: { hio: 'hana-hio', eagle: 'hana-eagle', birdie: 'hana-birdie' },
  daichi: { hio: 'daichi-hio', eagle: 'daichi-eagle', birdie: 'daichi-birdie' },
  ren: { hio: 'ren-birdie', eagle: 'ren-birdie', birdie: 'ren-birdie' }, // "Calculated." does for all of Ren's triumphs
};
const RANK = { hazard: 1, course: 1, great: 1, birdie: 2, eagle: 3, hio: 4 }, TRIM = { ren: 1.4 }; // Ren was recorded quieter
const GAP = 1.8; // seconds from one line to the next, or the length of the line if that is longer

export class Voice {
  constructor(E) { this.E = E; this.now = null; this.rank = 0; this.free = 0; this.quiet = 0; this.last = null; this.spent = new Set(); this.rnd = Math.random; this.rot = new Rotation(() => this.rnd()); }
  newRound() { this.spent.clear(); }
  ready(k) { const b = this.E.bufs; return !b || !!b[k]; }
  pick(who, kind) {
    if (!ORDINARY.has(kind)) return LINES[who]?.[kind] || null;
    const group = GROUP[who]?.[kind]; if (!group) return null; const ok = (k) => this.ready(k) && !this.spent.has(k), loaded = group.filter(ok);
    if (loaded.length) return this.rot.next(`${who}:${kind}`, loaded);
    const fb = FALLBACK[who][kind], greatReady = kind === 'great' && group.some((k) => this.ready(k));
    if (fb && ok(fb) && !greatReady) return fb;
    const rest = group.filter((k) => !this.spent.has(k)); if (rest.length) return this.rot.next(`${who}:${kind}`, rest);
    return fb && !this.spent.has(fb) ? fb : null;
  }
  // Speak, unless something as important was said a moment ago. A bigger moment cuts a smaller one off. True if a line (or its stand-in) played.
  say(who, kind) {
    const E = this.E, c = E.ctx; if (!c || !E.voice || E.muted || c.state !== 'running') return false;
    const rank = RANK[kind]; if (rank == null) return false; const t = c.currentTime, ordinary = ORDINARY.has(kind);
    if (t < this.free && rank <= this.rank) return false; if (ordinary && (t < this.quiet || this.rnd() >= CHANCE)) return false;
    const key = this.pick(who, kind); if (!key) return false; if (ONCE.has(key)) this.spent.add(key);
    this.stop(); const n = E.clip(key, { v: TRIM[who] || 1, bus: E.bus.voice }), d = n ? n.d : this.sting(kind);
    this.now = n; this.rank = rank; this.free = t + Math.max(GAP, d + 0.1); this.quiet = t + BREATHE; this.last = { key, clip: !!n }; E.duck(d, 0.45); return true;
  }
  stop() {
    const n = this.now, t = this.E.ctx.currentTime; this.now = null; this.free = 0; if (!n) return;
    n.g.gain.setTargetAtTime(0, t, 0.015); n.s.stop(t + 0.1); // harmless if the line has already finished
  }
  // Stand-in while a line is still loading: a bright rising flick, or a wary falling one. Returns its length.
  sting(kind) {
    const E = this.E, bad = kind === 'hazard' || kind === 'course', ms = bad ? [76, 70] : { great: [79, 84, 88], birdie: [79, 84, 88], eagle: [79, 84, 88, 91], hio: [79, 84, 88, 91, 96] }[kind], gap = bad ? 0.13 : 0.06, bus = E.bus.voice;
    if (!ms) return 0.6; ms.forEach((m, i) => { E.tone(N(m), bad ? 0.28 : 0.22, { type: 'triangle', v: 0.13, at: i * gap, bus }); E.tone(N(m + 12), 0.12, { v: 0.04, at: i * gap, bus }); });
    return 0.6;
  }
}
