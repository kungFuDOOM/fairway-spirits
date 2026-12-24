// "Choose your fighter": 14 bars at 140 BPM. A fighting-game reveal where the fighter is the golf course.
import { FORMS, N, arrow, gust, pick, powers, tidy, zap } from './kit.js';
import { WHO, giant, logo } from '../src/opening.js';
import { ICON } from '../src/ui.js';
import { portrait } from '../src/portraits.js';
import { audio } from '../src/audio.js';
import { clamp, easeIn, easeInOut, easeOut, lerp, smooth } from '../src/util.js';
const beat = 60 / 140, bar = beat * 4, bars = 14;
const word = (o, t, d, c = '#fff', low) => o.put(`<div class="tr-word bang ${low ? 'low' : ''}" style="--c:${c};--n:${Math.max(4, ...t.split('<br>').map((x) => x.length))}">${t}</div>`, d);
// life bars: Ren on the left, you on the right
const life = (o, v, hits, mood) => { if (!o.lf) o.root.append((o.lf = el('<div class="ft-life"><div class="a"><b class="bang">Ren</b><p><i></i></p></div><em class="bang">VS</em><div class="b"><b class="bang">You</b><p><i></i></p></div></div>'))); o.lf.classList.add('on'); o.lf.querySelector('.a i').style.transform = `scaleX(${v})`; if (hits) o.put(`<div class="ft-hit bang"><b>${hits}</b> hits</div>`, 0.9); };
const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const move = (o, id, name, text) => { o.put(`<div class="ft-move" style="--d:${bar}s"><span class="p-${id}">${ICON[id]}</span><div><b class="bang">${name}</b><small>${text}</small></div></div>`, bar); audio.play('lock'); };
const X = (G, d) => G.W.T.fairCurve.reduce((b, q) => (Math.abs(q[1] - d) < Math.abs(b[1] - d) ? q : b))[0];

const list = [
  // ---- 0-1: the select screen ----
  [0, 0, 'sakura', function (G) {
    this.beat = 0; const box = this.put(`<div class="ft-sel"><h2 class="bang">Choose your fighter</h2><div class="t a pt hana">${portrait('hana', 'happy')}</div><div class="t b pt daichi">${portrait('daichi', 'focus')}</div><div class="t c"></div><i class="cur"></i></div>`, bar * 2), cur = (k, t) => { box.dataset.on = k; box.querySelector('.lab')?.remove(); box.append(el(`<div class="lab bang l${k}">${t}</div>`)); audio.play('tick'); audio.play('tap'); };
    this.cue(beat, () => cur('a', 'A golfer')); this.cue(beat * 3, () => cur('b', 'Also a golfer')); this.cue(beat * 4.5, () => { cur('c', 'The entire golf course'); audio.play('grow'); this.shake(0.4); }); this.cue(beat * 6.5, () => { box.classList.add('go'); audio.play('spirit'); this.shake(0.8); this.flash('#a6f57c', 1); });
    return (u, t) => { const d = 60 + t * 34, x = X(G, d + 60); this.look([lerp(-12, 6, u), this.H(0, -d) + 44, -d + 34], [x * 0.7, 4, -d - 52], 54, lerp(-0.06, 0.05, u)); };
  }],
  // ---- 2-4: meet the fighter ----
  ...FORMS.map(([form, c, bg], i) => [2, i, 'sakura', function () { this.card('spirit', { bg, mode: 3, kanji: false }); this.put(`<div class="op-big mid"><div>${portrait('spirit', 'power', form)}</div></div>`, beat * 2); word(this, ['YOU', 'ARE', 'THE'][i], beat, c); this.shake(0.6); this.beat = 2; audio.play(['grow', 'thunder', 'spirit'][i]); }]),
  [2, 3, 'sakura', function (G) { // and the camera is looking at all of it
    word(this, 'COURSE', beat * 3, '#a6f57c'); this.shake(1); audio.play('bloom'); this.beat = 2; G.lineGoal = 0.5; return (u) => this.look([lerp(-16, 14, u), 52, lerp(-40, -96, u)], [0, 2, -205], 58, lerp(0.1, -0.08, u));
  }],
  [3, 2, 'sakura', function () {
    this.card('spirit', { bg: WHO.spirit.bg, kanji: false }); this.beat = 1; this.put(`<div class="op-big mid ft-low"><div>${portrait('spirit', 'smug', 'sakura')}</div></div>`, bar * 2); const box = this.put('<div class="ft-stats"></div>', bar * 2), row = (t, a, b) => this.cue(t, () => { box.append(el(`<p><small>${a}</small><b class="bang">${b}</b></p>`)); audio.play('lock'); }); row(0.05, 'Height', '352 yards'); row(beat * 1.6, 'Reach', '352 yards'); row(beat * 3.2, 'Weakness', 'Lawnmowers');
  }],
  // ---- 5-9: the move list, demonstrated on Ren ----
  [5, 0, 'neon', function (G) {
    const d0 = 120, x0 = X(G, d0), y0 = this.H(x0, -d0), P = (s) => { const k = Math.max(0, s - 0.3); return [x0 + k * k * 75, y0 + 24 + 14 * s - 12 * s * s, -d0 - 70 * s]; }, q = (this.ball = { fly: 1, r: 0.34 }); this.flash('#53dcff', 1); life(this, 0.86); move(this, 'gale', 'Gale Shift', 'Blow his shot off the planet.'); G.trail.mat.uniforms.uCol2.value.set('#5ff4ff'); G.trail.mat.uniforms.uW.value = 14; G.lineGoal = 0.4; this.cue(beat * 0.9, () => { audio.play('gale'); this.wind = { x: 30, z: 0 }; this.shake(0.7); const a = P(0.45); gust(this, a[0] - 4, a[1], a[2] - 10, 150, 1.2); life(this, 0.8, 3); });
    return (u) => { const a = P(u); Object.assign(q, { x: a[0], y: a[1], z: a[2] }); this.look([x0 + (a[0] - x0) * 0.6, a[1] + 3, a[2] + 11], [x0 + (a[0] - x0) * 0.92, a[1] - 1.5, a[2] - 12], 58, lerp(0.04, -0.28, smooth(0.3, 0.8, u))); };
  }],
  [6, 0, 'sakura', function (G) {
    const x = 6, z = -190, y = this.H(x, z); this.stand('ren', x, z, 0.1, { react: 'shiver', mood: 'shock' }); this.flash('#ffd978', 1); move(this, 'bunker', 'Bunker Bloom', 'Put a beach anywhere you like.'); [[-6.5, 1], [6.5, 0], [0, -8]].forEach(([a, c], i) => this.cue(beat * (0.1 + i * 0.75), () => { this.bloom(x + a, z + c); this.shake(0.7); life(this, 0.72 - i * 0.05, 5 + i); }));
    return (u, t, dt) => { G.W.update(dt * 2.2); this.look([x + lerp(1.4, -1.2, u), y + lerp(2, 7.5, easeOut(u)), z + lerp(4.5, 9.5, easeOut(u))], [x, y + lerp(1.1, -0.6, u), z - 1], 54, lerp(-0.12, 0.08, u)); };
  }],
  [7, 0, 'neon', function (G) {
    const x = -14, z = -206, y = this.H(x, z); this.stand('ren', x, z, 0.2, { react: 'shiver', mood: 'shock' }); this.flash('#ff9fc8', 1); move(this, 'growth', 'Overgrowth', 'Grow a forest. On him.'); [[-7, -3], [7, -4], [0, -9]].forEach(([a, b], i) => this.cue(beat * (0.1 + i * 0.7), () => { G.W.overgrow(x + a, z + b, 5, { x, z }); audio.play('grow'); this.shake(0.5); G.P.petals(x + a, y + 2, z + b, 40, ['#ff8bea', '#5ff4ff', '#fff'], 1.4); life(this, 0.55 - i * 0.05, 9 + i * 2); }));
    return (u, t, dt) => { G.W.update(dt * 2); this.look([x + lerp(1.6, -1, u), y + lerp(0.6, 1.4, u), z + lerp(4.4, 7.6, u)], [x, y + lerp(1.4, 2.2, u), z], 58, lerp(-0.12, 0.06, u)); };
  }],
  [8, 0, 'cliff', function (G) {
    const y = this.H(0, 0), g = this.stand('ren', 0, 0, 0.1, { react: 'shiver', mood: 'shock' }); this.rain = 1; this.wind = { x: 14, z: 5 }; this.flash('#9b8bff', 1); move(this, 'tempest', 'Tempest', 'Weather, but personal.'); this.cue(beat * 0.6, () => { this.lightning(-3, -2.5, 60); this.shake(0.6); life(this, 0.4, 16); }); this.cue(beat * 1.6, () => { this.lightning(3, -2.5, 60); this.shake(0.6); life(this, 0.36, 19); }); this.cue(beat * 2.6, () => { zap(this, g, 0, 0); life(this, 0.25, 23); });
    return (u) => this.look([lerp(0.8, -0.6, u), y + 0.6, lerp(5.2, 4.3, u)], [0, y + 1.15, 0], 50, lerp(-0.06, 0.06, u));
  }],
  [9, 0, 'sakura', function (G) {
    this.nopole = true; const p = G.W.T.pin, y = this.H(p.x, p.z), g = this.stand('ren', p.x - 0.7, p.z + 2, Math.PI - 0.2, { club: 'putter', react: 'shoulder', mood: 'happy' }); this.flash('#8bf08f', 1); move(this, 'warp', 'Green Warp', 'Move the actual ground.'); G.W.tilt = { x: 0, z: 0 }; this.cue(beat * 0.7, () => { G.W.warp(1, 0.1, 0.42, 9); audio.play('warp'); this.shake(0.9); g.react('shiver'); g.setMood('shock'); life(this, 0.12, 31); });
    return (u, t, dt) => { G.W.update(dt * 1.8); const s = Math.max(0, t - beat * 1.1), d = lerp(0.9, 0.35, easeOut(clamp(t / (beat * 1.1)))), x = p.x + 0.05 + s * s * 3.2, z = p.z + d; this.ball = { x, y: this.H(x, z), z, r: 0.1 }; this.look([p.x + lerp(0.4, 1.8, u), y + lerp(1.3, 2.2, u), p.z - lerp(3.6, 5, u)], [p.x + lerp(0, 0.7, u), y + 0.75, p.z + 1], 50, lerp(0.02, -0.14, smooth(0.2, 0.7, u))); };
  }],
  // ---- 10-11: the finish ----
  [10, 0, 'cliff', function (G) {
    const y = this.H(0, 0), g = this.stand('ren', 0, 0, 0.05, { react: 'shiver', mood: 'broken' }), show = giant(this, 0, -300, 270, 'storm', '#1b2140', 0.08); this.rain = 1; this.wind = { x: 18, z: 4 }; G.lineGoal = 0.4; this.beat = 2; audio.play('bloom'); this.sfx('ゴゴゴ', '#8fd0ff', bar, [[5, 26, 0.8], [76, 34, 0.8]]); for (let i = 0; i < 7; i++) this.cue(beat * (0.4 + i * 0.5), () => { this.lightning(((i * 37) % 11) - 5, -4 - (i % 3) * 3, 90); this.shake(0.5); life(this, 0.1 - i * 0.012, [38, 44, 51, 60, 72, 85, 99][i]); });
    return (u) => { this.look([lerp(0.9, -0.4, u), y + 0.6, lerp(4.4, 7, easeOut(u))], [0, y + lerp(1.4, 2.5, u), -2], 54, lerp(0.08, -0.04, u)); show(0.97 * smooth(0, 0.3, u), lerp(-110, 0, easeOut(clamp(u * 2.2)))); };
  }],
  [11, 0, 'sakura', function (G) {
    this.nopole = true; const p = G.W.T.pin, y = this.H(p.x, p.z), g = this.stand('ren', p.x, p.z + 1.6, Math.PI, { club: 'putter', react: 'sad', mood: 'broken' }); life(this, 0); this.impact('#ffd83d', 0.12); this.shake(1); audio.play('break'); audio.play('hit'); this.beat = 1; this.cue(0.16, () => word(this, 'TRIPLE<br>BOGEY!', bar, '#ffd83d').classList.add('two')); this.cue(beat * 2, () => { word(this, 'YOU WIN', beat * 2, '#a6f57c', 1); audio.play('win'); });
    return (u) => this.look([p.x + 0.3, y + 1, p.z - lerp(3.4, 2.7, u)], [p.x, y + (this.tall ? 1.5 : 1.6), p.z + 1.6], 50, lerp(-0.08, 0.02, u));
  }],
  // ---- 12-13: the pitch ----
  [12, 0, 'sakura', function () {
    this.lf.classList.remove('on'); this.card('spirit', { bg: WHO.spirit.bg, kanji: false }); this.flash(); this.shake(1); this.beat = 2; audio.play('spirit'); this.put(`<div class="op-big mid"><div>${portrait('spirit', 'power', 'sakura')}</div></div>`, bar * 2); this.put(logo('fin').replace(/<p.*<\/p>/, '<p class="bang"><em>Play as the golf course</em></p>'), bar * 2); this.cue(beat * 2, () => { powers(this); audio.play('lock'); }); ['gale', 'bunker', 'warp', 'growth', 'tempest'].forEach((id, i) => this.cue(beat * (3 + i / 2), () => { pick(this, id); audio.play('tap'); })); this.cue(beat * 5.75, () => powers(this));
  }],
];
const shots = list.map(([r, q, set, f]) => [r, q, set, function (G) { tidy(this); return f.call(this, G); }]);

// ---- the track: arcade cabinet, coin already in ----
function score(b) {
  const E = [], on = (r, q, f) => E.push([r * bar + q * beat, f]), chip = (t, m, d, v = 1) => { const g = b.env(t, d, 0.08 * v, 0.002, 0.5); b.osc('square', N(m), t, d).connect(g); b.osc('square', N(m), t, d, 0, 9).connect(g); g.connect(b.leadIn); };
  const clap = (t) => { b.snare(t, 1); b.hiss(t, 0.12, 1700, 'bandpass', 0.8, 0.35, 0.001, 0, 1); };
  // select screen: a loop that has been playing since 1994
  for (const r of [0, 1]) { [57, 60, 64, 69, 64, 60, 55, 59, 62, 67, 62, 59, 57, 60, 64, 69].forEach((m, i) => on(r, i / 4, (t) => chip(t, m + 12, 0.09, 0.8))); for (const q of [0, 1, 2, 3]) on(r, q, (t) => b.kick(t, 0.8)); for (const q of [0, 1.5, 2, 3.5]) on(r, q, (t) => b.bass(t, r ? 41 : 45, beat * 0.4)); for (let i = 0; i < 8; i++) on(r, i / 2, (t) => b.hat(t, i % 2 ? 1 : 0.5)); } on(1, 1, (t) => b.riser(t, beat * 2.9, 0.9)); for (let i = 0; i < 8; i++) on(1, 2 + i / 4, (t) => b.snare(t, 0.25 + i * 0.08));
  const ROOT = { 2: 45, 3: 41, 4: 43, 5: 45, 6: 41, 7: 43, 8: 40, 9: 45, 10: 41, 11: 43, 12: 45 }, RIFF = [[0, 69], [0.5, 69], [0.75, 72], [1.25, 74], [1.75, 76], [2.5, 74], [3, 72], [3.5, 67]], ALT = [[0, 76], [0.5, 79], [1, 81], [1.75, 79], [2.25, 76], [2.75, 74], [3.25, 76]];
  for (const k in ROOT) {
    const r = +k, m = ROOT[k], calm = r === 4, last = r === 12; on(r, 0, (t) => { if (r % 2 === 0 || r > 9) b.crash(t, 0.9); b.boom(t, r === 2 || r === 5 || r > 9 ? 1 : 0.4); });
    for (const q of calm ? [0, 2] : [0, 0.75, 1.5, 2, 2.75]) on(r, q, (t) => b.kick(t, 1.05)); for (const q of [1, 3]) on(r, q, clap); for (let i = 0; i < 8; i++) on(r, i / 2, (t) => b.hat(t, i % 2 ? 1.2 : 0.7, i % 2));
    for (let i = 0; i < 8; i++) on(r, i / 2, (t) => b.bass(t, m - 12 + (i % 4 === 3 ? 12 : 0), beat * 0.42, 1.1)); if (!calm) for (const [q, d, up] of [[0, 0.7, 0], [0.75, 0.4, 0], [1.5, 0.9, 0], [2.5, 0.4, 3], [3, 0.9, 5]]) on(r, q, (t) => b.gtr(t, m + (up && r % 2 ? up : 0), beat * d, 0, 0.85));
    (r % 2 ? RIFF : ALT).forEach(([q, n]) => on(r, q, (t) => { if (calm) return chip(t, n, 0.14); b.lead(t, n, beat * 0.45, 0.95); if (r > 8) chip(t, n + 12, 0.12); })); if (r > 9) on(r, 0, (t) => b.choir(t, [m + 12, m + 19, m + 24], bar * 0.95, 1.1)); if (last) on(r, 0, (t) => b.strings(t, [69, 76, 81], bar, 1)); if ([4, 9].includes(r)) for (let i = 0; i < 6; i++) on(r, 2.5 + i / 4, (t) => b.taiko(t, 0.4 + i * 0.12));
  }
  on(13, 0, (t) => { b.kick(t); b.boom(t); b.crash(t, 1.2); b.gtr(t, 45, bar * 0.85, 0, 1); b.bass(t, 33, bar * 0.8, 1.1); b.choir(t, [57, 64, 69, 73], bar * 0.85, 1.1); }); [[0.5, 81], [1, 85], [1.5, 88], [2, 93]].forEach(([q, m]) => on(13, q, (t) => { chip(t, m, 0.16); b.koto(t, m - 12, 0.5); }));
  return E.sort((x, y) => x[0] - y[0]);
}
export const show = { shots, score, beat, bars };
