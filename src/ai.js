// Golfer planner + the Course's own mind. DOM-free.
import { simulate, CLUBS, SURF, CUP_R } from './physics.js';
import { POWERS } from './world.js';
import { clamp, lerp, hyp, gauss } from './util.js';
import { MIRE, BLOOM_GAP, WELL } from './course-powers.js';
import { clubCarry } from './style.js';

const LIE_COST = { fairway: 0, green: 0, rough: 0.28, sand: 0.5, mire: 0.4, jungle: 0.62, water: 1.6 };

export function strokesToGo(W, x, z, surf) {
  const T = W.T, d = hyp(x - T.pin.x, z - T.pin.z);
  if (surf === 'green') return d < 0.3 ? 1 : 1 + clamp(1 - Math.exp(-d / 7.5)) * 0.95 + d * 0.008;
  let s = 2.0 + d / 175 + (d > 218 ? 0.12 : 0);
  if (d > 12 && d < 40) s += 0.06;
  return s + LIE_COST[surf];
}
function cost(W, r, from) {
  if (r.result === 'cup') return 0;
  if (r.result === 'water' || r.result === 'ob') return 2.1 + strokesToGo(W, from.x, from.z, 'fairway') * 0.98;
  return strokesToGo(W, r.b.x, r.b.z, W.surface(r.b.x, r.b.z)) + (r.tree ? 0.15 : 0);
}

export const puttRange = (d) => (d < 5 ? 8 : d < 12 ? 18 : d < 24 ? 34 : 60);

// Generator so the browser can spread the work across frames.
export function* planShot(W, ball, skill = 1, style) {
  const T = W.T, surf = W.surface(ball.x, ball.z), dist = hyp(ball.x - T.pin.x, ball.z - T.pin.z);
  const pinAim = Math.atan2(T.pin.x - ball.x, -(T.pin.z - ball.z));
  if (surf === 'green' || (surf === 'fairway' && dist < 16)) {
    const range = puttRange(dist); let best = null;
    const spread = clamp(2.2 / dist + 0.16, 0.12, 0.6);
    for (const pass of [0, 1]) {
      const c0 = pass ? best.shot : { aim: pinAim, power: 0 }, na = pass ? 7 : 13, sp = pass ? spread / 6 : spread;
      for (let i = 0; i < na; i++) {
        const aim = c0.aim + ((i / (na - 1)) * 2 - 1) * sp;
        for (let j = 0; j < 9; j++) {
          const pd = pass ? c0.power * range + (j - 4) * 0.12 * (1 + dist * 0.04) : dist * (0.75 + j * 0.085) + 0.15 + j * 0.09;
          const power = clamp(pd / range, 0.01, 1.1), shot = { club: 'putter', aim, power, range };
          const r = simulate(W, ball, shot, null, 16);
          const end = hyp(r.b.x - T.pin.x, r.b.z - T.pin.z);
          const c = r.result === 'cup' ? -2 + Math.abs(pd - dist * 1.12) * 0.15 : end + (r.result === 'water' ? 20 : 0);
          if (!best || c < best.c) best = { shot, c, r };
        }
        yield;
      }
    }
    return finish(W, ball, best.shot, best);
  }
  const cands = [];
  const lie = SURF[surf].lie;
  for (const id of ['driver', 'iron', 'wedge']) {
    const c = CLUBS[id], carry = clubCarry(c.carry, style);
    if (id === 'driver' && surf !== 'fairway') continue;
    const L = id === 'wedge' && surf === 'sand' ? 0.9 : lie;
    if (id === 'wedge' && dist > carry * L * 2.4) continue; // the iron is always available, however bad the lie
    for (let a = -7; a <= 7; a++) {
      const aim = pinAim + a * 0.062 * (dist > 60 ? 1 : 0.7);
      const ps = new Set([1, 0.9]);
      for (const k of [0.8, 0.88, 0.95, 1.02]) { const p = (dist * k) / (carry * L); if (p < 1.05 && p > 0.12) ps.add(Math.round(p * 50) / 50); }
      if (dist > 170) { ps.add(0.8); ps.add(0.7); }
      for (const power of ps) { const shot = { club: id, aim, power, spinY: 0, style }; const r = simulate(W, ball, shot); cands.push({ shot, r, c: cost(W, r, ball) }); }
      yield;
    }
  }
  cands.sort((a, b) => a.c - b.c);
  let best = null;
  for (const c of cands.slice(0, 9)) { // risk-aware: average over plausible misses
    let s = c.c * 2;
    for (const [da, dp] of [[0.035, 0], [-0.035, 0], [0, 0.05], [0, -0.05], [0.02, -0.03], [-0.02, 0.03]]) { s += cost(W, simulate(W, ball, { ...c.shot, aim: c.shot.aim + da, power: c.shot.power + dp }), ball); }
    s /= 8; if (!best || s < best.s) best = { ...c, s }; yield;
  }
  void skill;
  return finish(W, ball, best.shot, best);
}
function finish(W, ball, shot) {
  const path = [], r = simulate(W, ball, shot, path);
  return { shot, path, land: r.land, end: { x: r.b.x, y: r.b.y, z: r.b.z }, result: r.result, apex: r.apex, wind: { ...W.wind }, tilt: { ...W.tilt } };
}
export function planNow(W, ball, skill, style) { const g = planShot(W, ball, skill, style); let r; do r = g.next(); while (!r.done); return r.value; }

// Turn intention into a human swing. comp 0..100, rattle = casts during the swing.
export function humanise(W, ball, plan, comp, rattle, skill, rnd = Math.random) {
  const surf = W.surface(ball.x, ball.z), c = CLUBS[plan.shot.club], s = { ...plan.shot };
  // A calm, skilled Ren partially compensates for a sudden gust or green warp cast after he planned.
  const poise = clamp((comp / 100) * ((skill - 0.62) / 0.64), 0, 1);
  const pw = plan.wind || W.baseWind, pt = plan.tilt || { x: 0, z: 0 };
  if (poise > 0.02) {
    if (s.club === 'putter') {
      if (hyp(W.tilt.x - pt.x, W.tilt.z - pt.z) > 0.005) {
        const pin = W.T.pin; let best = { aim: s.aim, power: s.power, d: 1e9 };
        for (let i = -5; i <= 5; i++) {
          const aim = s.aim + i * 0.14;
          for (const pm of [0.95, 1.08, 1.22]) {
            const power = clamp(s.power * pm, 0.02, 1.1);
            const r = simulate(W, ball, { ...s, aim, power }, null, 16);
            const d = r.result === 'cup' ? -1 : hyp(r.b.x - pin.x, r.b.z - pin.z) + (r.result === 'water' ? 20 : 0);
            if (d < best.d) best = { aim, power, d };
          }
        }
        s.aim = lerp(s.aim, best.aim, poise); s.power = lerp(s.power, best.power, poise);
      }
    } else {
      const dwx = W.wind.x - pw.x, dwz = W.wind.z - pw.z;
      if (hyp(dwx, dwz) > 0.5) {
        const fx = Math.sin(s.aim), fz = -Math.cos(s.aim), rx = Math.cos(s.aim), rz = Math.sin(s.aim);
        const cross = dwx * rx + dwz * rz, along = dwx * fx + dwz * fz;
        s.aim -= cross * 0.009 * poise;
        s.power = clamp(s.power * (1 - clamp(along * 0.011 * poise, -0.15, 0.15)), 0.05, 1.08);
      }
    }
  }
  const nerve = 1 + Math.pow(1 - comp / 100, 1.4) * 1.5 + rattle / Math.max(0.7, skill);
  const disp = SURF[surf].disp * c.disp;
  if (s.club === 'putter') {
    s.aim += gauss(rnd) * 0.011 * nerve / skill;
    s.power *= 1 + gauss(rnd) * 0.05 * nerve / skill;
  } else {
    const e = gauss(rnd) * 0.017 * nerve * disp / skill;
    s.aim += e; s.curve = clamp(gauss(rnd) * 0.05 * nerve * disp / skill, -0.6, 0.6);
    s.power *= 1 + clamp(gauss(rnd) * 0.026 * nerve * disp / skill, -0.28, 0.12);
  }
  s.quality = clamp(1 - Math.abs((s.power / plan.shot.power - 1) * 6) - Math.abs(s.aim - plan.shot.aim) * 12, 0, 1);
  return s;
}

// Course Spirit resource model, shared by the player-as-Course and the AI Course.
export class Spirit {
  constructor(o = {}) { this.max = 100; this.energy = o.start ?? 60; this.regen = o.regen ?? 3.4; this.cds = {}; for (const k in POWERS) this.cds[k] = 0; }
  update(dt) { this.energy = Math.min(this.max, this.energy + this.regen * dt); for (const k in this.cds) this.cds[k] = Math.max(0, this.cds[k] - dt); }
  cost(id, rush) { return Math.round(POWERS[id].cost * (rush && ['bunker', 'growth', 'undertow'].includes(id) ? 1.4 : 1)); }
  can(id, rush) { return this.cds[id] <= 0 && this.energy >= this.cost(id, rush); }
  spend(id, rush) { this.energy -= this.cost(id, rush); this.cds[id] = POWERS[id].cd; }
}

// Most harmful horizontal direction for a power given the planned shot.
export function harmDir(W, ball, plan) {
  const T = W.T, a = plan ? plan.shot.aim : Math.atan2(T.pin.x - ball.x, -(T.pin.z - ball.z));
  const rx = Math.cos(a), rz = Math.sin(a); // right of the line
  const p = plan ? plan.end : ball;
  let best = 1, bv = -1e9;
  for (const s of [1, -1]) { let v = 0; for (const m of [8, 14, 20]) { const x = p.x + rx * s * m, z = p.z + rz * s * m; v += LIE_COST[W.surface(x, z)] + (T.inBounds(x, z) ? 0 : 1.6); } if (v > bv) { bv = v; best = s; } }
  return { x: rx * best, z: rz * best };
}

// Apply a power to the world. Returns false if illegal.
export function castPower(W, id, o) {
  const { target, dir, avoid, power = 1 } = o;
  if (id === 'gale') { W.gale(dir.x, dir.z, 11.5 * power, POWERS.gale.dur); return { ok: true }; }
  if (id === 'warp') { W.warp(dir.x, dir.z, 0.062 * power, POWERS.warp.dur); return { ok: true }; }
  if (id === 'tempest') { W.tempest(POWERS.tempest.dur); return { ok: true }; }
  if (id === 'mist') { W.mist(POWERS.mist.dur); return { ok: true }; }
  if (id === 'undertow') { const s = W.legalSpot(target.x, target.z, WELL.r, avoid); if (!s) return { ok: false }; W.well(s.x, s.z, Math.min(1, power), POWERS.undertow.dur); return { ok: true, x: s.x, z: s.z }; }
  const r = id === 'bunker' ? 5.6 * Math.sqrt(power) : 7 * Math.sqrt(power);
  const s = id === 'bunker' ? W.legalSpot(target.x, target.z, r + MIRE, avoid, BLOOM_GAP) : W.legalSpot(target.x, target.z, r, avoid); if (!s) return { ok: false };
  if (id === 'bunker') W.bloom(s.x, s.z, r); else W.overgrow(s.x, s.z, r, avoid);
  return { ok: true, x: s.x, z: s.z };
}
void lerp; void CUP_R;
