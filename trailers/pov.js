// "POV: you're the golf course": 15 bars at 120 BPM. The camera, the hand and every bad idea belong to the player.
import { N, arrow, gust, hand, landing, line, powers, ren, target, tidy, zap } from './kit.js';
import { WHO, giant, logo } from '../src/opening.js';
import { portrait } from '../src/portraits.js';
import { audio } from '../src/audio.js';
import { clamp, easeIn, easeInOut, easeOut, lerp, smooth } from '../src/util.js';
const beat = 0.5, bar = 2, bars = 15, say = (o, t, a, d) => o.cue(a, () => o.cap(t, d));

const list = [
  // ---- 0-1: you are down here ----
  [0, 0, 'sakura', function () {
    const y = this.H(0, 0); this.beat = 0; this.stand('ren', 0.05, -0.1, 0.1, { react: 'shoulder', mood: 'happy' }); this.pov = this.put("<div class=\"pv-tag\">POV: you're the golf course</div>", bar); say(this, 'Someone is standing on you.', 0.75, 1.2);
    return (u) => this.look([0.35 - u * 0.12, y + 0.16, 1.55 - u * 0.2], [0.02, y + (this.tall ? 1.12 : 1.32), 0], 58, 0.07 - u * 0.05);
  }],
  [1, 0, 'sakura', function (G) { // ow
    const g = this.address('ren', 0, 0, { mood: 'happy' }), y = this.H(0, 0), hit = 0.55; this.ball.r = 0.06; this.beat = 0; this.put("<div class=\"pv-tag still\">POV: you're the golf course</div>", bar);
    this.cue(hit, () => { this.strike(0, 0, '#ffffff', 1.4); this.ball = null; this.flash('#ff4f6d', 1); this.shake(1); audio.play('bloom'); G.P.burst(60, (i) => ({ x: 0.1, y: y + 0.05, z: -0.1, vx: Math.random() * 3 - 1.2, vz: -1.5 - Math.random() * 4, vy: 1.5 + Math.random() * 4, g: -9, size: 0.03 + Math.random() * 0.07, color: ['#8fdc5e', '#42a258', '#6b4a38'][i % 3], life: 0.9, shape: i % 3 ? 'shard' : 'dot', spin: 9 })); }); say(this, 'He hit you with a stick.', hit + 0.2, 1.2);
    return (u, t) => { this.swing(g, t, hit, 0.4); this.look([0.75, y + 0.16, -1.75], [-0.35, y + 0.95, 0], 60, -0.08); };
  }],
  // ---- 2-3: the wind ----
  [2, 0, 'sakura', function () { // so you sit up and look at him properly
    const y = this.H(0, 0), L = [3, -78]; this.address('ren', 0, 0, { mood: 'happy' }); this.ball.r = 0.09; line(this, [0, 0], L, 13); landing(this, ...L, 5); this.root.classList.add('ui'); powers(this); ren(this, 1, 'happy'); audio.play('grow'); say(this, 'Your turn.', 0.35, 1.5);
    const h = hand(this, [[0, [0.9, 1.1]], [1.05, 'gale'], [1.4, 'gale', () => { audio.play('gale'); arrow(this, L[0], L[1], 1, 0, 22); gust(this, 6, y + 3, -8, 80); ren(this, 0.92, 'shock'); }]]);
    return (u, t) => { const e = easeOut(clamp(t / 0.7)); this.look([lerp(0.3, 0.8, e), y + lerp(1, 5.6, e), lerp(2.5, 7.6, e)], [0.2, y + lerp(1, 0.2, e), lerp(-4, -2.6, e)], 52); h(t); };
  }],
  [3, 0, 'sakura', function (G) { // it was a lovely shot
    const E = [55, -184], P = (s) => { const k = smooth(0.22, 1, s) ** 1.2; return [lerp(2, E[0], k), lerp(this.H(0, -90) + 26, G.W.T.level, s ** 2.6), lerp(-92, E[1], s)]; }, q = (this.ball = { fly: 1, r: 0.32 }); G.trail.mat.uniforms.uW.value = 13; line(this, [2, -88], [4, -215], 24); landing(this, 4, -215, 6); let done = 0; this.cue(0.3, () => { audio.play('gale'); this.wind = { x: 28, z: 0 }; const a = P(0.3); gust(this, a[0] - 6, a[1], a[2] - 16, 130, 1.3); this.shake(0.4); });
    this.cue(1.42, () => { done = 1; audio.play('splash'); G.P.burst(70, (i) => ({ x: E[0], y: G.W.T.level + 0.2, z: E[1], vx: Math.random() * 8 - 4, vz: Math.random() * 8 - 4, vy: 5 + Math.random() * 11, g: -14, size: 0.16 + Math.random() * 0.3, color: ['#fff', '#8fe0ff', '#38b6f0'][i % 3], life: 1.2, shape: 'dot' })); this.ball = null; ren(this, 0.78, 'shock'); }); say(this, 'That was you.', 0.95, 1.05); powers(this); const c = [0, 0, 0];
    return (u, t) => { const a = P(clamp(t / 1.42)); if (!done) Object.assign(q, { x: a[0], y: a[1], z: a[2] }); const k = done ? 1 : 0; for (let i = 0; i < 3; i++) c[i] = a[i]; const e = smooth(0.2, 1, clamp(t / 1.42)); this.look([c[0] * 0.75 - 3, c[1] + lerp(5, 11, e), c[2] + lerp(13, 19, e)], [c[0] * 0.95, c[1] - lerp(3, 0, e) + k * 0.5, c[2] - lerp(16, 3, e)], 56, lerp(0, -0.1, e)); };
  }],
  // ---- 4-5: the sand ----
  [4, 0, 'sakura', function (G) { // you can see exactly where it is going to land
    const L = [6, -196], y = this.H(...L), q = (this.ball = { fly: 1, r: 0.3 }), at = { x: -13, z: -183 }; G.trail.mat.uniforms.uW.value = 11; line(this, [2, -120], L, 26); landing(this, ...L, 4.5); powers(this); say(this, 'You know where it lands.', 0.15, 1.7);
    const h = hand(this, [[0, [0.15, 0.62]], [0.45, [at.x, y, at.z]], [1.15, [L[0], y, L[1]]], [1.72, 'bunker', () => { audio.play('bloom'); this.shake(0.4); }]]);
    return (u, t) => { const k = easeInOut(clamp((t - 0.7) / 0.45)); target(this, lerp(at.x, L[0], k), lerp(at.z, L[1], k), 6.5); const s = 0.12 + u * 0.55; Object.assign(q, { x: lerp(2, L[0], s), y: y + 26 * 4 * s * (1 - s), z: lerp(-120, L[1], s) }); this.look([2, y + 38, L[1] + 34], [2, y, L[1] + 3], 48); h(t); };
  }],
  [5, 0, 'sakura', function (G) {
    const x = 6, z = -196, y = this.H(x, z), q = (this.ball = { fly: 1, r: 0.2 }), land = 0.95; G.trail.mat.uniforms.uW.value = 13; powers(this); this.cue(0.03, () => { this.bloom(x, z); this.shake(0.8); }); this.cue(land, () => { G.P.sand(x, this.H(x, z), z, 3.4); audio.play('sand'); this.kana('ズドン', this.tall ? 58 : 72, this.tall ? 34 : 40, '#ffd83d'); q.fly = 0; this.shake(0.6); ren(this, 0.6, 'broken'); }); say(this, 'So you moved the beach.', 0.35, 1.55);
    return (u, t, dt) => { G.W.update(dt * 1.6); const e = 1 - clamp(t / land); Object.assign(q, { x: x - e * 4, y: this.H(x, z) + e * 17, z: z + e * 7 }); this.look([x + 2, y + lerp(12, 8.5, u), z + lerp(15, 11.5, u)], [x, y + lerp(1.5, -0.6, u), z], 52, lerp(-0.05, 0.05, u)); };
  }],
  // ---- 6: the trees ----
  [6, 0, 'sakura', function (G) {
    const x = 5, z = -140, y = this.H(x, z), g = this.stand('ren', x, z, 0.1, { react: 'think', mood: 'focus' }); powers(this); target(this, x, z - 7, 5); this.beat = 1; say(this, 'He was enjoying the view.', 0.1, 1.85); const grow = (a, b) => () => { G.W.overgrow(x + a, z + b, 4.5, { x, z }); audio.play('grow'); this.shake(0.45); g.setMood('shock'); g.react('shiver'); ren(this, 0.5 - Math.abs(a) * 0.012, 'shock'); };
    const h = hand(this, [[0, [0.5, 0.95]], [0.42, 'growth', grow(0, -9)], [0.78, 'growth', grow(-7.5, -1)], [1.12, 'growth', grow(7.5, -1)], [1.45, 'growth', grow(5, 7.5)]]);
    return (u, t, dt) => { G.W.update(dt * 2.4); this.look([x + lerp(-1, 1, u), y + lerp(9.5, 19, easeInOut(u)), z + lerp(8, 13, u)], [x, y, z - lerp(0.5, 0, u)], 52, lerp(0.05, -0.06, u)); h(t); };
  }],
  // ---- 7: the sky ----
  [7, 0, 'cliff', function (G) {
    const y = this.H(0, 0), g = this.stand('ren', 0, 0, 0.1, { react: 'think', mood: 'calm' }); this.rain = 0; this.dry = true; powers(this); say(this, 'He did not bring an umbrella.', 0.1, 1.85); let on = 0;
    const h = hand(this, [[0, [0.6, 0.95]], [0.5, 'tempest', () => { on = 1; this.dry = false; audio.play('thunder'); this.shake(0.6); this.flash('#9b8bff', 1); g.react('shiver'); g.setMood('shock'); ren(this, 0.3, 'shock'); }], [0.9, [0.86, 0.9]]]); this.cue(0.85, () => { this.lightning(-3, -2.5, 60); this.shake(0.5); }); this.cue(1.12, () => { this.lightning(3, -2.5, 60); this.shake(0.5); }); this.cue(1.4, () => { zap(this, g, 0, 0); ren(this, 0.14, 'broken'); });
    return (u, t) => { this.rain = on ? 1 : 0; this.wind = on ? { x: 14, z: 5 } : { x: 2, z: 0 }; this.look([lerp(-0.8, 0.8, u), y + lerp(5.5, 3.4, u), lerp(7.4, 5.6, u)], [0, y + 0.75, -0.4], 50, lerp(0.04, -0.05, u)); h(t); };
  }],
  // ---- 8-9: mercy? ----
  [8, 0, 'sakura', function (G) {
    this.nopole = true; this.beat = 0; this.tint('op-hush'); const p = G.W.T.pin, y = this.H(p.x, p.z); this.deck.classList.remove('on'); ren(this, 0.14, 'broken'); this.stand('ren', p.x + 0.55, p.z + 3.1, Math.PI + 0.1, { club: 'putter', react: 'shiver', mood: 'broken' }); audio.play('putt'); say(this, 'All he needs is this one.', 0.25, 1.7);
    this.cue(bar, () => { this.box = this.put('<div class="pv-ask card"><b class="bang">Let him have it?</b><div><button class="yes bang">Yes</button><button class="no bang">No</button></div></div>', bar); audio.play('lock'); }); const h = hand(this, [[bar, [0.5, 1.1]], [bar + 0.6, '.pv-ask .yes'], [bar + 1.05, '.pv-ask .yes'], [bar + 1.42, '.pv-ask .no'], [bar + 1.7, '.pv-ask .no', () => { this.box.classList.add('chose'); audio.play('deny'); }]]);
    return (u, t) => { const k = 1 - (1 - clamp(t / bar)) ** 2, d = lerp(2.1, 0.32, k); this.ball = { x: p.x, y: this.H(p.x, p.z + d), z: p.z + d, r: 0.07 }; const e = easeInOut(clamp(t / 2.4)); this.look([p.x + lerp(0.8, 0.35, e), y + lerp(1.5, 0.8, e), p.z - lerp(2.6, 1.7, e)], [p.x + 0.1, y + lerp(1.05, 0.72, e) + (this.tall ? 0 : 0.06), p.z + 1.2], 50, 0.02); h(t); };
  }],
  // ---- 10-11: no. ----
  [10, 0, 'sakura', function (G) {
    this.nopole = true; const p = G.W.T.pin, y = this.H(p.x, p.z), g = this.stand('ren', p.x + 0.55, p.z + 2.2, Math.PI + 0.3, { club: 'putter', react: 'shiver', mood: 'shock' }); powers(this); this.flash('#8bf08f', 1); this.shake(1); audio.play('warp'); G.W.tilt = { x: 0, z: 0 }; G.W.warp(1, 0.1, 0.4, 9); this.kana('ゴゴゴ', 8, 32, '#a6f57c'); this.cue(0.02, () => { const b = this.deck.querySelector('[data-p=warp]'); for (const n of this.deck.children) n.classList.add(n === b ? 'picked' : 'dim'); }); for (let i = 0; i < 3; i++) G.P.add({ x: p.x, y: y + 0.4, z: p.z, g: 0, size: 0.5 + i, grow: 7, life: 0.8 + i * 0.2, shape: 'ring', color: '#9bffb8', fade: 1 });
    this.cue(1.3, () => { g.react('sad'); g.setMood('broken'); ren(this, 0, 'broken'); audio.play('break'); }); say(this, 'Oops.', 1.45, 1.2); say(this, 'Clumsy hill.', 2.7, 1.2);
    return (u, t, dt) => { G.W.update(dt * 1.5); const d = 0.05 + Math.max(0, t - 0.25) ** 2 * 0.8, x = p.x + d, z = p.z + 0.32 - d * 0.05; this.ball = { x, y: this.H(x, z), z, r: 0.09 }; this.look([p.x + lerp(0.6, 2.2, u), y + lerp(2, 3.4, easeOut(u)), p.z - lerp(3.4, 6, easeOut(u))], [p.x + 0.3 + Math.min(1.9, d * 0.45), y + 0.5, p.z + 0.9], 50, lerp(0.02, -0.1, smooth(0, 0.3, u))); };
  }],
  // ---- 12-14: the point ----
  [12, 0, 'sakura', function (G) {
    this.root.classList.remove('ui'); this.deck.classList.remove('on'); this.rb.classList.remove('on'); this.tint('op-hush'); this.beat = 0; const x = 4, z = -150, y = this.H(x, z); this.stand('ren', x, z, 0, { react: 'sad', mood: 'broken' }); const show = giant(this, x, z - 280, 240, 'sakura', '#2a6a4a', 0.06); say(this, 'Every golf game lets you be the golfer.', 0.1, 1.8); this.cue(1.5, () => { audio.play('grow'); this.tint(''); });
    return (u, t) => { const e = easeInOut(clamp((t - 0.9) / 1)); this.look([x, y + lerp(1.5, 0.9, e), z + lerp(4.6, 6, e)], [x, y + lerp(1.1, 2.4, e), z], 48); show(0.97 * smooth(1.2, 1.9, t), lerp(-90, 0, easeOut(clamp((t - 1.2) / 0.8)))); };
  }],
  [13, 0, 'sakura', function () {
    this.card('spirit', { bg: WHO.spirit.bg, kanji: false }); this.flash(); this.shake(1); this.beat = 2; audio.play('spirit'); this.put(`<div class="op-big mid"><div>${portrait('spirit', 'smug', 'sakura')}</div></div>`, bar * 2); this.put(logo('fin').replace(/<p.*<\/p>/, '<p class="bang"><em>This one lets you</em> <em>be the course</em></p>'), bar * 2); this.cue(bar, () => audio.play('cheer', 0.4));
  }],
];
const shots = list.map(([r, q, set, f]) => [r, q, set, function (G) { tidy(this); return f.call(this, G); }]);

// ---- the track: tiptoes, then a grin ----
function score(b) {
  const E = [], on = (r, q, f) => E.push([r * bar + q * beat, f]), pz = (t, m, v = 1) => { const g = b.env(t, 0.22, 0.26 * v, 0.002); b.osc('triangle', N(m), t, 0.22).connect(g); b.osc('square', N(m), t, 0.05, 0, 4).connect(g); g.connect(b.leadIn); };
  const clap = (t, v = 1) => { b.hiss(t, 0.13, 1700, 'bandpass', 0.8, 0.45 * v, 0.001, 0, 1); b.snare(t, 0.6 * v); };
  // sneaky, on tiptoe
  const WALK = [45, 52, 48, 52, 44, 52, 47, 50], TUNE = [[0, 69], [0.5, 72], [1, 71], [1.5, 68], [2, 69], [3, 76], [3.5, 75]], TUNE2 = [[0, 76], [0.5, 77], [1, 76], [1.5, 72], [2, 71], [2.5, 68], [3, 69]];
  for (const r of [0, 1]) { WALK.forEach((m, i) => on(r, i / 2, (t) => pz(t, m, i % 2 ? 0.6 : 1))); } TUNE.slice(0, 5).forEach(([q, m]) => on(0, q, (t) => pz(t, m, 0.9))); on(1, 1.1, (t) => b.boom(t, 1)); on(1, 2, (t) => b.riser(t, beat * 1.9, 0.6));
  // the groove: he is in trouble now
  const ROOT = { 2: 33, 3: 33, 4: 29, 5: 28, 6: 33, 7: 32, 10: 33, 11: 28, 13: 33 };
  for (const k in ROOT) {
    const r = +k, m = ROOT[k], big = r >= 10; for (const q of [0, 1.5, 2.5]) on(r, q, (t) => b.kick(t, 1.05)); for (const q of [1, 3]) on(r, q, (t) => clap(t)); for (let i = 0; i < 8; i++) on(r, i / 2, (t) => b.hat(t, i % 2 ? 1.1 : 0.6, i === 5));
    for (const [q, a] of [[0, 0], [0.75, 0], [1.5, 12], [2, 0], [2.75, 7], [3.25, 12], [3.5, 10]]) on(r, q, (t) => b.bass(t, m + a, beat * 0.4, 1.1)); for (const q of [0.5, 1.5, 2.5, 3.5]) on(r, q, (t) => b.gtr(t, m + 12, beat * 0.22, 1, 0.8));
    (r % 2 ? TUNE2 : TUNE).forEach(([q, n]) => on(r, q, (t) => { pz(t, n, 1.1); if (r > 3) b.koto(t, n, 0.6); if (big) b.lead(t, n, beat * 0.42, 0.9); })); if (r === 2 || r === 6 || big) on(r, 0, (t) => { b.crash(t, big ? 1.1 : 0.7); b.boom(t, big ? 1.1 : 0.5); }); if (big) on(r, 0, (t) => { b.gtr(t, m + 12, bar * 0.9, 0, 0.8); b.choir(t, [57, 64, 69], bar * 0.95, 0.9); });
  }
  on(7, 2.75, (t) => { b.boom(t, 0.9); b.crash(t, 0.7); });
  // mercy: one held breath, and a very slow clock
  on(8, 0, (t) => b.strings(t, [57, 60, 64], bar * 2, 0.6, 0.6)); [[8, 0, 72], [8, 1, 71], [8, 2, 69], [8, 3, 64], [9, 0, 65], [9, 1, 64]].forEach(([r, q, m]) => on(r, q, (t) => b.piano(t, m, 1.2, 0.9))); for (let i = 0; i < 4; i++) on(9, i, (t) => pz(t, i % 2 ? 57 : 64, 0.6)); on(9, 3.4, (t) => b.boom(t, 1)); on(9, 2, (t) => b.riser(t, beat * 1.9, 0.5));
  [[0, 69], [1, 68], [2, 64]].forEach(([q, m]) => on(12, q, (t) => b.piano(t, m, 1.5, 1))); on(12, 0, (t) => b.strings(t, [52, 56, 59], bar, 0.6, 0.3)); on(12, 2.4, (t) => b.riser(t, beat * 1.55, 0.9)); for (let i = 0; i < 6; i++) on(12, 2.5 + i / 4, (t) => b.taiko(t, 0.35 + i * 0.12));
  on(14, 0, (t) => { b.kick(t); b.boom(t); b.crash(t); b.choir(t, [57, 64, 69, 73], bar * 0.8, 1); b.bass(t, 33, bar * 0.7, 1.1); b.gtr(t, 45, bar * 0.7, 0, 0.8); }); [[0.5, 69], [1, 73], [1.5, 76], [2, 81], [2.75, 80], [3, 81]].forEach(([q, m]) => on(14, q, (t) => { pz(t, m); b.koto(t, m, 0.6); }));
  return E.sort((x, y) => x[0] - y[0]);
}
export const show = { shots, score, beat, bars };
