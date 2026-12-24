// Terrain: signed-distance surfaces + height grid. Pure data, shared by physics and renderer.
import { clamp, lerp, smooth, fbm, noise, rng, hyp } from './util.js';

const smin = (a, b, k) => { const h = clamp(0.5 + 0.5 * (b - a) / k); return lerp(b, a, h) - k * h * (1 - h); };

function sampleCurve(pts, n = 14) {
  const out = [];
  const P = (i) => pts[clamp(i, 0, pts.length - 1)];
  for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < n; j++) {
    const t = j / n, a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2);
    out.push([0, 1, 2].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)));
  }
  out.push([...pts[pts.length - 1]]);
  return out;
}
const curveSdf = (c, x, d) => {
  let m = 1e9;
  for (let i = 0; i < c.length - 1; i++) {
    const a = c[i], b = c[i + 1], vx = b[0] - a[0], vy = b[1] - a[1];
    const t = clamp(((x - a[0]) * vx + (d - a[1]) * vy) / (vx * vx + vy * vy || 1));
    const s = hyp(x - a[0] - vx * t, d - a[1] - vy * t) - lerp(a[2], b[2], t);
    if (s < m) m = s;
  }
  return m;
};
const blobSdf = (bs, x, d, k = 5) => { let m = 1e9; for (const b of bs) m = smin(m, hyp(x - b[0], d - b[1]) - b[2], k); return m; };

// Smooth height profile through [[d, h], ...].
const profile = (g) => (d) => { if (!g) return 0; if (d <= g[0][0]) return g[0][1]; for (let i = 1; i < g.length; i++) if (d < g[i][0]) return lerp(g[i - 1][1], g[i][1], smooth(g[i - 1][0], g[i][0], d)); return g[g.length - 1][1]; };

export const CELL = 1.5;

export class Terrain {
  constructor(hole) {
    this.hole = hole;
    const B = hole.bounds;
    this.x0 = B.x0; this.z0 = -B.d1;
    this.nx = Math.round((B.x1 - B.x0) / CELL) + 1;
    this.nz = Math.round((B.d1 - B.d0) / CELL) + 1;
    const N = this.nx * this.nz;
    this.level = hole.water.level;
    this.fair = new Float32Array(N); this.green = new Float32Array(N); this.sand = new Float32Array(N); this.water = new Float32Array(N);
    this.base = new Float32Array(N); this.h = new Float32Array(N);
    this.build();
    this.pin = { x: hole.pin[0], z: -hole.pin[1] };
    this.tee = { x: hole.tee[0], z: -hole.tee[1] };
  }

  build() {
    const H = this.hole, fc = sampleCurve(H.fairway), wp = (H.water.paths || []).map((p) => sampleCurve(p));
    this.fairCurve = fc; const f2 = H.fairway2 && sampleCurve(H.fairway2), grade = profile(H.grade), isl = H.water.islands;
    const teeS = (x, d) => Math.max(Math.abs(x - H.tee[0]) - 4.2, Math.abs(d - H.tee[1]) - 5.5) - 0.8;
    const lands = H.land, L = this.level, S = H.seed;
    const hills = (x, d) => { let h = fbm(x * 0.022 + S, d * 0.022) * 2.0 + noise(x * 0.09, d * 0.09 + S) * 0.18; for (const b of H.hills) { const q = ((x - b[0]) ** 2 + (d - b[1]) ** 2) / (b[2] * b[2]); if (q < 6) h += b[3] * Math.exp(-q * 1.6); } return h; };
    const landAt = (x, d) => { let s = 1e9, h = 0; for (const l of lands) { const q = blobSdf(l.blobs, x, d, 9) + noise(x * 0.14 + S, d * 0.14) * 2.2 + noise(x * 0.4, d * 0.4) * 0.8; if (q < s) { s = q; h = l.h; } } return [s, h]; };
    const pre = (x, d) => (lands ? landAt(x, d)[1] + hills(x, d) * 0.55 : hills(x, d) + 1.1 + grade(d));
    const gc = [H.pin[0], H.pin[1]];
    this.greenH = pre(gc[0], gc[1]) + 0.5;
    this.teeH = pre(0, 0) + 0.7;
    for (let j = 0; j < this.nz; j++) for (let i = 0; i < this.nx; i++) {
      const k = j * this.nx + i, x = this.x0 + i * CELL, d = -(this.z0 + j * CELL);
      const g = blobSdf(H.green, x, d, 4);
      const t = teeS(x, d);
      let f = curveSdf(fc, x, d) + noise(x * 0.08, d * 0.08) * 1.2;
      if (f2) f = Math.min(f, curveSdf(f2, x, d) + noise(x * 0.08, d * 0.08) * 1.2);
      f = Math.min(f, t);
      let sd = 1e9; for (const b of H.bunkers) sd = Math.min(sd, blobSdf(b, x, d, 3.5) + noise(x * 0.3, d * 0.3) * 0.5);
      sd = Math.max(sd, 1.2 - g); // never eat the green
      let w = 1e9, land = -1e9;
      let h;
      if (lands) {
        const [ls, lh] = landAt(x, d); land = ls; w = -ls;
        h = lh + hills(x, d) * 0.55;
      } else {
        if (H.water.blobs) w = blobSdf(H.water.blobs, x, d, 9) + noise(x * 0.12, d * 0.12) * 1.6;
        for (const p of wp) w = Math.min(w, curveSdf(p, x, d) + noise(x * 0.16, d * 0.16) * 0.7);
        if (isl) w = Math.max(w, -blobSdf(isl, x, d, 6) + noise(x * 0.12, d * 0.12));
        h = hills(x, d) + 1.1;
        h = lerp(h, Math.min(h, 1.0 + h * 0.35), smooth(12, -4, f)); // playable corridor is calmer
        const corridor = Math.min(f, g, t);
        h += smooth(H.ob - 14, H.ob + 45, corridor) * H.rim * (1 + noise(x * 0.03 + 3, d * 0.03) * 0.5);
        h += grade(d);
        h = lerp(h, L + 0.45, smooth(15, 1.5, w));
        if (w < 1.5) h = L + 0.45 - Math.min(2.6, (1.5 - w) * 0.62);
      }
      // green contour
      const gx = x - gc[0], gd = d - gc[1];
      let gh = this.greenH + gx * H.greenTilt[0] + gd * H.greenTilt[1];
      for (const b of H.greenBumps) gh += b[3] * Math.exp(-((x - b[0]) ** 2 + (d - b[1]) ** 2) / (b[2] * b[2]) * 1.3);
      // keep the cup itself on fair ground
      gh = lerp(gh, this.greenH + gx * H.greenTilt[0] * 0.6 + gd * H.greenTilt[1] * 0.6, Math.exp(-(gx * gx + gd * gd) / 5));
      if (w > 0 || lands) h = lerp(h, gh, smooth(9, 0.5, g));
      h = lerp(h, this.teeH, smooth(5, 0, t));
      if (sd < 4) h += 0.32 * Math.exp(-((sd - 0.8) ** 2) / 1.1) - (sd < 0 ? Math.min(1.0, -sd * 0.42) : 0);
      if (sd < 1 && w > 1.5 && h < L + 0.2) h = L + 0.2;
      if (lands) h = land > -1 ? lerp(h, L - 7, smooth(-1, 4.5, land)) : h;
      this.fair[k] = f; this.green[k] = g; this.sand[k] = sd; this.water[k] = w;
      this.base[k] = this.h[k] = h;
    }
  }

  // Triangle-exact interpolation (matches the rendered mesh).
  sample(arr, x, z) {
    let fx = (x - this.x0) / CELL, fz = (z - this.z0) / CELL;
    fx = clamp(fx, 0, this.nx - 1.001); fz = clamp(fz, 0, this.nz - 1.001);
    const i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * this.nx + i;
    const a = arr[k], b = arr[k + 1], c = arr[k + this.nx], e = arr[k + this.nx + 1];
    return u + v <= 1 ? a + (b - a) * u + (c - a) * v : e + (c - e) * (1 - u) + (b - e) * (1 - v);
  }
  bilinear(arr, x, z) {
    let fx = clamp((x - this.x0) / CELL, 0, this.nx - 1.001), fz = clamp((z - this.z0) / CELL, 0, this.nz - 1.001);
    const i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * this.nx + i;
    return (arr[k] * (1 - u) + arr[k + 1] * u) * (1 - v) + (arr[k + this.nx] * (1 - u) + arr[k + this.nx + 1] * u) * v;
  }
  height(x, z) { return this.sample(this.h, x, z); }
  // Gradient smoothed over a small footprint so rolling is not faceted.
  grad(x, z, out, e = 0.6) {
    out.x = (this.bilinear(this.h, x + e, z) - this.bilinear(this.h, x - e, z)) / (2 * e);
    out.z = (this.bilinear(this.h, x, z + e) - this.bilinear(this.h, x, z - e)) / (2 * e);
    return out;
  }
  inBounds(x, z) {
    const B = this.hole.bounds;
    if (x < B.x0 + 4 || x > B.x1 - 4 || -z < B.d0 + 4 || -z > B.d1 - 4) return false;
    return Math.min(this.bilinear(this.fair, x, z), this.bilinear(this.green, x, z)) < this.hole.ob;
  }
}

// Scatter natural obstacles by hand-tuned rules (deterministic per hole).
export function plantTrees(T) {
  const H = T.hole, r = rng(H.seed * 977), out = [], B = H.bounds;
  const kinds = H.trees, isles = !!H.land, tries = isles ? 900 : 2600, max = H.treeMax || (isles ? 46 : 270);
  for (let n = 0; n < tries && out.length < max; n++) {
    const x = r.range(B.x0 + 3, B.x1 - 3), d = r.range(B.d0 + 3, B.d1 - 3), z = -d;
    const f = T.bilinear(T.fair, x, z), g = T.bilinear(T.green, x, z), w = T.bilinear(T.water, x, z), s = T.bilinear(T.sand, x, z);
    if (w < 3.5 || s < 4 || g < 11 || f < 8.5) continue;
    if (Math.abs(x) < 9 && d < 90 && d > -22) continue; // clean tee shot corridor
    if (isles && Math.abs(x) < 14 && d > -28 && d < 40) continue;
    if (T.height(x, z) < T.level + 0.5) continue;
    const near = Math.min(f, g);
    if (near < 18 && r() < 0.45) continue;
    const kind = r.pick(kinds), sc = r.range(0.8, 1.25) * (near > 45 ? 1.25 : 1);
    const spec = TREE[kind];
    let ok = true; for (const t of out) if (hyp(t.x - x, t.z - z) < (spec.R + t.R) * 0.72) { ok = false; break; }
    if (!ok) continue;
    out.push({ kind, x, z, y: T.height(x, z), s: sc, rot: r() * 6.28, R: spec.R * sc, H: spec.H * sc, tr: spec.tr * sc, cy: spec.cy * sc, ch: spec.ch * sc, grow: 1 });
  }
  return out;
}
// Collision proxies: canopy ellipsoid radius R, half-height ch, centre cy; trunk radius tr.
export const TREE = {
  sakura: { R: 3.5, H: 7.4, cy: 5.3, ch: 2.3, tr: 0.32 },
  pine: { R: 2.3, H: 9.2, cy: 5.2, ch: 3.9, tr: 0.28 },
  pine2: { R: 2.9, H: 6.4, cy: 4.9, ch: 1.4, tr: 0.3 },
  neon: { R: 3.1, H: 8.2, cy: 6.0, ch: 2.3, tr: 0.3 },
  neon2: { R: 2.3, H: 9.6, cy: 6.4, ch: 3.0, tr: 0.28 },
  bamboo: { R: 1.5, H: 9.5, cy: 6.4, ch: 3.0, tr: 0.5 },
  maple: { R: 3.4, H: 7.4, cy: 5.3, ch: 2.3, tr: 0.32 },
  ginkgo: { R: 2.7, H: 9.4, cy: 5.9, ch: 3.4, tr: 0.3 },
  willow: { R: 3.3, H: 7.0, cy: 4.4, ch: 2.6, tr: 0.36 },
  moso: { R: 1.5, H: 9.5, cy: 6.4, ch: 3.0, tr: 0.5 },
  snowpine: { R: 2.3, H: 9.2, cy: 5.2, ch: 3.9, tr: 0.28 },
  icicle: { R: 1.5, H: 6.6, cy: 3.2, ch: 3.2, tr: 0.7 },
  palm: { R: 2.8, H: 8.6, cy: 7.6, ch: 1.1, tr: 0.26 },
  cactus: { R: 1.2, H: 5.0, cy: 2.8, ch: 2.2, tr: 0.42 },
  char: { R: 2.0, H: 7.2, cy: 5.0, ch: 2.0, tr: 0.34 },
  obsidian: { R: 1.5, H: 7.4, cy: 3.4, ch: 3.4, tr: 0.8 },
  astral: { R: 3.4, H: 7.4, cy: 5.3, ch: 2.3, tr: 0.32 },
  starpine: { R: 2.2, H: 9.6, cy: 5.6, ch: 3.8, tr: 0.28 },
  jade: { R: 3.4, H: 7.4, cy: 5.3, ch: 2.3, tr: 0.32 },
  karst: { R: 2.0, H: 10.4, cy: 5.0, ch: 5.0, tr: 1.2 },
  gilt: { R: 3.4, H: 7.4, cy: 5.3, ch: 2.3, tr: 0.32 },
  boltwood: { R: 1.8, H: 7.6, cy: 5.0, ch: 2.4, tr: 0.4 },
  coral: { R: 2.4, H: 6.6, cy: 4.0, ch: 2.6, tr: 0.4 },
  coral2: { R: 2.2, H: 4.6, cy: 2.6, ch: 2.0, tr: 0.6 },
  kelp: { R: 1.4, H: 9.8, cy: 5.4, ch: 4.2, tr: 0.3 },
  patina: { R: 2.2, H: 8.4, cy: 5.2, ch: 3.0, tr: 0.3 },
  stack: { R: 1.3, H: 9.6, cy: 5.0, ch: 4.6, tr: 0.8 },
  blackpine: { R: 2.9, H: 6.4, cy: 4.9, ch: 1.4, tr: 0.3 },
  crimson: { R: 3.4, H: 7.4, cy: 5.3, ch: 2.3, tr: 0.32 },
  glowcap: { R: 2.9, H: 6.6, cy: 5.2, ch: 1.4, tr: 0.45 },
  glowcap2: { R: 1.7, H: 9.0, cy: 6.4, ch: 2.6, tr: 0.35 },
  elder: { R: 2.3, H: 9.2, cy: 5.2, ch: 3.9, tr: 0.28 },
  bonewood: { R: 2.0, H: 7.2, cy: 5.0, ch: 2.0, tr: 0.34 },
  fang: { R: 1.7, H: 7.4, cy: 3.4, ch: 3.4, tr: 0.7 },
  silver: { R: 3.4, H: 7.4, cy: 5.3, ch: 2.3, tr: 0.32 },
  shard: { R: 1.6, H: 8.4, cy: 4.0, ch: 4.0, tr: 0.8 },
  dawn: { R: 3.5, H: 7.4, cy: 5.3, ch: 2.3, tr: 0.32 },
  sunpine: { R: 2.3, H: 9.2, cy: 5.2, ch: 3.9, tr: 0.28 },
};
