// "She is the golf course": 14 bars at 144 BPM, told from Shibahime's side. Ren tries to finish one hole.
import { FORMS, N, el } from './kit.js';
import { WHO, giant, logo } from '../src/opening.js';
import { portrait } from '../src/portraits.js';
import { audio } from '../src/audio.js';
import { clamp, easeIn, easeInOut, easeOut, lerp, smooth } from '../src/util.js';

const beat = 60 / 144, bar = beat * 4, bars = 14;

// ---- helpers bound to the stage (o) ----
const strokes = (o, n, note) => { // the running gag: Ren's stroke counter
  if (!o.hud) o.root.append((o.hud = el('<div class="tr-hud"><small>Ren, hole 1, par 4</small><p>Stroke <b></b></p></div>'))); o.hud.querySelector('b').replaceWith(el(`<b>${n}</b>`)); o.hud.style.opacity = 1; if (note) o.hud.querySelector('small').textContent = note; if (o.t > 0.1) audio.play('tick');
};
const word = (o, t, d, c = '#fff', low) => o.put(`<div class="tr-word bang ${low ? 'low' : ''}" style="--c:${c};--n:${t.length}">${t}</div>`, d);
const she = (o, mood, form, d, bg, mode = 3) => { o.hud.style.opacity = 0; o.card('spirit', { bg, mode, kanji: false }); return o.put(`<div class="op-big mid"><div>${portrait('spirit', mood, form)}</div></div>`, d); };
const clear = (o) => { const W = o.G.W, old = W.bunkers.splice(0); for (const b of old) W.reheight(W.rectOf(b.x, b.z, b.r + 6)); W.update(0.05); };

export const shots = [
  // ---- 0-1: the hook. A one foot putt. ----
  [0, 0, 'sakura', function (G) {
    this.nopole = true; this.beat = 0; const p = G.W.T.pin, y = this.H(p.x, p.z); strokes(this, 3); this.stand('ren', p.x - 0.55, p.z + 1.7, Math.PI - 0.1, { club: 'putter', react: 'shoulder', mood: 'happy' }); this.cue(0.05, () => this.cap('A one foot putt.', 0.95)); this.cue(beat * 2.5, () => this.cap("Can't miss.", 0.62)); this.cue(beat, () => audio.play('putt'));
    return (u, t) => { const k = easeInOut(clamp((t - beat) / (beat * 3.4))), d = lerp(1.1, 0.42, k); this.ball = { x: p.x + 0.05, y: this.H(p.x + 0.05, p.z + d), z: p.z + d, r: 0.075 }; this.look([p.x + 0.75, y + 0.42, p.z - 1.5], [p.x - 0.1, y + 0.72, p.z + 1], lerp(48, 42, u), 0.04); };
  }],
  [1, 0, 'sakura', function () { // she heard that
    this.beat = 0; this.card('spirit', { kanji: false }); this.put(`<div class="op-eyes">${portrait('spirit', 'smug', 'sakura')}</div>`, beat * 1.5); this.cue(0.08, () => this.cap('The grass disagrees.', 0.6)); audio.play('grow'); this.shake(0.4);
  }],
  [1, 1.5, 'sakura', function (G) { // so she shrugs
    this.nopole = true; this.beat = 0; const p = G.W.T.pin, y = this.H(p.x, p.z), g = this.stand('ren', p.x - 0.55, p.z + 1.7, Math.PI - 0.1, { club: 'putter', react: 'shoulder', mood: 'happy' }); this.cue(0.1, () => { G.W.warp(1, 0.25, 0.34, 9); audio.play('warp'); this.shake(0.7); }); this.cue(beat * 1.1, () => { g.setMood('shock'); g.react('shiver'); this.kana('コロコロ', 8, 34, '#a6f57c'); strokes(this, 4); });
    return (u, t, dt) => { G.W.update(dt * 2); const e = easeIn(clamp((t - 0.12) / 0.95)), x = p.x + 0.05 + e * 3.4, z = p.z + 0.42 - Math.sin(clamp(t * 1.6) * 3) * 0.1 + e * 0.5; this.ball = { x, y: this.H(x, z), z, r: 0.075 }; this.look([p.x + 0.75, y + 0.5, p.z - 1.8], [p.x + 0.1, y + 0.72, p.z + 1], 46, lerp(0.04, -0.16, easeOut(u))); };
  }],
  // ---- 2: the drop ----
  [2, 0, 'sakura', function (G) { G.W.tilt = { x: 0, z: 0 }; G.W.tiltT = 0.001; she(this, 'power', 'sakura', bar, WHO.spirit.bg); this.name('spirit', false, bar); this.flash('#fff', 1); this.shake(1); audio.play('spirit'); this.beat = 3; }],
  // ---- 3-4: Gale Shift ----
  [3, 0, 'sakura', function (G) {
    this.wipe('#22b8ee'); const g = this.address('ren', 0, 0, { mood: 'focus' }), y = this.H(0, 0), hit = beat * 1.15; g.pose.swing = -0.7; this.aura(g, '#5cc6ee', '#1467d8', 0, hit); this.cap('Ren just wants to golf.', beat * 1.9); this.cue(hit, () => { this.impact('#22b8ee', 0.07); this.strike(0, 0, '#22b8ee', 1.8); g.setMood('happy'); this.ball = null; strokes(this, 5); });
    return (u, t) => { this.swing(g, t, hit, 0.35); this.look([lerp(1.5, 1.8, u), y + 0.45, lerp(-2.4, -2.9, u)], [-0.55, y + 1, 0], 48, lerp(0.12, 0, u)); };
  }],
  [3, 2, 'sakura', function (G) { // it leaves. It comes back.
    const y = this.H(0, 0), g = this.stand('ren', -0.75, 0, Math.PI, { swing: 1, mood: 'happy' }), D = beat * 2; this.wind = { x: 0, z: 20 }; this.callMove('Gale Shift', true, D); this.cue(0.18, () => { audio.play('gale'); this.shake(0.5); G.P.burst(130, () => ({ x: Math.random() * 16 - 8, y: y + Math.random() * 7, z: -26 + Math.random() * 14, vx: Math.random() * 4 - 2, vy: Math.random() * 2, vz: 30 + Math.random() * 14, g: 0, drag: 0.1, size: 0.1 + Math.random() * 0.12, life: 1, shape: 'petal', color: ['#fff', '#ffc4dc', '#c9f29a'][(Math.random() * 3) | 0], spin: 9 })); }); this.ball = { fly: 1, r: 0.26 }; G.lineGoal = 0.5; G.trail.mat.uniforms.uCol2.value.set('#a6f57c'); G.trail.mat.uniforms.uW.value = 12;
    return (u, t) => { const s = Math.sin(clamp(t / D, 0, 0.98) * Math.PI); Object.assign(this.ball, { x: 0.5 + (1 - u) * 0.6, y: y + 0.4 + s * 9 + u * u * 1.2, z: -44 * s + u * u * 2.5 }); g.pose.swing = 1; this.look([0.9, y + 1.5, 4.6], [0.35, y + 2.6 + s * 1.6, -14], 52, lerp(-0.05, 0.08, u)); };
  }],
  [4, 0, 'sakura', function (G) { // bonk
    const y = this.H(0, 0), g = this.stand('ren', 0, 0, 0.15, { react: 'think', mood: 'calm' }), hit = beat * 0.95, top = y + 1.74 * g.size; this.beat = 0; this.cue(hit, () => { g.setMood('shock'); g.react('sad'); this.kana('ポコ', 62, 20, '#ffd83d'); G.P.impact(0, top, 0.1, '#ffd83d', 0.7); audio.play('lip'); audio.play('bounce', 2); this.shake(0.5); strokes(this, 6); G.P.burst(7, (i) => ({ x: 0, y: top, z: 0.1, vx: Math.cos(i * 0.9) * 2.4, vz: Math.sin(i * 0.9) * 2.4, vy: 2.2, g: -5, size: 0.14, color: '#ffe14f', life: 0.8, shape: 'star', spin: 5 })); });
    return (u, t) => { const k = t - hit; this.ball = k < 0 ? { x: 0, y: top - k * 13, z: 0.05, r: 0.075 } : { x: k * 1.7, y: top + k * 3.4 - k * k * 7, z: 0.05 + k * 1.2, r: 0.075 }; this.look([0.25, y + 1.35, lerp(3.5, 3.1, u)], [0, y + 1.42, 0], 42, 0.03); };
  }],
  [4, 2, 'sakura', function () { this.stand('ren', 0, 0, 0.15, { mood: 'angry', react: 'fist' }); const y = this.H(0, 0); this.eyes('ren', beat * 2, 'Okay. That was the wind.'); this.shake(0.3); return (u) => this.look([0.2, y + 1.3, 3 - u * 0.4], [0, y + 1.15, 0], 42); }],
  // ---- 5-6: Bunker Bloom ----
  [5, 0, 'sakura', function (G) { // five bunkers, one golfer
    clear(this); const x = 6, z = -190, y = this.H(x, z), g = this.address('ren', x, z, { mood: 'focus', club: 'iron' }); this.wipe('#a6f57c'); this.cue(0.12, () => this.callMove('Bunker Bloom', false, bar - 0.12)); for (let i = 0; i < 5; i++) this.cue(0.1 + i * beat * 0.5, () => { const a = i * 2.513 + 0.5; this.bloom(x - 0.4 + Math.cos(a) * 8.9, z + Math.sin(a) * 8.9); this.shake(0.55); if (i === 2) { g.setMood('shock'); g.react('shiver'); } });
    return (u, t, dt) => { G.W.update(dt * 1.6); const e = easeInOut(clamp(u * 1.15)); this.look([x + lerp(1.4, 0.5, e), y + lerp(1.1, 25, e), z + lerp(4.6, 14, e)], [x - 0.3, y + lerp(1.1, 0, e), z], lerp(46, 52, e), lerp(-0.08, 0.16, e)); };
  }],
  ...[0, 1, 2].map((i) => [6, i, 'sakura', function (G) { // swing, swing, swing
    const x = 26, z = -212, y0 = () => this.H(x, z); if (!i) { clear(this); const b = G.W.bloom(x, z, 7); b.grow = 0.97; G.W.update(0.05); G.HS.syncTerrain(); this.cap('It is a sand trap.', beat); } const g = this.address('ren', x, z, { mood: ['focus', 'angry', 'angry'][i], club: 'wedge' }), y = y0(), hit = 0.14; this.ball.r = 0.075; g.pose.swing = -1; this.beat = 0; this.cue(hit, () => { G.P.sand(x, y, z, 2.6 + i * 0.7); this.strike(x, z, '#ffc83d', 1); audio.play('sand'); this.shake(0.6 + i * 0.2); strokes(this, 7 + i); });
    return (u, t) => { this.swing(g, t, hit, 0.12); const s = i % 2 ? -1 : 1, D = 4 - i * 0.75; this.look([x + s * D * 0.55, y + 0.8 + i * 0.1, z - D * 0.85], [x - 0.35, y + 1.05, z], 48, s * (0.06 + i * 0.05)); };
  }]),
  [6, 3, 'sakura', function () { she(this, 'smug', 'sakura', beat, ['#12331f', '#1f7a4a', '#7be08a']); this.sfx('フフフ', '#a6f57c', beat, [[8, 20, 0.9], [74, 26, 0.7]]); audio.play('grow'); }],
  // ---- 7: Overgrowth ----
  [7, 0, 'neon', function (G) {
    const x = -14, z = -206, y = this.H(x, z), g = this.stand('ren', x, z, 0.2, { react: 'think', mood: 'calm' }); this.wipe('#ff4fd8'); strokes(this, 12); this.cue(beat * 0.6, () => { for (const [a, b] of [[-7, -3], [7, -4], [0, -9]]) G.W.overgrow(x + a, z + b, 5, { x, z }); audio.play('grow'); this.callMove('Overgrowth', true, beat * 1.35); this.shake(0.8); g.setMood('shock'); g.react('shiver'); G.P.petals(x, y + 2, z - 4, 70, ['#ff8bea', '#5ff4ff', '#fff'], 1.4); }); this.cue(beat * 2, () => this.cap('Trees?! Since when?!', beat * 1.9));
    return (u, t, dt) => { G.W.update(dt * 1.3); const e = easeOut(u); this.look([x + lerp(0.9, -0.6, u), y + lerp(1, 0.45, e), z + lerp(3.2, 6.4, e)], [x, y + lerp(1.2, 2.5, e), z], 56, lerp(-0.08, 0.06, u)); };
  }],
  // ---- 8: Tempest ----
  [8, 0, 'cliff', function (G) { // near miss, near miss, not a miss
    const y = this.H(0, 0), g = this.stand('ren', 0, 0, 0.1, { react: 'shiver', mood: 'shock' }); this.rain = 1; this.wind = { x: 14, z: 5 }; this.wipe('#ffd34d'); strokes(this, 16); this.callMove('Tempest', true, bar); this.cue(beat * 0.9, () => { this.lightning(-2.6, -2, 60); this.shake(0.6); }); this.cue(beat * 1.9, () => { this.lightning(2.6, -2, 60); this.shake(0.6); });
    this.cue(beat * 2.9, () => { this.lightning(0, 0, 60); this.impact('#ffd34d', 0.16); this.shake(1); audio.play('break'); G.P.impact(0, y + 1, 0, '#ffd34d', 2); }); this.cue(beat * 3.5, () => { g.setMood('broken'); g.react('sad'); G.P.burst(14, (i) => ({ x: Math.random() * 0.6 - 0.3, y: y + 1.5, z: 0.1, vx: Math.random() - 0.5, vy: 1 + Math.random(), g: 0.4, size: 0.12, grow: 0.5, life: 1, color: i % 2 ? '#8a8aa0' : '#5a5a72', shape: 'puff', fade: 1 })); });
    return (u) => this.look([lerp(0.7, -0.5, u), y + 0.75, lerp(4.9, 4, u)], [0, y + 1.55, 0], 48, lerp(-0.05, 0.05, u));
  }],
  // ---- 9: silence ----
  [9, 0, 'cliff', function (G) {
    const y = this.H(0, 0), g = this.stand('ren', 0, 0, 0.05, { react: 'sad', mood: 'broken' }); this.rain = 0.7; this.beat = 0; strokes(this, 17); this.tint('op-hush'); this.cue(0.12, () => this.cap('He would like to go home.', beat * 2.2)); const show = giant(this, 0, -300, 260, 'storm', '#1b2140', 0.12); this.cue(beat * 2.5, () => { this.tint(''); this.hud.style.opacity = 0; word(this, 'NO.', beat * 1.5, '#ffd34d'); audio.play('thunder'); this.shake(0.8); g.react('shiver'); });
    return (u, t) => { this.look([0, y + 1.15, lerp(4.2, 5, u)], [0, y + lerp(1.25, 2.2, smooth(0.3, 0.8, u)), 0], 48); show(0.96 * smooth(beat * 1.6, beat * 2.7, t), lerp(-70, 0, smooth(beat * 1.6, beat * 2.9, t))); };
  }],
  // ---- 10-11: the pitch ----
  ...FORMS.map(([form, c, bg], i) => [10, i, 'sakura', function () { she(this, 'power', form, beat, bg); word(this, ["DON'T", 'PLAY', 'THE'][i], beat, c); this.shake(0.6); this.beat = 2; audio.play(['grow', 'thunder', 'spirit'][i]); }]),
  [10, 3, 'sakura', function () { this.card('spirit', { mode: 4, bg: ['#a6f57c', '#fff', '#fff'], kanji: false }); word(this, 'COURSE.', beat); this.shake(0.8); }],
  [11, 0, 'neon', function (G) { // she stands up
    const T = G.W.T, X = (d) => T.fairCurve.reduce((b, q) => (Math.abs(q[1] - d) < Math.abs(b[1] - d) ? q : b))[0], show = giant(this, 6, -430, 230, 'neon', '#ff4fd8', 0.08); G.W.patches.length = 0; let cx = X(225); this.flash('#fff', 1); this.sfx('ゴゴゴ', '#ff8bea', bar, [[4, 24, 0.8], [77, 34, 0.8]]); this.cue(beat * 0.5, () => word(this, 'BE THE', beat * 1.5, '#fff', 1)); this.cue(beat * 2, () => { word(this, 'COURSE.', beat * 2, '#a6f57c', 1); this.shake(1); audio.play('spirit'); }); G.lineGoal = 0.4; this.beat = 2;
    return (u, t, dt) => { const d = lerp(225, 300, u); cx += (X(d + 14) - cx) * Math.min(1, dt * 5); this.look([cx, this.H(cx, -d) + 3.2, -d], [lerp(cx, 6, 0.7), this.H(cx, -d) + lerp(16, 34, u), -d - 80], 62, Math.sin(u * 6) * 0.04); show(smooth(0, 0.25, u) * 0.97, lerp(-90, 0, easeOut(clamp(t / 0.8)))); };
  }],
  // ---- 12-13: name and gag ----
  [12, 0, 'sakura', function () {
    she(this, 'smug', 'sakura', bar * 2, WHO.spirit.bg); this.put(logo('fin').replace(/<p.*<\/p>/, '<p class="bang"><em>You are the golf course</em></p>'), bar * 2); this.flash(); this.shake(1); audio.play('cheer', 0.4); this.beat = 2.5; this.hud.classList.add('end'); this.root.classList.add('end'); strokes(this, 23);
    [24, 25, 26, 27, 28, 29].forEach((n, i) => this.cue(bar + i * beat * 0.25, () => strokes(this, n))); this.cue(bar + beat * 2, () => { strokes(this, 47, 'Ren, still on hole 1'); audio.play('lose'); });
  }],
];

// ---- the track: slow, heavy, too much cowbell ----
export function score(b) {
  const c = b.c, E = [], on = (r, q, f) => E.push([r * bar + q * beat, f]), drive = c.createWaveShaper(), dg = c.createGain(), curve = new Float32Array(512); for (let i = 0; i < 512; i++) curve[i] = Math.tanh((i / 255.5 - 1) * 3.2); drive.curve = curve; dg.gain.value = 0.42; drive.connect(dg); dg.connect(b.out);
  const sub = (t, m, d, to) => { const o = c.createOscillator(), g = b.env(t, d, 0.85, 0.004, 0.6); o.frequency.setValueAtTime(N(m) * 2.4, t); o.frequency.exponentialRampToValueAtTime(N(m), t + 0.05); if (to) { o.frequency.setValueAtTime(N(m), t + d * 0.55); o.frequency.exponentialRampToValueAtTime(N(to), t + d * 0.85); } o.connect(g); g.connect(drive); o.start(t); o.stop(t + d + 0.03); };
  const bell = (t, m, v = 1) => { const f = c.createBiquadFilter(), g = b.env(t, 0.24, 0.17 * v, 0.001); f.type = 'bandpass'; f.frequency.value = N(m) * 2.1; f.Q.value = 0.8; for (const [k, w] of [[1, 'square'], [1.483, 'square']]) b.osc(w, N(m) * k, t, 0.24).connect(f); f.connect(g); g.connect(b.leadIn); };
  const clap = (t) => { for (const a of [0, 0.012, 0.024]) b.hiss(t + a, a === 0.024 ? 0.17 : 0.02, 1500, 'bandpass', 0.9, 0.5, 0.001, 0, a === 0.024); b.snare(t, 0.5); };
  // the hook: cute, then not
  [[0, 0, 76], [0, 0.5, 81], [0, 1, 82], [0, 1.5, 81], [0, 2, 76], [0, 2.5, 74], [0, 3, 76], [0, 3.5, 69]].forEach(([r, q, m]) => on(r, q, (t) => b.koto(t, m, 0.85))); on(0, 0, (t) => b.strings(t, [57, 64, 69], bar, 0.6, 0.3));
  on(1, 0, (t) => { b.boom(t, 0.9); b.choir(t, [57, 58, 64], beat * 1.4, 0.9); }); on(1, 1.5, (t) => { b.riser(t, beat * 2.4, 0.9); sub(t, 45, beat * 2.4, 33); }); for (let i = 0; i < 8; i++) on(1, 2 + i / 4, (t) => b.snare(t, 0.2 + i * 0.08));
  // the groove
  const RIFF = [[[0, 69], [0.5, 69], [1, 72], [1.5, 69], [2, 70], [2.75, 69], [3.25, 67], [3.75, 64]], [[0, 69], [0.5, 69], [1, 76], [1.5, 74], [2, 72], [2.75, 70], [3.25, 69], [3.75, 67]]], ROOT = { 2: 33, 3: 33, 4: 34, 5: 33, 6: 31, 7: 33, 8: 34, 10: 33, 11: 34, 12: 33 };
  for (const k in ROOT) {
    const r = +k, m = ROOT[k], big = r >= 10, last = r === 12;
    on(r, 0, (t) => { b.boom(t, r === 2 || r === 10 ? 1 : 0.35); if (r % 2 === 0) b.crash(t, big ? 1 : 0.8); b.kick(t, 1.1); sub(t, m, beat * 1.4); }); if (last) continue;
    for (const [q, d, to] of [[1.5, 0.45], [2.5, 1.4, m + (r % 2 ? 1 : -2)]]) on(r, q, (t) => { b.kick(t); sub(t, m, d * beat, to); }); on(r, 2, clap); if (r % 2) on(r, 3.75, (t) => b.snare(t, 0.5));
    for (let i = 0; i < 16; i++) { if (i % 2 === 0 || i > 11) on(r, i / 4, (t) => b.hat(t, i % 4 ? 0.8 : 1.2, i === 6)); } if (r % 2 === 0) for (let i = 0; i < 6; i++) on(r, 3 + i / 6, (t) => b.hat(t, 0.6 + i * 0.1));
    for (const [q, n] of RIFF[r % 2]) on(r, q, (t) => { bell(t, n + (big ? 12 : 0), big ? 1.1 : 1); if (big) bell(t, n, 0.8); }); if (big || r === 2 || r === 8) { on(r, 0, (t) => b.gtr(t, m + 12, bar * 0.9, 0, 0.7)); on(r, 0, (t) => b.choir(t, [57, 64, m + 36], bar * 0.95, big ? 1.2 : 0.8)); }
    if (r === 5 || r === 7) for (const q of [0, 0.75, 1.5, 3]) on(r, q, (t) => b.taiko(t, 0.75));
  }
  on(4, 0.95, (t) => b.koto(t, 93, 0.6)); on(6, 3.5, (t) => b.koto(t, 58, 1));
  // one sad piano, then her
  [[0, 69], [0.75, 67], [1.5, 64]].forEach(([q, m]) => on(9, q, (t) => b.piano(t, m, 1.6, 1.1))); on(9, 2.5, (t) => { b.boom(t, 1.1); b.choir(t, [45, 57, 58, 64], beat * 1.3, 1.4); b.riser(t, beat * 1.45, 0.8); for (let i = 0; i < 6; i++) b.taiko(t + (i * beat) / 4, 0.4 + i * 0.1); });
  // landing
  on(12, 0, (t) => { b.gtr(t, 45, bar * 0.95); b.choir(t, [57, 64, 69, 76], bar * 0.9, 1.2); b.strings(t, [69, 76, 81], bar, 1.1); }); [[0.5, 81], [1, 84], [1.5, 81], [2, 82], [2.5, 81], [3, 76]].forEach(([q, m]) => on(12, q, (t) => { bell(t, m); b.koto(t, m, 0.5); })); on(12, 2, clap);
  return E.sort((x, y) => x[0] - y[0]);
}
// Card text for this trailer only.
const setup = () => {
  WHO.ren = { first: 'Ren', last: 'Aokaze', tag: 'Just wants to golf', kanji: '嵐', jp: '青嵐', mode: 2, bg: ['#1794d8', '#22b8ee', '#ffffff'], pose: 'callout', mood: 'angry' };
  WHO.spirit.tag = 'She is the golf course'; WHO.spirit.last = 'The Course itself';
};
export const show = { shots, score, beat, bars, setup };
