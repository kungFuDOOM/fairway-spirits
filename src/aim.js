// Target spot <-> swing: which aim and power land the ball on a chosen spot, and how fast the gauge sweeps for it. DOM-free.
import { makeBall, launch, step } from './physics.js';
import { clamp, lerp, smooth, hyp, wrapAngle } from './util.js';

export const MIN_POWER = 0.05;
export const TICKS = [0.25, 0.5, 0.75, 1];
const GRID = [MIN_POWER, 0.12, ...TICKS], FAR = { x: 1e5, z: 1e5 }, none = () => null;

// The same course with nothing in the way: no trees, no flagstick, no cup. Distance is then a smooth function of power.
export function clearWorld(W) { const c = Object.create(W); c.T = Object.create(W.T); c.T.pin = FAR; c.treesNear = none; return c; }

// Where a shot comes down (or, for a putt, stops). `d` metres from the ball, `a` heading.
export function landing(C, from, shot) {
  const b = makeBall(from.x, from.y, from.z), putt = shot.club === 'putter'; let down = false; launch(b, C, shot);
  const ev = (t) => { if (t === 'bounce') down = true; };
  while (b.mode !== 'done' && !(down && !putt) && b.t < 16) step(b, C, ev);
  const dx = b.x - from.x, dz = b.z - from.z; return { x: b.x, y: Math.max(b.y, C.T.level), z: b.z, d: hyp(dx, dz), a: Math.atan2(dx, -dz) };
}

// Distance at each power mark along the current aim. The marks feed the power bar and bracket the solver.
export function rangeOf(C, from, shot) {
  const pts = GRID.map((p) => ({ p, d: landing(C, from, { ...shot, power: p }).d }));
  return { pts, min: pts[0].d, max: Math.max(...pts.map((q) => q.d)), ticks: TICKS.map((p) => pts.find((q) => q.p === p).d) };
}

// Power that carries (or rolls) `want` metres, clamped to what the club can do.
export function powerFor(C, from, shot, want, range = rangeOf(C, from, shot)) {
  const P = range.pts; if (want <= range.min) return MIN_POWER;
  let i = 1; while (i < P.length && P[i].d < want) i++;
  if (i === P.length) return P.reduce((a, b) => (b.d > a.d ? b : a)).p;
  let lo = P[i - 1], hi = P[i], best = Math.abs(hi.d - want) < Math.abs(lo.d - want) ? hi : lo;
  for (let n = 0; n < 9 && Math.abs(best.d - want) > 0.004 * want + 0.02; n++) {
    const k = n % 3 === 2 ? 0.5 : clamp((want - lo.d) / (hi.d - lo.d || 1), 0.06, 0.94), p = lerp(lo.p, hi.p, k), q = { p, d: landing(C, from, { ...shot, power: p }).d };
    if (Math.abs(q.d - want) < Math.abs(best.d - want)) best = q; if (q.d < want) lo = q; else hi = q;
  }
  return best.p;
}

// Aim and power that put the ball on `spot`, allowing for wind, spin and break. Keeps the closest try.
export function solveSpot(C, from, shot, spot) {
  const dx = spot.x - from.x, dz = spot.z - from.z, a = Math.atan2(dx, -dz), s = { ...shot, aim: a }; let best = null, range;
  for (let n = 0; n < 5; n++) {
    range ||= rangeOf(C, from, s); s.power = powerFor(C, from, s, hyp(dx, dz), range);
    const l = landing(C, from, s), e = hyp(l.x - spot.x, l.z - spot.z); if (!best || e < best.e) best = { aim: s.aim, power: s.power, land: l, range, e };
    const off = wrapAngle(a - l.a); if (Math.abs(off) < 0.002 || Math.abs(off) > 0.8) break; s.aim = wrapAngle(s.aim + off);
  }
  return best;
}

// 0 = full swing, 1 = the most delicate touch shot.
const CLUB_TOUCH = { driver: 0, iron: 0.08, wedge: 0.5, putter: 0.72 };
export function touch(club, power, metres) {
  const k = CLUB_TOUCH[club], near = club === 'putter' ? smooth(16, 1, metres) : Math.max(smooth(115, 12, metres), smooth(0.8, 0.2, power) * 0.6);
  return clamp(k + (1 - k) * near);
}
// Gauge sweep in bar widths per second (before difficulty). A full drive keeps the original tempo.
export const gaugeSpeed = (t) => lerp(0.95, 0.34, t);
// The strike pass. Short backswings get a beat at the top, so the strip never arrives as a surprise.
export function strikePass(lock, speed) {
  const v = Math.min(speed * 1.02, Math.max(lock / 0.75, 0.2));
  return { v, hold: clamp(0.8 - lock / v, 0, 0.4) };
}
// Tapping to strike only counts near the strip, and never in the instant after locking power.
export const canStrike = (p, lock, zone, since) => since > 0.18 && p <= Math.min(0.26, Math.max(lock * 0.6, zone * 2.9));
