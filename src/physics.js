// Ball flight + roll. Fixed-step, deterministic: the preview, the AI and the live ball share this code.
import { clamp, hyp } from './util.js';
import { SIGNATURES, QUAKE } from './signatures.js';
import { undertow, WELL } from './course-powers.js';
import { carryMul } from './style.js';

export const DT = 1 / 120, G = 9.81, CUP_R = 0.2;
const DRAG = 0.0034, LIFT = 0.0019;

export const SURF = {
  fairway: { e: 0.36, t: 0.64, mu: 0.31, lie: 1,    disp: 1,   label: 'Fairway' },
  green:   { e: 0.32, t: 0.74, mu: 0.068, lie: 1,   disp: 1,   label: 'Green' },
  rough:   { e: 0.22, t: 0.52, mu: 0.52, lie: 0.86, disp: 1.5, label: 'Rough' },
  jungle:  { e: 0.12, t: 0.3,  mu: 1.0,  lie: 0.7,  disp: 2.1, label: 'Overgrowth' },
  sand:    { e: 0.04, t: 0.2,  mu: 1.3,  lie: 0.72, disp: 1.8, label: 'Bunker' },
  mire:    { e: 0.1,  t: 0.34, mu: 0.9,  lie: 0.8,  disp: 1.6, label: 'Mire' },
  water:   { e: 0,    t: 0,    mu: 9,    lie: 1,    disp: 1,   label: 'Water' },
};

export const CLUBS = {
  driver: { id: 'driver', name: 'Driver', short: 'DR', carry: 218, loft: 15, spin: 0.35, disp: 1.15 },
  iron:   { id: 'iron',   name: 'Iron',   short: 'IR', carry: 152, loft: 25, spin: 0.7,  disp: 0.95 },
  wedge:  { id: 'wedge',  name: 'Wedge',  short: 'WG', carry: 88,  loft: 46, spin: 1.1,  disp: 0.85 },
  putter: { id: 'putter', name: 'Putter', short: 'PT', carry: 0,   loft: 0,  spin: 0,    disp: 1 },
};
export const CLUB_IDS = Object.keys(CLUBS);

export const makeBall = (x = 0, y = 0, z = 0) => ({ x, y, z, vx: 0, vy: 0, vz: 0, mode: 'rest', back: 0, side: 0, t: 0, hits: null, bounces: 0, windK: 1, fell: 0, sig: null, crater: null, pulled: 0 });

const _g = { x: 0, z: 0 }, _p = { x: 0, z: 0 };
// The ground as this ball finds it: an Earthshaker breaks up poor ground where it lands, but never touches water or the green.
const groundAt = (b, W) => { const s = W.surface(b.x, b.z), c = b.crater; return c && s !== 'water' && s !== 'green' && hyp(b.x - c.x, b.z - c.z) < c.r ? 'fairway' : s; };
const drawn = (b, W, air) => !!(W.wells && W.wells.length) && undertow(b, W, _p, air) && !!(b.pulled += DT);

// Advance one fixed step. `ev(type, data)` receives events.
export function step(b, W, ev) {
  const T = W.T; b.t += DT;
  if (b.mode === 'air') {
    const wx = W.wind.x * b.windK, wz = W.wind.z * b.windK;
    const rx = b.vx - wx, ry = b.vy, rz = b.vz - wz, sp = hyp(rx, ry, rz);
    const hs = hyp(b.vx, b.vz) || 1e-6;
    const k = DRAG * sp * (1 + W.rain * 0.12);
    let ax = -k * rx, ay = -G - k * ry, az = -k * rz;
    const L = LIFT * b.back * sp * Math.min(hs, 60); ay += L * 0.55; // backspin lift
    const S = b.side * 0.085 * Math.min(sp, 45); // side curve
    ax += (-b.vz / hs) * S; az += (b.vx / hs) * S;
    if (W.wells && W.wells.length && b.y - T.height(b.x, b.z) < WELL.low && drawn(b, W, true)) { ax += _p.x; az += _p.z; }
    b.vx += ax * DT; b.vy += ay * DT; b.vz += az * DT;
    b.x += b.vx * DT; b.y += b.vy * DT; b.z += b.vz * DT;
    // trees
    const near = W.treesNear(b.x, b.z);
    if (near && b.y < 60) for (const t of near) {
      if (t.grow < 0.3) continue;
      const dx = b.x - t.x, dz = b.z - t.z, q = dx * dx + dz * dz, R = t.R * t.grow;
      if (q > R * R) continue;
      const dy = b.y - t.y;
      if (dy < t.cy && q < (t.tr + 0.12) ** 2) {
        const l = Math.sqrt(q) || 1, nx = dx / l, nz = dz / l, vn = b.vx * nx + b.vz * nz;
        if (vn < 0) { b.vx = (b.vx - 1.5 * vn * nx) * 0.45; b.vz = (b.vz - 1.5 * vn * nz) * 0.45; ev && ev('tree', { t, trunk: true }); }
        continue;
      }
      if (b.hits && b.hits.includes(t)) continue;
      const cy = (dy - t.cy * t.grow) / (t.ch * t.grow);
      if (q / (R * R) + cy * cy < 1) {
        (b.hits || (b.hits = [])).push(t);
        const w = Math.sin(t.x * 12.9 + t.z * 78.2) * 0.5;
        const vx = b.vx * 0.3, vz = b.vz * 0.3;
        b.vx = vx - vz * w; b.vz = vz + vx * w; b.vy *= 0.35; b.side = 0; b.back = 0;
        ev && ev('tree', { t });
      }
    }
    // flagstick
    const px = b.x - T.pin.x, pz = b.z - T.pin.z, gy = T.height(b.x, b.z);
    if (px * px + pz * pz < 0.05 && b.y - gy < 2.4 && b.y > gy && !b.pinHit) { b.pinHit = true; b.vx *= -0.12; b.vz *= -0.12; b.vy *= 0.5; ev && ev('pin', {}); }
    if (b.y <= T.level && gy < T.level) { b.mode = 'done'; b.result = 'water'; ev && ev('splash', {}); return; }
    if (b.y <= gy) land(b, W, gy, ev);
    if (!T.inBounds(b.x, b.z)) { if (b.y <= gy + 0.1 || b.x < T.x0 - 30 || b.x > T.x0 + T.nx * 1.5 + 30 || b.y < T.level - 1) { b.mode = 'done'; b.result = T.height(b.x, b.z) < T.level ? 'water' : 'ob'; ev && ev(b.result === 'water' ? 'splash' : 'ob', {}); } }
  } else if (b.mode === 'roll') {
    const s = SURF[groundAt(b, W)];
    T.grad(b.x, b.z, _g);
    let sp = hyp(b.vx, b.vz);
    const isGreen = s === SURF.green, wet = 1 + W.rain * (isGreen ? 0.55 : 0.9), mu = s.mu * wet * (b.sig ? b.sig.grip : 1);
    const ax = -G * _g.x, az = -G * _g.z;
    b.vx += ax * DT; b.vz += az * DT;
    if (drawn(b, W, false)) { b.vx += _p.x * DT; b.vz += _p.z * DT; }
    sp = hyp(b.vx, b.vz);
    const f = mu * G * DT;
    const slope = hyp(ax, az);
    if (sp <= f || (sp < 0.12 && slope < mu * G * 1.15)) { if (slope < mu * G * 1.15) { b.vx = b.vz = b.vy = 0; b.mode = 'done'; b.result = 'rest'; b.y = T.height(b.x, b.z); ev && ev('stop', {}); return; } }
    else { b.vx -= (b.vx / sp) * f; b.vz -= (b.vz / sp) * f; }
    const oy = b.y;
    b.x += b.vx * DT; b.z += b.vz * DT;
    const y = T.height(b.x, b.z), vy = (y - oy) / DT;
    if (y < oy + b.vy * DT - 0.03 && sp > 2.5) { b.mode = 'air'; b.y = oy + b.vy * DT; return; } // rolled off an edge
    b.y = y; b.vy = clamp(vy, -12, 12);
    // cup
    const dx = b.x - T.pin.x, dz = b.z - T.pin.z, q = dx * dx + dz * dz;
    if (q < CUP_R * CUP_R) {
      sp = hyp(b.vx, b.vz);
      const centre = 1 - Math.sqrt(q) / CUP_R;
      if (sp < 1.5 + centre * 2.6) { b.x = T.pin.x; b.z = T.pin.z; b.vx = b.vz = 0; b.mode = 'done'; b.result = 'cup'; ev && ev('cup', {}); return; }
      if (!b.lip) { b.lip = true; const l = Math.sqrt(q) || 1, side = Math.sign(b.vx * dz - b.vz * dx) || 1; const a = side * 0.5 * (1 - centre * 0.6), c = Math.cos(a), n = Math.sin(a); const vx = b.vx; b.vx = (vx * c - b.vz * n) * 0.72; b.vz = (vx * n + b.vz * c) * 0.72; ev && ev('lip', {}); }
    }
    if (y < T.level - 0.02) { b.mode = 'done'; b.result = 'water'; ev && ev('splash', {}); return; }
    if (!T.inBounds(b.x, b.z)) { b.mode = 'done'; b.result = 'ob'; ev && ev('ob', {}); return; }
    if (b.t > 40) { b.mode = 'done'; b.result = 'rest'; ev && ev('stop', {}); }
  }
}

function land(b, W, gy, ev) {
  const T = W.T, sig = b.sig, quake = sig && sig.quake && !b.bounces; let name = groundAt(b, W);
  b.y = gy;
  if (name === 'water') { b.mode = 'done'; b.result = 'water'; ev && ev('splash', {}); return; }
  if (quake) { const poor = !!SURF[name].lie && SURF[name].lie < 1; ev && ev('quake', { surf: name, broke: poor }); if (poor) { b.crater = { x: b.x, z: b.z, r: QUAKE.r }; name = 'fairway'; } }
  const s = SURF[name];
  T.grad(b.x, b.z, _g);
  const il = 1 / hyp(_g.x, 1, _g.z), nx = -_g.x * il, ny = il, nz = -_g.z * il;
  const vn = b.vx * nx + b.vy * ny + b.vz * nz, imp = -vn;
  let tx = b.vx - vn * nx, ty = b.vy - vn * ny, tz = b.vz - vn * nz;
  const soft = 1 - W.rain * 0.45;
  // spin bites on the first bounces
  const tl = hyp(tx, tz) || 1e-6, bite = clamp(b.back, -1, 2) * Math.min(imp, 14) * (name === 'green' ? 0.42 : name === 'fairway' ? 0.26 : 0.08);
  let fr = s.t * soft * (sig ? sig.run : 1);
  let nl = tl * fr - bite; // may reverse: ball zips back
  if (quake) { nl = -clamp(tl * QUAKE.back, QUAKE.min, QUAKE.max); b.back = 0; } else if (sig) nl = Math.max(0, nl); // a Signature Shot sits down where it lands
  tx = (tx / tl) * nl; tz = (tz / tl) * nl; ty *= fr;
  const e = s.e * soft * clamp(1.15 - imp * 0.012, 0.55, 1.1);
  b.back *= 0.45; b.side *= 0.35; b.bounces++;
  const up = imp * e * (sig ? sig.hop : 1);
  ev && ev('bounce', { surf: name, imp, first: b.bounces === 1 });
  if (up < 0.9) { b.mode = 'roll'; b.vx = tx; b.vz = tz; b.vy = 0; if (name === 'sand') { b.vx *= 0.3; b.vz *= 0.3; } }
  else { b.vx = tx + nx * up; b.vy = ty + ny * up; b.vz = tz + nz * up; }
  // dunk
  const q = hyp(b.x - T.pin.x, b.z - T.pin.z);
  if (q < CUP_R * 1.3 && imp < 14) { b.mode = 'done'; b.result = 'cup'; b.x = T.pin.x; b.z = T.pin.z; ev && ev('cup', {}); }
}

// ---- calibrated launch speed ----
const FLAT = { T: { height: () => 0, level: -99, pin: { x: 1e5, z: 1e5 }, inBounds: () => true, x0: -1e6, nx: 1e7 }, wind: { x: 0, z: 0 }, rain: 0, treesNear: () => null, surface: () => 'fairway' };
function carryOf(club, v, sig) {
  const b = makeBall(0, 0.01, 0), a = (club.loft * (sig ? sig.loft : 1) * Math.PI) / 180;
  b.vz = -v * Math.cos(a); b.vy = v * Math.sin(a); b.back = club.spin; b.mode = 'air';
  for (let i = 0; i < 2400; i++) { const oy = b.y; b.t = 0; const sv = b.vz; step2(b); if (b.y <= 0 && oy > 0) return -b.z; void sv; }
  return -b.z;
}
function step2(b) { // step without ground contact
  const T = FLAT.T; const h = T.height; T.height = () => -1e6; const ib = T.inBounds; step(b, FLAT, null); T.height = h; T.inBounds = ib;
}
const TABLE = {};
const tableOf = (id, sig) => (TABLE[id + (sig ? sig.id : '')] ||= Array.from({ length: 56 }, (_, i) => carryOf(CLUBS[id], Math.max(i * 2, 0.5), sig)));
for (const id of ['driver', 'iron', 'wedge']) tableOf(id);
export function speedFor(id, carry, sig) { const t = tableOf(id, sig); for (let i = 1; i < t.length; i++) if (t[i] >= carry) return (i - 1 + (carry - t[i - 1]) / (t[i] - t[i - 1])) * 2; return 110; }
export const puttSpeed = (dist) => Math.sqrt(2 * SURF.green.mu * G * Math.max(0.02, dist));

// shot: {club, power(0..1.15), aim(rad), spinY(-1 top..1 back), spinX, curve, range(putt metres at 100%), sig(a Signature Shot's id, never a putt), style(hana or daichi, never a putt)}
export function launch(b, W, shot) {
  const c = CLUBS[shot.club], surf = W.surface(b.x, b.z), s = SURF[surf];
  b.t = 0; b.hits = null; b.bounces = 0; b.pinHit = false; b.lip = false; b.result = null; b.crater = null; b.pulled = 0;
  const sig = (b.sig = (shot.club !== 'putter' && SIGNATURES[shot.sig]) || null); b.windK = sig ? sig.wind : 1;
  const sx = Math.sin(shot.aim), sz = -Math.cos(shot.aim);
  if (shot.club === 'putter') {
    const lie = surf === 'green' ? 1 : 1.0;
    const v = puttSpeed(shot.power * shot.range) * lie;
    b.vx = sx * v; b.vz = sz * v; b.vy = 0; b.back = b.side = 0; b.mode = 'roll'; b.y = W.T.height(b.x, b.z);
    return b;
  }
  let lie = s.lie; if (surf === 'sand' && shot.club === 'wedge') lie = 0.9; if (shot.club === 'driver' && surf !== 'fairway') lie *= 0.8;
  const v = speedFor(shot.club, Math.max(1, c.carry * shot.power * lie * (sig ? sig.boost : 1) * carryMul(shot)), sig);
  const a = ((c.loft * (sig ? sig.loft : 1) + (shot.spinY || 0) * -2.5) * Math.PI) / 180;
  b.vx = sx * v * Math.cos(a); b.vz = sz * v * Math.cos(a); b.vy = v * Math.sin(a);
  b.back = c.spin * (surf === 'fairway' || surf === 'green' ? 1 : 0.55) + (shot.spinY || 0) * 0.75;
  b.side = (shot.spinX || 0) * 0.55 + (shot.curve || 0);
  b.mode = 'air'; b.y = W.T.height(b.x, b.z) + 0.05;
  return b;
}

// Full simulation; returns end ball + optional path + first landing point.
export function simulate(W, from, shot, path, maxT = 26) {
  const b = makeBall(from.x, from.y, from.z); launch(b, W, shot);
  let land = null, apex = b.y, tree = 0, i = 0;
  const ev = (t, d) => { if (t === 'bounce' && !land) land = { x: b.x, y: b.y, z: b.z, surf: d.surf }; if (t === 'tree') tree++; };
  while (b.mode !== 'done' && b.t < maxT) { step(b, W, ev); if (b.y > apex) apex = b.y; if (path && i++ % 6 === 0) path.push(b.x, b.y, b.z); }
  if (path) path.push(b.x, b.y, b.z);
  return { b, land: land || { x: b.x, y: b.y, z: b.z, surf: 'none' }, apex, tree, result: b.result || 'rest' };
}
