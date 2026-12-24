// Shared building blocks for everything modelled: primitives, foliage, limbs, temple roofs, rope.
import * as THREE from 'three';
import { lerp, noise } from './util.js';

export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const cyl = (a, b, h, n = 8) => new THREE.CylinderGeometry(a, b, h, n);
export const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
export const cone = (r, h, n = 8) => new THREE.ConeGeometry(r, h, n);
export const ball = (r, a = 12, b = 8) => new THREE.SphereGeometry(r, a, b);

// ---------- vegetation ----------
export function blob(r, detail, seed, amp = 0.16) {
  const g = new THREE.IcosahedronGeometry(r, detail), p = g.attributes.position, n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) / r, y = p.getY(i) / r, z = p.getZ(i) / r; const k = 1 + amp * (noise(x * 2.6 + seed, y * 2.6 + z * 1.9) + 0.5 * noise(z * 5 + seed, x * 5 + y * 4)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * (y < -0.2 ? 0.72 : 1), p.getZ(i) * k); n.setXYZ(i, x, y, z); }
  return g;
}
// Leafy canopy: a ball that swells into clumps, each clump lit like its own small dome, so the toon ramp paints foliage and not a balloon.
export function leafy(r, detail, seed, amp = 0.17) {
  if (detail < 2) return blob(r, detail, seed); const C = []; for (let i = 0; i < 13; i++) { const y = 1 - (i + 0.5) / 6.5, a = i * 2.4 + seed * 1.7, q = Math.sqrt(1 - y * y); C.push([Math.cos(a) * q, y, Math.sin(a) * q]); }
  const g = new THREE.IcosahedronGeometry(r, detail), p = g.attributes.position, n = g.attributes.normal, t = V();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) / r, y = p.getY(i) / r, z = p.getZ(i) / r; let m = -1, c; for (const q of C) { const d = q[0] * x + q[1] * y + q[2] * z; if (d > m) { m = d; c = q; } } const k = 0.97 + amp * Math.max(-0.7, 1 - (1 - m) / 0.13); t.set(x + (x - c[0]) * 1.15, y + (y - c[1]) * 1.15, z + (z - c[2]) * 1.15).normalize(); p.setXYZ(i, x * r * k, y * r * k * (y < -0.2 ? 0.72 : 1), z * r * k); n.setXYZ(i, t.x, t.y, t.z); }
  return g;
}
export function limb(pts, r0, r1, n = 7) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), g = new THREE.TubeGeometry(c, 8, 1, n, false), p = g.attributes.position;
  for (let i = 0; i <= 8; i++) { const q = c.getPointAt(i / 8), R = lerp(r0, r1, i / 8); for (let j = 0; j <= n; j++) { const k = i * (n + 1) + j; p.setXYZ(k, q.x + (p.getX(k) - q.x) * R, q.y + (p.getY(k) - q.y) * R, q.z + (p.getZ(k) - q.z) * R); } }
  return g;
}
// ---------- temple parts ----------
// Curved temple roof: concave slopes, corners that sweep up, closed underneath so it takes an ink line. y = 0 at the eave.
export function roof(ax, az, tx, tz, h, lift, thick = 0.22) {
  const P = [], I = [], M = 4, N = 8, pt = (sd, u, t, dy) => { const hx = lerp(tx, ax, t), hz = lerp(tz, az, t), y = h * Math.pow(1 - t, 1.55) + lift * t * t * Math.pow(Math.abs(u), 3) + dy; return sd === 0 ? [u * hx, y, hz] : sd === 1 ? [hx, y, -u * hz] : sd === 2 ? [-u * hx, y, -hz] : [-hx, y, u * hz]; };
  const grid = (rows) => { const b = P.length / 3; for (const r of rows) for (const q of r) P.push(...q); for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < N; i++) { const k = b + j * (N + 1) + i; I.push(k, k + N + 1, k + 1, k + 1, k + N + 1, k + N + 2); } };
  for (let sd = 0; sd < 4; sd++) { const row = (t, dy) => Array.from({ length: N + 1 }, (_, i) => pt(sd, (i / N) * 2 - 1, t, dy)); grid(Array.from({ length: M + 1 }, (_, j) => row(j / M, 0))); grid([row(1, 0), row(1, -thick)]); const e = row(1, -thick); grid([e, e.map(([x, , z]) => [x * 0.5, -thick * 0.4, z * 0.5]), e.map(() => [0, -thick * 0.4, 0])]); grid([e.map(() => [0, h, 0]), row(0, 0)]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
// The roof plus its hip ridges and (optionally) a fascia line in the trim colour.
export function eaves(P, y, ax, az, tx, tz, h, lift, c, c2, trim, e = 0) {
  P.push({ g: roof(ax, az, tx, tz, h, lift), p: [0, y, 0], c, c2 });
  if (trim) for (const sx of [-1, 1]) for (const sz of [-1, 1]) P.push({ g: limb([0, 0.33, 0.66, 1].map((t) => [sx * lerp(tx, ax * 1.015, t), h * Math.pow(1 - t, 1.55) + lift * t * t + 0.04, sz * lerp(tz, az * 1.015, t)]), 0.09, 0.15, 5), p: [0, y, 0], c: trim, e });
}
export const bent = (w, h, d, lift) => { const g = new THREE.BoxGeometry(w, h, d, 14, 1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = Math.abs(p.getX(i)) / (w / 2); p.setY(i, p.getY(i) + lift * k * k * k); } g.computeVertexNormals(); return g; };
// Sacred rope with folded paper streamers, hung between two points at the same height.
export const rope = (w, y, z, sag, n = 4, r = 0.13) => { const at = (t) => y - sag * (1 - (t * 2 - 1) ** 2), P = [{ g: limb([0, 0.25, 0.5, 0.75, 1].map((t) => [(t - 0.5) * w, at(t), z]), r, r, 6), c: '#f3dfae', c2: '#d9b878' }]; for (let i = 0; i < n; i++) { const t = (i + 1) / (n + 1), x = (t - 0.5) * w; for (let k = 0; k < 3; k++) P.push({ g: box(0.3, 0.34, 0.05), p: [x + (k % 2 ? 0.13 : -0.05), at(t) - 0.24 - k * 0.27, z + 0.05], r: [0, 0, k % 2 ? 0.2 : -0.2], c: '#ffffff' }); } return P; };
