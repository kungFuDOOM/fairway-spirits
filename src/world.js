// The living course: terrain + weather + dynamic hazards. DOM-free.
import { Terrain, plantTrees, TREE, CELL } from './terrain.js';
import { clamp, lerp, smooth, hyp, rng } from './util.js';
import { DEEP_POWERS, MIRE, BLOOM_GAP, GREEN_GAP, WELL, wane } from './course-powers.js';

export const POWERS = {
  gale:   { id: 'gale',   name: 'Gale Shift',   key: '1', cost: 20, cd: 9,  dur: 9 },
  bunker: { id: 'bunker', name: 'Bunker Bloom', key: '2', cost: 28, cd: 8 },
  warp:   { id: 'warp',   name: 'Green Warp',   key: '3', cost: 24, cd: 9,  dur: 5.5 },
  growth: { id: 'growth', name: 'Overgrowth',   key: '4', cost: 30, cd: 10 },
  tempest:{ id: 'tempest',name: 'Tempest',      key: '5', cost: 38, cd: 24, dur: 17 },
  ...DEEP_POWERS,
};
export const POWER_IDS = Object.keys(POWERS);

export class World {
  constructor(hole) {
    this.hole = hole;
    this.T = new Terrain(hole);
    this.trees = plantTrees(this.T);
    this.dynTrees = [];
    this.bunkers = [];   // {x,z,r,grow,target}
    this.patches = [];   // overgrowth rough {x,z,r,grow,target}
    this.wells = [];     // Spirit Undertow {x,z,r,k,t,dur,grow}
    this.cleared = [];   // ground an Earthshaker broke up {x,z,r}: plays as fairway
    this.mistT = 0; this.fog = 0; // Mirage Mist: seconds left, and how thick it looks
    const w = hole.wind;
    this.baseWind = { x: Math.sin(w.angle) * w.speed, z: -Math.cos(w.angle) * w.speed };
    this.wind = { ...this.baseWind };
    this.gust = null;    // {x,z,t}
    this.rain = hole.rainy || 0; this.rainT = 0;
    this.tilt = { x: 0, z: 0 }; this.tiltGoal = { x: 0, z: 0 }; this.tiltT = 0;
    this.dirty = null;   // cell rect changed since last renderer sync
    this.version = 0;    // bumps when a hazard is added (AI notices)
    this.guard = 1;      // multiplier on gust strength (golfer's counter)
    this.grid = new Map();
    for (const t of this.trees) this.index(t);
    this.greenRect = this.rectOf(this.T.pin.x, this.T.pin.z, 30);
  }
  index(t) {
    const R = t.R + 1;
    for (let i = Math.floor((t.x - R) / 10); i <= Math.floor((t.x + R) / 10); i++) for (let j = Math.floor((t.z - R) / 10); j <= Math.floor((t.z + R) / 10); j++) {
      const k = i * 4096 + j; let a = this.grid.get(k); if (!a) this.grid.set(k, (a = [])); a.push(t);
    }
  }
  unindex(t) { for (const a of this.grid.values()) { const i = a.indexOf(t); if (i >= 0) a.splice(i, 1); } }
  treesNear(x, z) { return this.grid.get(Math.floor(x / 10) * 4096 + Math.floor(z / 10)); }
  rectOf(x, z, r) {
    const T = this.T, f = (v, m) => clamp(v, 0, m - 1);
    return [f(Math.floor((x - r - T.x0) / CELL), T.nx), f(Math.floor((z - r - T.z0) / CELL), T.nz), f(Math.ceil((x + r - T.x0) / CELL), T.nx), f(Math.ceil((z + r - T.z0) / CELL), T.nz)];
  }

  // Recompute heights within a rect from base + dynamic modifiers.
  reheight(rc) {
    const T = this.T, p = T.pin;
    for (let j = rc[1]; j <= rc[3]; j++) for (let i = rc[0]; i <= rc[2]; i++) {
      const k = j * T.nx + i, x = T.x0 + i * CELL, z = T.z0 + j * CELL;
      let h = T.base[k];
      for (const b of this.bunkers) {
        const s = hyp(x - b.x, z - b.z) - b.r * b.grow;
        if (s < 4 && b.grow > 0.02) h += b.grow * (0.34 * Math.exp(-((s - 0.8) ** 2) / 1.1) - (s < 0 ? Math.min(1.0, -s * 0.42) : 0));
      }
      if (h < T.level + 0.2) h = Math.min(T.base[k], T.level + 0.2); // sand never drops below the waterline
      if (this.tilt.x || this.tilt.z) {
        const m = smooth(9, 0, T.green[k]);
        if (m > 0) h += m * ((x - p.x) * this.tilt.x + (z - p.z) * this.tilt.z);
      }
      T.h[k] = h;
    }
    this.dirty = this.dirty ? [Math.min(this.dirty[0], rc[0]), Math.min(this.dirty[1], rc[1]), Math.max(this.dirty[2], rc[2]), Math.max(this.dirty[3], rc[3])] : [...rc];
  }

  update(dt) {
    // wind
    let gx = this.baseWind.x, gz = this.baseWind.z;
    if (this.gust) {
      this.gust.t -= dt;
      const k = clamp(this.gust.t / 1.5) * this.guard;
      gx = lerp(gx, this.gust.x, k); gz = lerp(gz, this.gust.z, k);
      if (this.gust.t <= 0) { this.gust = null; this.guard = 1; }
    }
    const a = 1 - Math.exp(-3.5 * dt);
    this.wind.x += (gx - this.wind.x) * a; this.wind.z += (gz - this.wind.z) * a;
    // rain
    if (this.rainT > 0) this.rainT -= dt;
    const goal = this.rainT > 0 ? 1 : this.hole.rainy || 0;
    this.rain += clamp(goal - this.rain, -dt * 0.5, dt * 1.2);
    // hazards grow with overshoot-free ramps
    for (let i = this.bunkers.length - 1; i >= 0; i--) {
      const b = this.bunkers[i];
      if (b.grow !== b.target) { b.grow += clamp(b.target - b.grow, -dt, dt * 1.15); this.reheight(this.rectOf(b.x, b.z, b.r + 6)); }
      if (b.target === 0 && b.grow <= 0) { this.bunkers.splice(i, 1); this.reheight(this.rectOf(b.x, b.z, b.r + 6)); }
    }
    for (let i = this.patches.length - 1; i >= 0; i--) {
      const b = this.patches[i];
      b.grow += clamp(b.target - b.grow, -dt, dt * 1.3);
      for (const t of b.trees) t.grow = b.grow;
      if (b.target === 0 && b.grow <= 0) { for (const t of b.trees) { this.unindex(t); this.dynTrees.splice(this.dynTrees.indexOf(t), 1); } this.patches.splice(i, 1); }
    }
    // spirit powers
    this.mistT = Math.max(0, this.mistT - dt); this.haze(dt);
    for (let i = this.wells.length - 1; i >= 0; i--) { const w = this.wells[i]; w.t -= dt; w.grow = Math.min(w.grow + dt * 1.6, wane(w.t, w.dur)); if (w.t <= 0) { this.wells.splice(i, 1); this.version++; } }
    // green tilt
    if (this.tiltT > 0) { this.tiltT -= dt; if (this.tiltT <= 0) this.tiltGoal = { x: 0, z: 0 }; }
    const dx = this.tiltGoal.x - this.tilt.x, dz = this.tiltGoal.z - this.tilt.z;
    if (dx || dz) {
      const b = 1 - Math.exp(-3.2 * dt);
      this.tilt.x += dx * b; this.tilt.z += dz * b;
      if (Math.abs(dx) + Math.abs(dz) < 0.0006) this.tilt = { ...this.tiltGoal };
      this.reheight(this.greenRect);
    }
  }

  // Legal spot for a ground hazard: off the green, off the golfer, on land.
  legalSpot(x, z, r, avoid, gap = GREEN_GAP) {
    for (let k = 0; k < 25; k++) { // nudge outward in rings until something fits
      const R = Math.ceil(k / 8) * 4.5, a = (k % 8) * 0.785, s = this.trySpot(x + Math.cos(a) * R, z + Math.sin(a) * R, r, avoid, gap);
      if (s) return s;
    }
    return null;
  }
  trySpot(x, z, r, avoid, gap) {
    const T = this.T;
    for (let it = 0; it < 40; it++) {
      let moved = false;
      const g = T.bilinear(T.green, x, z);
      if (g < r + gap) { // push outward from the pin
        let dx = x - T.pin.x, dz = z - T.pin.z; let l = hyp(dx, dz); if (l < 0.01) { dx = 0; dz = 1; l = 1; }
        x += (dx / l) * 1.2; z += (dz / l) * 1.2; moved = true;
      }
      if (avoid) { const dx = x - avoid.x, dz = z - avoid.z, l = hyp(dx, dz) || 1; if (l < r + 7) { x += (dx / l) * 1.5 || 1.5; z += (dz / l) * 1.5; moved = true; } }
      if (!moved) break;
    }
    const teeD = hyp(x - T.tee.x, z - T.tee.z);
    if (!T.inBounds(x, z) || teeD < 14 || T.bilinear(T.water, x, z) < 1 || T.bilinear(T.green, x, z) < r + gap) return null;
    return { x, z };
  }

  gale(dirX, dirZ, speed, dur) { this.gust = { x: dirX * speed, z: dirZ * speed, t: dur }; this.guard = 1; this.version++; }
  bloom(x, z, r) {
    // Casting onto an existing summoned bunker expands it.
    const clear = (px, pz) => this.T.bilinear(this.T.green, px, pz) - MIRE - BLOOM_GAP; // the biggest bloom that still leaves the green alone
    for (const b of this.bunkers) if (b.target && hyp(b.x - x, b.z - z) < b.r * 0.8) { const nx = lerp(b.x, x, 0.4), nz = lerp(b.z, z, 0.4); if (clear(nx, nz) >= b.r) { b.x = nx; b.z = nz; } b.r = Math.max(b.r, Math.min(b.r + 2, 8.5, clear(b.x, b.z))); b.grow = 0.7; this.reheight(this.rectOf(b.x, b.z, b.r + 9)); this.version++; return b; }
    const alive = this.bunkers.filter((b) => b.target);
    if (alive.length >= 5) alive[0].target = 0;
    const b = { x, z, r, grow: 0, target: 1 }; this.bunkers.push(b); this.version++; return b;
  }
  overgrow(x, z, r, avoid) {
    const alive = this.patches.filter((b) => b.target);
    if (alive.length >= 4) alive[0].target = 0;
    const q = rng(Math.floor(x * 31 + z * 17) + 7), kind = this.hole.grow, spec = TREE[kind];
    const trees = [], n = 4, a0 = q() * 6.28;
    for (let i = 0; i < n; i++) {
      const a = a0 + (i / (n - 1)) * 6.28, rr = i === 0 ? 0 : r * 0.72;
      const tx = x + Math.cos(a) * rr, tz = z + Math.sin(a) * rr;
      if (this.T.bilinear(this.T.green, tx, tz) < 2 || this.T.bilinear(this.T.water, tx, tz) < 1.5) continue;
      if (avoid && hyp(tx - avoid.x, tz - avoid.z) < 6) continue;
      const s = q.range(0.8, 1.15);
      const t = { kind, x: tx, z: tz, y: this.T.height(tx, tz), s, rot: q() * 6.28, R: spec.R * s, H: spec.H * s, tr: spec.tr * s, cy: spec.cy * s, ch: spec.ch * s, grow: 0, dyn: true };
      trees.push(t); this.dynTrees.push(t); this.index(t);
    }
    const p = { x, z, r, grow: 0, target: 1, trees }; this.patches.push(p); this.version++; return p;
  }
  warp(dirX, dirZ, slope, dur) { this.tiltGoal = { x: -dirX * slope, z: -dirZ * slope }; this.tiltT = dur; this.version++; }
  tempest(dur) { this.rainT = dur; this.version++; }

  // Mirage Mist: only the golfer's reading suffers. The ball, the wind and the ground are what they are.
  get misted() { return this.mistT > 0; }
  mist(dur) { this.mistT = dur; }
  haze(dt) { this.fog += clamp((this.misted ? 1 : 0) - this.fog, -dt * 1.6, dt * 1.6); }
  // Spirit Undertow: a pull on slow, low balls. Past the limit, the oldest one lets go.
  well(x, z, k, dur) { if (this.wells.length >= WELL.max) this.wells.shift(); const w = { x, z, r: WELL.r, k, t: dur, dur, grow: 0 }; this.wells.push(w); this.version++; return w; }
  // An Earthshaker's crater. Call it once the ball has stopped: it crumbles the nearest summoned hazard it reached. Returns that hazard, if any.
  shatter({ x, z, r }) {
    this.cleared.push({ x, z, r }); const hit = [...this.bunkers, ...this.patches].filter((b) => b.target).map((b) => ({ b, d: hyp(b.x - x, b.z - z) - b.r - (this.bunkers.includes(b) ? MIRE : 0) })).filter((o) => o.d < r).sort((a, b) => a.d - b.d)[0];
    if (hit) hit.b.target = 0; this.version++; return hit ? hit.b : null;
  }

  surface(x, z) {
    const T = this.T;
    if (T.height(x, z) < T.level - 0.02) return 'water';
    const broken = this.cleared.length && this.cleared.some((c) => hyp(x - c.x, z - c.z) < c.r);
    if (!broken && T.bilinear(T.sand, x, z) < 0) return 'sand';
    if (T.bilinear(T.green, x, z) < 0) return 'green'; // nothing summoned ever counts on the green
    if (broken) return 'fairway';
    let mire = false; for (const b of this.bunkers) if (b.grow > 0.3) { const d = hyp(x - b.x, z - b.z); if (d < b.r * b.grow) return 'sand'; if (d < b.r * b.grow + MIRE) mire = true; }
    if (mire) return 'mire';
    for (const p of this.patches) if (p.grow > 0.3 && hyp(x - p.x, z - p.z) < p.r * p.grow) return 'jungle';
    if (T.bilinear(T.fair, x, z) < 0) return 'fairway';
    return 'rough';
  }
}
