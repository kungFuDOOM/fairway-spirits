// Game director: renderer, cameras, turn flow for both modes.
import * as THREE from 'three';
import { HOLES } from './holes.js';
import { World, POWERS, POWER_IDS } from './world.js';
import { DT, CLUBS, CLUB_IDS, SURF, makeBall, launch, step, simulate } from './physics.js';
import { planShot, humanise, Spirit, castPower, harmDir, puttRange } from './ai.js';
import { teeBall, judge, pinDist, CAST_RATTLE, TIMING_BONUS } from './turn.js';
import { HoleScene, Ribbon } from './scene.js';
import { Golfer } from './character.js';
import { Particles } from './particles.js';
import { U, inked, toon } from './gfx.js';
import { UI, fmt, name } from './ui.js';
import { audio } from './audio.js';
import { LINES, CAST, HEROES, pick } from './lines.js';
import { clamp, lerp, damp, hyp, yards, smooth, easeInOut, easeOut, wrapAngle } from './util.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } } };
const FORM = { sakura: 'sakura', cliff: 'storm', neon: 'neon' };
const CPOWER = { gale: '#22b8ee', bunker: '#f0a02a', warp: '#19b573', growth: '#f0468a', tempest: '#6a4be8' };
const KANA = { gale: 'ビュオオ', bunker: 'ズズズ', warp: 'グニャ', growth: 'ニョキ', tempest: 'ザアア', hit: 'カキーン', splash: 'ドボン', sand: 'ボスッ', tree: 'ガサッ' };
const DIFF = [
  { name: 'Gentle', skill: 0.72, regen: 4.4, ready: 6.2, replan: 0.3, cEnergy: 25, cRegen: 1.5, cPow: 0.7, cRate: 0.45, gauge: 0.82, wind: 0.7 },
  { name: 'Rival', skill: 1, regen: 3.5, ready: 5.2, replan: 0.6, cEnergy: 45, cRegen: 2.5, cPow: 0.95, cRate: 0.75, gauge: 1, wind: 1 },
  { name: 'Kami', skill: 1.28, regen: 3.0, ready: 4.2, replan: 0.9, cEnergy: 65, cRegen: 3.4, cPow: 1.15, cRate: 1, gauge: 1.18, wind: 1.15 },
];

export class Game {
  constructor(canvas, lines, uiRoot) {
    const r = (this.r = new THREE.WebGLRenderer({ canvas, antialias: true, stencil: true, powerPreference: 'high-performance' })); r.outputColorSpace = THREE.LinearSRGBColorSpace; r.setClearColor('#1d1233');
    this.lines = lines; this.lctx = lines.getContext('2d'); this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(50, 1, 0.12, 2400); this.pr = Math.min(window.devicePixelRatio || 1, 2); this.fps = 60;
    this.ui = new UI(uiRoot, this.handlers()); this.P = new Particles(this.scene);
    const bm = inked(new THREE.SphereGeometry(1, 16, 12), toon({ color: '#ffffff', rim: 0, shade: '#c6c8ee' }), 1.6, 0.5, '#1d1233'); this.ballMesh = bm; this.scene.add(bm);
    this.ballSh = new THREE.Mesh(new THREE.CircleGeometry(1, 18).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#1d1233', transparent: true, opacity: 0.4, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); this.ballSh.renderOrder = 2; this.scene.add(this.ballSh);
    this.trail = new Ribbon(90, { color: '#ffffff', color2: '#5ff4ff', w: 7, fade: 1, alpha: 0.95, order: 6 }); this.arc = new Ribbon(260, { color: '#ffffff', color2: '#1d1233', w: 4.2, dash: 26, alpha: 0.95, order: 5 }); this.flow = new Ribbon(24, { color: '#ffd83d', color2: '#1d1233', w: 6, dash: 4, order: 6 });
    this.scene.add(this.trail.mesh, this.arc.mesh, this.flow.mesh);
    this.golfers = {}; for (const n of [...HEROES, 'ren']) { const g = (this.golfers[n] = new Golfer(n)); g.root.visible = false; this.scene.add(g.root); }
    this.waits = []; this.t = 0; this.scale = 1; this.stop = 0; this.trauma = 0; this.shT = 0; this.lineK = 0; this.lineGoal = 0; this.acc = 0; this.speed = 1; this.keys = {};
    this.cp = V(0, 5, 10); this.cl = V(); this.fov = 50; this.camK = 4; this.rig = null; this.diff = store.get('fs-diff', 1); this.best = store.get('fs-best', {}); const who = store.get('fs-golfer', ''); this.hero = this.ui.hero = HEROES.includes(who) ? who : HEROES[0]; this.state = 'boot'; this.ball = makeBall(); this.spinV = { x: 0, y: 0 }; this.g = { phase: 0, p: 0, lock: null, zone: 0.05, target: 1, label: '' };
    this.input(canvas); addEventListener('resize', () => this.resize()); if (window.visualViewport) visualViewport.addEventListener('resize', () => this.resize()); this.resize();
    document.addEventListener('visibilitychange', () => { if (document.hidden && this.playing && !this.paused) this.pause(); if (audio.ctx) document.hidden ? audio.ctx.suspend() : audio.unlock(); });
  }
  start() { this.toTitle(); let last = performance.now(); const loop = (n) => { requestAnimationFrame(loop); const raw = (n - last) / 1000; last = n; if (this.manual) return; this.adapt(raw); for (let i = 0; i < this.speed; i++) this.update(Math.min(raw, 0.05)); this.render(); }; requestAnimationFrame(loop); }
  resize() { const w = innerWidth, h = innerHeight; this.W2 = w; this.H2 = h; this.r.setPixelRatio(this.pr); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.lines.width = w; this.lines.height = h; }
  adapt(dt) { if (dt > 1.5 || document.hidden) return; this.fps = lerp(this.fps, 1 / Math.max(dt, 0.001), 0.03); this.adT = (this.adT || 0) + dt; if (this.adT > 3) { this.adT = 0; const lo = Math.min(1, window.devicePixelRatio || 1) * 0.7; if (this.fps < 42 && this.pr > lo) { this.pr = Math.max(lo, this.pr * 0.82); this.resize(); } } }

  // ---- async helpers driven by game time; dropping waiters cancels a flow ----
  wait(s) { return new Promise((ok) => this.waits.push({ t: s, ok })); }
  until(f) { return new Promise((ok) => this.waits.push({ f, ok })); }
  frame() { return this.wait(0); }
  tickWaits(dt) { const W = this.waits; this.waits = []; for (const w of W) { if (w.f) { if (w.f()) w.ok(); else this.waits.push(w); } else if ((w.t -= dt) <= 0) w.ok(); else this.waits.push(w); } }
  cancel() { this.waits = []; this.scale = 1; this.stop = 0; this.lineGoal = 0; this.g.phase = 0; this.phase = ''; this.ui.counter(false); this.ui.fx.replaceChildren(); this.counterCb = null; this.token = {}; }

  // ---- input ----
  handlers() {
    const need = () => this.playing && !this.paused;
    return {
      swing: () => need() && this.tapSwing(), counter: () => need() && this.tapCounter(), club: (c) => need() && this.setClub(c), power: (p) => need() && this.playerCast(p), nudge: (n) => { this.nud = n; if (n) audio.play('tick'); },
      mute: () => { audio.unlock(); audio.setMute(!audio.muted); this.ui.sound(audio.muted); }, pause: () => this.playing && this.pause(), view: () => need() && this.toggleView(), spirit: () => need() && this.toggleSpirit(),
      spin: (x, y) => { if (!need() || this.phase !== 'aim') return; this.spinV = { x, y }; this.ui.spin(x, y); this.dirty = true; }, dial: (a) => { if (!need() || this.mode !== 'course') return; const w = a + this.camYaw(); this.flowDir = { x: Math.sin(w), z: -Math.cos(w) }; this.flowSet = true; },
      mini: (u, v) => { if (!need()) return; if (this.mode === 'course') { const T = this.W.T; this.setReticle(T.x0 + u * (T.nx - 1) * 1.5, T.z0 + v * (T.nz - 1) * 1.5); } else if (!this._mv) { this._mv = 1; setTimeout(() => (this._mv = 0), 300); this.toggleView(); } },
    };
  }
  input(cv) {
    let d = null; addEventListener('pointerdown', () => audio.unlock(), true); addEventListener('keydown', () => audio.unlock(), true);
    cv.addEventListener('pointerdown', (e) => { d = { x: e.clientX, y: e.clientY, m: 0 }; cv.setPointerCapture(e.pointerId); if (this.playing && !this.paused && this.g.phase) this.tapSwing(); });
    cv.addEventListener('pointermove', (e) => { if (!d) return; const dx = e.clientX - d.x; d.m += Math.abs(dx) + Math.abs(e.clientY - d.y); d.x = e.clientX; d.y = e.clientY; if (this.playing && !this.paused && this.mode === 'golfer' && this.phase === 'aim' && !this.g.phase) { this.aim += dx * (this.club === 'putter' ? 0.0011 : 0.0019) * (e.pointerType === 'touch' ? 1.25 : 1); this.dirty = true; } });
    cv.addEventListener('pointerup', (e) => { if (d && d.m < 14 && this.playing && !this.paused && this.mode === 'course') { const p = this.pickGround(e.clientX, e.clientY); if (p) this.setReticle(p.x, p.z); } d = null; }); cv.addEventListener('pointercancel', () => (d = null));
    for (const ev of ['gesturestart', 'contextmenu', 'dblclick']) document.addEventListener(ev, (e) => e.preventDefault());
    addEventListener('keyup', (e) => { this.keys[e.key.toLowerCase()] = false; });
    addEventListener('blur', () => (this.keys = {}));
    addEventListener('keydown', (e) => {
      const k = e.key.toLowerCase(); if (e.metaKey || e.ctrlKey) return; if (k === 'm') return this.handlers().mute(); if (!this.playing) return;
      if (k === 'escape' || k === 'p') { if (!this.paused) this.pause(); else if (this.canResume) this.resume(); return; } if (this.paused) return;
      this.keys[k] = true; if (k === 'v') return this.toggleView();
      if (this.mode === 'golfer') {
        if (k === ' ' || k === 'enter') { e.preventDefault(); if (e.repeat) return; if (this.counterCb) this.tapCounter(); else this.tapSwing(); } else if (k >= '1' && k <= '4') this.setClub(CLUB_IDS[+k - 1]); else if (k === 'e') this.toggleSpirit(); else if ('wasdq'.includes(k) && this.phase === 'aim') { const s = this.spinV; if (k === 'q') s.x = s.y = 0; else { s.x = clamp(s.x + (k === 'd') * 0.25 - (k === 'a') * 0.25, -1, 1); s.y = clamp(s.y + (k === 's') * 0.25 - (k === 'w') * 0.25, -1, 1); } this.ui.spin(s.x, s.y); this.dirty = true; }
      } else if (k >= '1' && k <= '5' && !e.repeat) this.playerCast(POWER_IDS[+k - 1]);
      if (k.startsWith('arrow')) e.preventDefault();
    });
  }
  pickGround(x, y) { const T = this.W.T, o = this.cam.position, d = V((x / this.W2) * 2 - 1, 1 - (y / this.H2) * 2, 0.5).unproject(this.cam).sub(o).normalize(); let p = 0; for (let t = 1; t < 700; t += clamp((o.y + d.y * t - T.height(o.x + d.x * t, o.z + d.z * t)) * 0.5, 0.25, 12)) { p = t; if (o.y + d.y * t <= T.height(o.x + d.x * t, o.z + d.z * t) + 0.05) return { x: o.x + d.x * p, z: o.z + d.z * p }; } return null; }
  setReticle(x, z) { const B = this.W.hole.bounds; this.ret = { x: clamp(x, B.x0 + 5, B.x1 - 5), z: clamp(z, -B.d1 + 5, -B.d0 - 5) }; this.retSet = true; audio.play('tick'); }
  camYaw() { return Math.atan2(this._look.x, -this._look.z); }

  // ---- flow: title / match ----
  loadHole(i) {
    if (this.HS) this.HS.dispose(); this.hi = i; const h = HOLES[i], d = DIFF[this.diff], W = (this.W = new World({ ...h, wind: { angle: h.wind.angle + (Math.random() - 0.5) * 0.9, speed: h.wind.speed * d.wind } }));
    this.HS = new HoleScene(W); this.scene.add(this.HS.group); this.P.theme(h.id); this.P.p = []; this.form = FORM[h.id]; this.ball = teeBall(W); this.trail.set([]); this.arc.set([]); this.flow.set([]); this.tr = []; this.ui.mapBase(W); this.r.compile(this.scene, this.cam);
  }
  toTitle() {
    this.cancel(); this.playing = false; this.paused = false; this.mode = null; this.state = 'title'; audio.theme = 'title'; this.ui.show(false); if (!this.HS || this.hi !== 0 || this.W.bunkers.length || this.W.patches.length) this.loadHole(0);
    this.ball = teeBall(this.W); this.showHero(); this.titleT = 0; let snap = true; this.aim = 0;
    this.rig = (dt) => { this.titleT += dt; const a = Math.sin(this.titleT * 0.09) * 0.35 + 0.35, tall = this.W2 < this.H2; const R = tall ? 7.2 : 5.6, y = this.W.T.height(0, 0); const o = { p: V(Math.sin(a) * R + (tall ? 0 : -0.6), y + 1.5, Math.cos(a) * R), l: V(tall ? -0.6 : -2.9, y + (tall ? 0.1 : 0.15), -1.5), f: tall ? 50 : 40, k: snap ? 99 : 2 }; snap = false; return o; };
    const st = { diff: this.diff, best: this.best, get muted() { return audio.muted; } }; this.ui.title(st);
    this.ui.bind({ golfer: () => this.begin('golfer'), course: () => this.begin('course'), how: () => { this.ui.how('golfer', () => this.toTitle()); }, hero: (b) => this.pickHero(b.dataset.h), diff: (b) => { this.diff = +b.dataset.d; store.set('fs-diff', this.diff); audio.play('tap'); this.toTitleUI(st); }, snd: () => { audio.setMute(!audio.muted); this.ui.sound(audio.muted); this.toTitleUI(st); } });
  }
  toTitleUI() { this.toTitle(); }
  showHero() { for (const n in this.golfers) this.golfers[n].root.visible = n === this.hero; const g = this.golfers[this.hero]; g.setClub('driver'); g.pose.swing = 0; g.react(null); g.setMood('happy'); this.placeGolfer(g, 0); return g; }
  pickHero(h) {
    if (!HEROES.includes(h) || this.state !== 'title') return; audio.unlock(); audio.play('tap'); this.ui.pick(h); if (h === this.hero) return; this.hero = h; store.set('fs-golfer', h);
    const g = this.showHero(); g.react('cheer'); this.wait(1.1).then(() => g.react(null));
  }
  // Only golfers written as talkers use the player's speech bubble.
  talk(k, d = 2) { const l = LINES[this.hero][k]; if (this.mode === 'golfer' && CAST[this.hero].talks && l) this.ui.say('me', pick(l), d); }
  begin(mode) {
    audio.unlock(); audio.play('power'); const go = () => { this.ui.closeScreen(); this.run(mode, 0); };
    this.cancel(); this.mode = mode; const seen = store.get('fs-seen', {}); if (!seen[mode]) { seen[mode] = 1; store.set('fs-seen', seen); this.ui.how(mode, go, 'Tee off'); } else go();
  }
  async run(mode, from, keep) {
    this.cancel(); const tk = this.token; this.mode = mode; this.playing = true; this.paused = false; this.state = 'play'; if (!keep) this.rec = []; this.stat = this.stat && keep ? this.stat : { best: 0, perfect: 0, counters: 0, casts: 0, timed: 0, penal: 0 }; this.me = this.golfers[mode === 'golfer' ? this.hero : 'ren']; for (const g in this.golfers) this.golfers[g].root.visible = this.golfers[g] === this.me; this.ui.mode(mode); this.ui.closeScreen();
    for (let i = from; i < HOLES.length; i++) {
      await this.playHole(i); if (tk !== this.token) return;
      const next = await this.holeResult(i); if (tk !== this.token) return; if (next === 'again') i--;
    }
    this.finalResult();
  }
  pause() { this.paused = true; this.canResume = true; this.keys = {}; this.nud = 0; const show = () => { this.ui.pause({ card: this.ui.card(HOLES, this.rec, this.mode, this.hi), music: audio.music, hero: this.mode === 'golfer' && this.hero }); this.ui.bind({ resume: () => this.resume(), how: () => { this.canResume = false; this.ui.how(this.mode, () => { this.canResume = true; show(); }, 'Back'); }, music: () => { audio.setMusic(!audio.music); show(); }, hole: () => { this.rec.length = this.hi; this.run(this.mode, this.hi, true); }, restart: () => this.run(this.mode, 0), title: () => this.toTitle() }); }; show(); }
  resume() { this.paused = false; this.ui.closeScreen(); }

  placeGolfer(g, aim) { const b = this.ball, T = this.W.T, z = g.ballZ(), x = b.x - Math.cos(aim) * z, zz = b.z - Math.sin(aim) * z; const q = { x: 0, z: 0 }; T.grad(x, zz, q); g.place(x, T.height(x, zz), zz, aim, V(-q.x, 1, -q.z).normalize()); }

  async playHole(i) {
    this.ui.show(false); this.ui.flash('#1d1233'); await this.frame(); this.loadHole(i); const h = this.W.hole, W = this.W, D = DIFF[this.diff]; audio.theme = h.id; this.strokes = 0; this.over = null; this.phase = 'intro'; this.aim = 0; this.spinV = { x: 0, y: 0 }; this.lastJ = null; this.view = 0;
    this.sp = new Spirit(this.mode === 'golfer' ? { start: D.cEnergy, regen: D.cRegen } : { start: 60, regen: D.regen }); if (this.mode === 'golfer') { this.spirit = i === 0 ? 20 : clamp(this.spirit, 0, 100); this.spOn = false; } else this.comp = 100;
    this.me.setClub(i === 1 ? 'iron' : 'driver'); this.me.pose.swing = 0; this.me.react(null); this.placeGolfer(this.me, 0); this.ui.hole(i, h); this.names(); this.moods('calm', 'smug'); this.refreshHud();
    // flyover from the pin back to the tee
    const C = W.T.fairCurve, pts = [[h.pin[0], h.pin[1] + 26], [h.pin[0], h.pin[1]], ...[...C].reverse().filter((_, k) => k % 14 === 0), [0, 40], [0, -7]].map(([x, d]) => V(x, 0, -d)); if (h.id === 'cliff') pts.splice(2, pts.length - 3, V(26, 0, -100), V(20, 0, -50)); const cv = new THREE.CatmullRomCurve3(pts, false, 'centripetal'); let ft = 0, first = true; const dur = 4.3;
    this.rig = (dt) => { ft = Math.min(1, ft + dt / dur); const e = easeInOut(ft), a = cv.getPointAt(e), hh = Math.max(W.T.height(a.x, a.z), W.T.level), up = lerp(15, 3, smooth(0.55, 1, e)) + (h.id === 'cliff' ? Math.sin(e * 3.14) * 16 : 0); const o = { p: V(a.x + 13 * (1 - e), hh + up, a.z + 7 * smooth(0.8, 1, e)), l: V(lerp(h.pin[0], 0, smooth(0.72, 1, e)), lerp(W.T.height(W.T.pin.x, W.T.pin.z) + 2, W.T.teeH + 1, smooth(0.72, 1, e)), lerp(-h.pin[1], -40, smooth(0.72, 1, e))), f: 52, k: first ? 99 : 5 }; first = false; return o; };
    this.ui.holeIntro(i, h); audio.play('whoosh'); await this.wait(0.3); this.skip = false; await this.until(() => ft >= 1); this.ui.show(true);
    this.ui.say(this.mode === 'golfer' ? 'foe' : 'me', pick(LINES.spirit.greet[this.form]), 3); if (this.mode === 'golfer' && CAST[this.hero].talks) this.ui.say('me', pick(LINES[this.hero].greet[this.form]), 3);
    while (this.over == null) await (this.mode === 'golfer' ? this.golferTurn() : this.renTurn());
    this.ui.show(false);
  }
  names() { if (this.mode === 'golfer') { this.ui.who('foe', 'Shibahime', 'the Course'); this.ui.who('me', CAST[this.hero].short, 'Spirit'); } else { this.ui.who('foe', 'Ren Aokaze', 'Composure'); this.ui.who('me', 'Shibahime', 'Spirit'); } }
  moods(golfer, spirit) { if (golfer) { this.gm = golfer; this.me.setMood({ smug: 'calm', broken: 'sad', power: 'happy' }[golfer] || golfer); } if (spirit) this.sm = spirit; const g = this.mode === 'golfer'; this.ui.face('foe', g ? 'spirit' : 'ren', g ? this.sm : this.gm, this.form); this.ui.face('me', g ? this.hero : 'spirit', g ? this.gm : this.sm, this.form); }
  refreshHud() {
    const W = this.W, h = W.hole, d = pinDist(W, this.ball); this.ui.sub(`Par ${h.par} · <em>Shot ${this.strokes + (this.phase === 'fly' ? 0 : 1)}</em> · ${d < 30 ? d.toFixed(1) + 'm' : yards(d) + 'y'}`); const w = W.wind, sp = hyp(w.x, w.z); this.ui.wind(sp, Math.atan2(w.x, -w.z) - this.camYaw(), !!W.gust); this.ui.lie(SURF[W.surface(this.ball.x, this.ball.z)].label);
    if (this.mode === 'golfer') { this.ui.bar('foe', this.sp.energy / 100); this.ui.bar('me', this.spirit / 100); this.ui.spirit((this.spirit >= 100 || this.spOn) && this.phase === 'aim' && this.club !== 'putter', this.spOn); this.ui.gauge(this.g); this.ui.busy(this.phase !== 'aim'); }
    else { this.ui.bar('foe', this.comp / 100); this.ui.bar('me', this.sp.energy / 100); this.ui.who('me', null, `◆ ${Math.floor(this.sp.energy)}`); this.ui.powers(this.sp, { rush: this.phase === 'fly', now: this.phase === 'swing', ok: (p) => this.canCast(p) }); if (!this.flowSet && this.plan) this.flowDir = harmDir(W, this.ball, this.plan); const f = this.flowDir || { x: 1, z: 0 }; this.ui.dial(Math.atan2(f.x, -f.z) - this.camYaw()); this.ui.phase(this.phT || '', this.phV ?? 0, this.phase === 'swing'); }
    if ((this.mapN = (this.mapN || 0) + 1) % 4 === 0) this.ui.map(W, { ball: this.ball, path: this.phase === 'fly' ? null : this.path, land: this.phase === 'fly' ? null : this.landP, ret: this.mode === 'course' ? this.ret : null });
  }

  async think(W2) { const g = planShot(W2 || this.W, this.ball, 1); let r; for (;;) { const t = performance.now(); do { r = g.next(); if (r.done) return r.value; } while (performance.now() - t < 7); await this.frame(); } }
  // view of the world with calm wind (what a caddie would assume)
  calmWorld() { const w = Object.create(this.W); w.wind = { x: 0, z: 0 }; return w; }

  // ================= GOLFER MODE =================
  async golferTurn() {
    const W = this.W, D = DIFF[this.diff], b = this.ball; this.phase = 'prep'; b.mode = 'rest'; this.spOn = false; this.cast1 = 0; this.me.react(null); this.me.pose.swing = 0; this.trail.set([]);
    const see = this.diff === 0 ? W : this.calmWorld(); const plan = await this.think(see); this.plan = plan; this.aim = plan.shot.aim; this.caddie = plan; this.spinV = { x: 0, y: 0 }; this.ui.spin(0, 0); this.setClub(plan.shot.club, true); this.view = 0; this.g = { phase: 0, p: 0, lock: null, zone: 0.05, target: this.g.target, label: this.g.label }; this.placeGolfer(this.me, this.aim); this.moods('focus', 'calm'); this.rig = this.rigAddress(true); this.phase = 'aim'; this.dirty = true;
    const putt = this.club === 'putter', d = pinDist(W, b); if (this.strokes === this.W.hole.par - 1) this.ui.toast('This one for par'); else if (this.strokes === this.W.hole.par - 2 && d < 25) this.ui.toast('Birdie chance');
    const tk = this.token; let done = false; this.swung = null; const foe = (async () => { await this.wait(1.6 + Math.random()); if (done || tk !== this.token) return; await this.courseCast('aim'); })(); void foe;
    await this.until(() => this.swung); done = true; const sw = this.swung; this.phase = 'swing'; this.arc.set([]); this.HS.noDecal(0); this.view = 0;
    const lie = SURF[W.surface(b.x, b.z)], spirit = this.spOn, err = clamp(sw.err, -1, 1), sev = Math.abs(err), nerve = 1 + W.rain * 0.35;
    if (spirit) { this.spirit = 0; this.moods('power', 'shock'); this.ui.cut({ who: this.hero, mood: 'power', text: CAST[this.hero].drive + '!', sub: pick(LINES[this.hero].spirit), bg: CAST[this.hero].col, d: 1.4 }); audio.play('spirit'); this.lineGoal = 0.8; await this.wait(1.15); this.lineGoal = 0; }
    const shot = { club: this.club, power: sw.power, aim: this.aim, range: this.range, spinX: this.spinV.x, spinY: this.spinV.y, curve: 0 };
    if (putt || this.club === 'putter') { shot.aim -= err * 0.05; } else { shot.aim -= err * 0.075 * lie.disp ** 0.5 * nerve; shot.curve = -err * 0.42; shot.power *= 1 - sev * sev * 0.16; if (spirit) { shot.boost = 1.13; shot.windK = 0.3; } }
    const perfect = sev < 0.12, good = sev < 0.34; if (perfect) this.stat.perfect++;
    await this.strike(shot, { perfect, good, spirit, err }); if (perfect) this.gain(18); else if (good) this.gain(8);
    const mid = (async () => { const pt = this.club === 'putter'; await this.wait(pt ? 0.45 : 1.3); if (this.phase !== 'fly' || tk !== this.token) return; await this.courseCast('fly'); })(); void mid;
    await this.fly(); if (tk !== this.token) return; await this.after(null);
  }
  gain(n) { const o = this.spirit; this.spirit = clamp(this.spirit + n, 0, 100); if (o < 100 && this.spirit >= 100) { this.ui.toast(`Spirit full: ${CAST[this.hero].drive} ready`); audio.play('power'); } }
  setClub(c, auto) {
    if (!auto && this.phase !== 'aim') return; if (this.g.phase) return; if (this.mode !== 'golfer') return; this.club = c; this.me.setClub(c); this.placeGolfer(this.me, this.aim); this.ui.club(c); this.ui.e.gp.classList.toggle('putt', c === 'putter'); if (!auto) audio.play('tap'); const d = pinDist(this.W, this.ball); this.range = puttRange(d); if (c === 'putter') this.spOn = false; this.dirty = true; this.refit = true;
  }
  toggleSpirit() { if (this.phase !== 'aim' || this.g.phase || this.club === 'putter') return; if (this.spOn) this.spOn = false; else if (this.spirit >= 100) this.spOn = true; else return audio.play('deny'); audio.play('perfect'); this.dirty = true; this.refit = true; }
  toggleView() { if (this.mode === 'golfer' && (this.phase !== 'aim' || this.g.phase)) return; this.view = this.view ? 0 : 1; audio.play('tap'); }
  shotNow(power) { return { club: this.club, power, aim: this.aim, range: this.range, spinX: this.spinV.x, spinY: this.spinV.y, boost: this.spOn ? 1.13 : 1, windK: this.spOn ? 0.3 : 1 }; }
  // Choose the power whose simulated finish is nearest the caddie's target, then refresh the preview.
  preview() {
    const W = this.diff === 0 ? this.W : this.calmWorld(), T = W.T, b = this.ball, d = pinDist(W, b), c = CLUBS[this.club], goal = this.caddie.end, gd = Math.min(hyp(goal.x - b.x, goal.z - b.z), d + 3);
    if (this.refit || !this.tp) { let best = 1e9; const tryP = (p) => { const r = simulate(W, b, this.shotNow(p)); const e = hyp(r.b.x - b.x, r.b.z - b.z), q = Math.abs(e - gd) + (r.result === 'water' || r.result === 'ob' ? 40 : 0) + (r.result === 'cup' ? -5 : 0); if (q < best) { best = q; this.tp = p; } }; if (this.caddie.shot.club === this.club && !this.spOn) tryP(clamp(this.caddie.shot.power, 0.05, 1)); for (let p = 0.08; p <= 1.001; p += 0.046) tryP(p); this.refit = false; }
    const path = [], r = simulate(W, b, this.shotNow(this.tp), path); this.path = path; this.landP = this.club === 'putter' ? r.b : r.land; this.setArc(path); this.HS.decal(0, this.landP.x, this.landP.z, this.club === 'putter' ? 0.55 : clamp(d * 0.022, 1.6, 4), '#ffd83d', 0.95, 0);
    this.g.target = this.tp; const cd = hyp(this.landP.x - b.x, this.landP.z - b.z); this.g.label = this.club === 'putter' ? `${(this.tp * this.range).toFixed(1)} m` : `${yards(cd)} y`; this.g.dist = c.carry; void T;
  }
  setArc(p) { let L = 0; for (let i = 3; i < p.length; i += 3) L += hyp(p[i] - p[i - 3], p[i + 2] - p[i - 1]); this.arc.mat.uniforms.uDash.value = clamp(L / (L < 40 ? 0.7 : 7), 3, 40); this.arc.set(lift(p)); }
  tapSwing() {
    if (this.mode !== 'golfer' || this.phase !== 'aim') return; const g = this.g; if (g.phase === 0) { g.phase = 1; g.p = 0; g.lock = null; this.view = 0; audio.play('lock'); this.placeGolfer(this.me, this.aim); }
    else if (g.phase === 1) { if (g.p < 0.03) return; g.lock = g.p; g.phase = 2; g.since = 0; audio.play('lock'); }
    else if (g.phase === 2) { if (g.p > 0.26) return; this.finishSwing(g.p); }
  }
  finishSwing(p) { const g = this.g, z = g.zone; this.swung = { power: g.lock, err: clamp(p / (z * 2.9), -1, 1) }; g.phase = 0; }
  gaugeTick(dt) {
    const g = this.g; if (this.phase !== 'aim') return; const lie = SURF[this.W.surface(this.ball.x, this.ball.z)]; g.zone = (0.05 / Math.sqrt(lie.disp)) * (1 - this.W.rain * 0.22) * (this.spOn ? 1.6 : 1) * (this.club === 'putter' ? 1.15 : 1);
    if (!g.phase) return; const sp = DIFF[this.diff].gauge * (this.club === 'putter' ? 0.78 : 0.95);
    if (g.phase === 1) { g.p += dt * sp * (0.7 + g.p * 0.42); if (g.p >= 1.12) { g.p = 1.12; g.lock = 1.12; g.phase = 2; } } else { g.p -= dt * sp * 1.02; if (g.p <= -0.135) this.finishSwing(-0.14); }
    this.me.pose.swing = -clamp(g.lock ?? g.p, 0.0, 1) * (this.club === 'putter' ? 1 : 1);
  }

  // The living Course acts against the player.
  async courseCast(when) {
    const W = this.W, D = DIFF[this.diff], sp = this.sp, b = this.ball, putt = this.club === 'putter', tk = this.token; if (Math.random() > D.cRate) return;
    const opts = []; if (when === 'aim') { if (!putt) opts.push('gale', 'bunker', 'growth', 'tempest'); else opts.push('tempest'); } else if (putt || pinDist(W, b) < 26) opts.push('warp', 'warp'); else opts.push('gale', 'gale', 'bunker');
    if (when === 'fly' && putt && hyp(b.vx, b.vz) < 0.5) return; const ok = opts.filter((o) => sp.can(o, false) && !(o === 'tempest' && W.rain > 0.6)); if (!ok.length) return; const id = pick(ok), tgt = this.when === 'aim' ? this.landP : this.landP || b; let dir = harmDir(W, b, { shot: { aim: this.aim }, end: this.landP || b }); if (id === 'gale' && Math.random() < 0.3) { const a = this.aim + Math.PI; dir = { x: Math.sin(a), z: -Math.cos(a) }; }
    sp.spend(id, false); this.moods(null, 'power'); this.ui.say('foe', pick(LINES.spirit[id]), 2.4); let pw = D.cPow;
    if (when === 'fly') { this.scale = 0.55; const hit = await this.counterWindow(0.95); this.scale = 1; if (tk !== this.token) return; if (hit) { pw *= 0.3; this.stat.counters++; this.gain(14); this.ui.call('COUNTER!', { c: '#5ff4ff', d: 0.9, sub: pick(LINES[this.hero].counter) }); audio.play('perfect'); this.moods('happy', 'shock'); this.ui.say('foe', pick(LINES.spirit.countered)); if (id === 'bunker') { this.trauma = 0.3; return; } } else this.moods('shock', 'smug'); if (this.phase !== 'fly') return; }
    else { this.HS.decal(1, tgt.x, tgt.z, 6, CPOWER[id], id === 'bunker' || id === 'growth' ? 1 : 0, 1); await this.wait(0.8); this.HS.noDecal(1); if (tk !== this.token || (this.phase !== 'aim' && (id === 'bunker' || id === 'growth'))) return; this.moods('shock', 'smug'); }
    const r = castPower(W, id, { target: tgt, dir, avoid: b, power: pw }); if (r.ok) { this.castFx(id, r); this.talk(id); } this.dirty = true; if (when === 'aim') { await this.wait(1.4); if (tk === this.token && this.phase === 'aim') this.moods('focus', 'calm'); }
  }
  counterWindow(s) { return new Promise((ok) => { this.counterT = 0; this.ui.counter(true); const tk = this.token; let settled = false; const end = (v) => { if (settled) return; settled = true; this.counterCb = null; this.ui.counter(false); ok(v); }; this.counterCb = () => end(true); audio.play('lock'); this.wait(s * this.scale).then(() => tk === this.token && end(false)); }); }
  tapCounter() { if (this.counterCb) this.counterCb(); }

  castFx(id, r) {
    const c = CPOWER[id]; this.ui.call(POWERS[id].name.toUpperCase() + '!', { c: '#fff', d: 1.1, low: this.mode === 'course' }); this.ui.kana(KANA[id], 8 + Math.random() * 14, 30 + Math.random() * 14, c); this.trauma = Math.min(1, this.trauma + 0.42);
    if (id === 'gale') { audio.play('gale'); const g = this.W.gust; for (let i = 0; i < 40; i++) { const b = this.cam.position; this.P.add({ x: b.x + (Math.random() - 0.5) * 30, y: b.y + Math.random() * 6 - 3, z: b.z + (Math.random() - 0.5) * 30, vx: g.x * 1.6, vz: g.z * 1.6, vy: Math.random() * 2 - 1, g: 0, drag: 0.2, size: 0.12, life: 1.6, shape: 'petal', color: ['#fff', '#ffc4dc', '#c9f29a'][i % 3], spin: 7 }); } }
    if (id === 'bunker') { audio.play('bloom'); this.P.sand(r.x, this.W.T.height(r.x, r.z), r.z, 2.2); }
    if (id === 'growth') { audio.play('grow'); this.P.petals(r.x, this.W.T.height(r.x, r.z) + 2, r.z, 60); }
    if (id === 'warp') { audio.play('warp'); const p = this.W.T.pin; for (let i = 0; i < 3; i++) this.P.add({ x: p.x, y: this.W.T.height(p.x, p.z) + 0.6, z: p.z, g: 0, size: 0.5 + i, grow: 7, life: 0.8 + i * 0.2, shape: 'ring', color: '#9bffb8', fade: 1 }); }
    if (id === 'tempest') { audio.play('thunder'); this.bolt = 1; }
  }

  // ================= COURSE MODE =================
  canCast(id) { if (this.castLock || !['read', 'ready', 'swing', 'fly'].includes(this.phase)) return false; if (id === 'warp' && !this.warpOk()) return false; if (id === 'tempest' && this.W.rainT > 0) return false; return this.sp.can(id, this.phase === 'fly'); }
  warpOk() { return pinDist(this.W, this.ball) < 32 || (this.plan && this.plan.shot.club === 'putter'); }
  playerCast(id) {
    if (this.mode !== 'course') return; const W = this.W; if (!this.canCast(id)) { audio.play('deny'); if (this.sp.cds[id] > 0) return this.ui.toast(`${POWERS[id].name} recharging: ${Math.ceil(this.sp.cds[id])}s`); if (id === 'warp' && !this.warpOk()) return this.ui.toast('Green Warp needs the ball near the green'); if (this.sp.energy < this.sp.cost(id, this.phase === 'fly')) return this.ui.toast('Not enough Spirit'); return; }
    const tgt = this.ret || this.ball, dir = this.flowDir || { x: 1, z: 0 }, r = castPower(W, id, { target: tgt, dir, avoid: this.ball }); if (!r.ok) { audio.play('deny'); return this.ui.toast('Nothing can grow there'); }
    const sw = this.phase === 'swing', air = this.phase === 'fly'; this.sp.spend(id, air); this.stat.casts++; this.castFx(id, r); if (sw) { this.rattle += 0.75; this.stat.timed++; this.ui.toast('Perfect timing! Composure damage up'); audio.play('perfect'); }
    this.hurt(CAST_RATTLE[id] * (sw ? TIMING_BONUS : air ? 0.6 : 1)); this.moods('shock', 'power'); this.ui.say('foe', pick(LINES.ren[id]), 2); this.ui.say('me', pick(LINES.spirit[id]), 1.8); if (this.phase === 'ready' || this.phase === 'read') { this.me.react('shiver'); this.wait(0.8).then(() => { if (this.phase === 'ready') { this.me.react(null); this.moods('focus', 'smug'); } }); }
  }
  hurt(n) { const o = this.comp; this.comp = clamp(this.comp - n, 0, 100); const r = this.ui.q('.foe').getBoundingClientRect(); if (Math.abs(n) >= 1) this.ui.pts(`${n > 0 ? '-' : '+'}${Math.abs(Math.round(n))}`, r.right - 62, r.top + 2, n > 0 ? '#ff6b86' : '#5ff0b0'); if (o >= 35 && this.comp < 35 && this.comp > 0) this.ui.say('foe', pick(LINES.ren.low), 2.4); }
  async renTurn() {
    const W = this.W, D = DIFF[this.diff], b = this.ball, h = W.hole, tk = this.token; b.mode = 'rest';
    if (this.strokes >= h.par) { this.over = 1; this.ui.call('OVER PAR!', { c: '#ffd83d', d: 1.7, sub: 'The hole is yours' }); audio.play('win'); audio.play('cheer', 0.6); this.moods('sad', 'happy'); this.me.react('sad'); await this.wait(1.8); return; }
    this.phase = 'read'; this.rattle = 0; this.flowSet = false; this.retSet = false; this.plan = null; this.path = null; this.view = 0; this.me.pose.swing = 0; this.me.react('think'); this.trail.set([]); this.placeGolfer(this.me, Math.atan2(W.T.pin.x - b.x, -(W.T.pin.z - b.z))); this.moods('calm', 'smug'); this.rig = this.rigRen(true); this.phT = 'Ren reads the shot'; this.phV = 1; this.ui.say('foe', pick(LINES.ren.think), 1.8);
    const t0 = this.t; this.ret = { x: W.T.pin.x, z: W.T.pin.z }; let plan = await this.think(); if (tk !== this.token) return; await this.until(() => this.t - t0 > 1.3);
    const adopt = (p, first) => { this.plan = plan = p; this.club = p.shot.club; this.aim = p.shot.aim; this.path = p.path; this.landP = p.shot.club === 'putter' ? p.end : p.land; this.setArc(p.path); if (!this.retSet) this.ret = p.shot.club === 'putter' ? { x: p.end.x, z: p.end.z } : { x: (p.land.x + p.end.x) / 2, z: (p.land.z + p.end.z) / 2 }; this.me.setClub(p.shot.club); this.placeGolfer(this.me, p.shot.aim); this.ui.who('foe', null, CLUBS[p.shot.club].name); if (first) this.me.react('point'); };
    adopt(plan, true); this.phase = 'ready'; this.view = plan.shot.club === 'putter' ? 0 : 1; this.moods('focus'); this.ui.say('foe', pick(LINES.ren[plan.shot.club]), 1.8); audio.play('tap');
    const total = D.ready * (plan.shot.club === 'putter' ? 0.75 : 1); let left = total, ver = W.version, re = 0, react = -1; let last = this.t;
    while (left > 0) { await this.frame(); const dt = this.t - last; last = this.t; left -= dt; this.phV = left / total; this.phT = `Ren takes aim: ${CLUBS[plan.shot.club].name}`; if (total - left > 0.7 && this.me.pose.react === 'point') this.me.react(null); if (this.comp <= 0) break;
      if (W.version !== ver) { ver = W.version; if (re < (this.diff > 1 ? 2 : 1) && left > 0.5 && Math.random() < D.replan * (0.4 + (this.comp / 100) * 0.6)) react = 1.15; }
      if (react > 0 && (react -= dt) <= 0) { react = -1; re++; const p = await this.think(); if (tk !== this.token) return; adopt(p); ver = W.version; left = Math.max(left, 2.1); last = this.t; this.ui.say('foe', pick(LINES.ren.replan), 2); } }
    if (this.comp <= 0) return this.breakdown();
    // backswing: the strike window
    this.me.react(null); this.phase = 'swing'; this.view = 0; this.phT = 'STRIKE NOW!'; this.arc.mat.uniforms.uA.value = 0.55; const putt = plan.shot.club === 'putter', bs = putt ? 1.25 : 1.45, s0 = this.t; this.rig = this.rigSwing(); this.lineGoal = 0.35; audio.play('whoosh'); while (this.t - s0 < bs) { await this.frame(); const k = (this.t - s0) / bs; this.phV = 1 - k; this.me.pose.swing = -easeOut(clamp(k * 1.25)) * (putt ? clamp(plan.shot.power + 0.25, 0.3, 1) : clamp(plan.shot.power + 0.15)); }
    this.lineGoal = 0; this.arc.mat.uniforms.uA.value = 0.95; if (this.comp <= 0) return this.breakdown();
    const shot = humanise(W, b, plan, this.comp, this.rattle, D.skill); const spirit = this.comp > 88 && plan.shot.club === 'driver' && this.rattle === 0 && shot.quality > 0.8; if (spirit) { this.ui.cut({ who: 'ren', mood: 'power', text: 'AZURE DRIVE!', sub: 'Unrattled and dangerous', bg: '#1794d8', right: true, d: 1.3 }); audio.play('spirit'); await this.wait(1.1); }
    await this.strike(shot, { perfect: shot.quality > 0.85, good: shot.quality > 0.5, spirit, err: 0, ai: true }); if (tk !== this.token) return; this.phT = 'Ball in play: last chance'; await this.fly(); if (tk !== this.token) return; await this.after(plan);
  }
  async breakdown() { this.phase = 'over'; this.stat.broke = 1; this.moods('broken', 'happy'); this.me.pose.swing = 0; this.me.react('sad'); this.rig = this.rigFace(); this.arc.set([]); this.ui.crack(); audio.play('break'); this.trauma = 0.9; await this.wait(0.35); this.ui.cut({ who: 'ren', mood: 'broken', text: 'COMPOSURE BREAK!', sub: pick(LINES.ren.broke), bg: '#7a4dff', d: 2 }); audio.play('win'); await this.wait(2.3); this.over = 2; }

  // ================= SHARED SHOT =================
  async strike(shot, o) {
    const sc = o.ai ? '#ff4f8b' : CAST[this.hero].col, call = o.ai ? null : LINES[this.hero].calls;
    const g = this.me, putt = shot.club === 'putter', top = g.pose.swing, b = this.ball; this.shotFrom = { x: b.x, y: b.y, z: b.z }; if (!putt) audio.play('whoosh'); let t = 0; const down = putt ? 0.3 : 0.15; let l = this.t; while (t < down) { await this.frame(); t += this.t - l; l = this.t; const k = clamp(t / down); g.pose.swing = top * (1 - k * k); }
    g.pose.swing = 0; g.update(0); launch(b, this.W, shot); this.strokes++; this.arc.set([]); this.HS.noDecal(0); this.HS.noDecal(1); this.tr = []; this.phase = 'fly'; this.acc = 0; this.shot = shot; this.fin = putt ? clamp(shot.power + 0.25, 0.3, 1) : clamp(shot.power + 0.12, 0.35, 1); this.finT = 0; this.trail.mat.uniforms.uCol2.value.set(o.spirit ? sc : o.perfect ? '#ffd83d' : '#5ff4ff'); this.trail.mat.uniforms.uW.value = o.spirit ? 13 : 7;
    const y = b.y + 0.05; if (putt) { audio.play('putt'); this.P.dust(b.x, y, b.z, 0.4); } else { const k = shot.power * (o.spirit ? 1.4 : 1); audio.play('hit', 0.6 + 0.4 * k); if (o.spirit) audio.play('spirit'); this.P.impact(b.x, y, b.z, o.spirit ? sc : '#ffd83d', 0.6 + k * 0.6); this.P.dust(b.x, y, b.z, 1.2); this.hitStop(o.spirit ? 0.16 : o.perfect ? 0.11 : 0.06); this.trauma = Math.min(1, 0.25 + k * 0.4); this.ui.flash(); this.ui.kana(KANA.hit, 60 + Math.random() * 14, 26, '#ffd83d'); this.lineK = 1; this.lineGoal = shot.power > 0.8 ? 0.5 : 0.15; }
    if (o.ai) { if (o.spirit || (o.good && !putt)) this.ui.call(o.perfect ? 'CLEAN HIT!' : 'SOLID!', { c: '#9fe8ff', d: 0.95 }); else if (!putt) this.ui.call('SHAKY!', { c: '#ff8fb0', d: 0.95 }); }
    else if (o.perfect) { this.ui.call(putt ? call.pure : o.spirit ? CAST[this.hero].drive + '!' : call.perfect, { c: '#ffd83d', d: 1.05 }); audio.play('perfect'); } else if (o.good) this.ui.call(putt ? call.roll : call.good, { d: 1 }); else this.ui.call(o.err > 0 ? 'HOOK!' : 'SLICE!', { c: '#ff8fb0', d: 1 });
    if (!o.ai && !putt) this.talk(o.perfect ? 'perfect' : o.good ? 'good' : 'bad', 1.6);
    this.rig = putt ? this.rigPutt() : this.rigFlight();
  }
  hitStop(s) { this.stop = Math.max(this.stop, s); }
  async fly() { await this.until(() => this.ball.mode === 'done'); this.lineGoal = 0; this.scale = 1; }
  ballEvent(t, d) {
    const b = this.ball, y = b.y; if (t === 'bounce') { if (d.surf === 'sand') { audio.play('sand'); this.P.sand(b.x, y, b.z, 1.2); this.ui.kana(KANA.sand, 58, 36, '#ffd978'); this.trauma = Math.min(1, this.trauma + 0.35); } else if (d.imp > 1.2) { audio.play('bounce', clamp(d.imp / 14, 0.2, 1)); this.P.dust(b.x, y, b.z, clamp(d.imp / 14, 0.3, 1.4)); } if (d.first) this.lineGoal = 0; }
    else if (t === 'splash') { audio.play('splash'); audio.play('gasp'); this.P.splash(b.x, this.W.T.level, b.z); this.HS.ripple(b.x, b.z); this.ui.kana(KANA.splash, 58, 34, '#8fe3ff'); this.trauma = 0.5; }
    else if (t === 'tree') { audio.play('tree'); const n = this.form === 'neon'; this.P.petals(b.x, y, b.z, 30, this.form === 'storm' ? ['#5fae72', '#8fd08f'] : n ? ['#ff8bea', '#5ff4ff'] : undefined); this.ui.kana(KANA.tree, 60, 34, '#ff9cc6'); this.trauma = Math.min(1, this.trauma + 0.3); }
    else if (t === 'pin') { audio.play('pin'); this.P.impact(b.x, y, b.z, '#ffd83d', 0.7); this.ui.call('PIN SEEKER!', { c: '#ffd83d', d: 1 }); this.hitStop(0.08); } else if (t === 'lip') { audio.play('lip'); audio.play('gasp'); this.ui.call('LIP OUT!', { c: '#ff8fb0', d: 1 }); }
    else if (t === 'cup') { audio.play('cup'); this.P.confetti(b.x, y + 0.3, b.z); this.trauma = 0.45; }
  }
  async after(plan) {
    const W = this.W, b = this.ball, h = W.hole, course = this.mode === 'course', f = this.shotFrom, club = this.shot.club, j = judge(W, f, b, club, plan); this.phase = 'after'; const dist = hyp(b.x - f.x, b.z - f.z), d1 = pinDist(W, b); if (club === 'driver') this.stat.best = Math.max(this.stat.best, dist);
    if (course) { this.hurt(-j.d); this.phT = ''; }
    if (j.tag === 'cup') { const n = this.strokes, nm = name(n, h.par), d = n - h.par; this.rig = this.rigCup(); await this.wait(0.55); this.over = course ? (d > 0 ? 1 : d < 0 ? -1 : 0) : 3; const good = d <= 0; this.me.react(good ? 'cheer' : 'sad'); this.moods(good ? 'happy' : 'sad', course ? (d < 0 ? 'angry' : d > 0 ? 'happy' : 'calm') : d < 0 ? 'shock' : 'smug'); if (d < 0) { this.ui.cut({ who: course ? 'ren' : this.hero, mood: 'happy', text: nm + '!', sub: course ? pick(LINES.ren.cup) : pick(LINES[this.hero].cup), bg: d < -1 ? '#ffb020' : '#19b573', right: course, d: 2 }); audio.play('win'); audio.play('cheer'); this.lineGoal = 0.6; } else { this.ui.call(nm + (d === 0 ? '!' : ''), { c: d === 0 ? '#9bffb8' : '#ff8fb0', d: 1.7, sub: d === 0 && course ? 'Hole halved' : '' }); audio.play(d === 0 ? 'cheer' : 'lose', 0.8); } await this.wait(2.1); this.lineGoal = 0; return; }
    const pen = j.tag === 'water' || j.tag === 'ob', good = j.d > 0; const T = { water: ['SPLASH!', '#8fe3ff', '+1 penalty'], ob: ['OUT OF BOUNDS', '#ff8fb0', '+1 penalty'], sand: ['BUNKERED!', '#ffd978'], jungle: ['SWALLOWED!', '#ff9cc6'], tree: ['TIMBER!', '#ff9cc6'], pin: ['PINPOINT!', '#ffd83d', d1.toFixed(1) + ' m to the pin'], green: ['ON THE GREEN!', '#9bffb8'], fairway: [`${yards(dist)} YARDS!`, '#fff', 'Fairway'], rough: ['IN THE ROUGH', '#c9f29a'], short: ['SHORT...', '#fff'], missputt: ['MISSED!', '#ff8fb0', d1.toFixed(1) + ' m left'], lipout: ['SO CLOSE!', '#ff8fb0'] }[j.tag];
    this.ui.call(T[0], { c: T[1], sub: T[2], d: 1.5 }); this.moods(good ? 'happy' : pen ? 'shock' : 'sad', good ? (course ? 'angry' : 'calm') : 'happy'); this.me.react(good ? 'cheer' : 'sad'); if (good) audio.play('cheer', 0.55); else if (!pen) audio.play('gasp'); if (course) { if (good) this.ui.say('foe', pick(LINES.ren.good)); else { this.ui.say('foe', pick(LINES.ren.bad)); this.ui.say('me', pick(LINES.spirit.bad)); } } else { this.ui.say('foe', pick(good ? LINES.spirit.good : LINES.spirit.bad)); this.talk(good ? 'land' : 'miss'); this.gain({ pin: 22, green: 14, fairway: 10 }[j.tag] || 4); }
    await this.wait(1.7);
    if (pen) { this.strokes++; this.stat.penal++; this.ball = makeBall(f.x, W.T.height(f.x, f.z), f.z); } else { this.ball = makeBall(b.x, W.T.height(b.x, b.z), b.z); }
    if (course && this.comp <= 0) return this.breakdown(); if (!course && this.strokes >= h.par + 4) { this.over = 4; this.ui.call('PICK UP', { c: '#ff8fb0', d: 1.5, sub: 'The Course keeps this one' }); audio.play('lose'); await this.wait(1.6); }
  }

  // ================= RESULTS =================
  async holeResult(i) {
    const h = HOLES[i], c = this.mode === 'course', s = this.strokes + (this.over === 1 && this.ball.result !== 'cup' ? 1 : 0), d = s - h.par, broke = this.over === 2; const rec = (this.rec[i] = { strokes: s, broke, over: this.over === 1 && this.ball.result !== 'cup', win: c ? (broke || this.over === 1 ? 1 : d < 0 ? -1 : 0) : 0 }); let head, who, mood, quote;
    if (c) { head = rec.win > 0 ? 'Course wins!' : rec.win < 0 ? 'Ren wins' : 'Halved'; who = rec.win < 0 ? 'ren' : 'spirit'; mood = rec.win < 0 ? 'happy' : rec.win > 0 ? 'power' : 'calm'; quote = rec.win > 0 ? (broke ? 'Ren sat down in the grass and refused to get up.' : `"${pick(LINES.spirit.win)}"`) : rec.win < 0 ? 'Ren tips the visor. "Nice try, grass."' : 'Par. Nobody bends today.'; }
    else { head = name(s, h.par).replace(/^DOUBLE$/, 'DOUBLE BOGEY'); who = this.hero; mood = d < 0 ? 'happy' : d === 0 ? 'calm' : 'sad'; const Q = LINES[this.hero].hole; quote = d < 0 ? Q.under(pick(LINES.spirit.lose)) : d === 0 ? Q.par() : Q.over(pick(LINES.spirit.win)); if (this.over === 4) rec.strokes = h.par + 4; }
    this.paused = true; this.canResume = false; const last = i === HOLES.length - 1; return new Promise((ok) => { const go = (v) => { this.paused = false; this.ui.closeScreen(); audio.play('tap'); ok(v); }; this.ui.result({ who, mood, form: this.form, head, quote, card: this.ui.card(HOLES, this.rec, this.mode, i), btns: [['again', 'Replay hole'], ['next', last ? 'Final results' : 'Next hole', 1]] }); this.ui.bind({ next: () => go('next'), again: () => { this.rec.length = i; go('again'); } }); });
  }
  finalResult() {
    const c = this.mode === 'course', R = this.rec, S = this.stat; this.playing = false; this.state = 'final'; let head, who, mood, quote, rank; const stats = [];
    if (c) { const w = R.filter((r) => r.win > 0).length, l = R.filter((r) => r.win < 0).length; rank = w === 3 ? 'S' : w === 2 ? 'A' : w > l ? 'B' : w === l ? 'C' : 'D'; head = w > l ? 'The Course prevails!' : w === l ? 'All square' : 'Ren conquers you'; who = w >= l ? 'spirit' : 'ren'; mood = w > l ? 'power' : w === l ? 'calm' : 'happy'; quote = w > l ? 'Every blade of grass is laughing.' : w === l ? 'The turf nods. Ren nods back.' : 'A pin flag, a grin, and a long walk home for the grass.'; if (this.best.course == null || w > this.best.course) { this.best.course = w; stats.push('New best!'); } stats.push(`Powers cast: ${S.casts}`, `Perfect timings: ${S.timed}`, `Breakdowns: ${R.filter((r) => r.broke).length}`); }
    else { const d = R.reduce((a, r, i) => a + r.strokes - HOLES[i].par, 0); rank = d <= -3 ? 'S' : d <= -1 ? 'A' : d <= 1 ? 'B' : d <= 4 ? 'C' : 'D'; head = `Round: ${fmt(d)}`; who = this.hero; mood = d < 0 ? 'happy' : d <= 1 ? 'calm' : 'sad'; const Q = LINES[this.hero].round; quote = d < 0 ? Q.under : d <= 1 ? Q.even : Q.over; if (this.best.golfer == null || d < this.best.golfer) { this.best.golfer = d; stats.push('New best!'); } stats.push(`Longest drive: ${yards(S.best)}y`, `Perfect strikes: ${S.perfect}`, `Counters: ${S.counters}`, `Penalties: ${S.penal}`); }
    store.set('fs-best', this.best); audio.play(rank < 'C' || rank === 'S' ? 'win' : 'lose'); if (rank < 'C' || rank === 'S') audio.play('cheer'); this.me.react(who === 'spirit' ? 'sad' : 'cheer'); this.rig = this.rigFace(); this.ui.result({ who, mood, form: this.form, head, quote, stats: [`Rank ${rank}`, `${DIFF[this.diff].name}`, ...stats], card: this.ui.card(HOLES, R, this.mode, -1), btns: [['title', 'Title'], ['swap', c ? 'Play as Golfer' : 'Play as Course'], ['again', 'Play again', 1]] });
    this.ui.bind({ title: () => this.toTitle(), again: () => this.begin(this.mode), swap: () => this.begin(c ? 'golfer' : 'course') });
  }

  // ================= CAMERA RIGS ================= each returns {p,l,f,k}
  get tall() { return this.W2 < this.H2 * 0.8; }
  safe(p, up = 0.9) { const T = this.W.T; p.y = Math.max(p.y, Math.max(T.height(p.x, p.z), T.level) + up); return p; }
  clearOf(o, dir, dist, up) { for (let d = dist; d > 2.4; d -= 0.7) { const x = o.x - dir.x * d, z = o.z - dir.z * d, n = this.W.treesNear(x, z); let ok = true; if (n) for (const t of n) if (hyp(x - t.x, z - t.z) < t.R * 0.95 && o.y + up > t.y + t.cy - t.ch - 0.6) ok = false; if (ok) return d; } return 2.4; }
  scout(b, a, L) { const D = hyp(L.x - b.x, L.z - b.z), back = clamp(D * 0.42, 9, this.tall ? 62 : 50), up = clamp(D * 0.24, 5, 36), y = Math.max(this.W.T.height(L.x, L.z), this.W.T.level); return { p: this.safe(V(L.x - a.x * back, y + up, L.z - a.z * back), 4), l: V(L.x + a.x * 6, y - (this.tall ? 4 : 1), L.z + a.z * 6), f: this.tall ? 62 : 50, k: 3.6 }; }
  rigAddress(snap) { return () => { const b = this.ball, a = { x: Math.sin(this.aim), z: -Math.cos(this.aim) }, putt = this.club === 'putter', k = snap ? 99 : 9; snap = false; if (this.view && this.landP && !putt) return { ...this.scout(b, a, this.landP), k: k === 99 ? 99 : 3.6 }; const T = this.tall; const d = putt ? (T ? 4.6 : 3.5) : T ? 6.4 : 5.2, up = putt ? (T ? 2.3 : 1.75) : T ? 2.7 : 2.15, dist = this.clearOf(b, a, d, up), rx = -a.z, rz = a.x, s = putt ? 0.35 : T ? 0.1 : 0.75, pd = pinDist(this.W, b), lk = putt ? Math.min(pd * 0.55, 6) : 22; return { p: this.safe(V(b.x - a.x * dist + rx * s, b.y + up, b.z - a.z * dist + rz * s)), l: V(b.x + a.x * lk + rx * s * 0.3, putt ? b.y + (T ? -0.3 : 0.05) : Math.max(b.y - 0.9, lerp(b.y, this.W.T.height(b.x + a.x * lk, b.z + a.z * lk), 0.35)) + (T ? 0.1 : 0.9), b.z + a.z * lk + rz * s * 0.3), f: T ? 62 : 50, k }; }; }
  rigRen(snap) { let t = 0; return (dt) => { t += dt; const k = snap ? 99 : 4; snap = false; const b = this.ball, a = { x: Math.sin(this.aim), z: -Math.cos(this.aim) }, putt = this.club === 'putter' && this.phase !== 'read'; if (this.view && this.plan) return this.scout(b, a, this.landP); if (this.phase === 'read') { const q = Math.atan2(this.W.T.pin.x - b.x, -(this.W.T.pin.z - b.z)); a.x = Math.sin(q); a.z = -Math.cos(q); } const rx = -a.z, rz = a.x, T = this.tall, d = this.clearOf(b, a, putt ? (T ? 5.2 : 4.4) : T ? 7 : 6, 2.5), s = 1.1 + Math.sin(t * 0.3) * 0.4; return { p: this.safe(V(b.x - a.x * d + rx * s, b.y + (putt ? 2.7 : 2.6), b.z - a.z * d + rz * s)), l: V(b.x + a.x * (putt ? 3.4 : 12), b.y + (putt ? 0.1 : 0.8), b.z + a.z * (putt ? 3.4 : 12)), f: T ? 62 : 50, k }; }; }
  rigSwing() { let first = true, t = 0; return (dt) => { t += dt; const k = first ? 99 : 5; first = false; const b = this.ball, a = { x: Math.sin(this.aim), z: -Math.cos(this.aim) }, rx = -a.z, rz = a.x, z = 3.3 - t * 0.45, T = this.tall; if (this.view) return this.scout(b, a, this.landP); return { p: this.safe(V(b.x + rx * z * 0.72 + a.x * z * 0.8, b.y + 0.75, b.z + rz * z * 0.72 + a.z * z * 0.8), 0.4), l: V(b.x - rx * 0.55, b.y + (T ? 1.75 : 1.3), b.z - rz * 0.55), f: T ? 60 : 46, k }; }; }
  rigFlight() { const b0 = { ...this.shotFrom }, dir = { x: Math.sin(this.shot.aim), z: -Math.cos(this.shot.aim) }; let t = 0, cut = this.mode === 'course'; return (dt) => { t += dt; const b = this.ball, h = hyp(b.vx, b.vz); if (h > 4) { dir.x = damp(dir.x, b.vx / h, 1.6, dt); dir.z = damp(dir.z, b.vz / h, 1.6, dt); } if (t < 0.42 && !cut) return { p: this.safe(V(b0.x - dir.x * 5.4 - dir.z * 0.7, b0.y + 1.7, b0.z - dir.z * 5.4 + dir.x * 0.7)), l: V(b.x, b.y, b.z), f: 58, k: 12 }; const roll = b.mode !== 'air', back = roll ? 6 : 11, up = roll ? 2.8 : clamp(4 - b.vy * 0.12, 1.5, 7); const o = { p: this.safe(V(b.x - dir.x * back, b.y + up, b.z - dir.z * back), 1.4), l: V(b.x + dir.x * (roll ? 1 : 7), b.y - (roll ? 0 : 0.8), b.z + dir.z * (roll ? 1 : 7)), f: this.tall ? 64 : 56, k: cut ? 99 : 5.5 }; cut = false; return o; }; }
  rigPutt() { const a = { x: Math.sin(this.aim), z: -Math.cos(this.aim) }; let first = this.mode === 'course'; return () => { const b = this.ball, p = this.W.T.pin, d = pinDist(this.W, b), near = smooth(3.5, 0.6, d), k = first ? 99 : 3.2; first = false; const o = { p: this.safe(V(b.x - a.x * lerp(3.4, 2.1, near) - a.z * 1.25, b.y + lerp(1.9, 1.15, near), b.z - a.z * lerp(3.4, 2.1, near) + a.x * 1.25), 0.6), l: V(lerp(b.x, p.x, 0.45), b.y, lerp(b.z, p.z, 0.45)), f: this.tall ? 60 : 50, k }; if (d < 1 && hyp(b.vx, b.vz) < 2.2 && this.phase === 'fly') this.scale = 0.5; else if (!this.counterCb) this.scale = 1; return o; }; }
  rigCup() { let t = 0; return (dt) => { t += dt; const p = this.W.T.pin, y = this.W.T.height(p.x, p.z), a = 0.6 + t * 0.35, r = 3.4 + t * 0.8; return { p: this.safe(V(p.x + Math.sin(a) * r, y + 1.4 + t * 0.3, p.z + Math.cos(a) * r), 0.7), l: V(p.x, y + 0.7, p.z), f: 54, k: 3 }; }; }
  rigFace() { let t = 0, f = true; return (dt) => { t += dt; const g = this.me.root.position, a = Math.PI - (this.aim || 0) - 1.9 + t * 0.12, r = this.tall ? 3.6 : 2.9, k = f ? 99 : 3; f = false; return { p: this.safe(V(g.x + Math.sin(a) * r, g.y + 1.3, g.z + Math.cos(a) * r), 0.5), l: V(g.x, g.y + 1.05, g.z), f: 48, k }; }; }

  // ================= FRAME =================
  update(raw) {
    audio.tick(); if (this.paused || !this.W) { this.idleDt = raw; return; }
    let dt = raw; if (this.stop > 0) { this.stop -= raw; dt = raw * 0.04; } else dt = raw * this.scale; this.t += dt; const W = this.W, b = this.ball;
    if (this.phase === 'aim') { const n = (this.nud || 0) + (this.keys.arrowright ? 1 : 0) - (this.keys.arrowleft ? 1 : 0); if (n && !this.g.phase && this.mode === 'golfer') { this.aim += n * dt * (this.club === 'putter' ? 0.1 : 0.24) * (this.keys.shift ? 0.3 : 1); this.dirty = true; } }
    if (this.mode === 'course' && this.playing) { const n = (this.keys.d || this.keys.arrowright ? 1 : 0) - (this.keys.a || this.keys.arrowleft ? 1 : 0); if (n && this.flowDir) { const a = Math.atan2(this.flowDir.x, -this.flowDir.z) + n * dt * 2.6; this.flowDir = { x: Math.sin(a), z: -Math.cos(a) }; this.flowSet = true; } }
    this.gaugeTick(dt); this.tickWaits(dt);
    if (this.phase === 'fly' && b.mode !== 'done') { this.acc += dt; let n = 0; while (this.acc >= DT && b.mode !== 'done' && n++ < 24) { this.acc -= DT; step(b, W, (t, d) => this.ballEvent(t, d)); if (n % 2 === 0 || b.mode === 'done') this.tr.push(b.x, b.y + 0.05, b.z); } if (this.tr.length > 270) this.tr.splice(0, this.tr.length - 270); this.trail.set(this.tr); this.finT += dt; }
    if (this.phase === 'fly') { const k = clamp(this.finT / (this.shot.club === 'putter' ? 0.5 : 0.42)); this.me.pose.swing = this.fin * easeOut(k); if (this.finT > 1.7 && this.me.pose.react == null && this.shot.club !== 'putter') this.me.pose.swing = this.fin; }
    if (this.playing && this.phase && this.phase !== 'intro') { const w0 = W.wind.x; W.update(dt); void w0; const gating = this.mode === 'golfer' ? this.phase === 'aim' || this.phase === 'fly' : ['read', 'ready', 'swing', 'fly', 'after'].includes(this.phase); if (gating) this.sp.update(this.mode === 'golfer' && this.phase === 'aim' && this.g.phase ? 0 : dt); if (this.mode === 'course' && W.rainT > 0 && this.phase !== 'over') this.comp = clamp(this.comp - 0.35 * dt, 0, 100); if (b.mode !== 'roll' && b.mode !== 'air' && b.result !== 'water') b.y = b.result === 'cup' ? W.T.height(b.x, b.z) - 0.12 : W.T.height(b.x, b.z); } else W.update(dt * 0.0001);
    if (this.mode === 'golfer' && this.phase === 'aim') { if (W.version !== this.wv) { this.wv = W.version; if (this.diff === 0 || W.bunkers.length + W.patches.length) this.dirty = true; } const hz = W.bunkers.some((q) => q.grow < 1) || W.tilt.x !== this._tx; this._tx = W.tilt.x; if ((this.dirty || hz) && !this.g.phase) { this.dirty = false; this.preview(); this.placeGolfer(this.me, this.aim); } }
    // decals for course mode
    if (this.mode === 'course' && this.playing) { const on = ['ready', 'swing'].includes(this.phase); if (on && this.landP) this.HS.decal(0, this.landP.x, this.landP.z, this.club === 'putter' ? 0.55 : 4, '#ffffff', 0.95, 0); else this.HS.noDecal(0); const rt = this.ret && ['read', 'ready', 'swing', 'fly'].includes(this.phase); if (rt) { const R = this.club === 'putter' ? 1.3 : 6; this.HS.decal(1, this.ret.x, this.ret.z, R, '#ff4fd8', 1, 1); if (this.flowDir) { const p = [], L = R * 2.2; for (let i = 0; i <= 14; i++) { const q = i / 14, x = this.ret.x + this.flowDir.x * L * (0.35 + q), z = this.ret.z + this.flowDir.z * L * (0.35 + q); p.push(x, W.T.height(x, z) + 0.25 + Math.sin(q * 3.14) * L * 0.08, z); } this.flow.set(p); } } else { this.HS.noDecal(1); this.flow.set([]); } }
    this.HS.tu.uGrid.value = damp(this.HS.tu.uGrid.value, this.playing && ((this.club === 'putter' && this.phase !== 'after') || (this.mode === 'course' && this.warpOk())) ? 1 : 0, 5, dt);
    for (const k in this.golfers) if (this.golfers[k].root.visible || this.golfers[k] === this.me) this.golfers[k].update(dt);
    if (this.bolt > 0) { this.bolt -= dt * 1.6; U.uFlash.value = this.bolt > 0.75 || (this.bolt > 0.35 && this.bolt < 0.5) ? 0.8 * this.bolt : 0; } else { U.uFlash.value = 0; if (W.rainT > 0 && Math.random() < dt * 0.16) { this.bolt = 0.8; audio.play('thunder'); } }
    audio.weather(hyp(W.wind.x, W.wind.z), W.rain); this.P.update(dt, this.cam, W.wind); if (this.phase === 'fly' && b.mode === 'air' && Math.random() < dt * 40) this.P.add({ x: b.x, y: b.y, z: b.z, g: -1, size: 0.06, grow: 0.1, life: 0.5, shape: 'star', color: this.trail.mat.uniforms.uCol2.value.getHex(), spin: 5 });
    this.camera(raw); if (this.playing && this.phase) this.refreshHud();
  }
  camera(dt) {
    if (!this.rig) return; const o = this.rig(dt); const k = 1 - Math.exp(-o.k * dt); if (o.k >= 99) { this.cp.copy(o.p); this.cl.copy(o.l); this.fov = o.f; } else { this.cp.lerp(o.p, k); this.cl.lerp(o.l, Math.min(1, k * 1.25)); this.fov = lerp(this.fov, o.f, k); }
    if (this.playing) this.safe(this.cp, 0.35); this.trauma = Math.max(0, this.trauma - dt * 1.5); this.shT += dt * 30; const s = this.trauma ** 2, c = this.cam; c.position.copy(this.cp); c.fov = this.fov; c.up.set(0, 1, 0); c.lookAt(this.cl); this._look = (this._look || V()).copy(this.cl).sub(this.cp).normalize(); c.rotateZ(0.05 * s * Math.sin(this.shT * 1.1)); c.rotateX(0.018 * s * Math.sin(this.shT * 2.3)); c.rotateY(0.018 * s * Math.sin(this.shT * 1.7)); const sh = this.playing ? (this.tall ? 0.105 : this.H2 < 540 ? 0.05 : 0.045) * this.H2 : 0; if (sh) c.setViewOffset(this.W2, this.H2, 0, sh, this.W2, this.H2); else c.clearViewOffset(); c.updateProjectionMatrix(); c.updateMatrixWorld();
  }
  render() {
    if (!this.HS) return; const b = this.ball, c = this.cam; U.uPx.value = (2 * Math.tan((c.fov * Math.PI) / 360)) / this.H2; const d = hyp(c.position.x - b.x, c.position.y - b.y, c.position.z - b.z), r = Math.max(0.055, d * U.uPx.value * (this.phase === 'fly' ? 5.2 : 3.6)); this.ballMesh.scale.setScalar(r); this.ballMesh.position.set(b.x, b.y + r * 0.95, b.z); this.ballMesh.visible = !(b.mode === 'done' && (b.result === 'cup' || b.result === 'water')); const gy = this.W.T.height(b.x, b.z), alt = b.y - gy; this.ballSh.visible = this.ballMesh.visible && gy > this.W.T.level - 0.1; this.ballSh.position.set(b.x, gy + 0.03, b.z); this.ballSh.scale.setScalar(r * (1.15 + Math.min(alt, 30) * 0.03));
    const pd = hyp(c.position.x - this.W.T.pin.x, c.position.z - this.W.T.pin.z); this.HS.beacon.material.uniforms.uA.value = this.playing ? smooth(10, 40, pd) : 0; const s = clamp(pd * 0.02, 0.66, 3.2); if (this.me && this.playing) { const g = this.me.root.position; this.me.root.visible = hyp(g.x - c.position.x, g.z - c.position.z) > 1.75; } this.HS.pole.scale.set(s, s, s); this.HS.pole.visible = !(this.ball.result === 'cup' && this.phase === 'after') ;
    this.HS.update(this.paused ? (this.pt = (this.pt || this.t) + 0.016) : (this.pt = this.t), c); this.r.render(this.scene, c); this.speedLines();
  }
  speedLines() {
    const g = this.lctx, w = this.lines.width, h = this.lines.height; this.lineK = lerp(this.lineK, this.paused ? 0 : this.lineGoal, 0.12); if (this.lineK < 0.02) { if (this._ld) g.clearRect(0, 0, w, h); this._ld = 0; return; } this._ld = 1; g.clearRect(0, 0, w, h); const cx = w / 2, cy = h * 0.45, R = hyp(w, h) * 0.6, n = Math.round(54 * Math.min(1, this.lineK * 1.3)); g.fillStyle = '#fff'; g.globalAlpha = Math.min(0.85, this.lineK * 1.1); g.beginPath(); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, r0 = R * (0.62 + Math.random() * 0.3), q = 0.004 + Math.random() * 0.012; g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a - q) * R * 1.4, cy + Math.sin(a - q) * R * 1.4); g.lineTo(cx + Math.cos(a + q) * R * 1.4, cy + Math.sin(a + q) * R * 1.4); } g.fill(); g.globalAlpha = 1;
  }
}
const lift = (p) => { const o = new Array(p.length); for (let i = 0; i < p.length; i += 3) { o[i] = p[i]; o[i + 1] = p[i + 1] + 0.12; o[i + 2] = p[i + 2]; } return o; };
void wrapAngle;
