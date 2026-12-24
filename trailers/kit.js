export { N } from '../src/song.js';
// Shibahime's three forms: name, accent, card colours.
export const FORMS = [['sakura', '#a6f57c', ['#12331f', '#1f7a4a', '#7be08a']], ['storm', '#ffd34d', ['#1b2140', '#3f5fa8', '#ffd34d']], ['neon', '#ff8bea', ['#1d0a4a', '#7a1fc0', '#ff4fd8']]];
export const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };

// ---- the player's side of the Course mode: its real power buttons, target ring, shot line, and Ren's composure bar ----
import * as THREE from 'three';
import { portrait } from '../src/portraits.js';
import { audio } from '../src/audio.js';
import { clamp, easeInOut, lerp } from '../src/util.js';
const HAND = '<svg class="cm-hand" viewBox="0 0 64 72" aria-hidden="true"><path d="M22 6q6-4 9 3v22q9-4 12 3 8-3 10 4 8-1 8 8v9q0 13-13 13H32q-8 0-13-8L6 42q-2-7 6-7l8 6V10z" fill="#fff" stroke="#1d1233" stroke-width="5" stroke-linejoin="round"/><path d="M31 31v9M43 34v8" stroke="#1d1233" stroke-width="4" stroke-linecap="round"/></svg>';
export const powers = (o, on = true) => { if (!o.deck) { o.deck = o.G.ui.hud.querySelector('.powers').cloneNode(true); o.deck.classList.add('cm-deck'); o.root.append(o.deck); } o.deck.classList.toggle('on', on); for (const b of o.deck.children) b.className = `p-${b.dataset.p}`; };
export const pick = (o, id) => { for (const b of o.deck.children) b.className = `p-${b.dataset.p} ${b.dataset.p === id ? 'picked' : 'dim'}`; };
export const ren = (o, v, mood = 'calm') => { if (!o.rb) o.root.append((o.rb = el('<div class="cm-ren card"><div class="pt ren"></div><div><b>Ren</b><small>Composure</small><div class="bar"><i></i></div></div></div>'))); if (o.rb.mood !== mood) { o.rb.mood = mood; o.rb.querySelector('.pt').innerHTML = portrait('ren', mood); } o.rb.classList.add('on'); o.rb.querySelector('.bar').className = `bar ${v < 0.3 ? 'low' : v < 0.6 ? 'mid' : ''}`; o.rb.querySelector('.bar i').style.transform = `scaleX(${v})`; };
// keys: [time, where, tap]. where is a power id, a CSS selector, a screen fraction [x, y] or a world point [x, y, z]. It arrives at each key on time.
export const hand = (o, keys) => {
  const n = o.put(HAND, 99), v = new THREE.Vector3(), W = () => [o.root.clientWidth, o.root.clientHeight], at = (w) => { const [a, b] = W(); if (typeof w === 'string') { const q = (/^\w+$/.test(w) ? o.deck.querySelector(`[data-p=${w}]`) : o.root.querySelector(w))?.getBoundingClientRect(); return q ? [q.left + q.width * 0.55, q.top + q.height * 0.6] : [a, b]; } if (w.length === 2) return [w[0] * a, w[1] * b]; v.set(...w).project(o.G.cam); return [(v.x + 1) * a * 0.5, (1 - v.y) * b * 0.5]; };
  for (const [t, w, tap] of keys) if (tap) o.cue(t, () => { const p = at(w); o.put(`<i class="cm-tap" style="left:${p[0]}px;top:${p[1]}px"></i>`, 0.45); audio.play('tap'); if (typeof w === 'string' && /^\w+$/.test(w)) pick(o, w); tap(); });
  return (t) => { let i = 0; while (i < keys.length - 1 && t > keys[i][0]) i++; const b = keys[i], a = keys[Math.max(0, i - 1)], span = Math.min(0.45, Math.max(0.05, b[0] - a[0])), k = easeInOut(clamp((t - b[0] + span) / span)), p = at(a[1]), q = at(b[1]), hit = keys.some((z) => z[2] && Math.abs(t - z[0]) < 0.09); n.style.transform = `translate(${lerp(p[0], q[0], k)}px,${lerp(p[1], q[1], k)}px) scale(${hit ? 0.8 : 1})`; };
};
export const target = (o, x, z, r = 6) => o.G.HS.decal(1, x, z, r, '#ff4fd8', 1, 1);
export const landing = (o, x, z, r = 4) => o.G.HS.decal(0, x, z, r, '#ffffff', 0.95, 0);
export const line = (o, a, b, h = 26) => { const p = []; for (let i = 0; i <= 80; i++) { const k = i / 80; p.push(lerp(a[0], b[0], k), lerp(o.H(...a), o.H(...b), k) + 0.3 + h * 4 * k * (1 - k), lerp(a[1], b[1], k)); } o.G.arc.set(p); };
export const arrow = (o, x, z, dx, dz, L = 13) => { const p = []; for (let i = 0; i <= 14; i++) { const q = i / 14, a = x + dx * L * (0.35 + q), b = z + dz * L * (0.35 + q); p.push(a, o.H(a, b) + 0.25 + Math.sin(q * 3.14) * L * 0.08, b); } o.G.flow.set(p); };
export const tidy = (o) => { const G = o.G, W = G.W; G.arc.set([]); G.flow.set([]); G.HS.noDecal(0); G.HS.noDecal(1); for (const b of W.bunkers.splice(0)) W.reheight(W.rectOf(b.x, b.z, b.r + 6)); for (const p of W.patches) { p.target = 0; p.grow = 0; for (const t of p.trees) t.grow = 0; } W.tilt = { x: 0, z: 0 }; W.tiltGoal = { x: 0, z: 0 }; W.tiltT = 0; W.update(0.05); G.HS.syncTerrain(); };
export const gust = (o, x, y, z, n, s = 1, dir = 1) => o.G.P.burst(n, () => ({ x: x - dir * Math.random() * 16 * s, y: y + (Math.random() - 0.2) * 7 * s, z: z + (Math.random() - 0.5) * 16 * s, vx: dir * (24 + Math.random() * 14) * s, vy: Math.random() * 3 - 1.5, g: 0, drag: 0.1, size: (0.09 + Math.random() * 0.11) * s, life: 1, shape: 'petal', color: ['#fff', '#ffc4dc', '#ff9cc6', '#c9f29a'][(Math.random() * 4) | 0], spin: 9 }));
// Ren gets struck, and stays standing out of spite.
export const zap = (o, g, x, z) => { const y = o.H(x, z); o.lightning(x, z, 60); o.impact('#ffd34d', 0.12); o.shake(1); audio.play('break'); o.G.P.impact(x, y + 1, z, '#ffd34d', 2); g.setMood('broken'); g.react('sad'); o.G.P.burst(14, (i) => ({ x: x + Math.random() * 0.6 - 0.3, y: y + 1.5, z: z + 0.1, vx: Math.random() - 0.5, vy: 1 + Math.random(), g: 0.4, size: 0.12, grow: 0.5, life: 1, color: i % 2 ? '#8a8aa0' : '#5a5a72', shape: 'puff', fade: 1 })); };
