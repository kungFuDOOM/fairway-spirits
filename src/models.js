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
    for (const [x, y, z, r, k] of hi ? B : B.slice(0, 3)) P.push({ g: blob(r, D, x * 3 + y), p: [x, y, z], c: c[k][0], c2: c[k][1], e: em });
  } else if (PINE[kind]) {
    const [lit, dark, em, bark, bark2] = PINE[kind];
    P.push({ g: limb([[0, -0.4, 0], [0.05, 2, 0], [0, 7, 0]], 0.32, 0.1), c: bark, c2: bark2 });
    for (let i = 0; i < 4; i++) { const g = new THREE.ConeGeometry(2.4 - i * 0.48, 2.9 - i * 0.2, hi ? 14 : 7, hi ? 2 : 1), p = g.attributes.position; if (hi) for (let j = 0; j < p.count; j++) { const a = Math.atan2(p.getZ(j), p.getX(j)), k = 1 + 0.13 * Math.sin(a * 7 + i * 2); if (p.getY(j) < 1.2) p.setXYZ(j, p.getX(j) * k, p.getY(j) - 0.12 * Math.sin(a * 7 + i), p.getZ(j) * k); } P.push({ g, p: [0, 2.9 + i * 1.65, 0], r: [0, i, 0], c: lit, c2: dark, e: em }); }
  } else if (kind === 'pine2') { // wind-swept matsu
    P.push({ g: limb([[0, -0.4, 0], [0.5, 1.6, 0.1], [-0.2, 3.2, 0], [0.7, 5, 0]], 0.36, 0.14), c: '#8a6150', c2: '#5f4240' }); if (hi) P.push({ g: limb([[0, 2.9, 0], [-1, 3.6, 0.3], [-1.9, 4, 0.4]], 0.16, 0.08, 5), c: '#7a5444' });
    for (const [x, y, z, r] of [[0.9, 5.4, 0, 1.75], [-1.7, 4.3, 0.4, 1.3], [1.9, 4.3, -0.7, 1.15], [0.1, 4.7, 1.3, 1.1]]) P.push({ g: blob(r, D, x + y), p: [x, y, z], s: [1.15, 0.46, 1.05], c: '#5fae72', c2: '#2c7362' });
  } else if (kind === 'neon2') { // crystal cypress
    P.push({ g: limb([[0, -0.4, 0], [0, 3, 0], [0, 7, 0]], 0.3, 0.1), c: '#3a2690' });
    for (let i = 0; i < 4; i++) P.push({ g: new THREE.ConeGeometry(2.1 - i * 0.42, 2.8, 6), p: [0, 4 + i * 1.6, 0], r: [0, i * 0.5, 0], c: '#45e6e0', c2: '#2a55c8', e: 0.35 });
  } else if (kind === 'bamboo' || kind === 'moso') {
    const [a1, a2, b1, b2, e1, e2] = kind === 'moso' ? ['#a8cf6a', '#5f8f4a', '#a4d873', '#4d9a62', 0, 0] : ['#7dffb0', '#22a07c', '#5dffc0', '#1a9c8c', 0.45, 0.3];
    for (let i = 0; i < 5; i++) { const a = i * 1.256, x = Math.cos(a) * 0.55, z = Math.sin(a) * 0.55, h = 8 + (i % 3); P.push({ g: limb([[x, -0.3, z], [x * 1.2, h * 0.5, z * 1.2], [x * 2.4, h, z * 2.4]], 0.12, 0.07, 5), c: a1, c2: a2, e: e1 }); P.push({ g: blob(0.85, hi ? 2 : 1, i), p: [x * 2.3, h - 0.6, z * 2.3], s: [1, 1.5, 1], c: b1, c2: b2, e: e2 }); }
  } else if (kind === 'ginkgo') { // tall golden flame
    P.push({ g: limb([[0, -0.4, 0], [0.1, 2, 0], [0, 5.5, 0]], 0.36, 0.14), c: '#8a6a58', c2: '#5f443e' });
    for (const [x, y, z, r, h] of [[0, 4.6, 0, 2.1, 1], [0.7, 6.1, 0.4, 1.6, 1.05], [-0.6, 6.4, -0.3, 1.5, 1.1], [0, 7.9, 0, 1.05, 1.35]]) P.push({ g: blob(r, D, x * 3 + y), p: [x, y, z], s: [1, h, 1], c: '#ffdc52', c2: '#e79a2c' });
  } else if (kind === 'willow') { // dome with trailing curtains
    P.push({ g: limb([[0, -0.4, 0], [0.35, 1.4, 0.1], [-0.1, 3, 0], [0.1, 4.8, 0]], 0.46, 0.2), c: '#7d6a5a', c2: '#4e4648' });
    P.push({ g: blob(2.2, D, 3), p: [0, 5.3, 0], s: [1.15, 0.72, 1.15], c: '#b4dd7c', c2: '#5fa566' });
    const n = hi ? 13 : 7; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, r = 2.1 + (i % 3) * 0.35, L = 2.7 + (i % 4) * 0.45; P.push({ g: cone(0.62, L, hi ? 7 : 5), p: [Math.cos(a) * r, 5.1 - L / 2, Math.sin(a) * r], r: [Math.PI, a, 0], c: '#a5d272', c2: '#559a62' }); }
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
export function torii(neon, s = 1, pal) {
  const [c, k, e] = pal || (neon ? ['#ff4fd8', '#3df6ff', 1] : ['#e8483f', '#3a2438', 0]);
  return merge([
    { g: cyl(0.3, 0.36, 7, 12), p: [-3.4, 3.5, 0], r: [0, 0, -0.045], c, e }, { g: cyl(0.3, 0.36, 7, 12), p: [3.4, 3.5, 0], r: [0, 0, 0.045], c, e },
    { g: cyl(0.46, 0.5, 0.8, 12), p: [-3.56, 0.3, 0], c: k, e }, { g: cyl(0.46, 0.5, 0.8, 12), p: [3.56, 0.3, 0], c: k, e },
    { g: box(8, 0.42, 0.4), p: [0, 5.5, 0], c, e }, { g: box(9.2, 0.45, 0.6), p: [0, 7, 0], c, e }, { g: box(4.8, 0.34, 0.8), p: [-2.45, 7.5, 0], r: [0, 0, -0.07], c: k, e: e * 0.8 }, { g: box(4.8, 0.34, 0.8), p: [2.45, 7.5, 0], r: [0, 0, 0.07], c: k, e: e * 0.8 }, { g: box(0.7, 1.1, 0.3), p: [0, 6.25, 0], c: k, e },
  ].map((q) => ({ ...q, p: q.p.map((v) => v * s), s: s })));
}
export function lantern(neon, pal) {
  const [st, em] = pal || (neon ? ['#4a3aa0', '#5ff4ff'] : ['#b9b3bd', '#ffe08a']);
  return merge([{ g: cyl(0.4, 0.5, 0.3, 6), p: [0, 0.15, 0], c: st }, { g: cyl(0.16, 0.2, 1.1, 8), p: [0, 0.8, 0], c: st }, { g: cyl(0.42, 0.3, 0.2, 6), p: [0, 1.4, 0], c: st }, { g: cyl(0.26, 0.26, 0.45, 6), p: [0, 1.7, 0], c: em, e: 1 }, { g: cyl(0.06, 0.62, 0.4, 6), p: [0, 2.1, 0], c: st }, { g: new THREE.SphereGeometry(0.1, 8, 6), p: [0, 2.35, 0], c: st }]);
}
export function bridge(L = 13) {
  const P = [], n = 14; for (let i = 0; i < n; i++) { const t = i / (n - 1) - 0.5, y = 1.5 * Math.cos(t * Math.PI); P.push({ g: box(3, 0.22, L / n + 0.1), p: [0, y, t * L], r: [Math.sin(t * Math.PI) * 0.36, 0, 0], c: '#c98a5c' }); for (const s of [-1, 1]) { P.push({ g: box(0.16, 0.16, L / n + 0.14), p: [s * 1.5, y + 1, t * L], r: [Math.sin(t * Math.PI) * 0.36, 0, 0], c: '#e8483f' }); if (i % 3 === 0) P.push({ g: box(0.2, 1.3, 0.2), p: [s * 1.5, y + 0.5, t * L], c: '#e8483f' }); } } return merge(P);
}
export function lighthouse() {
  const P = []; for (let i = 0; i < 5; i++) P.push({ g: cyl(2.2 - i * 0.25, 2.45 - i * 0.25, 3, 18), p: [0, 1.5 + i * 3, 0], c: i % 2 ? '#ff5a50' : '#fff7ea' });
  P.push({ g: cyl(1.9, 1.9, 0.35, 18), p: [0, 15.1, 0], c: '#3a3f5c' }, { g: cyl(0.95, 0.95, 1.9, 12), p: [0, 16.2, 0], c: '#fff3a8', e: 1 }, { g: new THREE.ConeGeometry(1.5, 1.5, 18), p: [0, 17.9, 0], c: '#ff5a50' }, { g: box(4, 2.6, 3.4), p: [3.2, 1.3, 0.6], c: '#fff7ea' }, { g: new THREE.ConeGeometry(3.4, 1.6, 4), p: [3.2, 3.3, 0.6], r: [0, 0.785, 0], c: '#3f6fb0' }); return merge(P);
}
export function shrine(neon) {
  const w = neon ? '#3b2a8c' : '#fff1de', rd = neon ? '#ff4fd8' : '#e8483f', rf = neon ? '#22166a' : '#4b5a86', e = neon ? 1 : 0, P = [];
  P.push({ g: box(15, 1, 10), p: [0, 0.4, 0], c: neon ? '#2c1f74' : '#b9b3bd' });
  for (let i = 0; i < 2; i++) { const y = 1 + i * 5.4, k = 1 - i * 0.3; P.push({ g: box(10 * k, 4, 6 * k), p: [0, y + 2, 0], c: w }); for (let j = -2; j <= 2; j++) P.push({ g: cyl(0.2, 0.2, 4, 8), p: [j * 2.6 * k, y + 2, 3.5 * k], c: rd, e }); if (neon) for (let j = -1; j <= 1; j++) P.push({ g: box(1.6 * k, 2, 0.1), p: [j * 3 * k, y + 2, 3.05 * k], c: '#ffe14f', e: 1 }); else for (let j = -1; j <= 1; j++) P.push({ g: box(1.6 * k, 2.2, 0.1), p: [j * 3 * k, y + 1.8, 3.05 * k], c: '#8a5a48' });
    const rg = new THREE.CylinderGeometry(3.2, 9.4 * k, 2.2, 4, 3), p = rg.attributes.position; for (let q = 0; q < p.count; q++) { const yy = p.getY(q), t = (1.1 - yy) / 2.2; p.setY(q, yy + t * t * 0.7 * (Math.abs(p.getX(q)) > 0.1 && Math.abs(p.getZ(q)) > 0.1 ? 1 : 0)); } rg.computeVertexNormals(); P.push({ g: rg, p: [0, y + 4.9, 0], r: [0, 0.785, 0], s: [1, 1, 0.8], c: rf }); if (neon) P.push({ g: box(12.6 * k, 0.16, 0.16), p: [0, y + 4, 5.2 * k], c: '#3df6ff', e: 1 }); }
  P.push({ g: box(6.4, 0.5, 0.7), p: [0, 12.6, 0], c: rd, e }); return merge(P);
}
export function rockGeo(s) { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + 0.3 * noise(p.getX(i) * 2 + s, p.getY(i) * 2 + p.getZ(i) * 3); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.7, p.getZ(i) * k); } g.computeVertexNormals(); return g; }


// ---------- landmarks ----------
export function pagoda(n = 5) { // Maple Ravine
  const P = [{ g: box(9, 1, 9), p: [0, 0.4, 0], c: '#b7a9a6' }];
  for (let i = 0; i < n; i++) {
    const k = 1 - i * 0.13, y = 0.9 + i * 3.5; P.push({ g: box(5.4 * k, 2.3, 5.4 * k), p: [0, y + 1.15, 0], c: '#fff0d6' });
    for (const x of [-1, 1]) for (const z of [-1, 1]) P.push({ g: box(0.34, 2.4, 0.34), p: [x * 2.7 * k, y + 1.15, z * 2.7 * k], c: '#c8382f' });
    for (const [x, z, w, d] of [[0, 2.72, 1.5, 0.1], [0, -2.72, 1.5, 0.1], [2.72, 0, 0.1, 1.5], [-2.72, 0, 0.1, 1.5]]) P.push({ g: box(w * k, 1.4, d * k), p: [x * k, y + 1.1, z * k], c: '#ffd76b', e: 0.7 });
    const g = new THREE.CylinderGeometry(2.6 * k, 6.1 * k, 1.35, 4, 3), p = g.attributes.position; for (let q = 0; q < p.count; q++) { const t = (0.675 - p.getY(q)) / 1.35; p.setY(q, p.getY(q) + t * t * 0.55); } g.computeVertexNormals(); P.push({ g, p: [0, y + 2.85, 0], r: [0, Math.PI / 4, 0], c: '#4e5a80', c2: '#38406a' }, { g: box(8.1 * k, 0.16, 0.2), p: [0, y + 2.35, 4.05 * k], c: '#c8382f' }, { g: box(8.1 * k, 0.16, 0.2), p: [0, y + 2.35, -4.05 * k], c: '#c8382f' });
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
  P.push({ g: new THREE.TorusGeometry(1.75, 0.07, 6, 24, Math.PI), p: [0, 4.95, 2.25], r: [0.5, 0, Math.PI], c: '#4b6257' }, { g: cyl(0.62, 0.78, 0.35, 8), p: [0, 6.5, 0.7], c: '#8f9b98' }, { g: cyl(0.5, 0.5, 0.85, 8), p: [0, 7.05, 0.7], c: '#ffe08a', e: 1 }, { g: cone(1.05, 0.8, 8), p: [0, 7.85, 0.7], c: '#7c8a86' }); return merge(P);
}
export function bellTower() { // Frostbell Pass
  const w = { c: '#b5483f' }, P = [{ g: box(8, 1.1, 8), p: [0, 0.4, 0], c: '#a9b3cc' }, { g: box(7, 0.35, 7), p: [0, 1.1, 0], c: '#ffffff' }];
  for (const x of [-1, 1]) for (const z of [-1, 1]) P.push({ g: cyl(0.27, 0.33, 6.4, 10), p: [x * 2.55, 4.2, z * 2.55], r: [z * 0.05, 0, -x * 0.05], ...w }); for (const z of [-1, 1]) P.push({ g: box(6.6, 0.36, 0.36), p: [0, 6.9, z * 2.45], ...w }, { g: box(0.36, 0.36, 6.6), p: [z * 2.45, 6.9, 0], ...w });
  const roof = (r0, r1, h, y, c, c2) => { const g = new THREE.CylinderGeometry(r0, r1, h, 4, 4), p = g.attributes.position; for (let q = 0; q < p.count; q++) { const t = (h / 2 - p.getY(q)) / h; p.setY(q, p.getY(q) + t * t * h * 0.36); } g.computeVertexNormals(); P.push({ g, p: [0, y, 0], r: [0, Math.PI / 4, 0], c, c2 }); }; roof(0.5, 6.3, 2.7, 8.4, '#47598f', '#33426f'); roof(0.42, 5.6, 2.35, 8.86, '#ffffff', '#dbe8fb');
  const prof = [[0.01, 3.1], [0.7, 3.05], [1.12, 2.7], [1.28, 2], [1.36, 0.9], [1.5, 0.2], [1.62, 0]].map(([x, y]) => new THREE.Vector2(x, y)).reverse(); P.push({ g: new THREE.LatheGeometry(prof, 24), p: [0, 2.9, 0], c: '#e8bd55', c2: '#a7742f' }, { g: new THREE.TorusGeometry(1.35, 0.09, 6, 24), p: [0, 4.1, 0], r: [Math.PI / 2, 0, 0], c: '#fff0a8' }, { g: cyl(0.12, 0.12, 1.1, 8), p: [0, 6.4, 0], c: '#5a4a3a' }, { g: cyl(0.2, 0.2, 3.4, 9), p: [0, 4, 3.1], r: [Math.PI / 2, 0, 0], c: '#c99a66' });
  for (const [x, z] of [[2.9, 2.9], [-2.9, 2.9]]) for (let i = 0; i < 4; i++) P.push({ g: cone(0.11, 0.7 + (i % 2) * 0.4, 6), p: [x - Math.sign(x) * i * 0.7, 7.15 - (i % 2) * 0.2, z + 0.8], r: [Math.PI, 0, 0], c: '#d9f1ff', e: 0.2 }); return merge(P);
}
export function snowman() { const w = { c: '#ffffff', c2: '#c9dbf6' }, P = [{ g: ball(1, 16, 12), p: [0, 0.8, 0], ...w }, { g: ball(0.72, 16, 12), p: [0, 2.05, 0], ...w }, { g: cone(0.1, 0.55, 7), p: [0, 2.05, 0.9], r: [Math.PI / 2, 0, 0], c: '#ff8a3c' }, { g: new THREE.TorusGeometry(0.6, 0.15, 7, 18), p: [0, 1.52, 0], r: [Math.PI / 2, 0, 0], c: '#ff4f7f' }, { g: box(0.24, 0.8, 0.12), p: [0.35, 1.15, 0.72], r: [-0.2, 0, 0.12], c: '#ff4f7f' }, { g: cyl(0.52, 0.6, 0.24, 14), p: [0, 2.68, 0], c: '#3f63b8' }]; for (const e of [-1, 1]) P.push({ g: ball(0.085, 8, 6), p: [e * 0.25, 2.2, 0.66], c: '#22305a' }, { g: cyl(0.04, 0.05, 1.2, 5), p: [e * 1.2, 1.5, 0], r: [0, 0, -e * 1.1], c: '#7a5a50' }); return merge(P); }
export function sandArch() { // Mirage Dunes: a wind-worn gate the drive flies through
  const P = [], c = { c: '#eab07a', c2: '#b9714c' }, n = 13; for (let i = 0; i < n; i++) { const a = (i / (n - 1)) * Math.PI, r = 10.5; P.push({ g: box(3.4 + (i % 2) * 0.35, 3, 3.6 + (i % 3) * 0.3), p: [Math.cos(a) * r, 6.5 + Math.sin(a) * r * 0.86, 0], r: [0, 0, a], ...c }); } for (const s of [-1, 1]) for (let i = 0; i < 3; i++) P.push({ g: box(4.1 - i * 0.25, 2.8, 4.3 - i * 0.2), p: [s * (10.6 + (i % 2) * 0.12), 0.9 + i * 2.5, 0], r: [0, i * 0.05 * s, 0], ...c });
  P.push({ g: cyl(1.5, 1.5, 0.5, 20), p: [0, 15.8, 1.75], r: [Math.PI / 2, 0, 0], c: '#ffd45e' }, { g: cyl(0.85, 0.85, 0.6, 20), p: [0, 15.8, 1.8], r: [Math.PI / 2, 0, 0], c: '#27b7b4', e: 0.4 }); return merge(P);
}
export function sandFox() { // half-buried colossus, ears first
  const c = { c: '#efb982', c2: '#b8704c' }, P = [{ g: blob(5, 3, 2, 0.05), p: [0, 2.2, 0], s: [1, 0.86, 0.95], ...c }, { g: blob(2.4, 3, 5, 0.04), p: [0, 1.5, 4.2], s: [0.85, 0.72, 1.25], c: '#fbdcae', c2: '#d39a68' }, { g: ball(0.55, 12, 8), p: [0, 2.4, 7], c: '#5a3340' }];
  for (const e of [-1, 1]) P.push({ g: cone(1.9, 5.2, 4), p: [e * 3, 7.6, -0.4], r: [0, 0.785, -e * 0.24], ...c }, { g: cone(1.1, 3.4, 4), p: [e * 2.95, 7.1, 0.45], r: [0, 0.785, -e * 0.24], c: '#ff9f8a' }, { g: box(1.6, 0.28, 0.4), p: [e * 2.1, 3.5, 4.1], r: [0.1, e * 0.4, e * 0.35], c: '#27b7b4', e: 0.35 }, { g: box(0.5, 1.9, 0.3), p: [e * 3.9, 2, 3.2], r: [0, e * 0.8, e * 0.5], c: '#27b7b4', e: 0.2 }); P.push({ g: new THREE.OctahedronGeometry(0.75), p: [0, 5.6, 4.2], c: '#27b7b4', e: 0.5 }); return merge(P);
}
export function column(h) { const P = [{ g: box(1.9, 0.5, 1.9), p: [0, 0.15, 0], c: '#d99a68' }]; for (let i = 0; i < h; i++) P.push({ g: cyl(0.66, 0.7, 1.5, 10), p: [(i % 2) * 0.06, 1.1 + i * 1.5, 0], c: '#f0be88', c2: '#cf8f60' }); if (h > 3) P.push({ g: box(2, 0.5, 2), p: [0, 0.6 + h * 1.5, 0], c: '#eab07a' }); return merge(P); }
export function oniGate(s = 1) { // Ember Caldera: black gate, horned, still glowing in the joints
  const k = { c: '#4a3450', c2: '#241726' }, h = '#ff8a2a', P = []; for (const e of [-1, 1]) P.push({ g: cyl(0.62, 0.95, 9.4, 7), p: [e * 4.6, 4.5, 0], r: [0, 0, e * 0.05], ...k }, { g: cyl(1, 1, 0.22, 7), p: [e * 4.5, 6.2, 0], c: h, e: 1 }, { g: cyl(1.1, 1.1, 0.22, 7), p: [e * 4.72, 2.2, 0], c: h, e: 1 }, { g: limb([[e * 5.2, 9.6, 0], [e * 7.6, 10.6, 0], [e * 8.4, 13.4, 0]], 0.75, 0.06, 7), c: '#ffe2b8', c2: '#c8562f' }, { g: box(1.5, 0.42, 0.2), p: [e * 1.45, 8.5, 0.72], r: [0, 0, e * 0.42], c: '#ffd23d', e: 1 }, { g: cone(0.36, 1.5, 6), p: [e * 1.5, 6.6, 0.5], r: [Math.PI, 0, 0], c: '#fff0d0' });
  P.push({ g: box(12, 1.2, 1.1), p: [0, 9.7, 0], ...k }, { g: box(5.4, 2.1, 1.2), p: [0, 8.2, 0], ...k }, { g: box(10, 0.8, 0.8), p: [0, 7.2, 0], ...k }, { g: box(11.4, 0.16, 1.2), p: [0, 9.05, 0], c: h, e: 1 }); return merge(P.map((q) => ({ ...q, p: (q.p || [0, 0, 0]).map((v) => v * s), s })));
}
export function vent() { return merge([{ g: cone(1.7, 1.6, 9), p: [0, 0.6, 0], c: '#5a4252', c2: '#2c1c2a' }, { g: cyl(0.62, 0.72, 0.2, 9), p: [0, 1.12, 0], c: '#ffb03a', e: 1 }]); }
export function skyIsle(seed, tree) { // a floating rock with a garden on top
  const g = blob(1, 2, seed, 0.22), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setY(i, y > 0 ? y * 0.22 : y * 1.5 * (1 + 0.3 * noise(p.getX(i) * 3 + seed, p.getZ(i) * 3))); } g.computeVertexNormals();
  const P = [{ g, s: 5, c: '#cdb9e6', c2: '#7d6bb4' }, { g: blob(1, 2, seed, 0.2), p: [0, 0.75, 0], s: [4.7, 0.8, 4.7], c: '#8fe0a8', c2: '#5cbcae' }]; if (tree) { P.push({ g: limb([[0.6, 0.8, 0], [0.8, 2.4, 0], [0.5, 4, 0]], 0.3, 0.16, 6), c: '#c3b4ea', c2: '#7a6bb0' }); for (const [x, y, z, r, c, c2] of [[0.5, 4.8, 0, 1.7, '#fffbe6', '#f0c8f0'], [2, 4.1, 0.4, 1.15, '#fff0b8', '#ffc0dc'], [-0.9, 4.2, -0.3, 1.2, '#ffffff', '#cfc0f6']]) P.push({ g: blob(r, 2, x + y), p: [x, y, z], c, c2, e: 0.16 }); } return merge(P);
}
export function starGate() { // Celestial Crown: ring gate over the last green
  const gold = { c: '#ffe08a', c2: '#e2982f' }, P = [{ g: new THREE.TorusGeometry(6, 0.55, 10, 48), p: [0, 8, 0], ...gold }, { g: new THREE.TorusGeometry(5.1, 0.16, 8, 48), p: [0, 8, 0], c: '#fffbe0', e: 0.8 }, { g: box(7, 1.2, 3.4), p: [0, 0.4, 0], c: '#d9c8f2', c2: '#a48fd0' }, { g: box(4.6, 1, 2.6), p: [0, 1.3, 0], c: '#efe4ff' }];
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + Math.PI / 2, big = i % 3 === 0; P.push({ g: cone(big ? 0.5 : 0.3, big ? 2.2 : 1.1, 4), p: [Math.cos(a) * (big ? 7.4 : 6.9), 8 + Math.sin(a) * (big ? 7.4 : 6.9), 0], r: [0, 0, a - Math.PI / 2], ...gold }); } return merge(P);
}
export function cloudPuff(seed) { const P = []; for (let i = 0; i < 6; i++) { const x = (i - 2.5) * 1.5; P.push({ g: blob(1, 2, seed + i, 0.08), p: [x, 0.35 * Math.sin(i * 2.4 + seed), Math.cos(i * 1.7 + seed) * 0.7], s: [1.5, (1.25 - Math.abs(i - 2.5) * 0.22) * 0.85, 1.3], c: '#ffffff', c2: '#e6c8f2' }); } return merge(P); }
