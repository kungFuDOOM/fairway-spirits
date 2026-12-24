// Brushes for the painted skies: clouds, ridges, stars, discs, peaks. All draw on a 2D canvas that wraps round the dome.
import { TAU } from './util.js';

export function cumulus(g, r, x, y, w, h, lit, mid, shade) {
  const puffs = []; const n = 16 + Math.floor(w / 26);
  for (let i = 0; i < n; i++) { const t = r() * 2 - 1, top = Math.sqrt(Math.max(0, 1 - t * t)); puffs.push([x + t * w * 0.5, y - r() * h * top * 0.82, (0.13 + 0.15 * r()) * h * (0.55 + top * 0.8)]); }
  const layer = (c, dx, dy, k) => { g.fillStyle = c; g.beginPath(); for (const p of puffs) { g.moveTo(p[0] + dx * p[2] + p[2] * k, p[1] + dy * p[2]); g.arc(p[0] + dx * p[2], p[1] + dy * p[2], p[2] * k, 0, TAU); } g.fill(); };
  g.save(); g.beginPath(); g.rect(x - w, y - h * 2.2, w * 2, h * 2.2 + h * 0.08); g.clip();
  layer(shade, 0, 0, 1); layer(mid, -0.12, -0.16, 0.86); layer(lit, -0.24, -0.32, 0.64); g.restore();
}
export const ridge = (g, r, W, y, amp, c, f, base) => {
  g.fillStyle = c; g.beginPath(); g.moveTo(0, base); const o = [r() * 9, r() * 9, r() * 9];
  for (let x = 0; x <= W; x += 6) { const a = (x / W) * TAU; g.lineTo(x, y - amp * (0.5 + 0.3 * Math.sin(a * f + o[0]) + 0.22 * Math.sin(a * f * 2 + o[1]) + 0.1 * Math.sin(a * f * 5 + o[2]) + 0.03 * Math.sin(a * f * 17))); }
  g.lineTo(W, base); g.fill();
};

export const stars = (g, r, W, hz, n, rgb = '255,250,235') => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rgb},${0.3 + r() * 0.7})`; const s = r() < 0.05 ? 3.4 : r.range(1, 2); g.fillRect(r() * W, r() * r() * hz * 0.85, s, s); } };
export const disc = (g, x, y, R, c, halo) => { const q = g.createRadialGradient(x, y, R * 0.9, x, y, R * 2.4); q.addColorStop(0, halo + '99'); q.addColorStop(1, halo + '00'); g.fillStyle = q; g.fillRect(x - R * 2.5, y - R * 2.5, R * 5, R * 5); g.fillStyle = c; g.beginPath(); g.arc(x, y, R, 0, TAU); g.fill(); };
// A river of faint stars from one horizon to the other.
export const milky = (g, r, W, hz, rgb, k = 1) => { const at = (x) => hz * 0.42 + hz * 0.26 * Math.sin((x / W) * TAU + 1.1); for (let i = 0; i < 90; i++) { const x = (i / 90) * W, y = at(x) + r.range(-26, 26), R = r.range(60, 130), q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, `rgba(${rgb},${0.1 * k})`); q.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = q; g.fillRect(x - R, y - R, R * 2, R * 2); } for (let i = 0; i < 1500; i++) { const x = r() * W, u = r() + r() + r() - 1.5; g.fillStyle = `rgba(255,248,240,${(0.15 + r() * 0.6) * k})`; const z = r.range(0.8, 1.8); g.fillRect(x, at(x) + u * 95, z, z); } };
// High, thin, wind-combed cloud: bundles of tapering strokes.
export const cirrus = (g, r, W, y0, y1, n, c) => { g.fillStyle = c; for (let i = 0; i < n; i++) { const x = r() * W, y = r.range(y0, y1), l = r.range(150, 380); for (let k = 0; k < 4; k++) { const a = x + r.range(-110, 110), b = y + k * 12 + r.range(-4, 4), w = l * r.range(0.6, 1.2), h = r.range(5, 11); g.beginPath(); g.moveTo(a - w * 0.5, b + 5); g.quadraticCurveTo(a - w * 0.1, b - h * 1.6, a + w * 0.5, b - 5); g.quadraticCurveTo(a, b + h * 0.7, a - w * 0.5, b + 5); g.fill(); } } };
// Long flat evening clouds.
export const streaks = (g, r, W, y0, y1, n, cs) => { for (let i = 0; i < n; i++) { const x = r() * W, y = r.range(y0, y1), w = r.range(160, 520), h = r.range(7, 22); g.fillStyle = cs[i % cs.length]; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 0.3, y - h * 1.5, x + w * 0.2, y - h); g.quadraticCurveTo(x + w * 0.7, y - h * 0.8, x + w, y); g.quadraticCurveTo(x, y + h * 0.55, x - w, y); g.fill(); } };
// Faceted peaks: a lit face, a shaded face, an optional cap.
export const peaks = (g, r, W, base, n, [h0, h1], [lit, dark, cap], capAt = 0.42) => {
  for (let i = 0; i < n; i++) {
    const x = ((i + r() * 0.7) / n) * W, h = r.range(h0, h1), w = h * r.range(0.75, 1.15), k = r.range(-0.16, 0.16) * w, top = base - h, m = [x + k + w * 0.1, base - h * 0.45];
    g.fillStyle = lit; g.beginPath(); g.moveTo(x + k, top); g.lineTo(x - w * 0.45, base - h * 0.4); g.lineTo(x - w, base); g.lineTo(x + w, base); g.lineTo(x + w * 0.5, base - h * 0.46); g.fill();
    g.fillStyle = dark; g.beginPath(); g.moveTo(x + k, top); g.lineTo(...m); g.lineTo(x + k - w * 0.08, base); g.lineTo(x + w, base); g.lineTo(x + w * 0.5, base - h * 0.46); g.fill();
    if (cap) { const c = h * capAt; g.fillStyle = cap; g.beginPath(); g.moveTo(x + k, top); g.lineTo(x + k - c * 0.62, top + c * 0.92); g.lineTo(x + k - c * 0.3, top + c * 0.72); g.lineTo(x + k - c * 0.08, top + c * 1.1); g.lineTo(x + k + c * 0.16, top + c * 0.7); g.lineTo(x + k + c * 0.42, top + c * 0.96); g.fill(); }
  }
};
