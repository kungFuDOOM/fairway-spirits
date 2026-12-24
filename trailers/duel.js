// "Pick one": Hana against Daichi in three rounds and a putt. 15 bars at 150 BPM, half of it in split screen.
import { N, el } from './kit.js';
import { Opening, giant, logo } from '../src/opening.js';
import { portrait } from '../src/portraits.js';
import { audio } from '../src/audio.js';
import { clamp, easeIn, easeInOut, easeOut, lerp, smooth } from '../src/util.js';

const beat = 60 / 150, bar = beat * 4, bars = 15, PINK = '#ff4f8b', ORANGE = '#ff8a1e';
const TEE = [0, 0], FAR = [4, -150], TRAP_H = [6, -190], TRAP_D = [30, -214];

// ---- split screen: two cameras, one world. Hana is top or left, Daichi bottom or right. ----
const lens = (o) => { const V = o.c.p.clone().set(0, 0, 0); return { p: V, l: V.clone(), f: 45, r: 0 }; };
const aim = (h, p, l, f = 44, r = 0) => { h.c.p.set(...p); h.c.l.set(...l); h.c.f = f; h.c.r = r; };
function twin() {
  const o = this, G = o.G, H = o.halves; if (!H) return Opening.prototype.draw.call(o); const r = G.r, W = G.W2, T = G.H2, tall = G.tall, keep = [o.c, o.ball, o.power], lines = G.speedLines, seen = {}; for (const n in G.golfers) seen[n] = G.golfers[n].root.visible; G.speedLines = () => {}; r.setScissorTest(true);
  H.forEach((h, i) => {
    const b = tall ? [0, i ? 0 : T / 2, W, T / 2] : [i ? W / 2 : 0, 0, W / 2, T]; r.setViewport(...b); r.setScissor(...b); G.W2 = b[2]; G.H2 = b[3]; G.cam.aspect = b[2] / b[3]; o.c = h.c; o.ball = h.ball; o.power = h.power; G.ballMesh.visible = !!h.ball; for (const n in G.golfers) G.golfers[n].root.visible = n === h.who && !h.gone;
    if (h.card) o.card(h.who, { right: h.right, kx: 0.1 }); o.fire.visible = false; o.burn(o.t - o.T0); Opening.prototype.draw.call(o); if (h.card) o.uncard();
  });
  [o.c, o.ball, o.power] = keep; for (const n in seen) G.golfers[n].root.visible = seen[n]; r.setScissorTest(false); r.setViewport(0, 0, W, T); G.W2 = W; G.H2 = T; G.cam.aspect = W / T; G.speedLines = lines; G.speedLines();
}
const split = (o) => { o.halves = ['hana', 'daichi'].map((who) => ({ who, c: lens(o) })); o.put('<i class="du-div"></i>', 9); o.hud.classList.add('mid'); return o.halves; };
const fire = (g, a, b, t0, t1) => ({ g, t0, t1, a, b });
const say = (o, i, t, d) => o.put(`<p class="op-cap du-cap ${i ? 'b' : 'a'}" style="--d:${d}s">${t}</p>`, d);
const round = (o, t, sub, d) => { const e = o.put(`<div class="du-round" style="--d:${d}s"><b class="bang">${t}</b><small>${sub}</small></div>`, d); audio.play('lock'); if (o.halves) { o.hud.style.opacity = 0; o.cue(o.t - o.T0 + d, () => (o.hud.style.opacity = 1)); } return e; };
const score = (o, a, b) => { if (!o.hud) { o.draw = twin; o.root.append((o.hud = el('<div class="du-hud"><b class="h">Hana</b><span></span><em>-</em><span></span><b class="d">Daichi</b></div>'))); } [...o.hud.querySelectorAll('span')].forEach((s, i) => { const v = String([a, b][i]); if (s.textContent !== v) s.replaceWith(el(`<span>${v}</span>`)); }); };
const clear = (o) => { const W = o.G.W, old = W.bunkers.splice(0); for (const b of old) W.reheight(W.rectOf(b.x, b.z, b.r + 6)); W.update(0.05); };
const traps = (o) => { clear(o); for (const p of [TRAP_H, TRAP_D]) o.G.W.bloom(...p, 7).grow = 0.97; o.G.W.update(0.05); o.G.HS.syncTerrain(); };
const winds = (o, x, y, z, n) => o.G.P.burst(n, () => ({ x: x - 5 - Math.random() * 12, y: y + Math.random() * 4, z: z + Math.random() * 7 - 4, vx: 24 + Math.random() * 12, vy: Math.random() * 3 - 1.5, g: 0, drag: 0.1, size: 0.07 + Math.random() * 0.09, life: 1.2, shape: 'petal', color: ['#fff', '#ffc4dc', '#ff9cc6', '#c9f29a'][(Math.random() * 4) | 0], spin: 9 }));

const list = [
  // ---- 0-1: choose ----
  [0, 0, 'sakura', function () {
    score(this, 0, 0); this.hud.style.opacity = 0; this.beat = 2; const [h, d] = split(this), a = this.stand('hana', ...TEE, 0.25, { react: 'shoulder', mood: 'happy' }), b = this.stand('daichi', ...FAR, -0.25, { react: 'fist', mood: 'focus' }), y = [this.H(...TEE), this.H(...FAR)];
    h.power = fire(a, '#ff7fb2', PINK, 0, 1); d.power = fire(b, '#ffb52e', '#f0431e', 0, 1); this.put('<div class="tr-word bang du-pick" style="--c:#ffd83d;--n:9">PICK ONE.</div>', bar); this.cue(beat * 1.5, () => say(this, 1, 'Same hole. One winner.', beat * 2.4)); audio.play('spirit');
    return (u) => { aim(h, [TEE[0] + 0.5, y[0] + 0.75, 3.3 - u * 0.5], [TEE[0], y[0] + 1.12, 0], 44, 0.05); aim(d, [FAR[0] - 0.5, y[1] + 0.75, FAR[1] + 3.6 - u * 0.5], [FAR[0], y[1] + 1.2, FAR[1]], 44, -0.05); };
  }],
  [1, 0, 'sakura', function () { this.flash(PINK, 1); audio.play('whoosh'); this.hud.style.opacity = 1; return this.portrait3d('hana', true, { d: beat * 2 }); }],
  [1, 2, 'sakura', function () { audio.play('whoosh'); return this.portrait3d('daichi', false, { d: beat * 2 }); }],
  // ---- 2-4: round 1, the drive ----
  [2, 0, 'sakura', function () {
    const [h, d] = split(this), a = this.address('hana', ...TEE, { mood: 'focus' }), y0 = this.H(...TEE); h.ball = { ...this.ball, r: 0.07 }; const b = this.address('daichi', ...FAR, { mood: 'angry' }), y1 = this.H(...FAR); d.ball = { ...this.ball, r: 0.07 }; h.power = fire(a, '#ff7fb2', PINK, 0, bar); d.power = fire(b, '#ffb52e', '#f0431e', 0, bar); round(this, 'Round 1', 'The drive', beat * 2.6); this.wind = { x: 6, z: -4 };
    return (u, t) => { for (const g of [a, b]) this.swing(g, t, bar + 0.12, 0.9); aim(h, [1.9, y0 + 0.5, -2.2], [-0.6, y0 + 1.05, 0], lerp(48, 42, u), 0.08); aim(d, [FAR[0] - 3, y1 + 0.5, FAR[1] - 2.2], [FAR[0] - 0.6, y1 + 1.12, FAR[1]], lerp(48, 42, u), -0.08); };
  }],
  ...[['hana', TEE, PINK, 'Spirit Drive', '魂撃', '#ff9cc6'], ['daichi', FAR, ORANGE, 'Quake Drive', '震撃', '#ffc83d']].map(([who, [x, z], c, name, k, tint], i) => [3, i * 2, 'sakura', function (G) {
    const g = this.address(who, x, z, { mood: 'angry' }), y = this.H(x, z), hit = 0.1; g.pose.swing = -1; this.aura(g, tint, c, 0, hit); G.lineGoal = 0.6; this.cue(hit, () => { this.impact(c, 0.08); this.strike(x, z, c, 2.2); this.shout(name, k, tint, true); this.ball = null; audio.play(i ? 'bloom' : 'spirit'); g.setMood('happy'); if (i) { this.shockwave(x, z, 9, '#ffc83d'); this.shake(1); G.P.burst(50, (n) => ({ x: x + Math.cos(n) * 1.6, y, z: z + Math.sin(n) * 1.6, vx: Math.cos(n) * 2.6, vz: Math.sin(n) * 2.6, vy: 4 + Math.random() * 6, g: -13, size: 0.05 + Math.random() * 0.1, color: ['#8fdc5e', '#42a258', '#6b4a38', '#ffc83d'][n % 4], life: 1, shape: n % 3 ? 'shard' : 'dot', spin: 9 })); } });
    return (u, t) => { this.swing(g, t, hit, 0.1); const s = i ? -1 : 1; this.look([x + (i ? -2.9 : 1.6), y + 0.45, z - 2.4 - u * 0.4], [x - 0.6, y + 1.05, z], 48, s * lerp(0.16, 0.02, u)); };
  }]),
  [4, 0, 'sakura', function (G) {
    score(this, 1, 1); const [h, d] = split(this), y0 = this.H(...TEE), y1 = this.H(...FAR), g = this.stand('hana', ...TEE, 0.2, { react: 'cheer', mood: 'happy' }), b = this.stand('daichi', ...FAR, -0.2, { react: 'stand', mood: 'happy' }); g.pose.rt = 0.1; say(this, 0, 'Did you SEE that?!', bar); this.cue(beat, () => { b.react('sad'); b.setMood('sad'); say(this, 1, 'Sorry, grass! My fault!', beat * 3); }); G.P.confetti(TEE[0], y0 + 1, TEE[1] - 0.5); audio.play('cheer', 0.5);
    return (u) => { aim(h, [0.4, y0 + 1, 3.6 - u * 0.3], [0, y0 + 1.2, 0], 46, 0.04); aim(d, [FAR[0] - 0.3, y1 + 1, FAR[1] + 3.6 - u * 0.4], [FAR[0], y1 + 1.12, FAR[1]], 46); };
  }],
  // ---- 5-6: round 2, the wind ----
  [5, 0, 'sakura', function () {
    const [h, d] = split(this), y0 = this.H(...TEE), y1 = this.H(...FAR), a = this.stand('hana', ...TEE, 0.1, { react: 'shiver', mood: 'shock' }), b = this.stand('daichi', ...FAR, -0.1, { react: 'fist', mood: 'focus' }); this.wind = { x: 26, z: 2 }; round(this, 'Round 2', 'The wind', beat * 1.9); audio.play('gale'); winds(this, TEE[0], y0, TEE[1], 90); winds(this, FAR[0], y1, FAR[1], 90); this.cue(beat * 2, () => { say(this, 0, 'Eek!', beat * 2); say(this, 1, 'I do not budge!', beat * 2); winds(this, TEE[0], y0, TEE[1], 60); winds(this, FAR[0], y1, FAR[1], 60); });
    return (u, t) => { const k = easeIn(clamp((t - beat * 1.6) / (beat * 2.3))); a.root.position.x = TEE[0] + k * 4.5 + 0.03 * Math.sin(t * 40); a.root.rotation.z = -0.35 * smooth(0, 0.4, k); aim(h, [0.3, y0 + 0.9, 4], [0, y0 + 1.1, 0], 46, -0.06); aim(d, [FAR[0] - 0.2, y1 + 0.6, FAR[1] + 3.8], [FAR[0], y1 + 1.15, FAR[1]], lerp(46, 40, u), -0.04); };
  }],
  [6, 0, 'sakura', function () { // an empty tee
    const y = this.H(...TEE); this.beat = 0; this.ball = { x: 0.3, y, z: 0, r: 0.075 }; this.wind = { x: 20, z: 0 }; this.cap('Hana has left the hole.', beat * 2); winds(this, 0, y, 0, 25);
    return () => this.look([0.3, y + 0.9, 4], [0, y + 1.05, 0], 42);
  }],
  [6, 2, 'sakura', function (G) { // there she goes
    const y = this.H(...FAR), [x, z] = FAR; this.stand('daichi', x - 0.5, z, 0.1, { react: 'shoulder', mood: 'happy' }); const g = this.stand('hana', x, z - 9, 0, { react: 'cheer', mood: 'shock' }); score(this, 1, 2); this.wind = { x: 22, z: 0 }; winds(this, x, y, z, 60); audio.play('whoosh');
    return (u) => { const w = this.tall ? 2.7 : 5.5; g.root.position.set(x + lerp(-w, w, u), y + 2.35 + Math.sin(u * 3.1) * 0.7, z - 2); g.root.rotation.z = -u * 7; this.look([x + 0.3, y + 0.8, z + 4.4], [x, y + 1.9, z - 1], 50, 0.03); };
  }],
  // ---- 7-8: round 3, the sand ----
  [7, 0, 'sakura', function (G) {
    traps(this); const [h, d] = split(this), a = this.address('hana', ...TRAP_H, { mood: 'focus', club: 'wedge' }); h.ball = { ...this.ball, r: 0.075 }; const b = this.address('daichi', ...TRAP_D, { mood: 'angry', club: 'wedge' }); d.ball = { ...this.ball, r: 0.075 }; const y0 = this.H(...TRAP_H), y1 = this.H(...TRAP_D); round(this, 'Round 3', 'The sand', beat * 2);
    return (u, t) => { for (const g of [a, b]) this.swing(g, t, beat * 2 + 0.2, 0.7); aim(h, [TRAP_H[0] + 2, y0 + 0.9, TRAP_H[1] - 2.7], [TRAP_H[0] - 0.5, y0 + 0.95, TRAP_H[1]], 48, 0.06); aim(d, [TRAP_D[0] - 3, y1 + 0.9, TRAP_D[1] - 2.7], [TRAP_D[0] - 0.6, y1 + 1.05, TRAP_D[1]], 48, -0.06); };
  }],
  [7, 2, 'sakura', function (G) { // tidy
    const [x, z] = TRAP_H, g = this.address('hana', x, z, { mood: 'focus', club: 'wedge' }), y = this.H(x, z), hit = 0.16; g.pose.swing = -1; Object.assign(this.ball, { r: 0.075 }); this.cue(hit, () => { G.P.sand(x, y, z, 1); audio.play('sand'); audio.play('hit', 0.5); this.ball.fly = 1; g.setMood('happy'); this.kana('ポコ', 10, 32, '#ffd83d'); score(this, 2, 2); }); G.trail.mat.uniforms.uCol2.value.set(PINK);
    return (u, t) => { this.swing(g, t, hit, 0.12); const s = Math.max(0, t - hit); Object.assign(this.ball, { x: x + s * 1.2, y: y + s * 5.4 - s * s * 4.9, z: z - s * 3.6 }); this.look([x + 2.5, y + 0.9, z - 3.9], [x - 0.2, y + 1.15, z - 0.3], 46, 0.05); };
  }],
  [8, 0, 'sakura', function (G) { // not tidy
    const [x, z] = TRAP_D, g = this.address('daichi', x, z, { mood: 'angry', club: 'wedge' }), y = this.H(x, z), hit = 0.16; g.pose.swing = -1; this.ball.r = 0.075; this.aura(g, '#ffb52e', '#f0431e', 0, hit); this.cue(hit, () => { this.impact(ORANGE, 0.08); this.strike(x, z, '#ffc83d', 2); for (const [a, c] of [[0, 0], [1, -1], [-1, -1], [0.3, 1]]) G.P.sand(x + a, y, z + c, 3.6); this.shake(1); audio.play('sand'); audio.play('bloom'); this.sfx('ズドン', '#ffc83d', beat * 2, [[this.tall ? 6 : 12, this.tall ? 22 : 16, 1]]); }); this.cue(beat * 2.2, () => { g.setMood('shock'); this.cap('The ball has not moved.', beat * 1.8); }); this.cue(beat * 2.4, () => score(this, 2, 2));
    return (u, t) => { this.swing(g, t, hit, 0.12); const e = easeInOut(clamp((t - beat * 1.8) / (beat * 1.4))); this.look([x + lerp(2.2, 1.15, e), y + lerp(0.8, 0.5, e), z - lerp(3.2, 2.9, e)], [x - lerp(0.4, 0.3, e), y + lerp(1.05, 0.95, e), z], 50, lerp(-0.12, 0.03, e)); };
  }],
  // ---- 9-11: sudden death ----
  [9, 0, 'sakura', function (G) {
    clear(this); this.nopole = true; this.beat = 0; this.tint('op-hush'); const p = G.W.T.pin, y = this.H(p.x, p.z); this.stand('hana', p.x + 1.05, p.z + 2.4, Math.PI + 0.25, { club: 'putter', react: 'think', mood: 'angry' }); this.stand('daichi', p.x - 1.15, p.z + 2.4, Math.PI - 0.25, { club: 'putter', react: 'fist', mood: 'angry' }); round(this, 'Last putt', 'Winner takes it', beat * 1.9)?.classList.add('low');
    this.cue(beat * 2, () => this.eyes('hana', beat * 2)); this.cue(beat * 2.5, () => this.eyes('daichi', beat * 1.5, '', 1)); return (u) => this.look([p.x, y + 0.7, p.z - 2.9 + u * 0.3], [p.x, y + 0.95, p.z + 2], 48);
  }],
  [10, 0, 'sakura', function (G) { // two balls, one cup
    this.nopole = true; this.beat = 0; this.tint('op-hush'); const p = G.W.T.pin, y = this.H(p.x, p.z), L = beat * 6; this.stand('hana', p.x + 1.05, p.z + 2.4, Math.PI + 0.25, { club: 'putter', react: 'shiver', mood: 'shock' }); this.stand('daichi', p.x - 1.15, p.z + 2.4, Math.PI - 0.25, { club: 'putter', react: 'fist', mood: 'angry' }); audio.play('putt'); this.cue(0.1, () => audio.play('putt')); this.cue(beat * 2.6, () => this.cap('Go in go in go in', beat * 2.6));
    if (!this.two) { this.two = G.ballMesh.clone(); G.scene.add(this.two); } this.two.visible = true;
    return (u, t) => { const k = 1 - (1 - clamp(t / L)) ** 1.9, at = (s) => { const d = lerp(1.95, 0.24, k), x = p.x + s * d * 0.62, z = p.z + d * 0.8; return [x, this.H(x, z), z]; }, a = at(1), b = at(-1), e = easeInOut(u); this.ball = { x: a[0], y: a[1], z: a[2], r: 0.072 }; this.two.scale.setScalar(0.072); this.two.position.set(b[0], b[1] + 0.068, b[2]); this.look([p.x + lerp(0.3, 0.12, e), y + lerp(0.75, 0.52, e), p.z - lerp(1.9, 0.85, e)], [p.x, y + lerp(0.6, 0.03, e), p.z + lerp(1.4, 0.18, e)], lerp(50, 44, e), 0.03); };
  }],
  [11, 2, 'sakura', function () { // somebody else wants it
    this.two.visible = false; this.beat = 0; this.card('spirit', { kanji: false }); this.put(`<div class="op-eyes">${portrait('spirit', 'smug', 'sakura')}</div>`, beat * 2); this.cue(0.08, () => this.cap('Mine.', beat * 1.7)); audio.play('grow'); this.shake(0.5);
  }],
  [12, 0, 'sakura', function (G) {
    this.nopole = true; const p = G.W.T.pin, y = this.H(p.x, p.z), b = this.two; b.visible = true; const a = this.stand('hana', p.x + 1.9, p.z + 7.4, Math.PI + 0.2, { club: 'putter', react: 'shiver', mood: 'shock' }), c = this.stand('daichi', p.x - 1.9, p.z + 7.4, Math.PI - 0.2, { club: 'putter', react: 'shiver', mood: 'shock' }); this.cue(0.02, () => { G.W.bloom(p.x, p.z, 6); G.P.sand(p.x, y, p.z, 3.4); G.P.sand(p.x + 2, y, p.z + 1, 2.6); G.P.sand(p.x - 2, y, p.z + 1, 2.6); audio.play('bloom'); audio.play('sand'); this.shake(1); }); this.cue(0.12, () => this.callMove('Bunker Bloom', false, beat * 2)); const show = giant(this, p.x, p.z + 300, this.tall ? 250 : 165, 'sakura', '#2a6a4a', 0.06); this.hud.style.opacity = 0; this.cue(beat * 2.2, () => { this.cap('Winner: the golf course.', beat * 1.8); a.react('sad'); c.react('sad'); });
    return (u, t, dt) => { G.W.update(dt * 2); const up = easeOut(clamp((t - beat * 1.2) / (beat * 1.2))); show(up, (up - 1) * 90); const s = clamp(t * 1.6), put = (q) => { const x = p.x + q * lerp(0.15, 1.1, s), z = p.z + 0.2 + s * 0.7; return [x, this.H(x, z) + Math.sin(s * Math.PI) * 1.8, z]; }, e = put(1), f = put(-1); this.ball = { x: e[0], y: e[1], z: e[2], r: 0.1 }; b.scale.setScalar(0.1); b.position.set(f[0], f[1] + 0.095, f[2]); this.look([p.x + 0.4, y + lerp(1.3, 2.4, easeOut(u)), p.z - lerp(5.5, 7.6, easeOut(u))], [p.x, y + 0.7, p.z + 3], 50, lerp(0.08, -0.03, u)); };
  }],
  // ---- 13-14: over to you ----
  [13, 0, 'sakura', function () {
    this.two.visible = false; clear(this); const [h, d] = split(this); h.card = d.card = 1; h.right = 1; this.stand('hana', ...TEE, 0.25, { react: 'callout', mood: 'happy' }); this.stand('daichi', ...FAR, -0.25, { react: 'fist', mood: 'happy' }); const y = [this.H(...TEE), this.H(...FAR)]; this.flash('#fff', 1); this.shake(0.8); audio.play('spirit'); audio.play('cheer', 0.5); this.beat = 3;
    this.put(logo('fin').replace(/<p.*<\/p>/, '<p class="bang"><em>Who are you picking?</em></p>'), bar * 2); this.cue(beat * 2, () => { this.put('<b class="bang du-team a">Team Hana</b>', bar * 2); audio.play('tap'); }); this.cue(beat * 3, () => { this.put('<b class="bang du-team b">Team Daichi</b>', bar * 2); audio.play('tap'); });
    return (u) => { aim(h, [0.6, y[0] + 0.95, 3.3 - u * 0.3], [0, y[0] + (this.tall ? 1.0 : 1.2), 0], 40, 0.05); aim(d, [FAR[0] - 0.6, y[1] + 0.95, FAR[1] + 3.7 - u * 0.3], [FAR[0], y[1] + (this.tall ? 1.42 : 1.35), FAR[1]], 40, -0.05); };
  }],
];
// Every shot starts as one picture; split() makes it two. The one flame mesh takes its colours from whichever half is being drawn.
const shots = list.map(([r, q, set, f]) => [r, q, set, function (G) { this.halves = null; if (this.hud) this.hud.classList.remove('mid'); return f.call(this, G); }]);
const burn = Opening.prototype.burn; Opening.prototype.burn = function (k) { const w = this.power; if (w && w.a) { const u = this.fire.material.uniforms; u.uA.value.set(w.a); u.uB.value.set(w.b); } burn.call(this, k); };

// ---- the track: bright and fast, with a tune for each of them ----
function track(b) {
  const c = b.c, E = [], on = (r, q, f) => E.push([r * bar + q * beat, f]);
  const chip = (t, m, d, v = 1) => { const g = b.env(t, d, 0.085 * v, 0.003, 0.5); b.osc('square', N(m), t, d).connect(g); b.osc('square', N(m), t, d, 0, 11).connect(g); g.connect(b.leadIn); };
  const clap = (t) => { b.snare(t, 0.9); b.hiss(t, 0.12, 1700, 'bandpass', 0.8, 0.35, 0.001, 0, 1); }, bell = (t, m) => { const f = c.createBiquadFilter(), g = b.env(t, 0.24, 0.16, 0.001); f.type = 'bandpass'; f.frequency.value = N(m) * 2.1; f.Q.value = 0.8; for (const k of [1, 1.483]) b.osc('square', N(m) * k, t, 0.24).connect(f); f.connect(g); g.connect(b.leadIn); };
  // two chords a bar: root, voicing
  const F = [41, [65, 69, 72]], G = [43, [67, 71, 74]], A = [45, [64, 69, 72]], C = [48, [64, 67, 72]], D = [38, [65, 69, 74]], X = [40, [64, 68, 71]], SONG = { 0: [F, G], 1: [A, C], 2: [F, G], 3: [A, A], 4: [F, G], 5: [D, D], 6: [F, X], 7: [F, G], 8: [A, C], 13: [F, G], 14: [C, C] };
  for (const k in SONG) {
    const r = +k, hot = r === 0 || r === 3 || r === 13, last = r === 14; SONG[k].forEach(([root, ms], i) => { if (last && i) return; const q = i * 2, len = last ? 3.2 : 2; on(r, q, (t) => { b.strings(t, ms, len * beat, 0.9); b.gtr(t, root, len * beat * 0.96, 0, last ? 1 : 0.62); }); if (!last) for (let j = 0; j < 4; j++) on(r, q + j / 2, (t) => b.bass(t, root - (root > 43 ? 12 : 0) + (j % 2 ? 12 : 0), beat * 0.42)); });
    if (last) { on(r, 0, (t) => { b.boom(t); b.crash(t, 1.2); b.kick(t); b.choir(t, [60, 64, 67, 72], bar * 0.9, 1); b.bass(t, 36, bar * 0.9); }); [72, 76, 79, 84, 88, 91].forEach((m, i) => on(r, 0.5 + i / 4, (t) => { b.koto(t, m, 0.5); chip(t, m, 0.12, 0.6); })); continue; }
    if (r % 2 === 0 || hot) on(r, 0, (t) => b.crash(t, 0.8)); if (hot) on(r, 0, (t) => b.boom(t, 0.8)); for (const q of [0, 1, 2, 3]) on(r, q, (t) => b.kick(t)); for (const q of [1, 3]) on(r, q, clap); for (let i = 0; i < 8; i++) on(r, i / 2, (t) => b.hat(t, i % 2 ? 1.2 : 0.7, i % 2)); if (r % 2) for (let i = 0; i < 4; i++) on(r, 3 + i / 4, (t) => b.snare(t, 0.35 + i * 0.12));
  }
  // Hana: quick and high. Daichi: the same tune, dropped on your foot.
  const HANA = [[0, 84], [0.25, 86], [0.5, 88], [1, 84], [1.5, 79]], DAI = [[0, 48], [0.5, 50], [1, 52], [1.5, 43]], hana = (r, q) => HANA.forEach(([a, m]) => on(r, q + a, (t) => { chip(t, m, 0.17); b.koto(t, m, 0.45); })), dai = (r, q) => DAI.forEach(([a, m]) => on(r, q + a, (t) => { b.gtr(t, m, beat * 0.42, 0, 0.9); b.lead(t, m + 12, beat * 0.4, 0.9); b.taiko(t, 0.7); }));
  hana(0, 0); dai(0, 2); hana(1, 0); dai(1, 2); for (let i = 0; i < 12; i++) on(2, 1 + i / 4, (t) => chip(t, 69 + [0, 3, 7, 12][i % 4] + (i >> 2) * 2, 0.09, 0.7)); on(2, 2, (t) => b.riser(t, beat * 2, 0.6)); hana(3, 0); dai(3, 2); hana(4, 0); dai(4, 2);
  on(5, 0, (t) => b.hiss(t, bar, 500, 'bandpass', 1.5, 0.3, bar * 0.5, 2200, 1)); for (let i = 0; i < 8; i++) on(5, i / 2, (t) => chip(t, 86 - i * 2, 0.12, 0.8)); [[2, 72], [2.25, 74], [2.5, 76], [2.75, 79], [3, 84], [3.5, 91]].forEach(([q, m]) => on(6, q, (t) => chip(t, m, 0.12))); hana(7, 2); dai(8, 0); [[2.2, 52], [2.7, 51], [3.2, 50]].forEach(([q, m]) => on(8, q, (t) => b.lead(t, m + 12, beat * 0.45, 0.7)));
  // the putt: a heartbeat and one held breath
  on(9, 0, (t) => { b.boom(t, 0.8); b.strings(t, [57, 64, 65], bar * 2.5, 0.7, 0.5); }); for (let q = 0; q < 10; q += 1) on(9 + (q >> 2), q % 4, (t) => { b.kick(t, 0.7 + q * 0.03); b.kick(t + beat * 0.35, 0.45); }); for (const [r, q, m] of [[10, 0, 76], [10, 1, 77], [10, 2, 76], [10, 3, 81], [11, 0, 83], [11, 1, 84]]) on(r, q, (t) => b.piano(t, m, 1.2, 0.9)); on(10, 2, (t) => b.riser(t, beat * 3.9, 0.55));
  // her tune, borrowed from her own trailer
  on(11, 2, (t) => { b.boom(t, 1.1); b.choir(t, [57, 58, 64], beat * 1.8, 1.2); }); on(12, 0, (t) => { b.boom(t, 1); b.crash(t); b.gtr(t, 45, bar * 0.95, 0, 0.8); b.bass(t, 33, bar * 0.9, 1.2); b.choir(t, [57, 64, 69], bar * 0.9, 1); }); [[0, 81], [0.5, 81], [1, 84], [1.5, 81], [2, 82], [2.75, 81], [3.25, 79]].forEach(([q, m]) => on(12, q, (t) => bell(t, m))); on(12, 2, clap); for (let i = 0; i < 4; i++) on(12, 3 + i / 4, (t) => b.snare(t, 0.4 + i * 0.15)); hana(13, 0); dai(13, 2);
  return E.sort((x, y) => x[0] - y[0]);
}
export const show = { shots, score: track, beat, bars };
