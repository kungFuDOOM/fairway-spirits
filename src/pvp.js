// Golfer vs. Course, two people: room codes, the online messages, whose turn it is, and the rules that keep two boards identical. DOM-free.
import { World, POWERS, POWER_IDS } from './world.js';
import { CLUB_IDS, DT, simulate } from './physics.js';
import { SIGNATURES, QUAKE } from './signatures.js';
import { LENGTHS } from './course.js';
import { HEROES } from './lines.js';
import { castPower } from './ai.js';
import { rng, lerp, hyp, clamp, smooth } from './util.js';

export const PROTOCOL = 3; // bump when a message changes shape: both players must run the same one
export const ROLES = ['golfer', 'course'];
export const other = (role) => (role === 'golfer' ? 'course' : 'golfer');

// ---- room codes ---- nothing that can be misread aloud or on a small screen: no 0 O 1 I L
export const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', CODE_LEN = 5;
const dice = (n) => { const c = globalThis.crypto; if (!c?.getRandomValues) return Math.floor(Math.random() * n); const a = new Uint32Array(1), top = Math.floor(2 ** 32 / n) * n; do c.getRandomValues(a); while (a[0] >= top); return a[0] % n; };
export const makeCode = (roll = dice) => Array.from({ length: CODE_LEN }, () => CODE_CHARS[roll(CODE_CHARS.length)]).join('');
export const validCode = (s) => typeof s === 'string' && s.length === CODE_LEN && [...s].every((c) => CODE_CHARS.includes(c));
// What someone typed or pasted (a code, a code with spaces, or the whole invite link), as far as it can be a code.
export const cleanCode = (s) => { const q = String(s ?? ''), link = /[?&]room=([^&#\s]*)/i.exec(q); return [...(link ? link[1] : q).toUpperCase()].filter((c) => CODE_CHARS.includes(c)).join('').slice(0, CODE_LEN); };
export const roomFromUrl = (url) => { const m = /[?&]room=([^&#]*)/i.exec(String(url ?? '')); if (!m) return null; let s = m[1]; try { s = decodeURIComponent(s); } catch { return null; } s = s.trim().toUpperCase(); return validCode(s) ? s : null; };
export const pageUrl = (href) => String(href).split(/[?#]/)[0];
export const inviteUrl = (href, code) => `${pageUrl(href)}?room=${code}`;
export const newSeed = () => 1 + dice(2 ** 31 - 2);

// ---- messages ----
// Each is a plain object { t, ...fields }. Nothing from the other side is used until it has been through decode(), which copies only known fields with sane values.
const num = (lo, hi) => (v) => typeof v === 'number' && Number.isFinite(v) && v >= lo && v <= hi, int = (lo, hi) => { const f = num(lo, hi); return (v) => f(v) && Number.isInteger(v); };
const one = (list) => (v) => list.includes(v), flag = (v) => typeof v === 'boolean', opt = (f) => Object.assign((v) => v === undefined || f(v), { opt: 1 });
const M = num(-5000, 5000), UNIT = num(-1.001, 1.001), hole = int(0, 17), seed = int(1, 2 ** 31), round = { len: one(LENGTHS), back: flag }, RESULTS = ['rest', 'cup', 'water', 'ob'];
export const SCHEMA = {
  hello: { v: int(0, 1e6) }, full: {}, ping: {}, bye: {},
  lobby: { role: one(ROLES), ...round, hero: one(HEROES), diff: int(0, 2) },            // host: the terms of the match
  pick: { hero: one(HEROES) }, ready: { on: flag },                                     // guest: who I play, and that I am ready
  start: { seed, role: one(ROLES), ...round, hero: one(HEROES), diff: int(0, 2) },      // host: tee off
  hole: { i: hole, seed, angle: num(-50, 50), speed: num(0, 60) },                      // host: before each hole
  cast: { id: one(POWER_IDS), x: M, z: M, dx: UNIT, dz: UNIT, energy: num(0, 100) },    // Course: a power, where it really landed
  lock: { stroke: int(1, 40), casts: int(0, 40) },                                      // Course: over to the golfer
  shot: {                                                                               // Golfer: the swing, and where it ends
    stroke: int(1, 40), x: M, z: M, power: num(0, 100),
    shot: { club: one(CLUB_IDS), power: num(0, 2), aim: num(-50, 50), range: num(0, 500), spinX: opt(num(-2, 2)), spinY: opt(num(-2, 2)), curve: opt(num(-3, 3)), sig: opt(one(Object.keys(SIGNATURES))), style: opt(one(HEROES)) },
    grade: { perfect: flag, good: flag, spirit: flag, err: num(-1, 1) }, end: { x: M, z: M, result: one(RESULTS), cx: opt(M), cz: opt(M) }, // cx, cz: where an Earthshaker broke the ground
  },
  score: { i: hole, strokes: int(1, 40) }, next: { i: hole }, rematch: {},
};
const tidy = (v, spec) => {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) return null; const o = {};
  for (const k in spec) { const f = spec[k], x = Object.hasOwn(v, k) ? v[k] : undefined; if (typeof f === 'object') { const q = tidy(x, f); if (!q) return null; o[k] = q; } else if (!f(x)) return null; else if (x !== undefined) o[k] = x; }
  return o;
};
export function decode(raw) {
  let m = raw; if (typeof raw === 'string') { if (raw.length > 4096) return null; try { m = JSON.parse(raw); } catch { return null; } }
  if (typeof m !== 'object' || m === null || typeof m.t !== 'string' || !Object.hasOwn(SCHEMA, m.t)) return null;
  const o = tidy(m, SCHEMA[m.t]); return o && { t: m.t, ...o };
}
export function encode(t, data = {}) { const m = decode({ ...data, t }); if (!m) throw new Error(`pvp: bad "${t}" message ${JSON.stringify(data)}`); return JSON.stringify(m); }

// Messages wait here, in order, until the game gets to the moment they belong to. One player's phone may well be a whole ball flight behind the other's.
export class Inbox {
  constructor() { this.q = []; this.w = null; }
  push(m) { if (!this.w) return void this.q.push(m); if (this.w.types.includes(m.t)) { const w = this.w; this.w = null; w.ok(m); } }
  take(...types) { return new Promise((ok) => { this.w = null; while (this.q.length) { const m = this.q.shift(); if (types.includes(m.t)) return ok(m); } this.w = { types, ok }; }); }
  idle() { this.w = null; } // stop listening, keep the post
  clear() { this.q = []; this.w = null; }
}

// ---- turn order ----
// hole > (hand over) > prep > (hand over) > aim > flight > back to prep, or > card once the ball is holed. Hand-overs only exist when one device is passed around.
const FLOW = {
  hole: { tee: 'prep' }, 'pass-course': { ready: 'prep' }, prep: { cast: 'prep', lock: 'aim' }, 'pass-golfer': { ready: 'aim' },
  aim: { shot: 'flight' }, flight: { rest: 'prep', holed: 'card' }, card: { next: 'hole' }, final: { rematch: 'hole' },
};
const PASS = { tee: 'pass-course', rest: 'pass-course', lock: 'pass-golfer' };
export class Match {
  constructor({ local = false, role = 'golfer', pars }) { this.local = local; this.role = role; this.pars = pars; this.reset(); }
  reset() { this.phase = 'hole'; this.hole = 0; this.stroke = 1; this.casts = 0; this.rec = []; }
  // Whose move it is, and (sharing one device) who should be holding it.
  get turn() { return { 'pass-course': 'course', prep: 'course', 'pass-golfer': 'golfer', aim: 'golfer', flight: 'golfer' }[this.phase] || null; }
  plays(role) { return this.local || this.role === role; }
  can(ev) { return !!FLOW[this.phase]?.[ev]; }
  do(ev, strokes) {
    if (!this.can(ev)) throw new Error(`pvp: "${ev}" makes no sense during ${this.phase}`);
    const to = (this.local && PASS[ev]) || FLOW[this.phase][ev];
    if (ev === 'tee') { this.stroke = 1; this.casts = 0; } else if (ev === 'cast') this.casts++; else if (ev === 'rest') { this.stroke = strokes + 1; this.casts = 0; }
    else if (ev === 'holed') this.rec[this.hole] = scoreHole(strokes, this.pars[this.hole]);
    else if (ev === 'next') { if (this.hole + 1 >= this.pars.length) return (this.phase = 'final'); this.hole++; } else if (ev === 'rematch') this.reset();
    return (this.phase = to);
  }
}

// ---- scoring ---- par or better takes the hole for the golfer, anything over par feeds the Course. `win` is 1 for the Course, as on the solo card.
export const scoreHole = (strokes, par) => ({ strokes, win: strokes > par ? 1 : -1, broke: false, over: false });
export function tally(rec) { const n = (w) => rec.filter((r) => r && r.win === w).length, golfer = n(-1), course = n(1); return { golfer, course, winner: golfer > course ? 'golfer' : course > golfer ? 'course' : null }; }

// ---- the board ----
// Every stroke the Course gets energy, not every second, so nobody gains by dawdling. Timed powers last for exactly the next shot.
export const ENERGY = { start: 60, turn: 30 };
export function windFor(h, seed, i) { const r = rng(seed + i * 7919); return { angle: h.wind.angle + (r() - 0.5) * 0.9, speed: h.wind.speed * (0.85 + r() * 0.3) }; }
export function setWind(W, { angle, speed }) { W.baseWind = { x: Math.sin(angle) * speed, z: -Math.cos(angle) * speed }; W.wind = { ...W.baseWind }; }
// Take over a world's clock: hazards still grow on screen, but nothing runs out while players think, and nothing at all moves while it is `still`.
export function stageWorld(W) {
  const s = { still: false };
  W.update = (dt) => { if (s.still) return W.haze(dt); hold(W); World.prototype.update.call(W, dt); }; return s; // mist is only for show, so it may always drift in and out
}
function hold(W) {
  if (W.gust) W.gust.t = POWERS.gale.dur; if (W.tiltT > 0) W.tiltT = POWERS.warp.dur; if (W.rainT > 0) W.rainT = POWERS.tempest.dur;
  for (const w of W.wells) w.t = w.dur; if (W.mistT > 0) W.mistT = POWERS.mist.dur;
}
export function expire(W) { W.gust = null; W.guard = 1; W.tiltGoal = { x: 0, z: 0 }; W.tiltT = 0; W.rainT = 0; W.wells.length = 0; W.mistT = 0; }
// Jump every easing effect to where it is heading. After this the board depends only on what was cast, never on frame rates, so both devices agree on it.
export function settle(W) {
  hold(W); for (const b of W.bunkers) { b.grow = b.target; W.reheight(W.rectOf(b.x, b.z, b.r + 9)); }
  for (const p of W.patches) { p.grow = p.target; for (const t of p.trees) t.grow = p.grow; }
  for (const w of W.wells) w.grow = 1;
  World.prototype.update.call(W, 0); // clears away whatever was on its way out
  W.wind = W.gust ? { x: W.gust.x, z: W.gust.z } : { ...W.baseWind }; W.rain = W.rainT > 0 ? 1 : W.hole.rainy || 0; W.tilt = { ...W.tiltGoal }; W.reheight(W.greenRect);
  for (const t of W.dynTrees) t.y = W.T.height(t.x, t.z);
}
// Play back a power the other player cast. The spot is already legal, so it is used as it is.
export function applyCast(W, m, ball) {
  W.legalSpot = (x, z) => ({ x, z }); try { return castPower(W, m.id, { target: { x: m.x, z: m.z }, dir: { x: m.dx, z: m.dz }, avoid: ball }); } finally { delete W.legalSpot; }
}

// ---- the shot ----
const MAX_T = 60;
export function outcome(W, ball, shot) { const { b, result } = simulate(W, ball, shot, null, MAX_T); return { x: b.x, z: b.z, result, ...(b.crater && { cx: b.crater.x, cz: b.crater.z }) }; }
// The ball is down: break the ground where the golfer's device says it broke, so craters match on both boards.
export function crater(W, end) { if (end.cx != null && end.cz != null) W.shatter({ x: end.cx, z: end.cz, r: QUAKE.r }); }
// The golfer's device decides where a ball ends. Normally this one works out the same flight and returns null: just play it.
// If the two browsers ever disagree, it returns a stand-in for physics step() that bends the local flight to the agreed ending.
export function follow(W, ball, shot, end) {
  const path = [], s = simulate(W, ball, shot, path, MAX_T); if (s.result === end.result && hyp(s.b.x - end.x, s.b.z - end.z) < 0.02) return null;
  const n = path.length / 3 - 1, dx = end.x - path[n * 3], dz = end.z - path[n * 3 + 2]; let i = 0;
  return (b, w, ev) => {
    b.t += DT; const u = Math.min(n, ++i / 6), k = Math.min(n - 1, Math.floor(u)), f = clamp(u - k), q = smooth(0, 1, u / (n || 1)), at = (c) => (n ? lerp(path[k * 3 + c], path[k * 3 + 3 + c], f) : path[c]);
    const x = at(0) + dx * q, z = at(2) + dz * q, g = w.T.height(x, z), y = Math.max(at(1), g); b.vx = (x - b.x) / DT; b.vy = (y - b.y) / DT; b.vz = (z - b.z) / DT; b.x = x; b.y = y; b.z = z; b.mode = y > g + 0.08 ? 'air' : 'roll';
    if (u < n) return; b.x = end.x; b.z = end.z; b.y = w.T.height(end.x, end.z); b.vx = b.vy = b.vz = 0; b.mode = 'done'; b.result = end.result; ev && ev({ cup: 'cup', water: 'splash', ob: 'ob', rest: 'stop' }[end.result], {});
  };
}
