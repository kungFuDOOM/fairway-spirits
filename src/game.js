// Game director: renderer, cameras, turn flow for both modes.
import * as THREE from 'three';
import { Group, Mesh, Color, Vector4, BufferGeometry, BufferAttribute, ShaderMaterial, DoubleSide } from 'three';
import { HOLES } from './holes.js';
import { makeRound, loadBests, tuning, pickPower, golferRank, courseRank, evenish } from './course.js';
import { canShuffle, shuffledPreview, shuffledRound } from './shuffle.js';
import { readSave, writeSave, clearSave, resumeAt, roundFromSave } from './save.js';
import { World, POWERS, POWER_IDS } from './world.js';
import { DT, CLUBS, CLUB_IDS, SURF, makeBall, launch, step, simulate } from './physics.js';
import { planShot, humanise, Spirit, castPower, harmDir, puttRange } from './ai.js';
import { clearWorld, landing, rangeOf, powerFor, solveSpot, touch, gaugeSpeed, strikePass, canStrike } from './aim.js';
import { teeBall, judge, pinDist, CAST_RATTLE, TIMING_BONUS, SWING_RATTLE, castRattle } from './turn.js';
import { holeCall, holeVoice } from './holeout.js';
import { HoleScene, Ribbon } from './scene.js';
import { Golfer } from './character.js';
import { Particles } from './particles.js';
import { U, GLSL, THEMES, inked, toon } from './gfx.js';
import { UI, fmt, name } from './ui.js';
import { audio } from './audio.js';
import { luck, mountDaily, leaveDaily, wrapUp, mountShare, shareGame, NO_BEST } from './daily.js';
import { LINES, CAST, HEROES, pick } from './lines.js';
import { SIGNATURES, SpiritMeter, swingCharge, landingCharge, holeCharge, sigAura, sigTrail, sigImpact } from './signatures.js';
import { zoneMul } from './style.js';
import { DEEP_POWERS, DEEP_COLOR, DEEP_KANA, castBlock, foeDeck, leanOf, misread, wellBeside, SpiritFx } from './course-powers.js';
import { Aura } from './aura.js';
import { clamp, lerp, damp, hyp, yards, feet, dist as say, smooth, easeInOut, easeOut, wrapAngle } from './util.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } } };
const CPOWER = { gale: '#22b8ee', bunker: '#f0a02a', warp: '#19b573', growth: '#f0468a', tempest: '#6a4be8', ...DEEP_COLOR };
const KANA = { gale: 'ビュオオ', bunker: 'ズズズ', warp: 'グニャ', growth: 'ニョキ', tempest: 'ザアア', ...DEEP_KANA, quake: 'ドゴォン', hit: 'カキーン', splash: 'ドボン', sand: 'ボスッ', tree: 'ガサッ' };
const DIFF = [
  { name: 'Gentle', skill: 0.72, regen: 4.4, ready: 6.2, replan: 0.3, cEnergy: 25, cRegen: 1.5, cPow: 0.7, cRate: 0.45, gauge: 0.82, wind: 0.7 },
  { name: 'Rival', skill: 1, regen: 3.5, ready: 5.2, replan: 0.6, cEnergy: 45, cRegen: 2.5, cPow: 0.95, cRate: 0.75, gauge: 1, wind: 1 },
  { name: 'Kami', skill: 1.28, regen: 3.0, ready: 4.2, replan: 0.9, cEnergy: 65, cRegen: 3.4, cPow: 1.15, cRate: 1, gauge: 1.18, wind: 1.15 },
];

const FX_KIT = { THREE: { Group, Mesh, Color, Vector4, BufferGeometry, BufferAttribute, ShaderMaterial, DoubleSide }, U, GLSL, Aura }; // named one by one, so the bundle still sheds the rest

export class Game {
  constructor(canvas, lines, uiRoot) {
    const r = (this.r = new THREE.WebGLRenderer({ canvas, antialias: true, stencil: true, powerPreference: 'high-performance' })); r.outputColorSpace = THREE.LinearSRGBColorSpace; r.setClearColor('#1d1233');
    this.lines = lines; this.lctx = lines.getContext('2d'); this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(50, 1, 0.12, 2400); this.pr = Math.min(window.devicePixelRatio || 1, 2); this.fps = 60;
    this.ui = new UI(uiRoot, this.handlers()); this.P = new Particles(this.scene);
    const bm = inked(new THREE.SphereGeometry(1, 16, 12), toon({ color: '#ffffff', rim: 0, shade: '#b4b8ea' }), 1.9, 0.5, '#1d1233'); this.ballMesh = bm; this.scene.add(bm);
    this.ballSh = new THREE.Mesh(new THREE.CircleGeometry(1, 18).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#150c2e', transparent: true, opacity: 0.52, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); this.ballSh.renderOrder = 2; this.scene.add(this.ballSh);
    this.trail = new Ribbon(90, { color: '#ffffff', color2: '#5ff4ff', w: 8, fade: 1, alpha: 1, order: 6, ink: '#1d1233' }); this.arc = new Ribbon(260, { color: '#ffffff', color2: '#1d1233', w: 4.2, dash: 26, alpha: 0.95, order: 5 }); this.flow = new Ribbon(24, { color: '#ffd83d', color2: '#1d1233', w: 6, dash: 4, order: 6 });
    this.scene.add(this.trail.mesh, this.arc.mesh, this.flow.mesh);
    this.golfers = {}; for (const n of [...HEROES, 'ren']) { const g = (this.golfers[n] = new Golfer(n)); g.root.visible = false; this.scene.add(g.root); }
    this.meter = new SpiritMeter(); this.meterAt = []; this.deep = new Set();
    this.waits = []; this.t = 0; this.scale = 1; this.stop = 0; this.trauma = 0; this.shT = 0; this.lineK = 0; this.lineInk = 0; this.hc = null; this.cupT = null; this.lineGoal = 0; this.acc = 0; this.speed = 1; this.keys = {};
    this.cp = V(0, 5, 10); this.cl = V(); this.fov = 50; this.camK = 4; this.rig = null; this.diff = store.get('fs-diff', 1); this.best = loadBests(store.get); this.shuffleOn = store.get('fs-shuffle', false) === true; const holes = store.get('fs-holes', 9); this.round = this.shuffleOn && canShuffle(holes) ? shuffledPreview(holes) : makeRound(holes, store.get('fs-back', false)); this.ri = 0; const who = store.get('fs-golfer', ''); this.hero = this.ui.hero = HEROES.includes(who) ? who : HEROES[0]; audio.wantVoices(this.hero, 'ren'); this.calmPref = store.get('fs-reduce-motion', null); this.syncCalm(); window.matchMedia?.('(prefers-reduced-motion:reduce)').addEventListener?.('change', () => this.syncCalm()); this.state = 'boot'; this.ball = makeBall(); this.spinV = { x: 0, y: 0 }; this.g = { phase: 0, p: 0, lock: null, zone: 0.05, target: 1, dist: '', max: '', ticks: [] };
    this.input(canvas); addEventListener('resize', () => this.resize()); if (window.visualViewport) visualViewport.addEventListener('resize', () => this.resize()); this.resize();
    document.addEventListener('visibilitychange', () => { if (document.hidden && this.playing) this.keepRound(); if (document.hidden && this.playing && !this.paused) this.pause(); if (audio.ctx) document.hidden ? audio.ctx.suspend() : audio.unlock(); });
    addEventListener('pagehide', () => this.keepRound());
  }
  // The meter lives in signatures.js; these are its two readings.
  get spirit() { return this.meter.value; } set spirit(v) { this.meter.value = v; }
  get spOn() { return this.meter.armed; } set spOn(v) { this.meter.armed = !!v; }
  start() { this.toTitle(); let last = performance.now(), rLast = last; const loop = (n) => { requestAnimationFrame(loop); if (this.manual) { last = rLast = n; return; } if (n - rLast < 12.5) return; const raw = (n - last) / 1000; last = rLast = n; this.adapt(raw); for (let i = 0; i < this.speed; i++) this.update(Math.min(raw, 0.05)); this.render(); }; requestAnimationFrame(loop); }
  resize() { const w = innerWidth, h = innerHeight; if (this.W2 && (w !== this.W2 || h !== this.H2)) this.letGo(); this.W2 = w; this.H2 = h; this.r.setPixelRatio(this.pr); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.lines.width = w; this.lines.height = h; }
  adapt(dt) { if (dt > 1.5 || document.hidden) return; this.fps = lerp(this.fps, 1 / Math.max(dt, 0.001), 0.03); this.adT = (this.adT || 0) + dt; if (this.adT > 3) { this.adT = 0; const hi = Math.min(window.devicePixelRatio || 1, 2), lo = Math.min(1, hi) * 0.7; if (this.fps < 42 && this.pr > lo) { this.pr = Math.max(lo, this.pr * 0.82); this.resize(); } else if (this.fps > 55 && this.pr < hi) { this.pr = Math.min(hi, this.pr / 0.88); this.resize(); } } }

  // ---- async helpers driven by game time; dropping waiters cancels a flow ----
  wait(s) { return new Promise((ok) => this.waits.push({ t: s, ok })); }
  until(f) { return new Promise((ok) => this.waits.push({ f, ok })); }
  frame() { return this.wait(0); }
  tickWaits(dt) { const W = this.waits; this.waits = []; for (const w of W) { if (w.f) { if (w.f()) w.ok(); else this.waits.push(w); } else if ((w.t -= dt) <= 0) w.ok(); else this.waits.push(w); } }
  cancel() { this.hc = null; this.lineInk = 0; this.waits = []; this.scale = 1; this.stop = 0; this.lineGoal = 0; this.g.phase = 0; this.phase = ''; this.ui.counter(false); this.ui.fx.replaceChildren(); this.counterCb = null; this.token = {}; }

  // ---- input ----
  handlers() {
    const need = () => this.playing && !this.paused;
    return {
      swing: () => need() && this.tapSwing(), counter: () => need() && this.tapCounter(), club: (c) => need() && this.setClub(c), power: (p) => need() && this.playerCast(p), nudge: (n) => { this.nud = n; if (n) audio.play('tick'); },
      mute: () => { audio.unlock(); audio.setMute(!audio.muted); this.ui.sound(audio.muted); }, pause: () => this.playing && this.pause(), view: () => need() && this.toggleView(), spirit: () => need() && this.toggleSpirit(),
      spin: (x, y) => { if (!need() || this.phase !== 'aim') return; this.spinV = { x, y }; this.ui.spin(x, y); this.dirty = true; }, dial: (a) => { if (!need() || this.mode !== 'course') return; const w = a + this.camYaw(); this.flowDir = { x: Math.sin(w), z: -Math.cos(w) }; this.flowSet = true; },
      mini: (u, v, tap) => { if (!need()) return; if (this.mode === 'course') { const T = this.W.T; this.setReticle(T.x0 + u * (T.nx - 1) * 1.5, T.z0 + v * (T.nz - 1) * 1.5); } else if (tap) this.toggleView(); },
    };
  }
  input(cv) {
    // One finger owns the canvas from touch-down to lift. `d` is that gesture; `dead` means it no longer steers anything.
    let d = null; const SLOP = 8, wake = (e) => { const h = e?.target?.closest?.('[data-h]')?.dataset?.h; if (!audio.ctx && h && HEROES.includes(h)) audio.wantVoices(h, 'ren'); audio.unlock(); }; for (const ev of ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'keydown', 'click']) addEventListener(ev, wake, { capture: true, passive: true }); // touch only counts as a user gesture on lift
    const aiming = () => this.playing && !this.paused && this.mode === 'golfer' && this.phase === 'aim' && !this.g.phase;
    const slide = (dx, dy) => { // without Scout: sideways aims; a deliberate push up or down changes the distance
      this.aim += dx * (this.club === 'putter' ? 0.0011 : 0.0019) * (d.touch ? 1.25 : 1); d.dy += dy; if (d.far) this.moreRange(-dy / (this.H2 * 0.7)); else if (Math.abs(d.dy) > 22) d.far = true; this.dirty = true;
    };
    const moveTo = (x, y) => { const dx = x - d.x, dy = y - d.y; d.x = x; d.y = y; if (d.dead || !aiming()) return; if (this.view) { this.drag = d; this.dragSpot(); } else slide(dx, dy); };
    this.letGo = () => { if (d) d.dead = true; this.drag = null; };
    cv.addEventListener('pointerdown', (e) => {
      if (e.button > 0) return;
      if (this.playing && !this.paused && this.phase === 'intro' && this.skip === false) { this.skip = true; return; }
      const swinging = this.playing && !this.paused && this.g.phase; if (swinging) this.tapSwing();
      if (d && d.id !== e.pointerId && cv.hasPointerCapture(d.id)) return; // a second finger never hijacks a drag; one whose lift got lost never blocks the next
      const x = e.clientX, y = e.clientY; d = { id: e.pointerId, touch: e.pointerType === 'touch', x, y, x0: x, y0: y, m: 0, dy: 0, t0: e.timeStamp, log: [{ t: e.timeStamp, x, y }], dead: !!swinging || (this.mode === 'golfer' && !aiming()), ox: 0, oy: 0 }; this.drag = null;
      try { cv.setPointerCapture(e.pointerId); } catch { /* already lifted */ }
      if (!aiming() || !this.view) return; this.holdCam(); const r = this.landP && this.toScreen(this.landP), l = r ? hyp(r.x - x, r.y - y) : 1e9;
      if (l < 64) { d.ox = r.x - x; d.oy = r.y - y; d.grab = l < 24; } // picked up the reticle: keep it off-centre under the finger, no jump
    });
    cv.addEventListener('pointermove', (e) => {
      if (!d || d.id !== e.pointerId) return; const x = e.clientX, y = e.clientY; d.m = Math.max(d.m, hyp(x - d.x0, y - d.y0));
      d.log.push({ t: e.timeStamp, x, y }); while (d.log.length > 2 && d.log[1].t < e.timeStamp - 90) d.log.shift(); if (d.m > SLOP) moveTo(x, y);
    });
    const drop = (e, ok) => {
      if (!d || d.id !== e.pointerId) return; const q = d, dragged = q.m > SLOP;
      // A fingertip rolls a few pixels as it lifts. Go back to where it was resting, so the target stays exactly where the player saw it.
      if (dragged && q.touch) { const L = q.log, r = L.findLast((o) => o.t <= e.timeStamp - 90) || L[0], z = L[L.length - 1], l = hyp(z.x - r.x, z.y - r.y); if (l > 0 && l < 6) moveTo(r.x, r.y); }
      d = null; this.drag = null; if (q.dead) return;
      if (aiming()) { if (dragged) this.reframe(); else if (ok && !q.grab && (this.view || e.timeStamp - q.t0 < 450)) this.tapSpot(e.clientX, e.clientY); }
      else if (ok && !dragged && this.playing && !this.paused && this.mode === 'course') { const p = this.pickGround(e.clientX, e.clientY); if (p) this.setReticle(p.x, p.z); }
    };
    cv.addEventListener('pointerup', (e) => drop(e, true)); for (const ev of ['pointercancel', 'lostpointercapture']) cv.addEventListener(ev, (e) => drop(e, false));
    cv.addEventListener('touchmove', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false }); // no page pan or rubber-banding under a drag
    for (const ev of ['gesturestart', 'contextmenu', 'dblclick']) document.addEventListener(ev, (e) => e.preventDefault());
    addEventListener('keyup', (e) => { this.keys[e.key.toLowerCase()] = false; });
    addEventListener('blur', () => { this.keys = {}; this.letGo(); });
    addEventListener('keydown', (e) => {
      const k = e.key.toLowerCase(); if (e.metaKey || e.ctrlKey) return; if (k === 'm') return this.handlers().mute(); if (!this.playing) return;
      if (k === 'escape' || k === 'p') { if (!this.paused) this.pause(); else if (this.canResume) this.resume(); return; } if (this.paused) return;
      if (this.phase === 'intro' && this.skip === false && !e.repeat && !['shift', 'control', 'alt', 'meta'].includes(k)) { this.skip = true; if (k === ' ' || k === 'enter' || k.startsWith('arrow')) e.preventDefault(); return; }
      this.keys[k] = true; if (k === 'v') return this.toggleView();
      if (this.mode === 'golfer') {
        if (k === ' ' || k === 'enter') { e.preventDefault(); if (e.repeat) return; if (this.counterCb) this.tapCounter(); else this.tapSwing(); } else if (k >= '1' && k <= '4') this.setClub(CLUB_IDS[+k - 1]); else if (k === 'e') this.toggleSpirit(); else if ('wasdq'.includes(k) && this.phase === 'aim') { const s = this.spinV; if (k === 'q') s.x = s.y = 0; else { s.x = clamp(s.x + (k === 'd') * 0.25 - (k === 'a') * 0.25, -1, 1); s.y = clamp(s.y + (k === 's') * 0.25 - (k === 'w') * 0.25, -1, 1); } this.ui.spin(s.x, s.y); this.dirty = true; }
      } else if (k >= '1' && k <= String(POWER_IDS.length) && !e.repeat) this.playerCast(POWER_IDS[+k - 1]);
      if (k.startsWith('arrow')) e.preventDefault();
    });
  }
  pickGround(x, y, far) {
    const T = this.W.T, o = this.cam.position, d = V((x / this.W2) * 2 - 1, 1 - (y / this.H2) * 2, 0.5).unproject(this.cam).sub(o).normalize(), H = (t) => Math.max(T.height(o.x + d.x * t, o.z + d.z * t), T.level);
    for (let t = 1; t < 700; t += clamp((o.y + d.y * t - H(t)) * 0.5, 0.25, 12)) if (o.y + d.y * t <= H(t) + 0.05) return { x: o.x + d.x * t, z: o.z + d.z * t };
    if (!far) return null; const l = hyp(d.x, d.z) || 1; return { x: o.x + (d.x / l) * 700, z: o.z + (d.z / l) * 700 }; // above the horizon: as far as the club goes
  }
  toScreen(p) { const v = V(p.x, p.y, p.z).project(this.cam); return v.z > 1 ? null : { x: (v.x * 0.5 + 0.5) * this.W2, y: (0.5 - v.y * 0.5) * this.H2 }; }

  // ---- golfer's target spot ----
  // Ask for a landing spot. The next preview() solves aim and power for it, within the club's range.
  setSpot(p) { const b = this.ball, dx = p.x - b.x, dz = p.z - b.z, l = hyp(dx, dz); if (l < 0.15) return; this.spot = { x: p.x, z: p.z }; this.aim = Math.atan2(dx, -dz) + (this.drift || 0); this.dirty = true; }
  dragSpot() { const d = this.drag, p = this.pickGround(d.x + d.ox, d.y + d.oy, true), o = d.last; if (o && hyp(p.x - o.x, p.z - o.z) < 0.01) return; d.last = p; this.setSpot(p); }
  tapSpot(x, y) {
    const p = this.pickGround(x, y); if (!p) return; const b = this.ball, l = hyp(p.x - b.x, p.z - b.z);
    if (!this.view && this.reach && l < this.reach.max * ({ driver: 0.25, iron: 0.25 }[this.club] || 0)) return; // a stray tap on the tee box is not a 10 yard drive
    this.setSpot(p); audio.play('tick');
  }
  moreRange(k) { const R = this.reach; if (!R) return; this.want = clamp((this.want ?? this.landD) + k * R.max, R.min, R.max); this.dirty = true; }
  // Scout camera: holds still while a finger is down, slides only when the target nears the edge of the clear area.
  zone() { return this.tall ? { l: 0.12, r: 0.88, t: 0.28, b: 0.62 } : { l: 0.14, r: 0.84, t: 0.24, b: this.H2 < 540 ? 0.6 : 0.68 }; }
  focus() { const L = this.landP, b = this.ball; if (!L) return; this.hold = false; const D = hyp(L.x - b.x, L.z - b.z); this.sc = { x: L.x, z: L.z, a: D > 0.1 ? { x: (L.x - b.x) / D, z: (L.z - b.z) / D } : { x: Math.sin(this.aim), z: -Math.cos(this.aim) }, D }; }
  comfy() { const s = this.toScreen(this.landP), Z = this.zone(); return !!s && s.x > Z.l * this.W2 && s.x < Z.r * this.W2 && s.y > Z.t * this.H2 && s.y < Z.b * this.H2; }
  // Re-aim the Scout camera only when the target has left the clear area. Letting go never moves the view otherwise.
  reframe() { if (this.view && !this.dirty && !this.comfy()) this.focus(); }
  // A touch stops any leftover glide, unless the camera is still flying in from the tee.
  holdCam() { if (this.sc && this.cp.distanceTo(this.rigScout().p) < 0.35 * this.cp.distanceTo(this.cl)) this.hold = true; }
  dragTick(dt) {
    const d = this.drag, S = this.sc; if (!d || !S || !this.view || this.g.phase) return; const Z = this.zone(), x = (d.x + d.ox) / this.W2, y = (d.y + d.oy) / this.H2, over = (v, lo, hi) => (v < lo ? -clamp((lo - v) / 0.12) : v > hi ? clamp((v - hi) / 0.12) : 0);
    const sx = over(x, Z.l, Z.r), sy = -over(y, Z.t, Z.b), v = clamp(S.D * 0.6, 5, 70) * dt; if (sx || sy) {
      const nx = S.x + (S.a.x * sy - S.a.z * sx) * v, nz = S.z + (S.a.z * sy + S.a.x * sx) * v, b = this.ball, D = hyp(nx - b.x, nz - b.z), o = hyp(S.x - b.x, S.z - b.z); if (D < this.reach.max + 4 || D < o) { this.hold = false; S.x = nx; S.z = nz; } }
    this.dragSpot();
  }
  setReticle(x, z) { const B = this.W.hole.bounds; this.ret = { x: clamp(x, B.x0 + 5, B.x1 - 5), z: clamp(z, -B.d1 + 5, -B.d0 - 5) }; this.retSet = true; audio.play('tick'); }
  camYaw() { return Math.atan2(this._look.x, -this._look.z); }

  // ---- flow: title / match ----
  // `hi` is the hole's place on the course (0 to 17), `ri` its place in this round. Scores in `rec` follow `ri`.
  loadHole(i) {
    if (this.HS) this.HS.dispose(); this.hi = i; const h = HOLES[i], d = DIFF[this.diff], W = (this.W = new World(this.round.date ? this.round.holes[this.ri] : { ...h, wind: { angle: h.wind.angle + (Math.random() - 0.5) * 0.9, speed: h.wind.speed * d.wind } }));
    this.HS = new HoleScene(W); this.scene.add(this.HS.group); this.fx = new SpiritFx(FX_KIT); this.HS.group.add(this.fx.group); this.th = THEMES[h.id]; this.P.theme(this.th.amb, this.th.drift); this.P.p = []; this.form = h.spirit.form; this.ball = teeBall(W); this.trail.set([]); this.arc.set([]); this.flow.set([]); this.tr = []; this.ui.mapBase(W); this.r.compile(this.scene, this.cam);
  }
  keepRound() { writeSave(store, this); }
  toTitle() {
    this.keepRound(); leaveDaily(this); this.cancel(); this.playing = false; this.paused = false; this.mode = null; this.state = 'title'; audio.theme = 'title'; this.ui.show(false); if (!this.HS || this.hi !== 0 || this.W.bunkers.length || this.W.patches.length) this.loadHole(0);
    this.ball = teeBall(this.W); this.showHero(); this.titleT = 0; let snap = true; this.aim = 0;
    this.rig = (dt) => { this.titleT += dt; const a = Math.sin(this.titleT * 0.09) * 0.35 + 0.35, tall = this.W2 < this.H2; const R = tall ? 7.2 : 5.6, y = this.W.T.height(0, 0); const o = { p: V(Math.sin(a) * R + (tall ? 0 : -0.6), y + 1.5, Math.cos(a) * R), l: V(tall ? -0.6 : -2.9, y + (tall ? 0.1 : 0.15), -1.5), f: tall ? 50 : 40, k: snap ? 99 : 2 }; snap = false; return o; };
    const saved = readSave(store.get), st = { diff: this.diff, shuffle: this.shuffleOn, save: saved, get muted() { return audio.muted; } }; this.ui.title(st); this.ui.round(this.round, this.best[this.round.id]); mountDaily(this);
    this.ui.bind({ golfer: () => this.begin('golfer'), course: () => this.begin('course'), cont: () => this.continueRound(), shuf: () => this.toggleShuffle(), share: async (b) => { audio.unlock(); audio.play('tap'); const r = await shareGame(); if (r === 'copied') { this.ui.shareNote('Link copied'); b.classList.add('ok'); setTimeout(() => b.classList.remove('ok'), 1800); } else if (r === 'shared') this.ui.shareNote('Shared!'); else this.ui.shareNote('Could not copy'); }, how: () => { this.ui.how('golfer', () => this.toTitle()); }, hero: (b) => this.pickHero(b.dataset.h), len: (b) => this.pickRound(+b.dataset.n, this.round.back || store.get('fs-back', false)), nine: (b) => this.pickRound(9, b.dataset.n === '1'), diff: (b) => { this.diff = +b.dataset.d; store.set('fs-diff', this.diff); audio.play('tap'); this.toTitleUI(st); }, snd: () => { audio.setMute(!audio.muted); this.ui.sound(audio.muted); this.toTitleUI(st); } });
  }
  toTitleUI() { this.toTitle(); }
  showHero() { for (const n in this.golfers) this.golfers[n].root.visible = n === this.hero; const g = this.golfers[this.hero]; g.setClub('driver'); g.pose.swing = 0; g.react(null); g.setMood('happy'); this.placeGolfer(g, 0); return g; }
  pickHero(h) {
    if (!HEROES.includes(h) || this.state !== 'title') return; audio.wantVoices(h, 'ren'); audio.unlock(); audio.play('tap'); this.ui.pick(h); if (h === this.hero) return; this.hero = h; store.set('fs-golfer', h);
    const g = this.showHero(); g.react('cheer'); this.wait(1.1).then(() => g.react(null));
  }
  // The nine you last chose is remembered, even while another length is picked.
  pickRound(len, back) { if (this.state !== 'title') return; audio.unlock(); audio.play('tap'); this.round = this.shuffleOn && canShuffle(len) ? shuffledPreview(len) : makeRound(len, back); store.set('fs-holes', this.round.len); if (len === 9) store.set('fs-back', this.round.back); this.ui.round(this.round, this.best[this.round.id]); }
  toggleShuffle() { if (this.state !== 'title') return; audio.unlock(); this.shuffleOn = !this.shuffleOn; store.set('fs-shuffle', this.shuffleOn); this.pickRound(this.round.len, this.round.back || store.get('fs-back', false)); }
  // The golfer on the tee speaks up: Ren when you are the Course, otherwise your own.
  voice(kind) { if (kind) audio.say(this.mode === 'course' ? 'ren' : this.hero, kind); }
  // A golfer answers the Course player's meddling once per shot, however much is cast before or during it. True the first time. (Ren's "clever course" clip is rarer still: once a round.)
  retort() { const first = !this.retorted; this.retorted = true; return first; }
  // Only golfers written as talkers use the player's speech bubble.
  talk(k, d = 2) { const l = LINES[this.hero][k]; if (this.mode === 'golfer' && CAST[this.hero].talks && l) this.ui.say('me', pick(l), d); }
  begin(mode, confirmed = false) {
    audio.wantVoices(this.hero, 'ren'); audio.unlock();
    if (!confirmed && !this.round.date) {
      const saved = readSave(store.get);
      if (saved) { audio.play('tap'); this.ui.confirmNew(saved, () => this.begin(mode, true), () => this.toTitle()); return; }
    }
    audio.play('power'); if (!this.round.date && this.shuffleOn && canShuffle(this.round.len)) this.round = shuffledRound(this.round.len); const go = () => { this.ui.closeScreen(); this.run(mode, 0); };
    this.cancel(); this.mode = mode; const seen = store.get('fs-seen', {});
    if (!seen[mode]) this.ui.how(mode, () => { seen[mode] = 1; store.set('fs-seen', seen); go(); }, 'Tee off', true, () => this.toTitle());
    else go();
  }
  continueRound() {
    const s = readSave(store.get); if (!s || this.state !== 'title') return; audio.wantVoices(s.hero, 'ren'); audio.unlock(); audio.loadVoices(s.hero, 'ren'); audio.play('power');
    this.hero = this.ui.hero = s.hero; this.diff = s.diff; this.round = roundFromSave(s.round); this.rec = s.rec.map((r) => ({ ...r })); this.meterAt = [...s.meterAt]; this.meter.reset(s.spirit); this.stat = { ...s.stat }; this.cancel(); this.ui.closeScreen();
    const at = resumeAt(s); if (at >= this.round.len) { this.mode = s.mode; this.ri = this.round.len - 1; this.me = this.golfers[s.mode === 'golfer' ? this.hero : 'ren']; this.loadHole(this.round.order ? this.round.order[this.ri] : this.round.from + this.ri); this.form = this.W.hole.spirit.form; this.finalResult(); return; }
    this.run(s.mode, at, true);
  }
  async run(mode, from, keep) {
    this.cancel(); const tk = this.token; this.mode = mode; this.playing = true; this.paused = false; this.state = 'play'; audio.loadVoices(this.hero, 'ren'); if (!keep) { audio.newRound(); this.rec = []; this.meterAt = []; this.meter.reset(); } this.stat = this.stat && keep ? this.stat : { best: 0, perfect: 0, counters: 0, casts: 0, timed: 0, penal: 0 }; this.me = this.golfers[mode === 'golfer' ? this.hero : 'ren']; for (const g in this.golfers) this.golfers[g].root.visible = this.golfers[g] === this.me; this.ui.mode(mode); this.ui.carries(mode === 'golfer' ? this.hero : null); this.ui.closeScreen();
    for (let i = from; i < this.round.len; i++) {
      this.ri = i; this.keepRound(); await this.playHole(this.round.order ? this.round.order[i] : this.round.from + i); if (tk !== this.token) return;
      const next = await this.holeResult(i); if (tk !== this.token) return; if (next === 'again') i--;
    }
    this.finalResult();
  }
  pause() { this.letGo(); this.paused = true; this.canResume = true; this.keys = {}; this.nud = 0; const daily = !!this.round.date, show = () => { this.ui.pause({ card: this.ui.card(this.round, this.rec, this.mode, this.ri), music: audio.music, sfx: audio.sfx, voice: audio.voice, calm: this.soft(), daily, hero: this.mode === 'golfer' && this.hero }); this.ui.bind({ resume: () => this.resume(), how: () => { this.canResume = false; this.ui.how(this.mode, () => { this.canResume = true; show(); }, 'Back'); }, music: (b) => { audio.setMusic(!audio.music); this.ui.toggle(b, audio.music); }, sfx: (b) => { audio.setSfx(!audio.sfx); audio.play('tap'); this.ui.toggle(b, audio.sfx); }, voice: (b) => { audio.setVoice(!audio.voice); this.ui.toggle(b, audio.voice); this.voice(audio.voice && 'birdie'); }, motion: (b) => { const on = !this.soft(); this.calmPref = on; store.set('fs-reduce-motion', on); this.syncCalm(); this.ui.toggle(b, on); audio.play('tap'); }, ...(daily ? {} : { hole: () => { this.rec.length = this.ri; this.run(this.mode, this.ri, true); }, restart: () => this.run(this.mode, 0) }), title: () => this.toTitle() }); }; show(); }
  resume() { this.paused = false; this.ui.closeScreen(); }

  placeGolfer(g, aim) { const b = this.ball, T = this.W.T, z = g.ballZ(), x = b.x - Math.cos(aim) * z, zz = b.z - Math.sin(aim) * z; const q = { x: 0, z: 0 }; T.grad(x, zz, q); g.place(x, T.height(x, zz), zz, aim, V(-q.x, 1, -q.z).normalize()); }

  async playHole(i) {
    this.ui.show(false); if (!this.soft()) this.ui.flash('#1d1233'); await this.frame(); this.loadHole(i); const h = this.W.hole, W = this.W, D = DIFF[this.diff], tn = (this.tn = tuning(i)); audio.theme = h.id; this.strokes = 0; this.castN = 0; this.over = null; this.hc = null; this.cupT = null; this.lineInk = 0; this.phase = 'intro'; this.skip = null; this.aim = 0; this.spinV = { x: 0, y: 0 }; this.lastJ = null; this.view = 0;
    this.sp = new Spirit(this.mode === 'golfer' ? { start: clamp(D.cEnergy + tn.energy, 0, 100), regen: D.cRegen * tn.regen } : { start: 60, regen: D.regen }); if (this.mode === 'golfer') { const i = this.ri; this.meter.reset(this.meterAt[i] ?? (i ? this.spirit : undefined)); this.meterAt.length = i; this.meterAt[i] = this.spirit; this.deep.clear(); } /* replaying a hole hands back the Spirit you began it with */ else this.comp = 100;
    this.me.setClub(h.par === 3 ? 'iron' : 'driver'); this.me.pose.swing = 0; this.me.react(null); this.placeGolfer(this.me, 0); this.ui.hole(this.round.from + this.ri, h); this.names(); this.moods('calm', 'smug'); this.refreshHud();
    // flyover from the pin back to the tee
    const C = W.T.fairCurve, pts = [[h.pin[0], h.pin[1] + 26], [h.pin[0], h.pin[1]], ...[...C].reverse().filter((_, k) => k % 14 === 0), [0, 40], [0, -7]].map(([x, d]) => V(x, 0, -d)); if (h.id === 'cliff') pts.splice(2, pts.length - 3, V(26, 0, -100), V(20, 0, -50)); const cv = new THREE.CatmullRomCurve3(pts, false, 'centripetal'); let ft = 0, first = true; const dur = 4.3;
    this.rig = (dt) => { ft = Math.min(1, ft + dt / dur); const e = easeInOut(ft), a = cv.getPointAt(e), hh = Math.max(W.T.height(a.x, a.z), W.T.level), up = lerp(15, 3, smooth(0.55, 1, e)) + (h.id === 'cliff' ? Math.sin(e * 3.14) * 16 : 0); const o = { p: V(a.x + 13 * (1 - e), hh + up, a.z + 7 * smooth(0.8, 1, e)), l: V(lerp(h.pin[0], 0, smooth(0.72, 1, e)), lerp(W.T.height(W.T.pin.x, W.T.pin.z) + 2, W.T.teeH + 1, smooth(0.72, 1, e)), lerp(-h.pin[1], -40, smooth(0.72, 1, e))), f: 52, k: first ? 99 : 5 }; first = false; return o; };
    this.ui.holeIntro(this.round.from + this.ri, h, this.round.from + this.round.len); audio.play('whoosh'); await this.wait(0.3); this.skip = false; await this.until(() => ft >= 1 || this.skip);
    if (this.skip) { ft = 1; const o = this.rig(0); this.cp.copy(o.p); this.cl.copy(o.l); this.fov = o.f; for (const n of this.ui.fx.querySelectorAll('.holein')) n.remove(); }
    this.skip = null; this.ui.show(true);
    this.ui.say(this.mode === 'golfer' ? 'foe' : 'me', pick(LINES.spirit.greet[this.form]), 3); if (this.mode === 'golfer' && CAST[this.hero].talks) this.ui.say('me', pick(LINES[this.hero].greet[this.form]), 3);
    while (this.over == null) { this.retorted = false; await (this.mode === 'golfer' ? this.golferTurn() : this.renTurn()); } // one stroke each time round, two-player matches included
    this.ui.show(false);
  }
  names() { if (this.mode === 'golfer') { this.ui.who('foe', 'Shibahime', this.W.hole.spirit.title); this.ui.who('me', CAST[this.hero].short, 'Spirit'); } else { this.ui.who('foe', 'Ren Aokaze', 'Composure'); this.ui.who('me', 'Shibahime', 'Spirit'); } }
  moods(golfer, spirit) { if (golfer) { this.gm = golfer; this.me.setMood({ smug: 'calm', broken: 'sad', power: 'happy' }[golfer] || golfer); } if (spirit) this.sm = spirit; const g = this.mode === 'golfer'; this.ui.face('foe', g ? 'spirit' : 'ren', g ? this.sm : this.gm, this.form); this.ui.face('me', g ? this.hero : 'spirit', g ? this.gm : this.sm, this.form); }
  refreshHud() {
    const W = this.W, h = W.hole, d = pinDist(W, this.ball); this.ui.sub(`Par ${h.par} · <em>Shot ${this.strokes + (this.phase === 'fly' ? 0 : 1)}</em> · ${this.club === 'putter' ? feet(d) + ' ft' : yards(d) + ' yd'}`); const w = W.wind, sp = hyp(w.x, w.z), fog = this.mode === 'golfer' && W.misted; this.ui.wind(fog ? 6 : sp, fog ? this.t * 0.9 + Math.sin(this.t * 1.7) * 1.4 : Math.atan2(w.x, -w.z) - this.camYaw(), !fog && !!W.gust, fog); this.ui.lie(SURF[W.surface(this.ball.x, this.ball.z)].label);
    if (this.mode === 'golfer') { this.ui.bar('foe', this.sp.energy / 100); this.ui.meter(this.meter); this.ui.spirit((this.spirit >= 100 || this.spOn) && this.phase === 'aim' && this.club !== 'putter', this.spOn); this.ui.gauge(this.g); this.ui.busy(this.phase !== 'aim'); this.ui.scouting(!!this.view); this.ui.reticle(this.phase === 'aim' && this.landP && this.toScreen(this.landP), this.g.dist, this.g.target >= 0.995 ? 'max' : ''); }
    else { this.ui.bar('foe', this.comp / 100); this.ui.bar('me', this.sp.energy / 100); this.ui.who('me', null, `◆ ${Math.floor(this.sp.energy)}`); this.ui.powers(this.sp, { rush: this.phase === 'fly', now: this.phase === 'swing', ok: (p) => this.canCast(p) }); if (!this.flowSet && this.plan) this.flowDir = harmDir(W, this.ball, this.plan); const f = this.flowDir || { x: 1, z: 0 }; this.ui.dial(Math.atan2(f.x, -f.z) - this.camYaw()); this.ui.phase(this.phT || '', this.phV ?? 0, this.phase === 'swing'); }
    if ((this.mapN = (this.mapN || 0) + 1) % 4 === 0) this.ui.map(W, { ball: this.ball, path: this.phase === 'fly' ? null : this.path, land: this.phase === 'fly' ? null : this.landP, ret: this.mode === 'course' ? this.ret : null });
  }

  async think(W2) { const g = planShot(W2 || this.W, this.ball, 1, this.mode === 'golfer' ? this.hero : null); let r; for (;;) { const t = performance.now(); do { r = g.next(); if (r.done) return r.value; } while (performance.now() - t < 7); await this.frame(); } }
  // view of the world with calm wind (what a caddie would assume)
  calmWorld() { const w = Object.create(this.W); w.wind = { x: 0, z: 0 }; return w; }

  // ================= GOLFER MODE =================
  async golferTurn() {
    const W = this.W, D = DIFF[this.diff], b = this.ball; this.phase = 'prep'; b.mode = 'rest'; this.spOn = false; this.cast1 = 0; this.me.react(null); this.me.pose.swing = 0; this.trail.set([]);
    const see = this.diff === 0 ? W : this.calmWorld(); const plan = await this.think(see); this.plan = plan; this.aim = plan.shot.aim; this.caddie = plan; this.spinV = { x: 0, y: 0 }; this.ui.spin(0, 0); this.want = null; this.spot = null; this.drag = null; this.drift = 0; this.setClub(plan.shot.club, true); this.view = 0; this.g = { ...this.g, phase: 0, p: 0, lock: null }; this.placeGolfer(this.me, this.aim); this.moods('focus', 'calm'); this.rig = this.rigAddress(true); this.phase = 'aim'; this.dirty = true;
    const putt = this.club === 'putter', d = pinDist(W, b); if (this.strokes === this.W.hole.par - 1) this.ui.toast('This one for par'); else if (this.strokes === this.W.hole.par - 2 && d < 25) this.ui.toast('Birdie chance');
    const tk = this.token; let done = false; this.swung = null; const foe = (async () => { await this.wait(1.6 + this.luck('wait')()); if (done || tk !== this.token) return; await this.courseCast('aim'); })(); void foe;
    await this.until(() => this.swung); done = true; const sw = this.swung; this.phase = 'swing'; this.arc.set([]); this.HS.noDecal(0); this.view = 0;
    W.mistT = 0; const lie = SURF[W.surface(b.x, b.z)], spirit = this.meter.spend(), err = clamp(sw.err, -1, 1), sev = Math.abs(err), nerve = 1 + W.rain * 0.35;
    if (spirit) { this.moods('power', 'shock'); this.fx.flare(this.t); this.ui.cut({ who: this.hero, mood: 'power', text: SIGNATURES[this.hero].name + '!', sub: pick(LINES[this.hero].spirit), bg: CAST[this.hero].col, d: 1.4 }); audio.play('spirit'); this.lineGoal = 0.8; await this.wait(1.15); this.lineGoal = 0; }
    const shot = { club: this.club, power: sw.power, aim: this.aim, range: this.range, spinX: this.spinV.x, spinY: this.spinV.y, curve: 0, style: this.hero };
    if (putt || this.club === 'putter') { shot.aim -= err * 0.05; } else { shot.aim -= err * 0.075 * lie.disp ** 0.5 * nerve; shot.curve = -err * 0.42; shot.power *= 1 - sev * sev * 0.16; if (spirit) shot.sig = this.hero; }
    const perfect = sev < 0.12, good = sev < 0.34; if (perfect) this.stat.perfect++;
    await this.strike(shot, { perfect, good, spirit, err }); this.gain(swingCharge({ perfect, good, putt: shot.club === 'putter', signature: spirit }));
    const mid = (async () => { const pt = this.club === 'putter'; await this.wait(pt ? 0.45 : 1.3); if (this.phase !== 'fly' || tk !== this.token) return; await this.courseCast('fly'); })(); void mid;
    await this.fly(); if (tk !== this.token) return; if (b.crater) W.shatter(b.crater); await this.after(null);
  }
  gain(n) { if (this.meter.gain(n)) { this.ui.toast(`Spirit full: ${SIGNATURES[this.hero].name} ready`); audio.play('power'); } }
  setClub(c, auto) {
    if (!auto && this.phase !== 'aim') return; if (this.g.phase) return; if (this.mode !== 'golfer') return; this.club = c; this.me.setClub(c); this.placeGolfer(this.me, this.aim); this.ui.club(c); this.ui.e.gp.classList.toggle('putt', c === 'putter'); if (!auto) audio.play('tap'); const d = pinDist(this.W, this.ball); this.range = puttRange(d); if (c === 'putter') this.spOn = false; this.dirty = true; this.refit = true;
  }
  toggleSpirit() { if (this.phase !== 'aim' || this.g.phase || this.club === 'putter') return; if (!this.meter.toggle()) { this.ui.toast(`Spirit ${Math.floor(this.spirit)}%: fill the meter first`); return audio.play('deny'); } audio.play(this.spOn ? 'perfect' : 'tap'); if (this.spOn) this.fx.flare(this.t); this.dirty = true; this.refit = true; }
  toggleView() { if (this.mode === 'golfer' && (this.phase !== 'aim' || this.g.phase)) return; this.view = this.view ? 0 : 1; this.hold = false; this.letGo(); audio.play('tap'); if (this.view && this.mode === 'golfer') { if (this.dirty) { this.dirty = false; this.preview(); } this.focus(); if (!this.hinted) { this.hinted = true; this.ui.toast('Drag or tap to move your target'); } } }
  shotNow(power) { return { club: this.club, power, aim: this.aim, range: this.range, spinX: this.spinV.x, spinY: this.spinV.y, sig: this.spOn ? this.hero : null, style: this.hero }; }
  // Work out the swing for the current target, then refresh the arc, the reticle and the power bar.
  // An armed Signature Shot shows its true path, in the wind that is really blowing.
  // Until the player moves the target, it is the power whose finish is nearest the caddie's.
  preview() {
    const W = this.diff === 0 || this.spOn ? this.W : this.calmWorld(), C = clearWorld(W), b = this.ball, putt = this.club === 'putter';
    if (this.spot) { const o = solveSpot(C, b, this.shotNow(this.tp || 0.5), this.spot); this.aim = o.aim; this.tp = o.power; this.reach = o.range; this.want = o.land.d; this.spot = null; }
    else if (this.want != null) { this.reach = rangeOf(C, b, this.shotNow(1)); if (this.refit || !(Math.abs(landing(C, b, this.shotNow(this.tp)).d - this.want) < 0.004 * this.want + 0.02)) this.tp = powerFor(C, b, this.shotNow(1), this.want, this.reach); } // still on target: leave the power alone
    else {
      const d = pinDist(W, b), goal = this.caddie.end, gd = Math.min(hyp(goal.x - b.x, goal.z - b.z), d + 3);
      if (this.refit || !this.tp) { let best = 1e9; const tryP = (p) => { const r = simulate(W, b, this.shotNow(p)); const e = hyp(r.b.x - b.x, r.b.z - b.z), q = Math.abs(e - gd) + (r.result === 'water' || r.result === 'ob' ? 40 : 0) + (r.result === 'cup' ? -5 : 0); if (q < best) { best = q; this.tp = p; } }; if (this.caddie.shot.club === this.club && !this.spOn) tryP(clamp(this.caddie.shot.power, 0.05, 1)); for (let p = 0.08; p <= 1.001; p += 0.046) tryP(p); }
      this.reach = rangeOf(C, b, this.shotNow(1));
    }
    this.refit = false; const path = []; simulate(W, b, this.shotNow(this.tp), path); this.path = path; const L = (this.landP = landing(C, b, this.shotNow(this.tp))); this.landD = L.d; this.drift = L.d > 0.5 ? clamp(wrapAngle(this.aim - L.a), -0.5, 0.5) : 0;
    this.setArc(path); this.HS.decal(0, L.x, L.z, putt ? 0.55 : clamp(L.d * 0.022, 1.6, 4), '#fff04a', 1, 0);
    const g = this.g; g.target = this.tp; g.dist = say(L.d, putt); g.max = say(this.reach.max, putt); g.ticks = this.reach.ticks.map((m) => (putt ? feet(m) + "'" : yards(m) + 'y'));
    if (this.view && !this.drag) this.reframe();
  }
  setArc(p) { let L = 0; for (let i = 3; i < p.length; i += 3) L += hyp(p[i] - p[i - 3], p[i + 2] - p[i - 1]); this.arc.mat.uniforms.uDash.value = clamp(L / (L < 40 ? 0.7 : 7), 3, 40); this.arc.set(lift(p)); }
  tapSwing() {
    if (this.mode !== 'golfer' || this.phase !== 'aim') return; const g = this.g; if (g.phase === 0) { this.letGo(); if (this.dirty || this.spOn) { this.dirty = false; this.preview(); } g.phase = 1; g.p = 0; g.lock = null; this.view = 0; this.W.mistT = 0; audio.play('lock'); this.placeGolfer(this.me, this.aim); }
    else if (g.phase === 1) { if (g.p < 0.03) return; this.lockPower(g.p); audio.play('lock'); }
    else if (g.phase === 2) { if (canStrike(g.p, g.lock, g.zone, g.since)) this.finishSwing(g.p); }
  }
  lockPower(p) { const g = this.g; g.p = g.lock = p; g.phase = 2; g.since = 0; Object.assign(g, strikePass(p, g.speed)); }
  finishSwing(p) { const g = this.g, z = g.zone; this.swung = { power: g.lock, err: clamp(p / (z * 2.9), -1, 1) }; g.phase = 0; }
  // Full swings keep their snap. Chips, pitches and putts sweep calmer, with a kinder strike strip.
  gaugeTick(dt) {
    const g = this.g; if (this.phase !== 'aim') return; const lie = SURF[this.W.surface(this.ball.x, this.ball.z)], soft = touch(this.club, g.target, this.landD || 0); g.speed = DIFF[this.diff].gauge * gaugeSpeed(soft);
    g.zone = (0.05 / Math.sqrt(lie.disp)) * (1 - this.W.rain * 0.22) * (this.spOn ? 1.6 : 1) * (1 + soft * 0.35) * zoneMul(this.hero, this.club);
    if (!g.phase) return;
    if (g.phase === 1) { g.p += dt * g.speed * (0.7 + g.p * 0.42); if (g.p >= 1.12) this.lockPower(1.12); }
    else { g.since += dt; const t = g.since - g.hold; if (t > 0) g.p -= dt * g.v * lerp(1, clamp(0.25 + t * 4), soft); if (g.p <= -0.135) this.finishSwing(-0.14); }
    this.me.pose.swing = -clamp(g.lock ?? g.p, 0.0, 1);
  }

  luck(tag) { return luck(this.round, this.ri, this.strokes, tag); } // dice for AI decisions: seeded in a Daily, Math.random otherwise
  // The living Course acts against the player.
  async courseCast(when) {
    const W = this.W, D = DIFF[this.diff], sp = this.sp, b = this.ball, putt = this.club === 'putter', tk = this.token, tn = this.tn, rnd = this.luck(when); if (rnd() > D.cRate * tn.rate) return;
    const opts = []; if (when === 'aim') { if (!putt) opts.push('gale', 'bunker', 'growth', 'tempest'); else opts.push('tempest'); } else if (putt || pinDist(W, b) < 26) opts.push('warp', 'warp'); else opts.push('gale', 'gale', 'bunker'); opts.push(...foeDeck(this.hi, when, putt, this.deep, rnd));
    if (when === 'fly' && putt && hyp(b.vx, b.vz) < 0.5) return; const ok = opts.filter((o) => sp.can(o, false) && !(o === 'tempest' && W.rain > 0.6) && !castBlock(o, { fly: when === 'fly', putting: putt, misted: W.misted || !!this.g.phase })); if (!ok.length) return; const id = pickPower(ok, leanOf(W.hole), rnd), tgt = this.landP || b; let dir = harmDir(W, b, { shot: { aim: this.aim }, end: this.landP || b }); if (id === 'gale' && rnd() < 0.3) { const a = this.aim + Math.PI; dir = { x: Math.sin(a), z: -Math.cos(a) }; }
    const Q = this.path, at = id === 'undertow' ? wellBeside(Q && Q.length ? { x: Q[Q.length - 3], z: Q[Q.length - 1] } : tgt, dir) : tgt; if (DEEP_POWERS[id]) this.deep.add(id);
    sp.spend(id, false); this.moods(null, 'power'); this.ui.say('foe', pick(LINES.spirit[id]), 2.4); let pw = D.cPow * tn.power;
    if (when === 'fly') { this.scale = 0.55; const hit = await this.counterWindow(0.95); this.scale = 1; if (tk !== this.token || (this.phase !== 'fly' && !hit)) return; if (hit) { pw *= 0.3; this.stat.counters++; this.gain(14); this.ui.call('COUNTER!', { c: '#5ff4ff', d: 0.9, sub: pick(LINES[this.hero].counter) }); audio.play('perfect'); this.moods('happy', 'shock'); this.ui.say('foe', pick(LINES.spirit.countered)); if (id === 'bunker') { this.trauma = 0.3; return; } } else this.moods('shock', 'smug'); if (this.phase !== 'fly') return; }
    else { this.HS.decal(1, at.x, at.z, 6, CPOWER[id], id === 'bunker' || id === 'growth' || id === 'undertow' ? 1 : 0, 1); await this.wait(0.8); this.HS.noDecal(1); if (tk !== this.token || (this.phase !== 'aim' && (id === 'bunker' || id === 'growth')) || (id === 'mist' && (this.phase !== 'aim' || this.g.phase))) return; this.moods('shock', 'smug'); }
    const r = castPower(W, id, { target: at, dir, avoid: b, power: pw }); if (r.ok) { this.castFx(id, r); this.talk(id); if (pw >= D.cPow * tn.power && this.retort()) this.voice('course'); /* not when countered, and one cry a shot at most */ } this.dirty = true; if (when === 'aim') { await this.wait(1.4); if (tk === this.token && this.phase === 'aim') this.moods('focus', 'calm'); }
  }
  counterWindow(s) { return new Promise((ok) => { this.counterT = 0; this.ui.counter(true); const tk = this.token; let settled = false; const end = (v) => { if (settled) return; settled = true; this.counterCb = null; this.ui.counter(false); ok(v); }; this.counterCb = () => end(true); audio.play('lock'); this.wait(s * this.scale).then(() => tk === this.token && end(false)); }); }
  tapCounter() { if (this.counterCb) this.counterCb(); }

  castFx(id, r) {
    const c = CPOWER[id]; audio.cast(id); this.ui.call(POWERS[id].name.toUpperCase() + '!', { c: '#fff', d: 1.1, low: this.mode === 'course' }); this.ui.kana(KANA[id], 8 + Math.random() * 14, 30 + Math.random() * 14, c); if (!this.soft()) this.trauma = Math.min(1, this.trauma + 0.42);
    if (id === 'gale') { audio.play('gale'); const g = this.W.gust; for (let i = 0; i < 40; i++) { const b = this.cam.position; this.P.add({ x: b.x + (Math.random() - 0.5) * 30, y: b.y + Math.random() * 6 - 3, z: b.z + (Math.random() - 0.5) * 30, vx: g.x * 1.6, vz: g.z * 1.6, vy: Math.random() * 2 - 1, g: 0, drag: 0.2, size: 0.12, life: 1.6, shape: 'petal', color: ['#fff', '#ffc4dc', '#c9f29a'][i % 3], spin: 7 }); } }
    if (id === 'bunker') { audio.play('bloom'); this.P.sand(r.x, this.W.T.height(r.x, r.z), r.z, 2.2); }
    if (id === 'growth') { audio.play('grow'); this.P.petals(r.x, this.W.T.height(r.x, r.z) + 2, r.z, 60); }
    if (id === 'warp') { audio.play('warp'); const p = this.W.T.pin; for (let i = 0; i < 3; i++) this.P.add({ x: p.x, y: this.W.T.height(p.x, p.z) + 0.6, z: p.z, g: 0, size: 0.5 + i, grow: 7, life: 0.8 + i * 0.2, shape: 'ring', color: '#9bffb8', fade: 1 }); }
    if (id === 'tempest') { audio.play('thunder'); this.bolt = 1; }
    if (id === 'mist') { audio.play('whoosh'); audio.play('warp'); }
    if (id === 'undertow') { audio.play('warp'); audio.play('bloom'); }
  }

  // ================= COURSE MODE =================
  canCast(id) { if (this.castLock || !['read', 'ready', 'swing', 'fly'].includes(this.phase)) return false; if (id === 'warp' && !this.warpOk()) return false; if (id === 'tempest' && this.W.rainT > 0) return false; if (this.blocked(id)) return false; return this.sp.can(id, this.phase === 'fly'); }
  blocked(id) { return castBlock(id, { fly: this.phase === 'fly', putting: !!this.plan && this.plan.shot.club === 'putter', misted: this.W.misted }); }
  warpOk() { return pinDist(this.W, this.ball) < 32 || (this.plan && this.plan.shot.club === 'putter'); }
  playerCast(id) {
    if (this.mode !== 'course') return; const W = this.W; if (!this.canCast(id)) { audio.play('deny'); if (this.sp.cds[id] > 0) return this.ui.toast(`${POWERS[id].name} recharging: ${Math.ceil(this.sp.cds[id])}s`); if (id === 'warp' && !this.warpOk()) return this.ui.toast('Green Warp needs the ball near the green'); if (this.blocked(id)) return this.ui.toast(this.blocked(id)); if (this.sp.energy < this.sp.cost(id, this.phase === 'fly')) return this.ui.toast('Not enough Spirit'); return; }
    const tgt = this.ret || this.ball, dir = this.flowDir || { x: 1, z: 0 }, r = castPower(W, id, { target: tgt, dir, avoid: this.ball }); if (!r.ok) { audio.play('deny'); return this.ui.toast(id === 'undertow' ? 'Undertow finds no room there' : 'Nothing can grow there'); }
    const sw = this.phase === 'swing', air = this.phase === 'fly', speak = this.retort(); this.sp.spend(id, air); this.stat.casts++; this.castFx(id, r); if (speak) this.voice('course'); if (sw) { this.rattle += SWING_RATTLE; this.stat.timed++; this.ui.toast('Perfect timing! Composure damage up'); audio.play('perfect'); }
    this.hurt(castRattle(id, sw ? 'swing' : air ? 'air' : 'ready', this.castN++), true); this.moods('shock', 'power'); if (speak) this.ui.say('foe', pick(LINES.ren[id]), 2); this.ui.say('me', pick(LINES.spirit[id]), 1.8); if (this.phase === 'ready' || this.phase === 'read') { this.me.react('shiver'); this.wait(0.8).then(() => { if (this.phase === 'ready') { this.me.react(null); this.moods('focus', 'smug'); } }); }
  }
  hurt(n, quiet) { const o = this.comp; this.comp = clamp(this.comp - n, 0, 100); const r = this.ui.q('.foe').getBoundingClientRect(); if (Math.abs(n) >= 1) this.ui.pts(`${n > 0 ? '-' : '+'}${Math.abs(Math.round(n))}`, r.right - 62, r.top + 2, n > 0 ? '#ff6b86' : '#5ff0b0'); if (!quiet && o >= 35 && this.comp < 35 && this.comp > 0) this.ui.say('foe', pick(LINES.ren.low), 2.4); }
  async renTurn() {
    const W = this.W, D = DIFF[this.diff], b = this.ball, h = W.hole, tk = this.token; b.mode = 'rest';
    if (this.strokes >= h.par) { this.over = 1; this.ui.call('OVER PAR!', { c: '#ffd83d', d: 1.7, sub: 'The hole is yours' }); audio.play('win'); audio.play('cheer', 0.6); this.moods('sad', 'happy'); this.me.react('sad'); await this.wait(1.8); return; }
    this.phase = 'read'; this.rattle = 0; this.flowSet = false; this.retSet = false; this.plan = null; this.path = null; this.view = 0; this.me.pose.swing = 0; this.me.react('think'); this.trail.set([]); this.placeGolfer(this.me, Math.atan2(W.T.pin.x - b.x, -(W.T.pin.z - b.z))); this.moods('calm', 'smug'); this.rig = this.rigRen(true); this.phT = 'Ren reads the shot'; this.phV = 1; this.ui.say('foe', pick(LINES.ren.think), 1.8);
    const t0 = this.t; this.ret = { x: W.T.pin.x, z: W.T.pin.z }; let plan = await this.think(); if (tk !== this.token) return; await this.until(() => this.t - t0 > 1.3);
    const adopt = (p, first) => { this.plan = plan = p; this.club = p.shot.club; this.aim = p.shot.aim; this.path = p.path; this.landP = p.shot.club === 'putter' ? p.end : p.land; this.setArc(p.path); if (!this.retSet) this.ret = p.shot.club === 'putter' ? { x: p.end.x, z: p.end.z } : { x: (p.land.x + p.end.x) / 2, z: (p.land.z + p.end.z) / 2 }; this.me.setClub(p.shot.club); this.placeGolfer(this.me, p.shot.aim); this.ui.who('foe', null, CLUBS[p.shot.club].name); if (first) this.me.react('point'); };
    adopt(plan, true); this.phase = 'ready'; this.view = plan.shot.club === 'putter' ? 0 : 1; this.moods('focus'); this.ui.say('foe', pick(LINES.ren[plan.shot.club]), 1.8); audio.play('tap');
    const total = D.ready * this.tn.ready * (plan.shot.club === 'putter' ? 0.75 : 1); let left = total, ver = W.version, re = 0, react = -1; let last = this.t; const rnd = this.luck('replan');
    while (left > 0) { await this.frame(); const dt = this.t - last; last = this.t; left -= dt; this.phV = left / total; this.phT = `Ren takes aim: ${CLUBS[plan.shot.club].name}`; if (total - left > 0.7 && this.me.pose.react === 'point') this.me.react(null); if (this.comp <= 0) break;
      if (W.version !== ver) { ver = W.version; if (re < (this.diff > 1 ? 2 : 1) && left > 0.5 && rnd() < D.replan * (0.4 + (this.comp / 100) * 0.6)) react = 1.15; }
      if (react > 0 && (react -= dt) <= 0) { react = -1; re++; const p = await this.think(); if (tk !== this.token) return; adopt(p); ver = W.version; left = Math.max(left, 2.1); last = this.t; if (this.retort()) this.ui.say('foe', pick(LINES.ren.replan), 2); } }
    if (this.comp <= 0) return this.breakdown();
    // backswing: the strike window
    this.me.react(null); this.phase = 'swing'; this.view = 0; this.phT = 'STRIKE NOW!'; this.arc.mat.uniforms.uA.value = 0.55; const putt = plan.shot.club === 'putter', bs = putt ? 1.25 : 1.45, s0 = this.t; this.rig = this.rigSwing(); this.lineGoal = 0.35; audio.play('whoosh'); while (this.t - s0 < bs) { await this.frame(); const k = (this.t - s0) / bs; this.phV = 1 - k; this.me.pose.swing = -easeOut(clamp(k * 1.25)) * (putt ? clamp(plan.shot.power + 0.25, 0.3, 1) : clamp(plan.shot.power + 0.15)); }
    this.lineGoal = 0; this.arc.mat.uniforms.uA.value = 0.95; if (this.comp <= 0) return this.breakdown();
    const shot = humanise(W, b, plan, this.comp, this.rattle, D.skill * this.tn.skill, this.luck('swing')); if (W.misted) { misread(shot, this.luck('mist')); shot.quality *= 0.6; W.mistT = 0; this.ui.toast('Ren misread the shot!'); } const spirit = this.comp > 88 && plan.shot.club === 'driver' && this.rattle === 0 && shot.quality > 0.8; if (spirit) { this.ui.cut({ who: 'ren', mood: 'power', text: 'AZURE DRIVE!', sub: 'Unrattled and dangerous', bg: '#1794d8', right: true, d: 1.3 }); audio.play('spirit'); await this.wait(1.1); }
    await this.strike(shot, { perfect: shot.quality > 0.85, good: shot.quality > 0.5, spirit, err: 0, ai: true }); if (tk !== this.token) return; this.phT = 'Ball in play: last chance'; await this.fly(); if (tk !== this.token) return; await this.after(plan);
  }
  async breakdown() { this.phase = 'over'; this.stat.broke = 1; this.moods('broken', 'happy'); this.me.pose.swing = 0; this.me.react('sad'); this.rig = this.rigFace(); this.arc.set([]); this.ui.crack(); audio.play('break'); if (!this.soft()) this.trauma = 0.9; await this.wait(0.35); this.ui.cut({ who: 'ren', mood: 'broken', text: 'COMPOSURE BREAK!', sub: pick(LINES.ren.broke), bg: '#7a4dff', d: 2 }); this.voice('hazard'); audio.play('win'); await this.wait(2.3); this.over = 2; }

  // ================= SHARED SHOT =================
  async strike(shot, o) {
    const sg = SIGNATURES[shot.sig], sc = o.ai ? '#ff4f8b' : sg ? sg.col : CAST[this.hero].col, call = o.ai ? null : LINES[this.hero].calls;
    const g = this.me, putt = shot.club === 'putter', top = g.pose.swing, b = this.ball; this.shotFrom = { x: b.x, y: b.y, z: b.z }; if (!putt) audio.play('whoosh'); let t = 0; const down = putt ? 0.3 : 0.15; let l = this.t; while (t < down) { await this.frame(); t += this.t - l; l = this.t; const k = clamp(t / down); g.pose.swing = top * (1 - k * k); }
    g.pose.swing = 0; g.update(0); launch(b, this.W, shot); this.strokes++; this.arc.set([]); this.HS.noDecal(0); this.HS.noDecal(1); this.tr = []; this.phase = 'fly'; this.acc = 0; this.shot = shot; this.fin = putt ? clamp(shot.power + 0.25, 0.3, 1) : clamp(shot.power + 0.12, 0.35, 1); this.finT = 0; this.trail.mat.uniforms.uCol2.value.set(o.spirit ? sc : o.perfect ? '#ffd83d' : '#5ff4ff'); this.trail.mat.uniforms.uW.value = sg ? 19 : o.spirit ? 13 : 8; this.trail.mat.uniforms.uSig.value = sg ? (sg.quake ? 2 : 1) : 0; this.trail.mat.uniforms.uCol.value.set(sg ? sg.pale : '#ffffff');
    const y = b.y + 0.05; if (putt) { audio.play('putt'); this.P.dust(b.x, y, b.z, 0.4); } else { const k = shot.power * (o.spirit ? 1.4 : 1); audio.strike(shot.club, 0.6 + 0.4 * k, o.spirit); if (o.spirit) { audio.play('spirit'); if (o.good) this.voice('great'); } this.P.impact(b.x, y, b.z, o.spirit ? sc : '#ffd83d', 0.6 + k * 0.6); this.P.dust(b.x, y, b.z, 1.2); this.ui.kana(KANA.hit, 60 + Math.random() * 14, 26, '#ffd83d'); if (!this.soft()) { this.hitStop(o.spirit ? 0.16 : o.perfect ? 0.11 : 0.06); this.trauma = Math.min(1, 0.25 + k * 0.4); this.ui.flash(); this.lineK = 1; this.lineGoal = shot.power > 0.8 ? 0.5 : 0.15; } }
    if (o.ai) { if (o.spirit || (o.good && !putt)) this.ui.call(o.perfect ? 'CLEAN HIT!' : 'SOLID!', { c: '#9fe8ff', d: 0.95 }); else if (!putt) this.ui.call('SHAKY!', { c: '#ff8fb0', d: 0.95 }); }
    else if (o.perfect) { this.ui.call(putt ? call.pure : o.spirit ? CAST[this.hero].drive + '!' : call.perfect, { c: '#ffd83d', d: 1.05 }); audio.play('perfect'); } else if (o.good) this.ui.call(putt ? call.roll : call.good, { d: 1 }); else this.ui.call(o.err > 0 ? 'HOOK!' : 'SLICE!', { c: '#ff8fb0', d: 1 });
    if (!o.ai && !putt) this.talk(o.perfect ? 'perfect' : o.good ? 'good' : 'bad', 1.6);
    this.rig = putt ? this.rigPutt() : this.rigFlight();
  }
  hitStop(s) { this.stop = Math.max(this.stop, s); }
  async fly() { await this.until(() => this.ball.mode === 'done'); this.lineGoal = 0; this.scale = 1; }
  ballEvent(t, d) {
    const b = this.ball, y = b.y, sg = b.sig, soft = this.soft(); if (sg && ((t === 'bounce' && d.first) || t === 'quake')) sigImpact(this.P, sg, b);
    if (t === 'quake') { this.fx.quake(b.x, b.z, this.t); audio.play('sand'); this.ui.kana(KANA.quake, 58, 32, sg.col); if (!soft) this.trauma = Math.min(1, this.trauma + 0.45); if (d.broke) { this.ui.call('GROUND BREAK!', { c: sg.pale, d: 1 }); this.ui.say('foe', pick(LINES.spirit.shaken)); } return; }
    if (t === 'bounce') { if (d.surf === 'sand') { audio.play('sand'); this.P.sand(b.x, y, b.z, 1.2); this.ui.kana(KANA.sand, 58, 36, '#ffd978'); if (!soft) this.trauma = Math.min(1, this.trauma + 0.35); } else if (d.imp > 1.2) { audio.play('bounce', clamp(d.imp / 14, 0.2, 1), d.surf); this.P.dust(b.x, y, b.z, clamp(d.imp / 14, 0.3, 1.4)); } if (d.first) this.lineGoal = 0; }
    else if (t === 'splash') { const q = this.W.hole.peril; audio.play(q?.snd || 'splash'); audio.play('gasp'); this.P.splash(b.x, this.W.T.level, b.z, q?.drops); this.HS.ripple(b.x, b.z); this.ui.kana(q?.kana || KANA.splash, 58, 34, q?.col || '#8fe3ff'); if (!soft) this.trauma = 0.5; }
    else if (t === 'tree') { audio.play('tree', 1, d.trunk); this.P.petals(b.x, y, b.z, 30, this.th.leaf); this.ui.kana(KANA.tree, 60, 34, '#ff9cc6'); if (!soft) this.trauma = Math.min(1, this.trauma + 0.3); }
    else if (t === 'pin') { audio.play('pin'); this.P.impact(b.x, y, b.z, '#ffd83d', 0.7); this.ui.call('PIN SEEKER!', { c: '#ffd83d', d: 1 }); if (!soft) this.hitStop(0.08); } else if (t === 'lip') { audio.play('lip'); audio.play('gasp'); this.ui.call('LIP OUT!', { c: '#ff8fb0', d: 1 }); }
    else if (t === 'cup') this.holeOut();
  }
  // ---- hole-out ---- freeze on the cup, then let it erupt. How loud depends on the score and the shot.
  holeOut() {
    const b = this.ball, f = this.shotFrom, o = (this.hc = holeCall({ strokes: this.strokes, par: this.W.hole.par, club: this.shot.club, metres: hyp(b.x - f.x, b.z - f.z), course: this.mode === 'course' })), k = o.hype, soft = this.soft();
    if (this.counterCb) { this.counterCb = null; this.ui.counter(false); } // too late for the Course now
    this.cupT = 0; this.tr = []; this.ui.show(false); this.rig = this.rigCup(k); this.standBy(); audio.play('cup', k); if (soft) return;
    this.hitStop([0.12, 0.18, 0.26, 0.34, 0.44][k]); this.trauma = 0.12 + k * 0.07; if (k) { this.lineInk = 1; this.lineK = 0.45 + k * 0.14; this.lineGoal = this.lineK; }
  }
  soft() { return this.calmPref != null ? !!this.calmPref : (!!window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches); }
  syncCalm() { document.documentElement.classList.toggle('reduce-motion', this.soft()); }
  // The golfer walks up to the hole during the cut, so the reaction always plays right behind the cup.
  standBy() {
    const p = this.W.T.pin, f = this.shotFrom, T = this.W.T, l = hyp(f.x - p.x, f.z - p.z), a = l > 0.3 ? { x: (f.x - p.x) / l, z: (f.z - p.z) / l } : { x: -Math.sin(this.aim), z: Math.cos(this.aim) }; this.cupA = a;
    const r = clamp(l, 1.7, 2.3), s = this.tall ? 0.3 : 0, x = p.x + a.x * r - a.z * s, z = p.z + a.z * r + a.x * s, q = { x: 0, z: 0 }; T.grad(x, z, q); this.me.place(x, T.height(x, z), z, Math.atan2(-a.z, -a.x), V(-q.x, 1, -q.z).normalize());
  }
  async celebrate() {
    const o = this.hc, k = o.hype, d = o.over, course = this.mode === 'course', who = course ? 'ren' : this.hero, p = this.W.T.pin, y = this.W.T.height(p.x, p.z), soft = this.soft(), D = [2, 2.2, 2.8, 3.2, 4][k], say = LINES[who];
    this.me.pose.swing = 0; await this.wait(0.05); // game time all but stops in the freeze, so this lands just after it
    if (!course) this.meter.gain(holeCharge({ strokes: this.strokes, par: this.W.hole.par, putt: this.shot.club === 'putter' }));
    this.over = course ? (d > 0 ? 1 : d < 0 ? -1 : 0) : 3; this.lineInk = 0; this.me.react(d > 0 && k < 2 ? 'sad' : 'cheer', { heat: d > 0 && k < 2 ? 0.55 : k >= 2 ? 1 : k ? 0.78 : 0.5 }); this.moods(d <= 0 || k > 1 ? 'happy' : 'sad', course ? (d < 0 ? 'angry' : d > 0 ? 'happy' : 'calm') : d < 0 ? 'shock' : 'smug');
    this.HS.burst(k, o.c); this.P.jackpot(p.x, y + 0.12, p.z, k, o.c); if (k && !soft) { this.ui.flash(); this.lineK = 1; this.lineGoal = 0.2 + k * 0.13; this.trauma = 0.25 + k * 0.1; }
    this.ui.hype(o, D); audio.fanfare(k); if (k) audio.play('cheer', 0.4 + k * 0.17); else audio.play('gasp');
    await this.wait(k ? 0.6 : 0.45); this.lineGoal = k > 2 ? 0.3 : 0;
    this.voice(holeVoice(o, this.strokes)); if (k > 1) this.ui.cut({ who, mood: k > 2 ? 'power' : 'happy', text: pick(say.cup), sub: CAST[who]?.short || 'Ren', bg: CAST[who]?.col || '#1794d8', right: course, low: 1, d: D - 0.7 }); else this.ui.pop({ who, mood: d > 0 ? 'sad' : 'happy', text: pick(d > 0 ? say.over : say.par), bg: CAST[who]?.col || '#1794d8' }, D - 0.5);
    if (k > 2) { await this.wait(0.55); this.P.jackpot(p.x, y + 0.12, p.z, k - 2, '#fff3b0'); if (k > 3) { await this.wait(0.8); this.HS.burst(2, o.c); this.P.jackpot(p.x, y + 0.12, p.z, 3, o.c); } }
    await this.wait(D - 0.5 - (k > 2 ? 0.55 : 0) - (k > 3 ? 0.8 : 0)); this.lineGoal = 0;
  }
  async after(plan) {
    const W = this.W, b = this.ball, h = W.hole, course = this.mode === 'course', f = this.shotFrom, club = this.shot.club, j = judge(W, f, b, club, plan); this.phase = 'after'; const dist = hyp(b.x - f.x, b.z - f.z), d1 = pinDist(W, b); if (club === 'driver') this.stat.best = Math.max(this.stat.best, dist);
    if (course) { this.hurt(-j.d); this.phT = ''; }
    if (j.tag === 'cup') return this.celebrate();
    const pen = j.tag === 'water' || j.tag === 'ob', good = j.d > 0; const Q = h.peril, T = { water: [Q?.call || 'SPLASH!', Q?.col || '#8fe3ff', '+1 penalty'], ob: ['OUT OF BOUNDS', '#ff8fb0', '+1 penalty'], sand: ['BUNKERED!', '#ffd978'], mire: ['STUCK FAST!', '#e8b25a'], jungle: ['SWALLOWED!', '#ff9cc6'], tree: ['TIMBER!', '#ff9cc6'], pin: ['PINPOINT!', '#ffd83d', feet(d1) + ' ft to the pin'], green: ['ON THE GREEN!', '#9bffb8'], fairway: [`${yards(dist)} YARDS!`, '#fff', 'Fairway'], rough: ['IN THE ROUGH', '#c9f29a'], short: ['SHORT...', '#fff'], missputt: ['MISSED!', '#ff8fb0', feet(d1) + ' ft left'], lipout: ['SO CLOSE!', '#ff8fb0'] }[j.tag];
    if (['water', 'ob', 'sand', 'mire', 'jungle'].includes(j.tag) && (course || this.retort())) this.voice('hazard'); this.ui.call(T[0], { c: T[1], sub: T[2], d: 1.5 }); this.moods(good ? 'happy' : pen ? 'shock' : 'sad', good ? (course ? 'angry' : 'calm') : 'happy'); this.me.react(good ? 'cheer' : 'sad', { heat: good ? 0.42 : pen ? 0.88 : 0.6 }); if (good) audio.play('cheer', 0.55); else if (!pen) audio.play('gasp'); if (course) { if (good) this.ui.say('foe', pick(LINES.ren.good)); else { this.ui.say('foe', pick(LINES.ren.bad)); this.ui.say('me', pick(LINES.spirit.bad)); } } else { this.ui.say('foe', pick(good ? LINES.spirit.good : LINES.spirit.bad)); this.talk(good ? 'land' : 'miss'); if (this.shot.sig === 'hana' && W.gust) this.ui.say('foe', pick(LINES.spirit.pierced)); this.gain(landingCharge({ tag: j.tag, strokes: this.strokes, par: h.par })); }
    await this.wait(1.7);
    if (pen) { this.strokes++; this.stat.penal++; this.ball = makeBall(f.x, W.T.height(f.x, f.z), f.z); } else { this.ball = makeBall(b.x, W.T.height(b.x, b.z), b.z); }
    if (course && this.comp <= 0) return this.breakdown(); if (!course && this.strokes >= h.par + 4) { this.over = 4; this.ui.call('PICK UP', { c: '#ff8fb0', d: 1.5, sub: 'The Course keeps this one' }); audio.play('lose'); await this.wait(1.6); }
  }

  // ================= RESULTS =================
  async holeResult(i) {
    const R = this.round, H = R.holes, h = H[i], c = this.mode === 'course', s = this.strokes + (this.over === 1 && this.ball.result !== 'cup' ? 1 : 0), d = s - h.par, broke = this.over === 2; const rec = (this.rec[i] = { strokes: s, broke, over: this.over === 1 && this.ball.result !== 'cup', win: c ? (broke || this.over === 1 ? 1 : d < 0 ? -1 : 0) : 0 }); let head, who, mood, quote;
    if (c) { head = rec.win > 0 ? 'Course wins!' : rec.win < 0 ? 'Ren wins' : 'Halved'; who = rec.win < 0 ? 'ren' : 'spirit'; mood = rec.win < 0 ? 'happy' : rec.win > 0 ? 'power' : 'calm'; quote = rec.win > 0 ? (broke ? 'Ren sat down in the grass and refused to get up.' : `"${pick(LINES.spirit.win)}"`) : rec.win < 0 ? 'Ren tips the visor. "Nice try, grass."' : 'Par. Nobody bends today.'; }
    else { head = name(s, h.par).replace(/^DOUBLE$/, 'DOUBLE BOGEY'); who = this.hero; mood = d < 0 ? 'happy' : d === 0 ? 'calm' : 'sad'; const Q = LINES[this.hero].hole; quote = d < 0 ? Q.under(pick(LINES.spirit.lose)) : d === 0 ? Q.par() : Q.over(pick(LINES.spirit.win)); if (this.over === 4) rec.strokes = h.par + 4; }
    this.paused = true; this.canResume = false; this.keepRound(); const last = i === R.len - 1, nx = H[i + 1], thru = this.rec.reduce((a, r, k) => a + r.strokes - H[k].par, 0), up = this.rec.reduce((a, r) => a + r.win, 0), stats = [c ? (up ? `${up > 0 ? 'Course' : 'Ren'} leads by ${Math.abs(up)}` : 'All square') : `${fmt(thru)} thru ${i + 1}`, nx ? `Next: ${nx.name}, par ${nx.par}` : `Round par ${R.par}`]; const btns = R.date ? [['next', last ? 'Final results' : 'Next hole', 1]] : [['again', 'Replay hole'], ['next', last ? 'Final results' : 'Next hole', 1]]; return new Promise((ok) => { const go = (v) => { this.paused = false; this.ui.closeScreen(); audio.play('tap'); ok(v); }; this.ui.result({ who, mood, form: this.form, head, quote, stats, card: this.ui.card(R, this.rec, this.mode, i), btns }); this.ui.bind({ next: () => go('next'), ...(R.date ? {} : { again: () => { this.rec.length = i; this.keepRound(); go('again'); } }) }); });
  }
  finalResult() {
    const c = this.mode === 'course', R = this.rec, S = this.stat, N = this.round, best = N.date ? NO_BEST : (this.best[N.id] ||= {}), end = wrapUp(this); this.playing = false; this.state = 'final'; if (!N.date && !this.pvp) clearSave(store); let head, who, mood, quote, rank; const stats = [];
    if (c) { const w = R.filter((r) => r.win > 0).length, l = R.filter((r) => r.win < 0).length; rank = courseRank(w, l, N.len); head = w > l ? 'The Course prevails!' : w === l ? 'All square' : 'Ren conquers you'; who = w >= l ? 'spirit' : 'ren'; mood = w > l ? 'power' : w === l ? 'calm' : 'happy'; quote = w > l ? 'Every blade of grass is laughing.' : w === l ? 'The turf nods. Ren nods back.' : 'A pin flag, a grin, and a long walk home for the grass.'; if (best.course == null || w > best.course) { best.course = w; stats.push('New best!'); } stats.push(`Powers cast: ${S.casts}`, `Perfect timings: ${S.timed}`, `Breakdowns: ${R.filter((r) => r.broke).length}`); }
    else { const d = R.reduce((a, r, i) => a + r.strokes - N.holes[i].par, 0), even = evenish(N.len); rank = golferRank(d, N.len); head = `Round: ${fmt(d)}`; who = this.hero; mood = d < 0 ? 'happy' : d <= even ? 'calm' : 'sad'; const Q = LINES[this.hero].round; quote = d < 0 ? Q.under : d <= even ? Q.even : Q.over; if (best.golfer == null || d < best.golfer) { best.golfer = d; stats.push('New best!'); } stats.push(`Longest drive: ${yards(S.best)}y`, `Perfect strikes: ${S.perfect}`, `Counters: ${S.counters}`, `Penalties: ${S.penal}`); }
    store.set('fs-bests', this.best); audio.play(rank < 'C' || rank === 'S' ? 'win' : 'lose'); if (rank < 'C' || rank === 'S') audio.play('cheer'); this.me.react(who === 'spirit' ? 'sad' : 'cheer'); this.rig = this.rigFace(); this.ui.result({ who, mood, form: this.form, head, quote, stats: [`Rank ${rank}`, N.label, `${DIFF[this.diff].name}`, ...stats, ...end.stats], card: this.ui.card(N, R, this.mode, -1), btns: [['title', 'Title'], ['swap', c ? 'Play as Golfer' : 'Play as Course'], ['again', 'Play again', 1]] });
    this.ui.bind({ title: () => this.toTitle(), again: () => this.begin(this.mode), swap: () => this.begin(c ? 'golfer' : 'course') }); mountShare(this.ui.scr, end.text);
  }

  // ================= CAMERA RIGS ================= each returns {p,l,f,k}
  get tall() { return this.W2 < this.H2 * 0.8; }
  get low() { return this.H2 < 540; } // a phone on its side: stand back a little, or the power bar covers the ball
  safe(p, up = 0.9) { const T = this.W.T; p.y = Math.max(p.y, Math.max(T.height(p.x, p.z), T.level) + up); return p; }
  treeBlocked(cx, cy, cz, ox, oy, oz) {
    for (const k of [0, 0.3, 0.6]) {
      const x = lerp(cx, ox, k), y = lerp(cy, oy, k), z = lerp(cz, oz, k), n = this.W.treesNear(x, z);
      if (!n) continue;
      for (const t of n) {
        if (t.grow < 0.25) continue;
        const d = hyp(x - t.x, z - t.z);
        if (d < t.tr + 0.75 && y < t.y + t.cy * t.grow + 0.5) return true;
        if (d < t.R * t.grow * 0.95 && y > t.y + (t.cy - t.ch) * t.grow - 0.6 && y < t.y + (t.cy + t.ch) * t.grow + 0.4) return true;
      }
    }
    return false;
  }
  clearCam(o, dir, dist, up, side, minD = 4.2) {
    const rx = -dir.z, rz = dir.x, oy = o.y + 1.1;
    const tries = [[dist, up, side], [dist, up + 0.9, side], [dist, up + 0.35, side + 1.5], [dist, up + 0.35, side - 1.5]];
    for (let d = dist - 0.8; d >= minD; d -= 0.8) tries.push([d, up, side]);
    for (const [d, u, s] of tries) {
      const p = this.safe(V(o.x - dir.x * d + rx * s, o.y + u, o.z - dir.z * d + rz * s));
      if (!this.treeBlocked(p.x, p.y, p.z, o.x, oy, o.z)) return p;
    }
    return this.safe(V(o.x - dir.x * dist + rx * side, o.y + up + 0.6, o.z - dir.z * dist + rz * side));
  }
  scout(b, a, L) { const D = hyp(L.x - b.x, L.z - b.z), back = clamp(D * 0.42, 9, this.tall ? 62 : 50), up = clamp(D * 0.24, 5, 36), y = Math.max(this.W.T.height(L.x, L.z), this.W.T.level); return { p: this.safe(V(L.x - a.x * back, y + up, L.z - a.z * back), 4), l: V(L.x + a.x * 6, y - (this.tall ? 4 : 1), L.z + a.z * 6), f: this.tall ? 62 : 50, k: 3.6 }; }
  // The golfer's Scout view looks down more steeply, so near and far are easy to tell apart when dragging.
  // Portrait stands further back: a narrow screen needs a wider strip of course for a finger to have real left and right travel.
  rigScout() { const { x, z, a, D } = this.sc, putt = this.club === 'putter', back = putt ? clamp(D * 0.8, 3.6, 13) : this.tall ? clamp(D * 0.42, 10, 66) : clamp(D * 0.36, 9, 56), up = back * (putt ? 0.85 : 0.8), y = Math.max(this.W.T.height(x, z), this.W.T.level), low = this.tall ? 0.1 : 0.05; return { p: this.safe(V(x - a.x * back, y + up, z - a.z * back), putt ? 2 : 4), l: V(x, y - back * low, z), f: this.tall ? 60 : 48, k: 4.5 }; }
  rigAddress(snap) { return () => { const b = this.ball, a = { x: Math.sin(this.aim), z: -Math.cos(this.aim) }, putt = this.club === 'putter', k = snap ? 99 : 9; snap = false; if (this.view && this.sc) return this.hold ? { p: this.cp, l: this.cl, f: this.fov, k: 1 } : this.rigScout(); const T = this.tall; const d = putt ? (T ? 4.6 : 3.5) : T ? 6.4 : this.low ? 6.3 : 5.2, up = putt ? (T ? 2.3 : 1.75) : T ? 2.7 : 2.15, rx = -a.z, rz = a.x, s = putt ? 0.35 : T ? 0.1 : 0.75, pd = pinDist(this.W, b), lk = putt ? Math.min(pd * 0.55, 6) : 22; return { p: this.clearCam(b, a, d, up, s, putt ? 3.2 : 4.2), l: V(b.x + a.x * lk + rx * s * 0.3, putt ? b.y + (T ? -0.3 : 0.05) : Math.max(b.y - 0.9, lerp(b.y, this.W.T.height(b.x + a.x * lk, b.z + a.z * lk), 0.35)) + (T ? 0.1 : 0.9), b.z + a.z * lk + rz * s * 0.3), f: T ? 62 : 50, k }; }; }
  rigRen(snap) { let t = 0; return (dt) => { t += dt; const k = snap ? 99 : 4; snap = false; const b = this.ball, a = { x: Math.sin(this.aim), z: -Math.cos(this.aim) }, putt = this.club === 'putter' && this.phase !== 'read'; if (this.view && this.plan) return this.scout(b, a, this.landP); if (this.phase === 'read') { const q = Math.atan2(this.W.T.pin.x - b.x, -(this.W.T.pin.z - b.z)); a.x = Math.sin(q); a.z = -Math.cos(q); } const T = this.tall, d = putt ? (T ? 5.2 : 4.4) : T ? 7 : 6, s = 1.1 + Math.sin(t * 0.3) * 0.4; return { p: this.clearCam(b, a, d, putt ? 2.7 : 2.6, s, putt ? 3.4 : 4.5), l: V(b.x + a.x * (putt ? 3.4 : 12), b.y + (putt ? 0.1 : 0.8), b.z + a.z * (putt ? 3.4 : 12)), f: T ? 62 : 50, k }; }; }
  rigSwing() { let first = true, t = 0; return (dt) => { t += dt; const k = first ? 99 : 5; first = false; const b = this.ball, a = { x: Math.sin(this.aim), z: -Math.cos(this.aim) }, rx = -a.z, rz = a.x, z = 3.3 - t * 0.45, T = this.tall; if (this.view) return this.scout(b, a, this.landP); return { p: this.safe(V(b.x + rx * z * 0.72 + a.x * z * 0.8, b.y + 0.75, b.z + rz * z * 0.72 + a.z * z * 0.8), 0.4), l: V(b.x - rx * 0.55, b.y + (T ? 1.75 : 1.3), b.z - rz * 0.55), f: T ? 60 : 46, k }; }; }
  rigFlight() { const b0 = { ...this.shotFrom }, dir = { x: Math.sin(this.shot.aim), z: -Math.cos(this.shot.aim) }; let t = 0, cut = this.mode === 'course'; return (dt) => { t += dt; const b = this.ball, h = hyp(b.vx, b.vz); if (h > 4) { dir.x = damp(dir.x, b.vx / h, 1.6, dt); dir.z = damp(dir.z, b.vz / h, 1.6, dt); } if (t < 0.42 && !cut) return { p: this.safe(V(b0.x - dir.x * 5.4 - dir.z * 0.7, b0.y + 1.7, b0.z - dir.z * 5.4 + dir.x * 0.7)), l: V(b.x, b.y, b.z), f: 58, k: 12 }; const roll = b.mode !== 'air', back = roll ? 6 : 11, up = roll ? 2.8 : clamp(4 - b.vy * 0.12, 1.5, 7); const o = { p: this.safe(V(b.x - dir.x * back, b.y + up, b.z - dir.z * back), 1.4), l: V(b.x + dir.x * (roll ? 1 : 7), b.y - (roll ? 0 : 0.8), b.z + dir.z * (roll ? 1 : 7)), f: this.tall ? 64 : 56, k: cut ? 99 : 5.5 }; cut = false; return o; }; }
  rigPutt() { const a = { x: Math.sin(this.aim), z: -Math.cos(this.aim) }; let first = this.mode === 'course'; return () => { const b = this.ball, p = this.W.T.pin, d = pinDist(this.W, b), near = smooth(3.5, 0.6, d), k = first ? 99 : 3.2; first = false; const o = { p: this.safe(V(b.x - a.x * lerp(3.4, 2.1, near) - a.z * 1.25, b.y + lerp(1.9, 1.15, near), b.z - a.z * lerp(3.4, 2.1, near) + a.x * 1.25), 0.6), l: V(lerp(b.x, p.x, 0.45), b.y, lerp(b.z, p.z, 0.45)), f: this.tall ? 60 : 50, k }; if (d < 1 && hyp(b.vx, b.vz) < 2.2 && this.phase === 'fly') this.scale = 0.5; else if (!this.counterCb) this.scale = 1; return o; }; }
  // Snap in tight on the cup for the freeze, then spring back to frame cup and golfer together. Runs on real time, so it moves during hitstop.
  rigCup(k) { let t = 0; const hit = [0.2, 0.26, 0.34, 0.42, 0.52][k]; return (dt) => {
    t += dt; const p = this.W.T.pin, y = this.W.T.height(p.x, p.z), A = this.cupA, T = this.tall, q = clamp(t / hit), at = (r, h, turn) => { const c = Math.cos(turn), s = Math.sin(turn); return this.safe(V(p.x - (A.x * c - A.z * s) * r, y + h, p.z - (A.x * s + A.z * c) * r), 0.35); };
    if (q < 1) return { p: at(lerp(1.9, 1.35, easeOut(q)), lerp(1.15, 0.8, easeOut(q)), 0.5), l: V(p.x, y + 0.02, p.z), f: T ? 52 : 40, k: 99 };
    const u = t - hit; return { p: at((T ? 4.3 : 3.7) + u * 0.12, (T ? 1.75 : 1.35) + u * 0.05, 0.5 + u * 0.05), l: V(p.x + A.x * 0.5, y + (T ? 1.3 : 0.98), p.z + A.z * 0.5), f: T ? 58 : 50, k: 7 }; }; }
  rigFace() { let t = 0, f = true; return (dt) => { t += dt; const g = this.me.root.position, a = Math.PI - (this.aim || 0) - 1.9 + t * 0.12, r = this.tall ? 3.6 : 2.9, k = f ? 99 : 3; f = false; return { p: this.safe(V(g.x + Math.sin(a) * r, g.y + 1.3, g.z + Math.cos(a) * r), 0.5), l: V(g.x, g.y + 1.05, g.z), f: 48, k }; }; }

  // ================= FRAME =================
  update(raw) {
    audio.tick(); if (this.paused || !this.W) { this.idleDt = raw; return; }
    let dt = raw; if (this.stop > 0) { this.stop -= raw; dt = raw * 0.04; } else dt = raw * this.scale; this.t += dt; const W = this.W, b = this.ball;
    if (this.phase === 'aim') { const n = (this.nud || 0) + (this.keys.arrowright ? 1 : 0) - (this.keys.arrowleft ? 1 : 0); if (n && !this.g.phase && this.mode === 'golfer') { this.aim += n * dt * (this.club === 'putter' ? 0.1 : 0.24) * (this.keys.shift ? 0.3 : 1); this.dirty = true; } const m = (this.keys.arrowup ? 1 : 0) - (this.keys.arrowdown ? 1 : 0); if (m && !this.g.phase && this.mode === 'golfer') this.moreRange(m * dt * (this.keys.shift ? 0.07 : 0.24)); this.dragTick(raw); }
    if (this.mode === 'course' && this.playing) { const n = (this.keys.d || this.keys.arrowright ? 1 : 0) - (this.keys.a || this.keys.arrowleft ? 1 : 0); if (n && this.flowDir) { const a = Math.atan2(this.flowDir.x, -this.flowDir.z) + n * dt * 2.6; this.flowDir = { x: Math.sin(a), z: -Math.cos(a) }; this.flowSet = true; } }
    this.gaugeTick(dt); this.tickWaits(dt);
    if (this.cupT != null) this.cupT += dt; if (this.phase === 'fly' && b.mode !== 'done') { this.acc += dt; let n = 0; while (this.acc >= DT && b.mode !== 'done' && n++ < 24) { this.acc -= DT; (this.pvp?.step || step)(b, W, (t, d) => this.ballEvent(t, d)); if (n % 2 === 0 || b.mode === 'done') this.tr.push(b.x, b.y + 0.05, b.z); } if (this.tr.length > 270) this.tr.splice(0, this.tr.length - 270); this.trail.set(this.tr); this.finT += dt; }
    if (this.phase === 'fly') { const k = clamp(this.finT / (this.shot.club === 'putter' ? 0.5 : 0.42)); this.me.pose.swing = this.fin * easeOut(k); if (this.finT > 1.7 && this.me.pose.react == null && this.shot.club !== 'putter') this.me.pose.swing = this.fin; }
    if (this.playing && this.phase && this.phase !== 'intro') { const w0 = W.wind.x; W.update(dt); void w0; const gating = this.mode === 'golfer' ? this.phase === 'aim' || this.phase === 'fly' : ['read', 'ready', 'swing', 'fly', 'after'].includes(this.phase); if (gating) this.sp.update(this.mode === 'golfer' && this.phase === 'aim' && this.g.phase ? 0 : dt); if (this.mode === 'course' && !this.pvp && W.rainT > 0 && this.phase !== 'over') this.comp = clamp(this.comp - 0.35 * dt, 0, 100); if (b.mode !== 'roll' && b.mode !== 'air' && b.result !== 'water') b.y = b.result === 'cup' ? W.T.height(b.x, b.z) - 0.12 : W.T.height(b.x, b.z); } else W.update(dt * 0.0001);
    if (this.mode === 'golfer' && this.phase === 'aim') { if (W.version !== this.wv) { this.wv = W.version; if (this.diff === 0 || W.bunkers.length + W.patches.length || this.hadWell) this.dirty = true; this.hadWell = W.wells.length; if (this.hadWell) this.dirty = true; }
      if (this.spOn && Math.abs(W.wind.x - this.sawX) + Math.abs(W.wind.z - this.sawZ) + Math.abs(W.rain - this.sawR) > 0.02) this.dirty = true; if (this.dirty) { this.sawX = W.wind.x; this.sawZ = W.wind.z; this.sawR = W.rain; } // an armed shot keeps up with the weather
      const hz = W.bunkers.some((q) => q.grow < 1) || W.wells.some((q) => q.grow < 1) || W.tilt.x !== this._tx; this._tx = W.tilt.x; if ((this.dirty || hz || this.hadHz) && !this.g.phase) { this.dirty = false; this.preview(); this.placeGolfer(this.me, this.aim); } this.hadHz = hz; /* once more when it stops growing */ }
    // decals for course mode
    if (this.mode === 'course' && this.playing) { const on = ['ready', 'swing'].includes(this.phase); if (on && this.landP) this.HS.decal(0, this.landP.x, this.landP.z, this.club === 'putter' ? 0.55 : 4, '#ffffff', 0.95, 0); else this.HS.noDecal(0); const rt = this.ret && ['read', 'ready', 'swing', 'fly'].includes(this.phase); if (rt) { const R = this.club === 'putter' ? 1.3 : 6; this.HS.decal(1, this.ret.x, this.ret.z, R, '#ff4fd8', 1, 1); if (this.flowDir) { const p = [], L = R * 2.2; for (let i = 0; i <= 14; i++) { const q = i / 14, x = this.ret.x + this.flowDir.x * L * (0.35 + q), z = this.ret.z + this.flowDir.z * L * (0.35 + q); p.push(x, W.T.height(x, z) + 0.25 + Math.sin(q * 3.14) * L * 0.08, z); } this.flow.set(p); } } else { this.HS.noDecal(1); this.flow.set([]); } }
    this.HS.tu.uGrid.value = damp(this.HS.tu.uGrid.value, this.playing && !this.hc && ((this.club === 'putter' && this.phase !== 'after') || (this.mode === 'course' && this.warpOk())) ? 1 : 0, 5, dt);
    for (const k in this.golfers) if (this.golfers[k].root.visible || this.golfers[k] === this.me) this.golfers[k].update(dt);
    if (this.soft()) { this.bolt = 0; U.uFlash.value = 0; }
    else if (this.bolt > 0) { this.bolt -= dt * 1.6; U.uFlash.value = this.bolt > 0.75 || (this.bolt > 0.35 && this.bolt < 0.5) ? 0.8 * this.bolt : 0; } else { U.uFlash.value = 0; if (W.rainT > 0 && Math.random() < dt * 0.16) { this.bolt = 0.8; audio.play('thunder'); } }
    audio.weather(hyp(W.wind.x, W.wind.z), W.rain); this.P.update(dt, this.cam, W.wind); if (this.phase === 'fly' && b.mode === 'air' && !b.sig && Math.random() < dt * 40) this.P.add({ x: b.x, y: b.y, z: b.z, g: -1, size: 0.06, grow: 0.1, life: 0.5, shape: 'star', color: this.trail.mat.uniforms.uCol2.value.getHex(), spin: 5 });
    this.spiritFx(dt); this.camera(raw); if (this.playing && this.phase) this.refreshHud();
  }
  // Everything the deeper powers and Signature Shots draw: ground rings, veil, decoys, petals and embers.
  spiritFx(dt) {
    const W = this.W, b = this.ball, sg = SIGNATURES[this.hero], aim = this.mode === 'golfer' && this.phase === 'aim', charged = this.mode === 'golfer' && this.playing && (this.spOn || (this.phase === 'swing' && this.fx.lit(this.t)));
    this.fx.update({ t: this.t, dt, W, P: this.P, ball: b, at: this.landP, aim: this.aim || 0, sig: charged ? sg : null });
    if (charged && Math.random() < dt * 16) sigAura(this.P, sg, b); if (this.phase === 'fly' && b.sig && b.mode === 'air' && Math.random() < dt * 60) sigTrail(this.P, b.sig, b);
    const fog = this.playing && W.misted && this.landP && ['aim', 'ready'].includes(this.phase); for (const k of [0, 1]) { if (!fog) { this.HS.noDecal(2 + k); continue; } const q = this.fx.decoy(k, this.landP, b, this.t); this.HS.decal(2 + k, q.x, q.z, q.r, aim ? '#fff04a' : '#ffffff', 0.8 * W.fog, 0); }
    if (aim) this.arc.mat.uniforms.uA.value = lerp(0.95, 0.4, W.fog);
  }
  camera(dt) {
    if (!this.rig) return; const o = this.rig(dt); const k = 1 - Math.exp(-o.k * dt); if (o.k >= 99) { this.cp.copy(o.p); this.cl.copy(o.l); this.fov = o.f; } else { this.cp.lerp(o.p, k); this.cl.lerp(o.l, Math.min(1, k * 1.25)); this.fov = lerp(this.fov, o.f, k); }
    if (this.playing) this.safe(this.cp, 0.35); this.trauma = Math.max(0, this.trauma - dt * 1.5); this.shT += dt * 30; const s = this.soft() ? 0 : this.trauma ** 2, c = this.cam; c.position.copy(this.cp); c.fov = this.fov; c.up.set(0, 1, 0); c.lookAt(this.cl); this._look = (this._look || V()).copy(this.cl).sub(this.cp).normalize(); c.rotateZ(0.05 * s * Math.sin(this.shT * 1.1)); c.rotateX(0.018 * s * Math.sin(this.shT * 2.3)); c.rotateY(0.018 * s * Math.sin(this.shT * 1.7)); const tee = this.mode === 'golfer' && ['aim', 'swing'].includes(this.phase) && this.club !== 'putter' && !this.view, up = !this.playing ? 0 : this.tall ? 0.105 : tee ? (this.low ? 0.105 : 0.072) : this.low ? 0.05 : 0.045; this.lift = o.k >= 99 || this.lift == null ? up : lerp(this.lift, up, 1 - Math.exp(-7 * dt)); const sh = this.playing ? this.lift * this.H2 : 0; /* lifts the picture clear of the controls */ if (sh) c.setViewOffset(this.W2, this.H2, 0, sh, this.W2, this.H2); else c.clearViewOffset(); c.updateProjectionMatrix(); c.updateMatrixWorld();
  }
  render() {
    if (!this.HS) return; const b = this.ball, c = this.cam; U.uPx.value = (2 * Math.tan((c.fov * Math.PI) / 360)) / this.H2; const d = hyp(c.position.x - b.x, c.position.y - b.y, c.position.z - b.z), r = Math.max(0.055, d * U.uPx.value * (this.phase === 'fly' ? 5.6 : 4.2)); this.ballMesh.scale.setScalar(r); this.ballMesh.position.set(b.x, b.y + r * 0.95, b.z); const inCup = b.mode === 'done' && b.result === 'cup'; if (inCup) { const q = this.cupT, j = Math.max(0, 1 - q * 3.5) * 0.09, R = 0.075; this.ballMesh.scale.setScalar(R); this.ballMesh.position.set(b.x + Math.cos(q * 34) * j, this.W.T.height(b.x, b.z) + R * 0.9 - q * 0.5, b.z + Math.sin(q * 34) * j); } this.ballMesh.visible = !(b.mode === 'done' && (b.result === 'water' || (inCup && this.cupT > 0.34))); const gy = this.W.T.height(b.x, b.z), alt = b.y - gy; this.ballSh.visible = this.ballMesh.visible && !inCup && gy > this.W.T.level - 0.1; this.ballSh.position.set(b.x, gy + 0.03, b.z); this.ballSh.scale.setScalar(r * (1.15 + Math.min(alt, 30) * 0.03));
    const pd = hyp(c.position.x - this.W.T.pin.x, c.position.z - this.W.T.pin.z); this.HS.beacon.material.uniforms.uA.value = this.playing ? smooth(10, 40, pd) : 0; const s = clamp(pd * 0.02, 0.66, 3.2); if (this.me && this.playing) { const g = this.me.root.position; this.me.root.visible = hyp(g.x - c.position.x, g.z - c.position.z) > (this.phase === 'fly' && this.shot?.club !== 'putter' ? 3 : 1.75); } /* out of the way as the camera races past after the ball */ this.HS.pole.scale.set(s, s, s); this.HS.pole.visible = !(this.ball.result === 'cup' && this.ball.mode === 'done');
    if (this.playing && !this.view && this.me && ['aim', 'read', 'ready', 'swing'].includes(this.phase)) { const g = this.me.root.position; U.uCamFocus.value.set((g.x + b.x) * 0.5, b.y + 1.15, (g.z + b.z) * 0.5, 2.2); } else U.uCamFocus.value.w = 0;
    this.HS.update(this.paused ? (this.pt = (this.pt || this.t) + 0.016) : (this.pt = this.t), c); this.r.render(this.scene, c); this.speedLines();
  }
  speedLines() {
    const g = this.lctx, w = this.lines.width, h = this.lines.height; if (this.soft()) { if (this._ld) { g.clearRect(0, 0, w, h); this._ld = 0; } this.lineK = 0; return; } this.lineK = lerp(this.lineK, this.paused ? 0 : this.lineGoal, 0.12); if (this.lineK < 0.02) { if (this._ld) g.clearRect(0, 0, w, h); this._ld = 0; return; } this._ld = 1; g.clearRect(0, 0, w, h); const F = this.lineInk || (this.hc && this.phase === 'after') ? this.toScreen({ ...this.W.T.pin, y: this.W.T.height(this.W.T.pin.x, this.W.T.pin.z) }) : null, cx = F ? F.x : w / 2, cy = F ? F.y : h * 0.45, R = hyp(w, h) * 0.6, I = this.lineInk, n = Math.round((I ? 84 : 54) * Math.min(1, this.lineK * 1.3)); g.fillStyle = I ? '#1d1233' : '#fff'; g.globalAlpha = Math.min(I ? 0.95 : 0.85, this.lineK * 1.1); g.beginPath(); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, r0 = R * ((I ? 0.44 : 0.62) + Math.random() * 0.3), q = 0.004 + Math.random() * 0.012; g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a - q) * R * 1.4, cy + Math.sin(a - q) * R * 1.4); g.lineTo(cx + Math.cos(a + q) * R * 1.4, cy + Math.sin(a + q) * R * 1.4); } g.fill(); g.globalAlpha = 1;
  }
}
const lift = (p) => { const o = new Array(p.length); for (let i = 0; i < p.length; i += 3) { o[i] = p[i]; o[i + 1] = p[i + 1] + 0.12; o[i + 2] = p[i + 2]; } return o; };
