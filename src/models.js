// Every modelled thing on the course: trees, gates, lanterns, landmarks. Each builder returns one merged, vertex-coloured geometry.
import * as THREE from 'three';
import { merge } from './gfx.js';
import { lerp, noise, TAU } from './util.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const cyl = (a, b, h, n = 8) => new THREE.CylinderGeometry(a, b, h, n);
const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const cone = (r, h, n = 8) => new THREE.ConeGeometry(r, h, n);
const ball = (r, a = 12, b = 8) => new THREE.SphereGeometry(r, a, b);

// ---------- vegetation ----------
function blob(r, detail, seed, amp = 0.16) {
  const g = new THREE.IcosahedronGeometry(r, detail), p = g.attributes.position, n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) / r, y = p.getY(i) / r, z = p.getZ(i) / r; const k = 1 + amp * (noise(x * 2.6 + seed, y * 2.6 + z * 1.9) + 0.5 * noise(z * 5 + seed, x * 5 + y * 4)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * (y < -0.2 ? 0.72 : 1), p.getZ(i) * k); n.setXYZ(i, x, y, z); }
  return g;
}
// Leafy canopy: a ball that swells into clumps, each clump lit like its own small dome, so the toon ramp paints foliage and not a balloon.
function leafy(r, detail, seed, amp = 0.17) {
  if (detail < 2) return blob(r, detail, seed); const C = []; for (let i = 0; i < 13; i++) { const y = 1 - (i + 0.5) / 6.5, a = i * 2.4 + seed * 1.7, q = Math.sqrt(1 - y * y); C.push([Math.cos(a) * q, y, Math.sin(a) * q]); }
  const g = new THREE.IcosahedronGeometry(r, detail), p = g.attributes.position, n = g.attributes.normal, t = V();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) / r, y = p.getY(i) / r, z = p.getZ(i) / r; let m = -1, c; for (const q of C) { const d = q[0] * x + q[1] * y + q[2] * z; if (d > m) { m = d; c = q; } } const k = 0.97 + amp * Math.max(-0.7, 1 - (1 - m) / 0.13); t.set(x + (x - c[0]) * 1.15, y + (y - c[1]) * 1.15, z + (z - c[2]) * 1.15).normalize(); p.setXYZ(i, x * r * k, y * r * k * (y < -0.2 ? 0.72 : 1), z * r * k); n.setXYZ(i, t.x, t.y, t.z); }
  return g;
}
function limb(pts, r0, r1, n = 7) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), g = new THREE.TubeGeometry(c, 8, 1, n, false), p = g.attributes.position;
  for (let i = 0; i <= 8; i++) { const q = c.getPointAt(i / 8), R = lerp(r0, r1, i / 8); for (let j = 0; j <= n; j++) { const k = i * (n + 1) + j; p.setXYZ(k, q.x + (p.getX(k) - q.x) * R, q.y + (p.getY(k) - q.y) * R, q.z + (p.getZ(k) - q.z) * R); } }
  return g;
}
// lit, shaded, glow, bark, bark at the root
const PINE = { pine: ['#4fa873', '#256b5c', 0, '#7a5444', '#5c3c38'], snowpine: ['#ffffff', '#5d93a6', 0, '#7a6470', '#574a5e'], starpine: ['#d9fff0', '#5aa6b8', 0.12, '#b7a2dc', '#8272ba'] };
// bark dark, bark light, glow, three foliage pairs [lit, shaded]
const BLOSSOM = {
  sakura: ['#6b4550', '#8c5f62', 0, [['#ffb9d6', '#f07fb0'], ['#ffd0e3', '#f594bf'], ['#ff9fc8', '#e36fa6']]],
  neon: ['#2c1b66', '#5a3fc0', 0.42, [['#ff62d6', '#9b2fd0'], ['#ff8be6', '#b23be0'], ['#c95cff', '#6a2bc4']]],
  maple: ['#4e3038', '#7d5048', 0, [['#ff7a42', '#cf3a34'], ['#ff9c4a', '#dd5434'], ['#f0523c', '#b52a3a']]],
  astral: ['#7a6bb0', '#c3b4ea', 0.16, [['#fffbe6', '#f0c8f0'], ['#fff0b8', '#ffc0dc'], ['#ffffff', '#cfc0f6']]],
};
export function treeGeo(kind, hi) {
  const D = hi ? 3 : 1, P = [];
  if (BLOSSOM[kind]) {
    const [bark, bark2, em, c] = BLOSSOM[kind];
    P.push({ g: limb([[0, -0.4, 0], [0.18, 1.3, 0.05], [-0.12, 2.7, 0], [0.1, 4.4, 0.1]], 0.42, 0.2), c: bark2, c2: bark });
    if (hi) { P.push({ g: limb([[0, 2.2, 0], [1.1, 3.2, 0.3], [2, 4.4, 0.5]], 0.19, 0.08, 5), c: bark2 }); P.push({ g: limb([[-0.05, 2.5, 0], [-1, 3.5, -0.5], [-1.9, 4.6, -0.7]], 0.17, 0.08, 5), c: bark2 }); }
    const B = [[0, 5.9, 0, 2.05, 0], [1.95, 5.0, 0.6, 1.5, 1], [-1.85, 5.2, -0.6, 1.55, 2], [0.3, 4.9, 1.75, 1.4, 1], [-0.4, 5.1, -1.8, 1.45, 0]];
    for (const [x, y, z, r, k] of hi ? B : B.slice(0, 3)) P.push({ g: leafy(r, D, x * 3 + y), p: [x, y, z], c: c[k][0], c2: c[k][1], e: em });
  } else if (PINE[kind]) {
    const [lit, dark, em, bark, bark2] = PINE[kind];
    P.push({ g: limb([[0, -0.4, 0], [0.05, 2, 0], [0, 7, 0]], 0.32, 0.1), c: bark, c2: bark2 });
    for (let i = 0; i < 4; i++) { const g = new THREE.ConeGeometry(2.4 - i * 0.48, 2.9 - i * 0.2, hi ? 14 : 7, hi ? 2 : 1), p = g.attributes.position; if (hi) for (let j = 0; j < p.count; j++) { const a = Math.atan2(p.getZ(j), p.getX(j)), k = 1 + 0.13 * Math.sin(a * 7 + i * 2); if (p.getY(j) < 1.2) p.setXYZ(j, p.getX(j) * k, p.getY(j) - 0.12 * Math.sin(a * 7 + i), p.getZ(j) * k); } P.push({ g, p: [0, 2.9 + i * 1.65, 0], r: [0, i, 0], c: lit, c2: dark, e: em }); }
  } else if (kind === 'pine2') { // wind-swept matsu
    P.push({ g: limb([[0, -0.4, 0], [0.5, 1.6, 0.1], [-0.2, 3.2, 0], [0.7, 5, 0]], 0.36, 0.14), c: '#8a6150', c2: '#5f4240' }); if (hi) P.push({ g: limb([[0, 2.9, 0], [-1, 3.6, 0.3], [-1.9, 4, 0.4]], 0.16, 0.08, 5), c: '#7a5444' });
    for (const [x, y, z, r] of [[0.9, 5.4, 0, 1.75], [-1.7, 4.3, 0.4, 1.3], [1.9, 4.3, -0.7, 1.15], [0.1, 4.7, 1.3, 1.1]]) P.push({ g: leafy(r, D, x + y), p: [x, y, z], s: [1.15, 0.5, 1.05], c: '#5fae72', c2: '#2c7362' });
  } else if (kind === 'neon2') { // crystal cypress
    P.push({ g: limb([[0, -0.4, 0], [0, 3, 0], [0, 7, 0]], 0.3, 0.1), c: '#3a2690' });
    for (let i = 0; i < 4; i++) P.push({ g: new THREE.ConeGeometry(2.1 - i * 0.42, 2.8, 6), p: [0, 4 + i * 1.6, 0], r: [0, i * 0.5, 0], c: '#45e6e0', c2: '#2a55c8', e: 0.35 });
  } else if (kind === 'bamboo' || kind === 'moso') {
    const [a1, a2, b1, b2, e1, e2] = kind === 'moso' ? ['#a8cf6a', '#5f8f4a', '#a4d873', '#4d9a62', 0, 0] : ['#7dffb0', '#22a07c', '#5dffc0', '#1a9c8c', 0.45, 0.3];
    for (let i = 0; i < 5; i++) { const a = i * 1.256, x = Math.cos(a) * 0.55, z = Math.sin(a) * 0.55, h = 8 + (i % 3); P.push({ g: limb([[x, -0.3, z], [x * 1.2, h * 0.5, z * 1.2], [x * 2.4, h, z * 2.4]], 0.12, 0.07, 5), c: a1, c2: a2, e: e1 }); P.push({ g: leafy(0.8, hi ? 2 : 1, i), p: [x * 2.35, h - 0.45, z * 2.35], s: [1.05, 1.3, 1.05], c: b1, c2: b2, e: e2 }); if (hi && i < 3) P.push({ g: blob(0.5, 1, i + 4, 0.3), p: [x * 1.9 - z * 0.9, h - 2.1 - i * 0.5, z * 1.9 + x * 0.9], s: [1.35, 0.7, 1.1], c: b1, c2: b2, e: e2 }); }
  } else if (kind === 'ginkgo') { // tall golden flame
    P.push({ g: limb([[0, -0.4, 0], [0.1, 2, 0], [0, 5.5, 0]], 0.36, 0.14), c: '#8a6a58', c2: '#5f443e' });
    for (const [x, y, z, r, h] of [[0, 4.6, 0, 2.1, 1], [0.7, 6.1, 0.4, 1.6, 1.05], [-0.6, 6.4, -0.3, 1.5, 1.1], [0, 7.9, 0, 1.05, 1.35]]) P.push({ g: leafy(r, D, x * 3 + y), p: [x, y, z], s: [1, h, 1], c: '#ffdc52', c2: '#e79a2c' });
  } else if (kind === 'willow') { // dome with trailing curtains
    P.push({ g: limb([[0, -0.4, 0], [0.35, 1.4, 0.1], [-0.1, 3, 0], [0.1, 4.8, 0]], 0.46, 0.2), c: '#7d6a5a', c2: '#4e4648' });
    P.push({ g: leafy(2.2, D, 3), p: [0, 5.3, 0], s: [1.15, 0.74, 1.15], c: '#b8e07e', c2: '#5fa566' });
    const n = hi ? 17 : 8; for (let i = 0; i < n; i++) { const a = i * 2.4, ring = i % 3, r = [2.35, 1.95, 1.4][ring] + (i % 2) * 0.12, L = 2.5 + ((i * 7) % 5) * 0.42, lean = 0.05 + ring * 0.02; P.push({ g: hi ? new THREE.SphereGeometry(1, 5, 4).scale(0.31, L * 0.56, 0.31) : cone(0.62, L, 5), p: [Math.cos(a) * r * 0.94, 5.3 - L / 2, Math.sin(a) * r * 0.94], r: [Math.PI + Math.sin(a) * lean, a, Math.cos(a) * lean], s: [1, 1, 0.8], c: i % 2 ? '#b2da78' : '#93c56a', c2: '#4b9060' }); }
  } else if (kind === 'icicle') { // ice crystal cluster
    for (const [x, z, h, r, tx, tz] of [[0, 0, 6.6, 0.85, 0, 0.04], [0.8, 0.3, 4.2, 0.6, 0.1, -0.26], [-0.75, 0.4, 3.6, 0.55, 0.12, 0.3], [0.1, -0.8, 3, 0.5, -0.3, 0]]) P.push({ g: cyl(r, r * 0.8, h * 0.72, 6), p: [x, h * 0.36, z], r: [tx, 0.4, tz], c: '#c9ecff', c2: '#6ea9e6', e: 0.18 }, { g: cone(r, h * 0.28, 6), p: [x - Math.sin(tz) * h * 0.5, h * 0.36 + h * 0.5 * Math.cos(tz), z + Math.sin(tx) * h * 0.5], r: [tx, 0.4, tz], c: '#ffffff', c2: '#bfe6ff', e: 0.2 });
  } else if (kind === 'palm') {
    P.push({ g: limb([[0, -0.4, 0], [0.5, 2.4, 0], [0.55, 5, 0], [0, 7.7, 0]], 0.34, 0.2), c: '#c99a66', c2: '#8f6448' });
    const n = hi ? 9 : 6; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, up = i % 2 ? 0.5 : 0.1, g = new THREE.SphereGeometry(1, hi ? 8 : 5, 4), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const t = p.getX(k) * 0.5 + 0.5; p.setXYZ(k, t * 3, up * Math.sin(t * 2.2) * 1.6 - t * t * 1.5 + p.getY(k) * 0.1, p.getZ(k) * 0.46 * (1 - t * 0.45)); } g.computeVertexNormals(); P.push({ g, p: [0, 7.7, 0], r: [0, a, 0], c: '#8fd25a', c2: '#3a9457' }); }
    for (let i = 0; i < 3; i++) P.push({ g: ball(0.24, 8, 6), p: [Math.cos(i * 2.1) * 0.3, 7.4, Math.sin(i * 2.1) * 0.3], c: '#a5683c' });
  } else if (kind === 'cactus') {
    const n = hi ? 9 : 6, col = { c: '#7cc06a', c2: '#3f8a60' }; P.push({ g: limb([[0, -0.4, 0], [0, 2.4, 0], [0, 4.6, 0]], 0.5, 0.42, n), ...col }, { g: ball(0.43, n, 6), p: [0, 4.6, 0], c: '#7cc06a' });
    for (const [s, y, h] of [[1, 1.9, 1.9], [-1, 2.6, 1.4]]) P.push({ g: limb([[0, y, 0], [s * 0.85, y + 0.05, 0], [s * 1.05, y + 0.5, 0], [s * 1.05, y + h, 0]], 0.3, 0.27, n), ...col }, { g: ball(0.28, n, 6), p: [s * 1.05, y + h, 0], c: '#7cc06a' });
    P.push({ g: ball(0.2, 7, 5), p: [0.1, 5.05, 0], c: '#ff6f9c' });
  } else if (kind === 'char') { // burnt tree, embers still in the crown
    const c = '#5b4450', c2 = '#2a1a26'; P.push({ g: limb([[0, -0.4, 0], [0.25, 1.8, 0.1], [-0.15, 3.6, 0], [0.2, 6.6, 0.2]], 0.44, 0.1), c, c2 });
    for (const [a, b] of [[[0, 2.4, 0], [1.7, 5, 0.5]], [[0, 3, 0], [-1.6, 5.4, -0.6]], [[0, 3.6, 0], [0.5, 5.9, -1.5]], [[0, 2.8, 0], [-0.4, 5.2, 1.6]]].slice(0, hi ? 4 : 2)) P.push({ g: limb([a, [(a[0] + b[0]) * 0.62, (a[1] + b[1]) * 0.47, (a[2] + b[2]) * 0.62], b], 0.2, 0.05, 5), c, c2 });
    for (const [x, y, z, r] of [[1.6, 5.1, 0.5, 0.75], [-1.5, 5.5, -0.6, 0.8], [0.2, 6.6, 0.2, 0.7], [0.5, 5.9, -1.4, 0.6], [-0.4, 5.2, 1.5, 0.6]].slice(0, hi ? 5 : 3)) P.push({ g: blob(r, hi ? 2 : 1, x + y, 0.3), p: [x, y, z], s: [1.2, 0.7, 1.2], c: '#ffa03c', c2: '#c8301f', e: 0.38 });
  } else { // obsidian shards with a molten foot
    for (const [x, z, h, r, tx, tz] of [[0, 0, 7.4, 0.95, 0.03, 0.05], [0.9, 0.35, 4.6, 0.65, 0.1, -0.24], [-0.85, 0.3, 3.9, 0.6, 0.14, 0.28], [0.1, -0.9, 3.2, 0.55, -0.3, 0]]) P.push({ g: cone(r, h, 5), p: [x, h * 0.46, z], r: [tx, h, tz], c: '#6d5a80', c2: '#33243c' });
    P.push({ g: cyl(1.05, 1.5, 0.28, 9), p: [0, 0.06, 0], c: '#ff7a2a', e: 0.8 });
  }
  return merge(P);
}
// ---------- props ----------
// Curved temple roof: concave slopes, corners that sweep up, closed underneath so it takes an ink line. y = 0 at the eave.
function roof(ax, az, tx, tz, h, lift, thick = 0.22) {
  const P = [], I = [], M = 4, N = 8, pt = (sd, u, t, dy) => { const hx = lerp(tx, ax, t), hz = lerp(tz, az, t), y = h * Math.pow(1 - t, 1.55) + lift * t * t * Math.pow(Math.abs(u), 3) + dy; return sd === 0 ? [u * hx, y, hz] : sd === 1 ? [hx, y, -u * hz] : sd === 2 ? [-u * hx, y, -hz] : [-hx, y, u * hz]; };
  const grid = (rows) => { const b = P.length / 3; for (const r of rows) for (const q of r) P.push(...q); for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < N; i++) { const k = b + j * (N + 1) + i; I.push(k, k + N + 1, k + 1, k + 1, k + N + 1, k + N + 2); } };
  for (let sd = 0; sd < 4; sd++) { const row = (t, dy) => Array.from({ length: N + 1 }, (_, i) => pt(sd, (i / N) * 2 - 1, t, dy)); grid(Array.from({ length: M + 1 }, (_, j) => row(j / M, 0))); grid([row(1, 0), row(1, -thick)]); const e = row(1, -thick); grid([e, e.map(([x, , z]) => [x * 0.5, -thick * 0.4, z * 0.5]), e.map(() => [0, -thick * 0.4, 0])]); grid([e.map(() => [0, h, 0]), row(0, 0)]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
// The roof plus its hip ridges and (optionally) a fascia line in the trim colour.
function eaves(P, y, ax, az, tx, tz, h, lift, c, c2, trim, e = 0) {
  P.push({ g: roof(ax, az, tx, tz, h, lift), p: [0, y, 0], c, c2 });
  if (trim) for (const sx of [-1, 1]) for (const sz of [-1, 1]) P.push({ g: limb([0, 0.33, 0.66, 1].map((t) => [sx * lerp(tx, ax * 1.015, t), h * Math.pow(1 - t, 1.55) + lift * t * t + 0.04, sz * lerp(tz, az * 1.015, t)]), 0.09, 0.15, 5), p: [0, y, 0], c: trim, e });
}
const bent = (w, h, d, lift) => { const g = new THREE.BoxGeometry(w, h, d, 14, 1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = Math.abs(p.getX(i)) / (w / 2); p.setY(i, p.getY(i) + lift * k * k * k); } g.computeVertexNormals(); return g; };
// Sacred rope with folded paper streamers, hung between two points at the same height.
const rope = (w, y, z, sag, n = 4, r = 0.13) => { const at = (t) => y - sag * (1 - (t * 2 - 1) ** 2), P = [{ g: limb([0, 0.25, 0.5, 0.75, 1].map((t) => [(t - 0.5) * w, at(t), z]), r, r, 6), c: '#f3dfae', c2: '#d9b878' }]; for (let i = 0; i < n; i++) { const t = (i + 1) / (n + 1), x = (t - 0.5) * w; for (let k = 0; k < 3; k++) P.push({ g: box(0.3, 0.34, 0.05), p: [x + (k % 2 ? 0.13 : -0.05), at(t) - 0.24 - k * 0.27, z + 0.05], r: [0, 0, k % 2 ? 0.2 : -0.2], c: '#ffffff' }); } return P; };
export function torii(neon, s = 1, pal) {
  const [c, k, e] = pal || (neon ? ['#ff4fd8', '#3df6ff', 1] : ['#e8483f', '#3a2438', 0]);
  return merge([
    { g: cyl(0.3, 0.36, 7, 14), p: [-3.4, 3.5, 0], r: [0, 0, -0.045], c, e }, { g: cyl(0.3, 0.36, 7, 14), p: [3.4, 3.5, 0], r: [0, 0, 0.045], c, e },
    { g: cyl(0.46, 0.52, 0.9, 14), p: [-3.56, 0.35, 0], c: k, e }, { g: cyl(0.46, 0.52, 0.9, 14), p: [3.56, 0.35, 0], c: k, e },
    { g: box(8.2, 0.42, 0.4), p: [0, 5.5, 0], c, e }, { g: bent(9.3, 0.46, 0.62, 0.3), p: [0, 7, 0], c, e }, { g: bent(10.1, 0.36, 0.92, 0.5), p: [0, 7.42, 0], c: k, e: e * 0.8 }, { g: box(0.86, 1.12, 0.3), p: [0, 6.25, 0], c: k, e },
    ...(neon ? [] : [{ g: box(0.56, 0.82, 0.36), p: [0, 6.25, 0], c: '#ffd76b' }, ...[-1, 1].flatMap((q) => [{ g: box(0.5, 0.2, 0.62), p: [q * 3.32, 5.8, 0], c: k }, { g: cyl(0.4, 0.4, 0.2, 14), p: [q * 3.24, 6.66, 0], c: k }]), ...rope(6.1, 5.1, 0.12, 0.55)]),
  ].map((q) => ({ ...q, p: (q.p || [0, 0, 0]).map((v) => v * s), s: s })));
}
export function lantern(neon, pal) {
  const [st, em] = pal || (neon ? ['#4a3aa0', '#5ff4ff'] : ['#b9b3bd', '#ffe08a']);
  const P = [{ g: cyl(0.5, 0.58, 0.2, 6), p: [0, 0.1, 0], c: st }, { g: cyl(0.34, 0.44, 0.18, 6), p: [0, 0.28, 0], c: st }, { g: cyl(0.16, 0.2, 1.05, 8), p: [0, 0.85, 0], c: st }, { g: cyl(0.44, 0.26, 0.22, 6), p: [0, 1.4, 0], c: st }, { g: cyl(0.25, 0.25, 0.45, 6), p: [0, 1.7, 0], c: em, e: 1 }, { g: cyl(0.36, 0.7, 0.13, 6), p: [0, 1.99, 0], c: st }, { g: cyl(0.06, 0.4, 0.34, 6), p: [0, 2.2, 0], c: st }, { g: ball(0.11, 8, 6), p: [0, 2.44, 0], c: st }];
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; P.push({ g: box(0.055, 0.45, 0.055), p: [Math.sin(a) * 0.255, 1.7, Math.cos(a) * 0.255], r: [0, a, 0], c: st }); } return merge(P);
}
export function bridge(L = 13) { // moon bridge: lacquered rails, capped posts
  const P = [], n = 14, at = (t) => 1.5 * Math.cos(t * Math.PI); for (let i = 0; i < n; i++) { const t = i / (n - 1) - 0.5, y = at(t), r = [Math.sin(t * Math.PI) * 0.36, 0, 0]; P.push({ g: box(3, 0.2, (L / n) * 0.9), p: [0, y, t * L], r, c: i % 2 ? '#cf9162' : '#bd7d50' }); for (const s of [-1, 1]) { P.push({ g: box(0.18, 0.16, L / n + 0.16), p: [s * 1.5, y + 1, t * L], r, c: '#e8483f' }, { g: box(0.1, 0.1, L / n + 0.16), p: [s * 1.5, y + 0.55, t * L], r, c: '#c93a38' }, { g: box(0.22, 0.34, L / n + 0.16), p: [s * 1.42, y - 0.2, t * L], r, c: '#b8342f' }); if (i % 3 === 0 || i === n - 1) P.push({ g: box(0.2, 1.3, 0.2), p: [s * 1.5, y + 0.5, t * L], c: '#e8483f' }); } }
  for (const s of [-1, 1]) for (const t of [-0.5, 0.5]) P.push({ g: cyl(0.19, 0.21, 1.9, 9), p: [s * 1.5, 0.55, t * L], c: '#e8483f' }, { g: cyl(0.23, 0.23, 0.14, 9), p: [s * 1.5, 1.5, t * L], c: '#3a2438' }, { g: ball(0.2, 9, 7), p: [s * 1.5, 1.7, t * L], s: [1, 1.25, 1], c: '#ffd45e' }); return merge(P);
}
export function lighthouse() {
  const P = []; for (let i = 0; i < 5; i++) P.push({ g: cyl(2.2 - i * 0.25, 2.45 - i * 0.25, 3, 18), p: [0, 1.5 + i * 3, 0], c: i % 2 ? '#ff5a50' : '#fff7ea' });
  P.push({ g: cyl(1.9, 1.9, 0.35, 18), p: [0, 15.1, 0], c: '#3a3f5c' }, { g: cyl(0.95, 0.95, 1.9, 12), p: [0, 16.2, 0], c: '#fff3a8', e: 1 }, { g: new THREE.ConeGeometry(1.5, 1.5, 18), p: [0, 17.9, 0], c: '#ff5a50' }, { g: box(4, 2.6, 3.4), p: [3.2, 1.3, 0.6], c: '#fff7ea' }, { g: new THREE.ConeGeometry(3.4, 1.6, 4), p: [3.2, 3.3, 0.6], r: [0, 0.785, 0], c: '#3f6fb0' });
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; P.push({ g: cyl(0.045, 0.045, 0.85, 5), p: [Math.cos(a) * 1.8, 15.7, Math.sin(a) * 1.8], c: '#3a3f5c' }); } P.push({ g: new THREE.TorusGeometry(1.8, 0.06, 5, 24), p: [0, 16.1, 0], r: [Math.PI / 2, 0, 0], c: '#3a3f5c' }, { g: ball(0.22, 8, 6), p: [0, 18.75, 0], c: '#ffd45e' }, { g: cyl(2.6, 2.8, 0.5, 18), p: [0, 0.15, 0], c: '#9aa0b8' });
  for (let i = 0; i < 4; i++) { const a = 1.1 + i * 0.9, y = 3.2 + i * 3, R = 2.42 - (y / 3) * 0.25; P.push({ g: box(0.62, 1.05, 0.2), p: [Math.sin(a) * R, y, Math.cos(a) * R], r: [0, a, 0], c: '#33406f' }, { g: box(0.4, 0.8, 0.22), p: [Math.sin(a) * R, y, Math.cos(a) * R], r: [0, a, 0], c: '#ffe08a', e: 0.8 }); } P.push({ g: box(0.9, 1.5, 0.12), p: [3.4, 0.85, 2.36], c: '#8a5a48' }, { g: box(0.7, 0.7, 0.12), p: [4.6, 1.5, 2.36], c: '#ffe08a', e: 0.6 }); return merge(P);
}
export function shrine(neon) {
  const w = neon ? '#3b2a8c' : '#fff1de', rd = neon ? '#ff4fd8' : '#e8483f', [rf, rf2] = neon ? ['#4a38b8', '#22166a'] : ['#63739f', '#414e7c'], st = neon ? '#2c1f74' : '#b9b3bd', trim = neon ? '#3df6ff' : '#e9c25a', win = neon ? '#ffe14f' : '#ffd98a', e = neon ? 1 : 0, P = [];
  P.push({ g: box(15, 1, 10.4), p: [0, 0.4, 0], c: st }, { g: box(12.6, 0.3, 8.2), p: [0, 1, 0], c: neon ? '#3a2a8c' : '#a8765a' }); for (let i = 0; i < 4; i++) P.push({ g: box(4.4, 0.25, 0.75), p: [0, 0.9 - i * 0.25, 5.4 + i * 0.55], c: st }); for (const s of [-1, 1]) P.push({ g: box(0.34, 0.9, 2.6), p: [s * 2.4, 0.55, 6.2], c: rd, e });
  for (let i = 0; i < 2; i++) {
    const y = 1 + i * 5.7, k = 1 - i * 0.32; P.push({ g: box(10 * k, 4.2, 6 * k), p: [0, y + 2, 0], c: w }, { g: box(10.3 * k, 0.3, 6.3 * k), p: [0, y + 3.75, 0], c: rd, e }, { g: box(10.2 * k, 0.24, 6.2 * k), p: [0, y + 0.35, 0], c: rd, e });
    for (let j = -2; j <= 2; j++) P.push({ g: cyl(0.2, 0.2, 4.2, 9), p: [j * 2.6 * k, y + 2, 3.5 * k], c: rd, e });
    for (let j = -1; j <= 1; j++) { if (j || i) { P.push({ g: box(1.9 * k, 2.2, 0.12), p: [j * 2.6 * k + (j ? 0 : 0), y + 2, 3.04 * k], c: win, e: neon ? 1 : 0.7 }); for (const q of [-1, 0, 1]) P.push({ g: box(0.09, 2.2, 0.16), p: [(j * 2.6 + q * 0.62) * k, y + 2, 3.06 * k], c: neon ? '#22166a' : '#8a5a48' }); P.push({ g: box(1.9 * k, 0.09, 0.16), p: [j * 2.6 * k, y + 2.2, 3.06 * k], c: neon ? '#22166a' : '#8a5a48' }); } else P.push({ g: box(2, 3, 0.12), p: [0, y + 1.6, 3.04], c: neon ? '#ff8be6' : '#8a5a48', e: e * 0.6 }, { g: box(0.1, 3, 0.18), p: [0, y + 1.6, 3.06], c: neon ? '#22166a' : '#5c3c38' }); }
    if (i) for (const z of [-1, 1]) P.push({ g: box(9, 0.12, 0.12), p: [0, y + 1, z * 3.1], c: rd, e }); // upper gallery rail
    eaves(P, y + 4, 8.1 * k, 5.9 * k, i ? 2.7 : 3.2, i ? 0.35 : 1.9, i ? 2.5 : 2, 0.75, rf, rf2, trim, e); if (neon) P.push({ g: box(15.2 * k, 0.12, 0.12), p: [0, y + 3.86, 5.9 * k], c: '#3df6ff', e: 1 });
    for (const s of [-1, 1]) P.push({ g: cyl(0.03, 0.03, 0.5, 4), p: [s * 6.6 * k, y + 3.65, 4.8 * k], c: '#3a2438' }, { g: ball(0.42, 9, 7), p: [s * 6.6 * k, y + 3.1, 4.8 * k], s: [1, 1.2, 1], c: neon ? '#ff6fe0' : '#ff6a4a', c2: neon ? '#ff4fd8' : '#ffb45a', e: neon ? 1 : 0.6 });
  }
  P.push({ g: bent(6.4, 0.46, 0.8, 0.35), p: [0, 13.35, 0], c: rd, e }); for (const s of [-1, 1]) for (const r of [-1, 1]) P.push({ g: box(0.2, 1.9, 0.18), p: [s * 2.75, 14.1, r * 0.32], r: [r * 0.5, 0, 0], c: trim, e }); for (const x of [-1.5, 0, 1.5]) P.push({ g: cyl(0.2, 0.2, 1.3, 8), p: [x, 13.75, 0], r: [Math.PI / 2, 0, 0], c: trim, e });
  if (!neon) P.push(...rope(4.8, 4.75, 3.75, 0.45, 3, 0.16)); return merge(P);
}
export function rockGeo(s) { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + 0.3 * noise(p.getX(i) * 2 + s, p.getY(i) * 2 + p.getZ(i) * 3); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.7, p.getZ(i) * k); } g.computeVertexNormals(); return g; }


// ---------- landmarks ----------
export function pagoda(n = 5) { // Maple Ravine
  const P = [{ g: box(9, 1, 9), p: [0, 0.4, 0], c: '#b7a9a6' }, ...[0, 1, 2].map((i) => ({ g: box(2.6, 0.3, 0.7), p: [0, 0.7 - i * 0.28, 4.7 + i * 0.55], c: '#a3969a' }))];
  for (let i = 0; i < n; i++) {
    const k = 1 - i * 0.13, y = 0.9 + i * 3.5; P.push({ g: box(5.4 * k, 2.3, 5.4 * k), p: [0, y + 1.15, 0], c: '#fff0d6' });
    for (const x of [-1, 1]) for (const z of [-1, 1]) P.push({ g: box(0.34, 2.4, 0.34), p: [x * 2.7 * k, y + 1.15, z * 2.7 * k], c: '#c8382f' });
    for (const [x, z, w, d] of [[0, 2.72, 1.5, 0.1], [0, -2.72, 1.5, 0.1], [2.72, 0, 0.1, 1.5], [-2.72, 0, 0.1, 1.5]]) P.push({ g: box(w * k, 1.4, d * k), p: [x * k, y + 1.1, z * k], c: '#ffd76b', e: 0.7 });
    const E = 4.25 * k, up = i < n - 1 ? 2.75 * (1 - (i + 1) * 0.13) : 0.3; eaves(P, y + 2.3, E, E, up, up, i < n - 1 ? 1.2 : 1.7, 0.5, '#5a688f', '#3a4470', '#e9c25a');
    for (const [x, z, w, d] of [[0, 1, 1, 0], [0, -1, 1, 0], [1, 0, 0, 1], [-1, 0, 0, 1]]) P.push({ g: box(w ? 6.1 * k : 0.14, 0.14, d ? 6.1 * k : 0.14), p: [x * 3.05 * k, y + 0.72, z * 3.05 * k], c: '#c8382f' }, { g: box(w ? 6.3 * k : 0.4, 0.18, d ? 6.3 * k : 0.4), p: [x * 2.98 * k, y + 0.1, z * 2.98 * k], c: '#a8322c' }, { g: box(w ? 1.6 * k : 0.13 * k, 0.1, d ? 1.6 * k : 0.13 * k), p: [x * 2.74 * k, y + 1.15, z * 2.74 * k], c: '#8a3a30' }, { g: box(w ? 0.1 : 0.13 * k, 1.4, d ? 0.1 : 0.13 * k), p: [x * 2.74 * k, y + 1.1, z * 2.74 * k], c: '#8a3a30' });
    for (const x of [-1, 1]) for (const z of [-1, 1]) P.push({ g: cone(0.17, 0.42, 6), p: [x * E * 0.97, y + 2.22, z * E * 0.97], c: '#ffd45e' }); // wind bells
  }
  const t = 0.9 + n * 3.5; P.push({ g: cyl(0.09, 0.14, 4, 8), p: [0, t + 1.8, 0], c: '#e7b83f' }); for (let i = 0; i < 4; i++) P.push({ g: cyl(0.55 - i * 0.09, 0.55 - i * 0.09, 0.14, 12), p: [0, t + 1 + i * 0.6, 0], c: '#ffd45e' }); return merge(P);
}
// Plank bridge hung between two banks: L metres along z, sagging in the middle. y = 0 at both ends.
export function ropeBridge(L, sag) {
  const P = [], n = Math.round(L / 1.15), at = (t) => -sag * 4 * t * (1 - t);
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; P.push({ g: box(3.4, 0.18, (L / n) * 0.82), p: [0, at(t), (t - 0.5) * L], r: [-Math.atan((sag * 4 * (2 * t - 1)) / L), 0, 0], c: i % 3 ? '#c08a5a' : '#a87248' }); }
  for (const s of [-1, 1]) { const q = [0, 0.25, 0.5, 0.75, 1]; for (const [dy, r] of [[0.02, 0.09], [1.25, 0.08]]) P.push({ g: limb(q.map((t) => [s * 1.75, at(t) + dy, (t - 0.5) * L]), r, r, 5), c: '#e9cf9c' }); for (let i = 1; i < 12; i++) { const t = i / 12; P.push({ g: cyl(0.045, 0.045, 1.25, 5), p: [s * 1.75, at(t) + 0.63, (t - 0.5) * L], c: '#d8b880' }); } for (const e of [-1, 1]) P.push({ g: cyl(0.24, 0.3, 3.2, 9), p: [s * 1.85, 0.6, (e * L) / 2], c: '#c8382f' }, { g: cyl(0.32, 0.32, 0.25, 9), p: [s * 1.85, 2.25, (e * L) / 2], c: '#3a2438' }); }
  return merge(P);
}
export function lotus() { // Lantern Marsh: a flower as big as a boat
  const P = [{ g: new THREE.CircleGeometry(2.4, 20, 0.3, 5.7), r: [-Math.PI / 2, 0, 0], p: [0, 0.05, 0], c: '#4fae72' }], leaf = (r, n, tilt, h, c, c2, off) => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU + off, m = new THREE.Matrix4().makeRotationY(a).multiply(new THREE.Matrix4().makeRotationX(tilt)).multiply(new THREE.Matrix4().makeTranslation(0, h * 0.52, 0)).multiply(new THREE.Matrix4().makeScale(0.42 * r, h * 0.55, 0.16 * r)); P.push({ g: ball(1, 8, 7), m, c, c2, e: 0.4 }); } };
  leaf(1.1, 9, 1.05, 1.9, '#ffd9ec', '#ff8fbf', 0); leaf(1, 8, 0.62, 1.75, '#ffe6f3', '#ff9fc9', 0.35); leaf(0.85, 6, 0.24, 1.55, '#fff2f8', '#ffb4d6', 0.1); P.push({ g: cyl(0.42, 0.26, 0.5, 12), p: [0, 0.75, 0], c: '#ffe27a', e: 0.6 }); return merge(P);
}
export function floatLantern() { return merge([{ g: box(0.95, 0.12, 0.95), p: [0, 0.06, 0], c: '#8a5f48' }, { g: box(0.66, 0.8, 0.66), p: [0, 0.52, 0], c: '#ffd27a', c2: '#ff9f45', e: 0.9 }, { g: box(0.76, 0.1, 0.76), p: [0, 0.96, 0], c: '#5a3a3c' }]); }
export function toad() { // stone guardian with a lantern on its head
  const s = { c: '#a4b79a', c2: '#66806f' }, P = [{ g: cyl(4.4, 4.9, 0.9, 14), p: [0, 0.3, 0], c: '#8f9b98' }, { g: blob(3, 3, 4, 0.06), p: [0, 3, 0], s: [1.12, 0.86, 1], ...s }, { g: ball(2.1, 20, 14), p: [0, 2.6, 1.35], s: [1.05, 0.92, 0.7], c: '#d8dfbd', c2: '#a7b592' }, { g: ball(2.25, 20, 14), p: [0, 4.9, 0.9], s: [1.22, 0.66, 0.95], ...s }];
  for (const e of [-1, 1]) P.push({ g: ball(0.78, 14, 10), p: [e * 1.5, 6.05, 1.25], ...s }, { g: ball(0.5, 12, 9), p: [e * 1.62, 6.12, 1.74], c: '#ffd45e', e: 0.5 }, { g: box(0.62, 0.14, 0.12), p: [e * 1.66, 6.12, 2.22], c: '#22303a' }, { g: ball(1.25, 14, 10), p: [e * 2.75, 1.7, 0.7], s: [0.8, 1, 1.35], ...s }, { g: ball(0.62, 10, 8), p: [e * 1.75, 0.95, 2.75], s: [1.2, 0.5, 1.3], ...s }, { g: cyl(0.42, 0.55, 2.4, 9), p: [e * 1.75, 2, 2.35], r: [-0.12, 0, e * 0.08], ...s });
  for (const [x, y, z, r] of [[-1.5, 5, -1.3, 0.95], [1.7, 4.5, -1.5, 1.05], [0.2, 5.2, -1.6, 0.9], [-2.9, 3.4, -0.6, 0.8]]) P.push({ g: leafy(r, 2, x + y), p: [x, y, z], s: [1.2, 0.55, 1.1], c: '#8fcf6e', c2: '#4e9460' }); for (const [x, y, z, r] of [[-2.35, 4.2, 1.2, 0.2], [-2.6, 3.7, 1.6, 0.15], [2.45, 4.1, 1.2, 0.2], [2.75, 3.5, 1.4, 0.16], [2.2, 3.3, 2, 0.13]]) P.push({ g: ball(r, 8, 6), p: [x, y, z], c: '#c3d0a8' });
  P.push(...rope(5.3, 4.15, 2.75, 0.95, 5, 0.17), { g: new THREE.TorusGeometry(1.75, 0.07, 6, 24, Math.PI), p: [0, 4.95, 2.25], r: [0.5, 0, Math.PI], c: '#4b6257' }, { g: cyl(0.62, 0.78, 0.35, 8), p: [0, 6.5, 0.7], c: '#8f9b98' }, { g: cyl(0.5, 0.5, 0.85, 8), p: [0, 7.05, 0.7], c: '#ffe08a', e: 1 }, { g: cone(1.05, 0.8, 8), p: [0, 7.85, 0.7], c: '#7c8a86' }); return merge(P);
}
export function bellTower() { // Frostbell Pass
  const w = { c: '#b5483f' }, P = [{ g: box(8, 1.1, 8), p: [0, 0.4, 0], c: '#a9b3cc' }, { g: box(7, 0.35, 7), p: [0, 1.1, 0], c: '#ffffff' }];
  for (const x of [-1, 1]) for (const z of [-1, 1]) P.push({ g: cyl(0.27, 0.33, 6.4, 10), p: [x * 2.55, 4.2, z * 2.55], r: [z * 0.05, 0, -x * 0.05], ...w }); for (const z of [-1, 1]) P.push({ g: box(6.6, 0.36, 0.36), p: [0, 6.9, z * 2.45], ...w }, { g: box(0.36, 0.36, 6.6), p: [z * 2.45, 6.9, 0], ...w });
  eaves(P, 7.15, 4.7, 4.7, 1.5, 0.3, 2.9, 0.75, '#4f639e', '#33426f'); P.push({ g: roof(4.45, 4.45, 1.6, 0.42, 2.85, 0.72, 0.34), p: [0, 7.5, 0], c: '#ffffff', c2: '#e3edfc' }, { g: bent(4, 0.4, 0.66, 0.24), p: [0, 10.4, 0], c: '#b5483f' }, { g: bent(3.7, 0.2, 0.7, 0.24), p: [0, 10.68, 0], c: '#ffffff' });
  const prof = [[0.01, 3.1], [0.7, 3.05], [1.12, 2.7], [1.28, 2], [1.36, 0.9], [1.5, 0.2], [1.62, 0]].map(([x, y]) => new THREE.Vector2(x, y)).reverse(); P.push({ g: new THREE.LatheGeometry(prof, 24), p: [0, 2.9, 0], c: '#e8bd55', c2: '#a7742f' }, { g: new THREE.TorusGeometry(1.35, 0.09, 6, 24), p: [0, 4.1, 0], r: [Math.PI / 2, 0, 0], c: '#fff0a8' }, { g: cyl(0.12, 0.12, 1.1, 8), p: [0, 6.4, 0], c: '#5a4a3a' }, { g: cyl(0.2, 0.2, 3.4, 9), p: [0, 4, 3.1], r: [Math.PI / 2, 0, 0], c: '#c99a66' });
  for (const [x] of [[3.7], [-3.7]]) for (let i = 0; i < 4; i++) P.push({ g: cone(0.11, 0.7 + (i % 2) * 0.4, 6), p: [x - Math.sign(x) * i * 0.8, 6.85 - (i % 2) * 0.2, 4.55], r: [Math.PI, 0, 0], c: '#d9f1ff', e: 0.2 }); P.push(...rope(5.2, 6.75, 2.75, 0.4, 3)); return merge(P);
}
export function snowman() { const w = { c: '#ffffff', c2: '#c9dbf6' }, P = [{ g: ball(1, 16, 12), p: [0, 0.8, 0], ...w }, { g: ball(0.72, 16, 12), p: [0, 2.05, 0], ...w }, { g: cone(0.1, 0.55, 7), p: [0, 2.05, 0.9], r: [Math.PI / 2, 0, 0], c: '#ff8a3c' }, { g: new THREE.TorusGeometry(0.6, 0.15, 7, 18), p: [0, 1.52, 0], r: [Math.PI / 2, 0, 0], c: '#ff4f7f' }, { g: box(0.24, 0.8, 0.12), p: [0.35, 1.15, 0.72], r: [-0.2, 0, 0.12], c: '#ff4f7f' }, { g: cyl(0.52, 0.6, 0.24, 14), p: [0, 2.68, 0], c: '#3f63b8' }]; for (const e of [-1, 1]) P.push({ g: ball(0.085, 8, 6), p: [e * 0.25, 2.2, 0.66], c: '#22305a' }, { g: cyl(0.04, 0.05, 1.2, 5), p: [e * 1.2, 1.5, 0], r: [0, 0, -e * 1.1], c: '#7a5a50' }); return merge(P); }
export function sandArch() { // Mirage Dunes: a wind-worn gate the drive flies through
  const P = [], c = { c: '#eab07a', c2: '#b9714c' }, n = 13; for (let i = 0; i < n; i++) { const a = (i / (n - 1)) * Math.PI, r = 10.5; P.push({ g: box(3.4 + (i % 2) * 0.35, 3, 3.6 + (i % 3) * 0.3), p: [Math.cos(a) * r, 6.5 + Math.sin(a) * r * 0.86, 0], r: [0, 0, a], ...c }); } for (const s of [-1, 1]) for (let i = 0; i < 3; i++) P.push({ g: box(4.1 - i * 0.25, 2.8, 4.3 - i * 0.2), p: [s * (10.6 + (i % 2) * 0.12), 0.9 + i * 2.5, 0], r: [0, i * 0.05 * s, 0], ...c });
  for (let i = 1; i < 12; i++) if (i !== 6) { const a = (i / 12) * Math.PI; for (const z of [-1, 1]) P.push({ g: box(1.5, 0.2, 0.16), p: [Math.cos(a) * 10.6, 6.5 + Math.sin(a) * 10.6 * 0.86, z * 2.12], r: [0, 0, a + (i % 2 ? 0.5 : -0.5)], c: '#27b7b4', e: 0.3 }); }
  for (const [x, z, r, k] of [[14.2, 1.6, 0.5, 1], [-14.6, -1, 1.2, 1.2], [-13.6, 2.6, 0.2, 0.7], [15.4, -1.4, 0.9, 0.7]]) P.push({ g: box(2.4 * k, 1.7 * k, 2 * k), p: [x, 0.45 * k, z], r: [0.14, r, 0.2], ...c }); for (const s of [-1, 1]) P.push({ g: box(4.9, 0.7, 5), p: [s * 10.65, 7.6, 0], c: '#f2c48c', c2: '#c98258' });
  P.push({ g: cyl(1.5, 1.5, 0.5, 20), p: [0, 15.8, 1.95], r: [Math.PI / 2, 0, 0], c: '#ffd45e' }, { g: cyl(0.85, 0.85, 0.6, 20), p: [0, 15.8, 2], r: [Math.PI / 2, 0, 0], c: '#27b7b4', e: 0.4 }); return merge(P);
}
export function sandFox() { // a fox colossus asleep to the chin in sand: ears, muzzle, forepaws, one curl of tail
  const c = { c: '#f0b87c', c2: '#c27a50' }, w = { c: '#fdeccb', c2: '#e3b684' }, dk = '#5a3340', teal = '#27b7b4', P = [{ g: ball(4.5, 26, 18), p: [0, 3.1, -0.4], s: [1.08, 0.9, 0.98], ...c }, { g: cyl(0.62, 2.7, 4.8, 20), p: [0, 2.1, 5.1], r: [Math.PI / 2 + 0.06, 0, 0], s: [1, 1, 0.8], ...c }, { g: ball(1, 16, 12), p: [0, 1.25, 4.8], s: [1.8, 0.85, 2.65], ...w }, { g: ball(0.6, 14, 10), p: [0, 2.2, 7.5], s: [1.15, 0.85, 0.9], c: dk }];
  for (const e of [-1, 1]) {
    P.push({ g: cone(1.75, 6, 9), p: [e * 2.85, 8.4, -0.7], r: [-0.08, 0, -e * 0.2], s: [1, 1, 0.62], ...c }, { g: cone(1.05, 4.2, 9), p: [e * 2.72, 7.95, 0.12], r: [-0.08, 0, -e * 0.2], s: [1, 1, 0.5], c: '#ff9f8a', c2: '#d8685c' }, { g: cone(0.72, 1.7, 9), p: [e * 3.32, 10.75, -0.9], r: [-0.08, 0, -e * 0.2], s: [1.04, 1, 0.68], c: dk });
    for (const [y, l, tilt, z] of [[3.1, 3, 1.25, 0.9], [2.1, 3.5, 1.5, 1.3], [1.1, 2.9, 1.8, 1.7]]) P.push({ g: cone(1.05, l, 8), p: [e * 4.6, y, z], r: [0, -e * 0.25, -e * tilt], s: [1, 1, 0.6], ...w }); // cheek ruff
    P.push({ g: limb([[e * 1.05, 3.25, 4.12], [e * 1.75, 3.2, 3.98], [e * 2.5, 3.75, 3.35], [e * 3.05, 4.45, 2.6]], 0.13, 0.26, 7), c: dk }, { g: limb([[e * 1.5, 4.4, 3.72], [e * 2.2, 4.62, 3.3], [e * 2.85, 5.15, 2.55]], 0.1, 0.2, 6), c: teal, e: 0.4 }); // sleeping eye, painted brow
    P.push({ g: limb([[0, 1.72, 7.55], [e * 0.7, 1.42, 7.2], [e * 1.55, 1.7, 6.1]], 0.08, 0.06, 5), c: dk }, { g: ball(1.5, 16, 10), p: [e * 4.3, 0.55, 7.1], s: [1, 0.8, 1.7], ...c }, { g: cyl(1.25, 1.5, 4.5, 14), p: [e * 4.6, 0.3, 4], r: [Math.PI / 2 - 0.12, 0, 0], s: [1, 1, 0.8], ...c }); for (const t of [-0.45, 0.45]) P.push({ g: limb([[e * 4.3 + t, 1.35, 8.6], [e * 4.3 + t * 1.1, 0.95, 9.4], [e * 4.3 + t * 1.1, 0.35, 9.7]], 0.09, 0.09, 5), c: dk });
  }
  P.push({ g: limb([[5.4, -0.6, -4.6], [9.4, 2.4, -5.4], [10, 6, -4.9], [7.6, 8.4, -4.4]], 1.9, 1.5, 12), ...c }, { g: cone(1.55, 3.6, 12), p: [6.1, 9.2, -4.1], r: [0.1, 0, 1.15], ...w }, { g: ball(1.52, 12, 9), p: [7.6, 8.4, -4.4], ...w });
  P.push({ g: new THREE.TorusGeometry(0.85, 0.14, 7, 22), p: [0, 5.5, 3.2], r: [-0.62, 0, 0], c: '#ffd45e' }, { g: new THREE.OctahedronGeometry(0.7), p: [0, 5.5, 3.25], r: [-0.62, 0, 0], s: [0.8, 1.05, 0.5], c: '#4fe0d6', e: 0.6 }); for (const x of [-1, 0, 1]) P.push({ g: limb([[x * 0.95, 6.35 - Math.abs(x) * 0.25, 2.62], [x * 1.05, 6.9 - Math.abs(x) * 0.2, 1.7]], 0.16, 0.05, 5), c: teal, e: 0.3 }); return merge(P);
}
export function column(h) { const P = [{ g: box(1.9, 0.5, 1.9), p: [0, 0.15, 0], c: '#d99a68' }]; for (let i = 0; i < h; i++) P.push({ g: cyl(0.66, 0.7, 1.5, 10), p: [(i % 2) * 0.06, 1.1 + i * 1.5, 0], c: '#f0be88', c2: '#cf8f60' }); if (h > 3) P.push({ g: box(2, 0.5, 2), p: [0, 0.6 + h * 1.5, 0], c: '#eab07a' }); return merge(P); }
export function oniGate(s = 1) { // Ember Caldera: black gate, horned, still glowing in the joints
  const k = { c: '#4a3450', c2: '#241726' }, h = '#ff8a2a', P = []; for (const e of [-1, 1]) P.push({ g: cyl(0.62, 0.95, 9.4, 7), p: [e * 4.6, 4.5, 0], r: [0, 0, e * 0.05], ...k }, { g: cyl(1, 1, 0.22, 7), p: [e * 4.5, 6.2, 0], c: h, e: 1 }, { g: cyl(1.1, 1.1, 0.22, 7), p: [e * 4.72, 2.2, 0], c: h, e: 1 }, { g: limb([[e * 5.2, 9.6, 0], [e * 7.6, 10.6, 0], [e * 8.4, 13.4, 0]], 0.75, 0.06, 7), c: '#ffe2b8', c2: '#c8562f' }, { g: box(1.5, 0.42, 0.2), p: [e * 1.45, 8.5, 0.72], r: [0, 0, e * 0.42], c: '#ffd23d', e: 1 }, { g: cone(0.36, 1.5, 6), p: [e * 1.5, 6.6, 0.5], r: [Math.PI, 0, 0], c: '#fff0d0' });
  P.push({ g: box(12, 1.2, 1.1), p: [0, 9.7, 0], ...k }, { g: box(5.4, 2.1, 1.2), p: [0, 8.2, 0], ...k }, { g: box(10, 0.8, 0.8), p: [0, 7.2, 0], ...k }, { g: box(11.4, 0.16, 1.2), p: [0, 9.05, 0], c: h, e: 1 }); return merge(P.map((q) => ({ ...q, p: (q.p || [0, 0, 0]).map((v) => v * s), s })));
}
export function vent() { return merge([{ g: cone(1.7, 1.6, 9), p: [0, 0.6, 0], c: '#5a4252', c2: '#2c1c2a' }, { g: cyl(0.62, 0.72, 0.2, 9), p: [0, 1.12, 0], c: '#ffb03a', e: 1 }]); }
export function skyIsle(seed, tree) { // a floating rock with a garden on top
  const g = blob(1, 3, seed, 0.2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = y > 0 ? 1 : 1 - 0.32 * -y; p.setXYZ(i, x * k, y > 0 ? y * 0.18 : y * 1.7 * (1 + 0.42 * noise(x * 3.4 + seed, z * 3.4)), z * k); } g.computeVertexNormals();
  const P = [{ g, s: 5, c: '#d6c4ee', c2: '#6f5dab' }, { g: leafy(1, 3, seed, 0.1), p: [0, 0.62, 0], s: [4.95, 0.95, 4.95], c: '#9beab0', c2: '#4fae9f' }];
  for (let i = 0; i < 9; i++) { const a = i * 0.7 + seed, l = 1.1 + ((i * 5 + seed) % 4) * 0.5; P.push({ g: cone(0.5, l, 6), p: [Math.cos(a) * 4.55, 0.25 - l * 0.35, Math.sin(a) * 4.55], r: [Math.PI, 0, 0], c: '#7fd6a4', c2: '#3f9a90' }); } // turf spilling over the lip
  for (const [x, z, y, h] of [[1.7, 0.8, -3.4, 2.4], [-1.5, 1.2, -3.1, 1.8], [0.2, -1.6, -3.7, 2]]) P.push({ g: cone(0.42, h, 5), p: [x, y, z], r: [Math.PI, 0, 0], c: '#fff0b8', c2: '#ffb8dc', e: 0.35 }); // light crystals
  if (tree) { P.push({ g: limb([[0.6, 0.8, 0], [0.8, 2.4, 0], [0.5, 4, 0]], 0.3, 0.16, 6), c: '#c3b4ea', c2: '#7a6bb0' }); for (const [x, y, z, r, c, c2] of [[0.5, 4.8, 0, 1.7, '#fffbe6', '#f0c8f0'], [2, 4.1, 0.4, 1.15, '#fff0b8', '#ffc0dc'], [-0.9, 4.2, -0.3, 1.2, '#ffffff', '#cfc0f6']]) P.push({ g: leafy(r, 2, x + y), p: [x, y, z], c, c2, e: 0.16 }); }
  else { for (const [x, w, l] of [[0, 0.62, 8.5], [0.75, 0.34, 6.4], [-0.7, 0.3, 7]]) P.push({ g: limb([[x, 1.35, 3.4], [x, 1.2, 4.7], [x, -0.6, 5.15], [x, -l, 5.3]], w, w * 0.25, 6), s: [1, 1, 1], c: '#ffffff', c2: '#bfd8ff', e: 0.35 }); for (const [x, z, h] of [[-1.8, -0.6, 2.6], [1.7, -1.4, 3.3], [2.4, 0.4, 1.7]]) P.push({ g: cone(h * 0.42, h, 8), p: [x, 1.2 + h / 2, z], c: '#d9fff0', c2: '#5aa6b8', e: 0.1 }); } return merge(P); // a spring that pours off into the sky
}
export function starGate() { // Celestial Crown: ring gate over the last green
  const gold = { c: '#ffe08a', c2: '#e2982f' }, P = [{ g: new THREE.TorusGeometry(6, 0.55, 10, 48), p: [0, 8, 0], ...gold }, { g: new THREE.TorusGeometry(5.1, 0.16, 8, 48), p: [0, 8, 0], c: '#fffbe0', e: 0.8 }, { g: box(7, 1.2, 3.4), p: [0, 0.4, 0], c: '#d9c8f2', c2: '#a48fd0' }, { g: box(4.6, 1, 2.6), p: [0, 1.3, 0], c: '#efe4ff' }, { g: box(5, 0.5, 1.2), p: [0, 0.2, 2.2], c: '#d9c8f2' }, { g: box(5, 0.25, 0.8), p: [0, 0.1, 3.1], c: '#efe4ff' }];
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + Math.PI / 2, big = i % 3 === 0; if (big) P.push({ g: ball(0.42, 10, 8), p: [Math.cos(a) * 6, 8 + Math.sin(a) * 6, 0.45], c: '#ff9fd8', c2: '#c86fe0', e: 0.6 }); P.push({ g: cone(big ? 0.5 : 0.3, big ? 2.2 : 1.1, 4), p: [Math.cos(a) * (big ? 7.4 : 6.9), 8 + Math.sin(a) * (big ? 7.4 : 6.9), 0], r: [0, 0, a - Math.PI / 2], ...gold }); } return merge(P);
}
export function cloudPuff(seed) { const P = []; for (let i = 0; i < 6; i++) { const x = (i - 2.5) * 1.5; P.push({ g: blob(1, 2, seed + i, 0.08), p: [x, 0.35 * Math.sin(i * 2.4 + seed), Math.cos(i * 1.7 + seed) * 0.7], s: [1.5, (1.25 - Math.abs(i - 2.5) * 0.22) * 0.85, 1.3], c: '#ffffff', c2: '#e6c8f2' }); } return merge(P); }
