// "Reincarnated as a Golf Course": 30 bars at 160 BPM. A golfer dies of golf, and wakes up as the final boss.
import * as THREE from 'three';
import { FORMS, N, el, gust, tidy, zap } from './kit.js';
import { WHO, giant, logo } from '../src/opening.js';
import { ICON } from '../src/ui.js';
import { canvasTex } from '../src/gfx.js';
import { portrait } from '../src/portraits.js';
import { audio } from '../src/audio.js';
import { clamp, easeIn, easeInOut, easeOut, lerp, smooth } from '../src/util.js';
const beat = 60 / 160, bar = beat * 4, bars = 30, PARTY = ['hana', 'daichi', 'ren'], AURA = { hana: ['#ff7fb2', '#ff2f78'], daichi: ['#ffb52e', '#f0431e'], ren: ['#7fe3ff', '#1794d8'] };

// ---- her giant needs more than one expression ----
const FACES = [['smug', 'sakura'], ['angry', 'sakura'], ['shock', 'sakura'], ['smug', 'neon']], imgs = {};
const setup = async () => { WHO.ren = { first: 'Ren', last: 'Aokaze', bg: ['#1794d8', '#22b8ee', '#ffffff'] }; await Promise.all(FACES.map(([m, f]) => new Promise((ok, no) => { const i = (imgs[f + m] = new Image()); i.onload = ok; i.onerror = no; i.src = 'data:image/svg+xml,' + encodeURIComponent(portrait('spirit', m, f).replace('<svg ', '<svg width="1024" height="1075" ')); }))); const f = new FontFace('PvKanji', 'url(/trailers/pv-kanji.woff2)'); document.fonts.add(await f.load()); };
const ready = (o) => { for (const k in imgs) o.pics[k] ||= canvasTex(1024, 1075, (g, w, h) => g.drawImage(imgs[k], 0, 0, w, h)); };

// ---- overlays ----
const word = (o, t, d, c = '#fff', cls = '') => o.put(`<div class="tr-word bang ${cls}" style="--c:${c};--n:${Math.max(4, ...t.split('<br>').map((x) => x.length))}">${t}</div>`, d);
const say = (o, t, d, cls = '') => o.put(`<div class="is-say ${cls}">${t}</div>`, d);
const her = (o, mood, form, d, bg, mode = 3, cls = '') => { o.card('spirit', { bg, mode, kanji: false }); return o.put(`<div class="op-big mid ${cls}"><div>${portrait('spirit', mood, form)}</div></div>`, d); };
const win = (o, head, d, cls = '') => { const n = o.put(`<div class="is-win ${cls}"><h3>${head}</h3></div>`, d); n.row = (t, a, b, c = '') => o.cue(t, () => { n.append(el(`<p class="${c}"><small>${a}</small><b class="bang">${b}</b></p>`)); audio.play(c ? 'spirit' : 'lock'); }); return n; };
const skill = (o, id, name, lv, form) => { o.put(`<div class="is-skill"><span class="p-${id}">${ICON[id]}</span><div><small>Skill up!</small><b class="bang">${name}</b></div><em class="bang">Lv ${lv}</em></div>`, bar); audio.play('lock'); };
const vert = (o, k, d, c = '#fff', left) => o.put(`<b class="is-vert ${left ? 'l' : ''}" style="--c:${c}" aria-hidden="true">${[...k].map((x, i) => `<i style="--i:${i}">${x}</i>`).join('')}</b>`, d);
const strip = (o, who, i, d) => { const w = WHO[who]; audio.play('lock'); o.put(`<div class="op-cut is-strip" style="--c:${w.bg[0]};--e:${w.bg[1]};--d:${d}s;--k:${i}"><i></i>${portrait(who, 'angry')}</div>`, d); };
// Golfers leave the ground a lot in this one.
const toss = (g, x, y, z, spin) => { g.root.position.set(x, y, z); g.root.rotation.z = spin; g.root.rotation.x = spin * 0.4; };
const dirt = (o, x, z, n, v = 1) => { const y = o.H(x, z); o.G.P.burst(n, (i) => ({ x: x + Math.random() * 2 - 1, y, z: z + Math.random() * 2 - 1, vx: (Math.random() * 10 - 5) * v, vz: (Math.random() * 10 - 5) * v, vy: (5 + Math.random() * 10) * v, g: -14, size: 0.1 + Math.random() * 0.26, color: ['#8fdc5e', '#42a258', '#f6d98c', '#6b4a38'][i % 4], life: 1.2, shape: i % 3 ? 'shard' : 'dot', spin: 9 })); };

const list = [
  // ---- 0-2: the end ----
  [0, 0, 'sakura', function () {
    this.root.classList.add('wide'); this.beat = 0; const g = this.address('daichi', 0, 0, { mood: 'focus' }), y = this.H(0, 0); this.ball.r = 0.07; this.cue(0.12, () => this.cap('You were a normal golfer.', 1.6)); this.cue(1.5, () => audio.play('hit', 0.6));
    return (u, t) => { this.swing(g, t, 1.5, 0.8); if (t > 1.5) this.ball = null; this.look([0.8, y + 1.5, -15 + u * 1.2], [-0.2, y + 1.1, 0], 34, 0.01); };
  }],
  [1, 1, 'sakura', function (G) {
    this.beat = 0; const y = this.H(0, -30) + 1.6, q = (this.ball = { r: 0.12 }); this.stand('daichi', -0.6, 0, Math.PI, { react: 'gasp', mood: 'shock' }); word(this, 'FORE!', bar, '#ffd83d'); audio.play('whoosh'); G.lineGoal = 0.8; let hit = 0; this.cue(beat * 2.72, () => { hit = 1; this.put('<i class="is-black white"></i>', 0.4); audio.play('break'); audio.play('hit', 1); });
    return (u, t) => { const k = clamp(t / (beat * 2.72)), far = 24 * 0.0085 ** k, e = 1 - far / 24; Object.assign(q, { x: 0, y: y - 0.09 + Math.sin(k * 3.14) * 1.2 * (1 - k), z: -30 + far }); this.look([0, y, -30], [0, y + lerp(0.8, 0, e), -20], 50, Math.sin(t * 9) * 0.02); };
  }],
  [2, 0, 'sakura', function () { this.beat = 0; this.put('<i class="is-black"></i>', bar); this.cue(beat * 0.9, () => { word(this, 'REST IN PAR.', bar, '#fff', 'is-quiet'); audio.play('pin'); }); }],
  // ---- 3-4: paperwork ----
  [3, 0, 'sakura', function () {
    this.beat = 0; this.card('spirit', { bg: ['#081a46', '#123a86', '#7fe3ff'], mode: 3, kanji: false }); const w = win(this, 'Reincarnation', bar * 2); audio.play('perfect'); w.row(beat * 1, 'Old life', 'Golfer'); w.row(beat * 2.5, 'New life', '<i class="is-dots">...</i>'); this.cue(beat * 4, () => { w.lastElementChild.remove(); w.append(el('<p class="hot"><small>New life</small><b class="bang">Golf course</b></p>')); audio.play('spirit'); this.shake(0.6); this.flash('#7fe3ff', 1); }); this.cue(beat * 5.6, () => { say(this, 'Sorry, golf WHAT?', bar, 'low'); audio.play('gasp'); });
  }],
  // ---- 5-9: waking up ----
  [5, 0, 'sakura', function () {
    this.beat = 0; this.put('<div class="is-lids"><i></i><i></i></div>', bar); this.cue(beat * 1.3, () => this.cap('Where are my hands?', beat * 2.6)); return (u, t) => this.look([lerp(-3, 3, u), 34 + u * 6, -62], [lerp(3, -2, u), 0, -150], 56, 0.12 * Math.sin(t * 3));
  }],
  [6, 0, 'sakura', function () { her(this, 'shock', 'sakura', bar, ['#a6f57c', '#fff', '#fff'], 4, 'is-shake'); this.beat = 0; word(this, "I'M THE<br>GRASS?!", bar, '#fff', 'two'); this.shake(0.9); audio.play('gasp'); audio.play('thunder'); }],
  [7, 0, 'sakura', function (G) { // the first visitor
    this.beat = 0; const x = 0, z = 0, y = this.H(x, z), g = this.stand('ren', x, z, 0.1, { react: 'shoulder', mood: 'happy' }), land = beat * 1.4; this.cue(land, () => { this.shake(0.9); audio.play('bounce', 1.6); audio.play('bloom'); G.P.dust(x, y + 0.05, z + 0.3, 2.4); this.sfx('ズン', '#ffd83d', bar, [[this.tall ? 66 : 74, 30, 0.9]]); this.cap('Nice course!', beat * 2.5); });
    return (u, t) => { const k = clamp(t / land); g.root.position.y = y + (1 - k * k) * 1.5; this.look([0.42, y + 0.15, 1.5], [0.05, y + 1.1, 0], 60, 0.06); };
  }],
  [8, 0, 'sakura', function () { her(this, 'angry', 'sakura', bar, ['#ff4f6d', '#ff8a5e', '#ffd83d'], 1, 'is-shake'); this.beat = 0; say(this, 'He is standing<br>on my FACE.', bar); this.shake(0.5); audio.play('deny'); }],
  [9, 0, 'sakura', function (G) {
    this.beat = 0; const y = this.H(0, -190); this.stand('ren', 6, -190, 0.1, { react: 'think', mood: 'happy' }); const w = win(this, 'Skill unlocked', bar, 'mini'); audio.play('perfect'); w.append(el(`<div class="is-big p-bunker">${ICON.bunker}</div>`)); w.row(0.1, '', 'Bunker Bloom'); G.lineGoal = 0.7; this.cue(beat * 2, () => { w.classList.add('press'); audio.play('tap'); }); this.cue(beat * 2.6, () => this.shake(0.5));
    return (u) => this.look([6, y + lerp(9, 5, easeIn(u)), -190 + lerp(11, 6.5, easeIn(u))], [6, y + lerp(2.4, 1.9, u), -190], 50, lerp(0, 0.1, u));
  }],
  // ---- 10-12: the drop, and the title ----
  [10, 0, 'sakura', function (G) {
    this.root.classList.remove('wide'); this.beat = 2; const x = 6, z = -190, y = this.H(x, z), g = this.stand('ren', x, z, 0.1, { react: 'cheer', mood: 'shock' }); this.impact('#ffd83d', 0.12); this.cue(0.01, () => { this.bloom(x, z); for (const [a, b] of [[0, 0], [2, 1], [-2, 1], [0, -2]]) G.P.sand(x + a, y, z + b, 3.6); dirt(this, x, z, 90, 1.3); this.shake(1); audio.play('bloom'); audio.play('sand'); audio.play('spirit'); }); this.cue(0.22, () => this.sfx('ズドン', '#ffd83d', bar, [[this.tall ? 6 : 12, 16, 1.4]])); G.lineGoal = 0.5;
    return (u, t, dt) => { G.W.update(dt * 2.4); const s = Math.max(0, t - 0.1); toss(g, x + s * 0.5, y + s * 9.5 - s * s * 3.6, z, s * 7); const a = lerp(-0.7, 0.8, easeOut(u)); this.look([x + Math.sin(a) * 8, y + 0.8, z + Math.cos(a) * 8], [x, y + lerp(1.4, 4.6, easeOut(u)), z], 60, lerp(-0.2, 0.12, u)); };
  }],
  [11, 0, 'sakura', function (G) {
    this.beat = 2; const show = giant(this, 0, -440, 330, 'sakura', '#2a6a4a', 0.04); this.flash(); this.shake(0.9); audio.play('cheer', 0.4); G.lineGoal = 0.45; this.cue(0.05, () => { this.put(`<div class="is-title"><small class="bang">Reincarnated as a</small><b class="bang">Golf</b><b class="bang">Course</b></div>`, bar * 2); vert(this, '転生したらゴルフ場でした', bar * 2, '#fff'); });
    return (u, t) => { const d = lerp(10, 120, u); this.look([Math.sin(u * 4) * 5, this.H(0, -d) + lerp(5, 13, u), -d], [0, this.H(0, -d) + lerp(24, 60, u), -d - 120], 60, Math.sin(u * 5) * 0.08); show(0.98 * smooth(0, 0.18, u), lerp(-140, 0, easeOut(clamp(t / 0.7)))); };
  }],
  // ---- 13-16: grinding levels ----
  [13, 0, 'sakura', function (G) {
    this.beat = 1.5; const x = 0, z = -150, y = this.H(x, z), g = this.stand('hana', x, z, 0.1, { react: 'cheer', mood: 'shock' }), show = giant(this, -40, -430, 200, 'sakurasmug', '#2a6a4a', 0.04); this.wipe('#53dcff'); this.wind = { x: 30, z: 0 }; G.lineGoal = 0.4; audio.play('gale'); skill(this, 'gale', 'Gale Shift', 5); gust(this, x - 3, y + 2, z, 120, 0.8); this.cue(beat * 1.5, () => { gust(this, x - 3, y + 2, z, 120, 0.8); audio.play('whoosh'); this.shake(0.6); });
    return (u, t) => { const s = Math.max(0, t - beat * 0.9), k = s * s * 5; toss(g, x - 0.8 + k, y + Math.min(4, k * 0.6) + Math.sin(t * 30) * 0.02, z, -s * 9); show(0.96, 0); this.look([x + lerp(-0.5, 0.5, u), y + 0.9, z + 6.4], [x, y + 1.5, z - 2], 54, lerp(0.02, -0.14, u)); };
  }],
  [14, 0, 'neon', function (G) {
    const x = -14, z = -206, y = this.H(x, z); this.stand('daichi', x, z, 0.1, { react: 'shiver', mood: 'shock' }); const show = giant(this, 0, -440, 220, 'neon', '#ff4fd8', 0.04); this.wipe('#ff7fb2'); skill(this, 'growth', 'Overgrowth', 20); [[-7, -3], [7, -4], [-5, 5]].forEach(([a, b], i) => this.cue(beat * (0.05 + i * 0.8), () => { G.W.overgrow(x + a, z + b, 5, { x, z }); audio.play('grow'); this.shake(0.6); G.P.petals(x + a, y + 2, z + b, 40, ['#ff8bea', '#5ff4ff', '#fff'], 1.4); }));
    return (u, t, dt) => { G.W.update(dt * 2.4); show(0.97, 0); this.look([x + lerp(2, -1.4, u), y + 0.6, z + lerp(4.6, 7.4, u)], [x, y + lerp(1.5, 2.8, u), z], 58, lerp(-0.14, 0.08, u)); };
  }],
  [15, 0, 'sakura', function (G) { // everybody off
    this.nopole = true; const p = G.W.T.pin, y = this.H(p.x, p.z), gs = PARTY.map((n, i) => this.stand(n, p.x - 1.3 + i * 1.3, p.z + 1.6 + (i % 2) * 0.5, Math.PI, { club: 'putter', react: 'cheer', mood: 'shock' })); this.wipe('#8bf08f'); skill(this, 'warp', 'Green Warp', 45); G.W.tilt = { x: 0, z: 0 }; this.cue(0.02, () => { G.W.warp(1, 0.1, 0.5, 9); audio.play('warp'); this.shake(0.9); }); this.ball = { x: p.x, y, z: p.z + 0.4, r: 0.1 };
    return (u, t, dt) => { G.W.update(dt * 2); const s = Math.max(0, t - beat * 0.9), k = s * s * 3.4; gs.forEach((g, i) => { const x = p.x - 1.3 + i * 1.3 + k * (1 - i * 0.08), z = p.z + 1.6 + (i % 2) * 0.5; g.root.position.set(x, this.H(x, z), z); g.root.rotation.z = Math.min(1.25, k * 0.9); }); const bx = p.x + k * 1.3; Object.assign(this.ball, { x: bx, y: this.H(bx, p.z + 0.4) }); this.look([p.x + 0.6 + k * 0.25, y + 1.6, p.z - 5.2], [p.x + 0.2 + k * 0.4, y + 0.9, p.z + 1.4], 52, lerp(0.04, -0.2, smooth(0, 0.6, u))); };
  }],
  [16, 0, 'cliff', function (G) {
    const y = this.H(0, 0), gs = PARTY.map((n, i) => this.stand(n, (i - 1) * 1.35, (i % 2) * 0.4, 0, { react: 'shiver', mood: 'shock' })), show = giant(this, 0, -300, 230, 'storm', '#1b2140', 0.04); this.rain = 1; this.wind = { x: 16, z: 5 }; this.wipe('#9b8bff'); skill(this, 'tempest', 'Tempest', 80); G.lineGoal = 0.35; [0, 2, 1].forEach((i, k) => this.cue(beat * (0.5 + k), () => { if (k < 2) { this.lightning((i - 1) * 1.35, 0, 60); this.shake(0.8); gs[i].setMood('broken'); gs[i].react('sad'); G.P.impact((i - 1) * 1.35, y + 1, 0, '#ffd34d', 1.6); audio.play('break'); } else zap(this, gs[i], 0, 0.4); }));
    return (u) => { show(0.97, 0); this.look([lerp(0.8, -0.8, u), y + 0.6, lerp(5.4, 6.4, u)], [0, y + 1.9, 0], 54, lerp(-0.08, 0.06, u)); };
  }],
  // ---- 17-18: evolution ----
  [17, 0, 'sakura', function () {
    this.beat = 0; this.card('spirit', { mode: 1, bg: ['#12331f', '#1f7a4a', '#a6f57c'], kanji: false }); const n = this.put(`<div class="op-big mid is-sil"><div>${portrait('spirit', 'power', 'sakura')}</div></div>`, bar * 2); word(this, 'EVOLUTION', bar * 1.6, '#fff', 'is-top'); audio.play('power'); vert(this, '覚醒', bar * 1.6, '#ffd83d', true);
    let i = 0; const ts = [1.5, 2.5, 3.25, 4, 4.5, 5, 5.35, 5.7, 5.95, 6.2, 6.35]; ts.forEach((q) => this.cue(beat * q, () => { const [f, , bg] = FORMS[++i % 3]; this.card('spirit', { mode: 1, bg, kanji: false }); n.innerHTML = `<div>${portrait('spirit', 'power', f)}</div>`; this.shake(0.2 + i * 0.05); audio.play('tick'); }));
    this.cue(beat * 6.5, () => { const [, , bg] = FORMS[2]; this.card('spirit', { mode: 3, bg, kanji: false }); n.classList.remove('is-sil'); n.innerHTML = `<div>${portrait('spirit', 'power', 'neon')}</div>`; this.flash('#fff'); this.shake(1); audio.play('spirit'); audio.play('thunder'); word(this, 'FINAL BOSS', bar, '#ff8bea'); });
  }],
  // ---- 19-22: the heroes ----
  [19, 0, 'cliff', function () { this.beat = 1; this.card('hana', { mode: 4, bg: ['#ffd83d', '#fff', '#fff'], kanji: false }); PARTY.forEach((w, i) => this.cue(beat * (0.02 + i * 0.66), () => { strip(this, w, i, bar); this.shake(0.3); })); this.cue(beat * 2.1, () => this.cap('Then the heroes came.', beat * 1.9)); }],
  [20, 0, 'sakura', function (G) {
    const y = this.H(0, 0), hit = beat * 2.4, gs = PARTY.map((n, i) => this.address(n, (i - 1) * 1.9 + 0.5, (i % 2) * -0.7, { mood: 'angry' })); this.ball = null; this.aura(gs[1], ...AURA.daichi, 0, hit); G.lineGoal = 0.7; audio.play('power'); this.cue(hit, () => { this.impact('#ff4f8b', 0.1); gs.forEach((g, i) => { G.P.impact((i - 1) * 1.9 + 0.5, y + 0.1, (i % 2) * -0.7, AURA[PARTY[i]][0], 2); }); this.shockwave(0, 0, 12, '#fff'); this.shake(1); audio.play('hit'); audio.play('spirit'); });
    return (u, t) => { gs.forEach((g) => this.swing(g, t, hit, 0.8)); this.look([lerp(2.6, 0.6, u), y + 0.45, lerp(-5.4, -4.6, u) * (this.tall ? 1.42 : 1)], [this.tall ? 0.1 : -0.3, y + 1.25, 0], 54, lerp(0.16, -0.06, u)); };
  }],
  [21, 0, 'sakura', function (G) { // three perfect shots, and one raised eyebrow
    this.beat = 1; const show = giant(this, 0, -400, 260, 'sakurasmug', '#2a6a4a', 0.02), stop = beat * 3.4, cs = PARTY.map((n) => AURA[n][0]); this.more(); this.ball = { fly: 1, r: 0.55 }; G.trail.mat.uniforms.uCol2.value.set('#ffb52e'); G.trail.mat.uniforms.uW.value = 18; G.lineGoal = 0.8; audio.play('whoosh'); this.cue(stop, () => { G.lineGoal = 0; audio.play('lip'); this.tint('op-hush'); G.P.add({ x: 0, y: this.H(0, -150) + 32, z: -152, g: 0, size: 1, grow: 26, life: 0.6, shape: 'ring', color: '#a6f57c', fade: 1 }); this.cue(stop + beat * 0.7, () => this.cap('Cute.', beat * 2)); });
    return (u, t) => { const k = clamp(t / stop), e = 1 - (1 - k) ** 1.7, z = lerp(-30, -150, e), y = this.H(0, -150) + lerp(10, 32, e), a = t * 7 * (k < 1 ? 1 : 0) + 3, R = lerp(3.4, 2.6, e), at = (i) => [Math.cos(a + i * 2.09) * R, y + Math.sin(a + i * 2.09) * R, z]; [this.ball.x, this.ball.y, this.ball.z] = at(0); [this.b2, this.b3].forEach((b, i) => { b.visible = true; b.scale.setScalar(0.55); b.position.set(...at(i + 1)); if (k < 1) G.P.add({ x: b.position.x, y: b.position.y, z: b.position.z, g: 0, size: 0.5, life: 0.35, shape: 'star', color: cs[i * 2], spin: 5 }); }); show(0.97 * smooth(0, 0.12, u), 0); this.look([1.5, y - 2, z + lerp(15, 12, e)], [0, y + lerp(4, 9, e), z - 40], 60, lerp(0.2, 0, e)); };
  }],
  [22, 2, 'sakura', function () { this.beat = 0; this.card('spirit', { kanji: false }); this.put(`<div class="op-eyes">${portrait('spirit', 'power', 'sakura')}</div>`, beat * 2); this.cue(0.06, () => this.cap('My turn.', beat * 1.8)); audio.play('thunder'); this.shake(0.7); }],
  // ---- 23-25: the whole course, all at once ----
  [23, 0, 'sakura', function (G) {
    this.beat = 2; const x = 5, z = -170, y = this.H(x, z), gs = PARTY.map((n, i) => this.stand(n, x + (i - 1) * 1.6, z + (i % 2) * 0.6, 0, { react: 'cheer', mood: 'shock' })), show = giant(this, x, z - 240, 230, 'sakura', '#2a6a4a', 0.02), boom = beat * 4.4; this.rain = 1; this.wind = { x: 26, z: 0 }; G.lineGoal = 0.6; this.impact('#a6f57c', 0.1); vert(this, '最終奥義', bar * 1.05, '#a6f57c');
    const ev = [[0.1, () => this.bloom(x - 7, z - 1)], [0.6, () => G.W.overgrow(x - 8, z - 9, 5, { x, z })], [1.1, () => this.bloom(x + 7, z)], [1.6, () => G.W.overgrow(x + 8, z - 10, 5, { x, z })], [2.1, () => this.lightning(x - 5, z - 5, 90)], [2.6, () => gust(this, x - 4, y + 2, z, 120)], [3.1, () => this.lightning(x + 5, z - 5, 90)], [3.5, () => { this.bloom(x, z - 8); G.P.petals(x, y + 2, z - 3, 90); }]]; for (const [q, f] of ev) this.cue(beat * q, () => { f(); this.shake(0.7); audio.play(['grow', 'bloom', 'whoosh'][(q * 10) % 3 | 0]); });
    this.cue(boom, () => { this.impact('#ffd83d', 0.16); G.W.bloom(x, z, 7); for (const [a, b] of [[0, 0], [3, 1], [-3, 1]]) G.P.sand(x + a, y, z + b, 3.6); dirt(this, x, z, 140, 1.7); this.lightning(x, z - 3, 120); this.shockwave(x, z, 16, '#fff'); this.shake(1); audio.play('bloom'); audio.play('break'); audio.play('spirit'); audio.play('thunder'); });
    return (u, t, dt) => { G.W.update(dt * 2.2); show(0.98 * smooth(0, 0.08, u), 0); const s = Math.max(0, t - boom - 0.12); gs.forEach((g, i) => { if (s) toss(g, x + (i - 1) * (1.6 + s * 2.4), y + s * 15 - s * s * 2, z + (i % 2) * 0.6 + s * 2, s * (7 + i * 2)); }); const e = smooth(0, 0.5, u); this.look([x + lerp(2.4, -1.6, u), y + lerp(0.6, 1.4, e), z + lerp(6, 9.5, e)], [x, y + lerp(1.6, 3.4, e) + s * 7, z - 2], 60, lerp(-0.12, 0.1, u)); };
  }],
  [25, 0, 'sakura', function (G) { // and they were never seen again
    this.beat = 0; const gs = PARTY.map((n) => this.stand(n, 0, -100, 0, { react: 'cheer', mood: 'broken' })), y = this.H(0, -100); audio.play('whoosh'); this.cue(beat * 1.9, () => { gs.forEach((g) => (g.root.visible = false)); this.put('<svg class="is-star" viewBox="-50 -50 100 100" aria-hidden="true"><path d="M0-50Q4-4 50 0Q4 4 0 50Q-4 4-50 0Q-4-4 0-50Z"/></svg>', beat * 2); audio.play('pin'); this.put('<b class="is-kira">キラン</b>', beat * 2); });
    return (u, t) => { const k = clamp(t / (beat * 1.9)), d = lerp(1, 150, easeIn(k)); gs.forEach((g, i) => toss(g, (i - 1) * lerp(2.2, 1, k) + k * 14, y + 4 + d * 0.62, -100 - d, t * (9 + i * 2))); this.look([0, y + 2, -91], [lerp(0, 4, k), y + lerp(30, 45, k), -170], 54, 0.05); };
  }],
  // ---- 26-29: the name, and next week ----
  [26, 0, 'sakura', function () { this.beat = 2; her(this, 'smug', 'sakura', bar * 2, WHO.spirit.bg); this.flash(); this.shake(1); audio.play('spirit'); audio.play('cheer', 0.5); this.put(logo('fin').replace(/<p.*<\/p>/, '<p class="bang"><em>Be the golf course</em></p>'), bar * 2); }],
  [28, 0, 'sakura', function () {
    this.beat = 0; const n = her(this, 'smug', 'sakura', bar * 2, ['#2b0f6b', '#3a1c8a', '#ffd83d'], 2, 'is-next'); this.put('<div class="is-head"><b>次回</b><span class="bang">Next episode</span></div>', bar * 2); audio.play('tick');
    this.cue(beat * 2.6, () => { n.innerHTML = `<div>${portrait('spirit', 'shock', 'sakura')}</div>`; n.classList.add('is-shake'); this.shake(0.5); audio.play('gasp'); }); this.cue(beat * 4, () => { word(this, 'THE<br>LAWNMOWER', bar, '#ffd83d', 'two is-mow'); n.innerHTML = `<div>${portrait('spirit', 'broken', 'sakura')}</div>`; this.shake(1); audio.play('break'); });
  }],
];
const shots = list.map(([r, q, set, f]) => [r, q, set, function (G) {
  ready(this); tidy(this); for (const k in G.golfers) G.golfers[k].root.rotation.set(0, 0, 0); this.more ||= () => { if (!this.b2) { this.b2 = G.ballMesh.clone(); this.b3 = G.ballMesh.clone(); G.scene.add(this.b2, this.b3); } }; if (this.b2) this.b2.visible = this.b3.visible = false; return f.call(this, G);
}]);

// ---- the track: a music box, a funeral, and then a season-one opening ----
function score(b) {
  const c = b.c, E = [], on = (r, q, f) => E.push([r * bar + q * beat, f]);
  const box = (t, m, v = 1) => { const g = b.env(t, 0.9, 0.16 * v, 0.002); b.osc('sine', N(m), t, 0.9).connect(g); b.osc('sine', N(m) * 4.02, t, 0.2, 0, 0).connect(g); g.connect(b.leadIn); }, pz = (t, m, v = 1) => { const g = b.env(t, 0.2, 0.26 * v, 0.002); b.osc('triangle', N(m), t, 0.2).connect(g); b.osc('square', N(m), t, 0.04).connect(g); g.connect(b.leadIn); };
  const clap = (t) => { b.snare(t, 1); b.hiss(t, 0.11, 1800, 'bandpass', 0.8, 0.32, 0.001, 0, 1); };
  // a lovely day for golf
  [[0, 0, 72], [0, 1, 76], [0, 2, 79], [0, 3, 76], [1, 0, 77]].forEach(([r, q, m]) => on(r, q, (t) => { b.koto(t, m, 0.8); b.piano(t, m - 12, 0.9, 0.7); })); on(0, 0, (t) => b.strings(t, [60, 64, 67], bar * 1.25, 0.5, 0.3)); on(1, 1, (t) => b.riser(t, beat * 2.7, 1)); on(1, 3.72, (t) => b.boom(t, 1.1));
  on(2, 0.9, (t) => { for (const [m, v] of [[45, 1], [52, 0.6], [57, 0.5]]) box(t, m, v * 1.6); b.boom(t, 0.4); });
  // somewhere between lives
  for (const r of [3, 4]) [69, 72, 76, 79, 83, 79, 76, 72].forEach((m, i) => on(r, i / 2, (t) => box(t, m + (r === 4 ? -2 : 0), 0.7))); on(3, 0, (t) => b.strings(t, [57, 64, 71], bar * 2, 0.5, 0.5)); on(4, 0, (t) => { b.boom(t, 0.8); b.choir(t, [60, 64, 67, 72], bar * 0.8, 1); });
  // tiptoe, then temper
  [[5, 45], [7, 45]].forEach(([r, m]) => [0, 7, 3, 7, -1, 7, 2, 5].forEach((a, i) => on(r, i / 2, (t) => pz(t, m + 12 + a, i % 2 ? 0.6 : 1)))); on(6, 0, (t) => { b.boom(t, 1); b.crash(t, 0.8); b.choir(t, [57, 58, 64, 65], bar * 0.8, 1.1); }); on(7, 1.4, (t) => b.taiko(t, 1.1)); on(8, 0, (t) => { b.gtr(t, 40, bar * 0.9, 0, 1); b.boom(t, 0.8); }); for (const q of [0, 1, 2, 3]) on(8, q, (t) => b.taiko(t, 0.6 + q * 0.12));
  on(9, 0, (t) => { b.riser(t, beat * 3.5, 1); b.strings(t, [55, 62, 67, 71], beat * 3.4, 0.8, 0.3); }); for (let i = 0; i < 14; i++) on(9, i / 4, (t) => b.snare(t, 0.2 + i * 0.055)); [67, 71, 74, 79, 83, 86, 91].forEach((m, i) => on(9, i / 2, (t) => box(t, m, 0.9)));
  // the opening. IV V iii vi, as the law requires.
  const F = [41, [65, 69, 72, 76]], Gm = [43, [67, 71, 74, 79]], Em = [40, [64, 67, 71, 76]], Am = [45, [64, 69, 72, 76]], C = [36, [64, 67, 72, 79]], Ed = [40, [64, 68, 71, 76]];
  const SONG = { 10: F, 11: Gm, 12: Am, 13: F, 14: Gm, 15: Em, 16: Am, 19: F, 20: Gm, 21: Ed, 23: F, 24: Gm, 26: Am, 27: C };
  const TUNE = { 10: [[0, 84], [0.75, 83], [1.5, 79], [2, 76], [2.5, 79], [3, 81], [3.5, 83]], 11: [[0, 83], [0.5, 79], [1, 74], [1.5, 79], [2.5, 83], [3, 86]], 12: [[0, 88], [1, 86], [1.5, 84], [2, 81], [3, 79], [3.5, 81]], 13: [[0, 72], [0.5, 74], [1, 76], [1.5, 79], [2.5, 76], [3, 74]], 14: [[0, 74], [0.5, 76], [1, 79], [1.5, 83], [2.5, 79], [3, 74]], 15: [[0, 76], [0.5, 79], [1, 83], [1.5, 86], [2.5, 83], [3, 79]], 16: [[0, 84], [0.5, 83], [1, 81], [2, 84], [3, 86], [3.5, 88]], 19: [[0, 81], [0.66, 84], [1.33, 88], [2, 86], [3, 84]], 20: [[0, 83], [0.5, 84], [1, 86], [2.4, 91]], 21: [[0, 88], [0.75, 86], [1.5, 83], [2.25, 80], [3, 76]], 23: [[0, 84], [0.5, 86], [1, 88], [1.5, 91], [2.5, 88], [3, 86]], 24: [[0.4, 95], [1.5, 91], [2, 88], [2.5, 86], [3, 88], [3.5, 91]], 26: [[0, 93], [1, 91], [1.5, 88], [2, 84], [2.5, 86], [3, 88]], 27: [[0, 84]] };
  for (const k in SONG) {
    const r = +k, [m, ch] = SONG[k], big = [10, 11, 12, 23, 24, 26, 27].includes(r), last = r === 27; on(r, 0, (t) => { b.crash(t, big ? 1.1 : 0.7); b.boom(t, big ? 1 : 0.35); b.strings(t, ch, bar * 0.98, big ? 1.15 : 0.8); if (big) b.choir(t, ch.slice(0, 3), bar * 0.95, 1.1); });
    if (last) { on(r, 0, (t) => { b.kick(t); b.gtr(t, 48, bar * 0.9, 0, 1); b.bass(t, 36, bar * 0.85, 1.1); b.piano(t, 72, 1.4, 1); }); [76, 79, 84, 88].forEach((n, i) => on(r, 0.5 + i / 2, (t) => b.koto(t, n, 0.8))); on(r, 0, (t) => b.lead(t, 84, beat * 2.4, 1)); continue; }
    for (const q of big ? [0, 0.5, 1.5, 2, 2.75, 3.5] : [0, 1, 1.75, 2.5, 3]) on(r, q, (t) => b.kick(t, 1)); for (const q of [1, 3]) on(r, q, clap); for (let i = 0; i < 8; i++) on(r, i / 2, (t) => { b.hat(t, i % 2 ? 1.2 : 0.7, i % 2); b.bass(t, m + (i % 4 === 3 ? 12 : 0) - (m > 44 ? 12 : 0), beat * 0.42, 1.1); });
    for (const [q, d] of big ? [[0, 1.4], [1.5, 0.9], [2.5, 1.4]] : [[0, 0.4], [0.5, 0.4], [1, 0.4], [1.75, 0.6], [2.5, 0.4], [3, 0.9]]) on(r, q, (t) => b.gtr(t, m, beat * d, big ? 0 : 1, big ? 0.95 : 0.9)); TUNE[r].forEach(([q, n], i) => { const nx = TUNE[r][i + 1]?.[0] ?? 4; on(r, q, (t) => { b.lead(t, n, beat * Math.min(1.2, nx - q) * 0.92, 1); if (big) b.piano(t, n - 12, 0.5, 0.7); }); });
    if (r % 4 === 0 || r === 20) for (let i = 0; i < 6; i++) on(r, 2.5 + i / 4, (t) => (i % 2 ? b.snare(t, 0.5 + i * 0.07) : b.taiko(t, 0.7)));
  }
  // evolving
  on(17, 0, (t) => { b.choir(t, [57, 64, 69, 72], bar * 1.55, 1.2); b.riser(t, beat * 6.4, 1); b.boom(t, 0.8); }); for (let i = 0, q = 0; q < 6.3; i++, q += Math.max(0.2, 0.9 - i * 0.07)) { const s = q; on(17 + Math.floor(s / 4), s % 4, (t) => { b.taiko(t, 0.5 + i * 0.03); box(t, 69 + [0, 3, 7, 10, 12, 15, 19][i % 7], 0.8); }); } on(18, 2.5, (t) => { b.boom(t, 1.2); b.crash(t, 1.2); b.gtr(t, 40, beat * 1.45, 0, 1); b.choir(t, [64, 68, 71, 76], beat * 1.4, 1.3); b.kick(t); });
  // caught. held. your move.
  on(21, 3.4, (t) => b.boom(t, 0.7)); on(22, 0, (t) => b.strings(t, [64, 68, 71], beat * 2, 0.5, 0.1)); on(22, 1, (t) => box(t, 88, 1)); on(22, 2, (t) => { b.boom(t, 1.2); b.riser(t, beat * 1.95, 1); b.choir(t, [52, 64, 68, 71], beat * 1.9, 1.2); }); for (let i = 0; i < 8; i++) on(22, 2 + i / 4, (t) => b.snare(t, 0.3 + i * 0.1)); on(24, 0.4, (t) => { b.boom(t, 1.2); b.crash(t, 1.2); });
  on(25, 0, (t) => { b.crash(t, 0.8); b.strings(t, [67, 71, 74], bar * 0.5, 0.7); }); on(25, 1.9, (t) => { box(t, 100, 1.5); box(t + 0.06, 103, 1.2); }); for (let i = 0; i < 4; i++) on(25, 3 + i / 4, (t) => b.snare(t, 0.5 + i * 0.15));
  // next week
  [0, 4, 7, 9, 7].forEach((a, i) => on(28, i / 2, (t) => pz(t, 60 + a, 1))); on(28, 2.6, (t) => b.strings(t, [59, 60, 65, 66], beat * 1.3, 0.8, 0.02)); on(29, 0, (t) => { b.boom(t, 1.1); b.gtr(t, 40, beat * 2.4, 0, 0.9); });
  on(28, 2.8, (t) => { const f = c.createBiquadFilter(), g = c.createGain(), d = beat * 4.7; f.type = 'lowpass'; f.frequency.value = 900; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.34, t + d * 0.6); g.gain.setTargetAtTime(0, t + d * 0.85, 0.08); for (const [hz, w] of [[31, 'sawtooth'], [62.5, 'square'], [94, 'sawtooth']]) { const o = c.createOscillator(); o.type = w; o.frequency.setValueAtTime(hz * 0.5, t); o.frequency.exponentialRampToValueAtTime(hz, t + 0.5); o.frequency.linearRampToValueAtTime(hz * 1.5, t + d); o.connect(f); o.start(t); o.stop(t + d + 0.3); } f.connect(g); g.connect(b.out); });
  return E.sort((x, y) => x[0] - y[0]);
}
export const show = { shots, score, beat, bars, setup };
