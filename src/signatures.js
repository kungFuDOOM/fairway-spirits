// Signature Shots and the Spirit Meter that pays for them. DOM-free: rules first, then how they look. Physics, preview, HUD and tests all read this one table.
import { clamp } from './util.js';

// ---- the shots ----
// boost: carry multiplier (calibrated in still air)   loft: launch angle multiplier   wind: share of the wind the ball feels
// hop, run, grip: bounce height, forward speed kept on a bounce, and roll friction, all against a normal landing
// quake: the first impact spins back and breaks whatever poor ground it lands on
export const SIGNATURES = {
  hana: {
    id: 'hana', name: 'Sakura Gale-Piercer', short: 'GALE-PIERCER', boost: 1.13, loft: 0.74, wind: 0, hop: 0.4, run: 0.3, grip: 1.6, quake: false,
    col: '#ff8fc0', pale: '#fff0f7', blurb: 'a flat, piercing arc with 13% more carry. No wind or gale can touch it, and it lands softly.',
  },
  daichi: {
    id: 'daichi', name: 'Earthshaker Spin', short: 'EARTHSHAKER', boost: 1.11, loft: 1.08, wind: 1, hop: 0.45, run: 0.4, grip: 1.3, quake: true,
    col: '#ffa62e', pale: '#ffe9a8', blurb: '11% more carry and savage backspin that stops the ball dead. It shatters the sand, mire, rough or overgrowth it lands in.',
  },
};
export const QUAKE = { r: 3, back: 0.07, min: 0.6, max: 1.9 }; // cleared radius (m), and how hard the ball zips back (m/s)

// ---- the meter ----
export const METER = {
  max: 100, start: 38,
  perfect: 32, good: 17, putt: 0.45,            // the swing itself; putts are easier to strike, so they pay less
  fairway: 16, gir: 18, green: 9, pin: 6, other: 4, // where it ends up; `pin` is added on top
  par: 8, birdie: 28, eagle: 40, holed: 12,     // finishing the hole; `holed` is added when it drops from off the green
  counter: 14,
};
export class SpiritMeter {
  constructor(value = METER.start) { this.reset(value); }
  reset(value = METER.start) { this.value = value; this.armed = false; }
  get value() { return this._v; }
  set value(v) { this._v = clamp(+v || 0, 0, METER.max); }
  get full() { return this._v >= METER.max; }
  // Returns true on the charge that fills it.
  gain(n) { const was = this.full; this.value += Math.max(0, n); return !was && this.full; }
  // Free and reversible until the swing. Returns false when there is not enough Spirit to arm.
  toggle() { if (!this.armed && !this.full) return false; this.armed = !this.armed; return true; }
  // The swing is released: an armed shot takes the whole meter.
  spend() { if (!this.armed || !this.full) return false; this.reset(0); return true; }
}

// A Signature swing earns no swing charge, so one can never pay for the next.
export const swingCharge = ({ perfect, good, putt, signature }) => (signature ? 0 : (perfect ? METER.perfect : good ? METER.good : 0) * (putt ? METER.putt : 1));
// `tag` is judge()'s verdict; `strokes` counts the shot just played.
export function landingCharge({ tag, strokes, par }) {
  if (tag === 'green' || tag === 'pin') return (strokes <= par - 2 ? METER.gir : METER.green) + (tag === 'pin' ? METER.pin : 0);
  return tag === 'fairway' ? METER.fairway : tag === 'water' || tag === 'ob' ? 0 : METER.other;
}
export function holeCharge({ strokes, par, putt }) {
  const d = strokes - par; return (strokes === 1 || d <= -2 ? METER.eagle : d === -1 ? METER.birdie : d === 0 ? METER.par : 0) + (putt ? 0 : METER.holed);
}

// ---- how they look ----
// Petals and wind cuts for Hana, embers and grit for Daichi. `P` is the particle system; everything here is decoration and never touches the ball.
const R = Math.random, TAU = Math.PI * 2;
// Rising around the golfer's feet while the shot is armed.
export function sigAura(P, sg, b) {
  const a = R() * TAU, r = 0.5 + R() * 0.9, at = { x: b.x + Math.cos(a) * r, y: b.y + 0.05, z: b.z + Math.sin(a) * r };
  P.add(sg.quake ? { ...at, vy: 0.7 + R() * 1.1, g: 0.3, size: 0.035 + R() * 0.04, color: R() < 0.5 ? sg.col : sg.pale, life: 0.8 + R() * 0.5, shape: R() < 0.3 ? 'glint' : 'dot' }
    : { ...at, vx: -Math.sin(a) * 1.1, vz: Math.cos(a) * 1.1, vy: 0.6 + R() * 0.8, g: 0.2, size: 0.05 + R() * 0.045, color: R() < 0.6 ? sg.col : '#ffffff', life: 1 + R() * 0.5, shape: 'petal', spin: 4 });
}
// Shed behind the ball in flight. Short-lived and carried along, so none hangs about to fly into the chasing camera.
export function sigTrail(P, sg, b) {
  const j = () => (R() - 0.5) * 0.5, at = { x: b.x + j(), y: b.y + j(), z: b.z + j() };
  if (sg.quake) return P.add({ ...at, vx: b.vx * 0.5, vy: b.vy * 0.5, vz: b.vz * 0.5, g: -1.5, drag: 0.3, size: 0.06 + R() * 0.06, color: R() < 0.55 ? sg.col : R() < 0.5 ? '#ff6a2e' : sg.pale, life: 0.25 + R() * 0.25, shape: R() < 0.35 ? 'glint' : 'dot' });
  P.add(R() < 0.35 ? { ...at, vx: b.vx * 0.5, vy: b.vy * 0.5, vz: b.vz * 0.5, g: 0, drag: 3, size: 0.32, grow: 0.5, color: '#ffffff', life: 0.22, shape: 'shard', fade: 1 }
    : { ...at, vx: b.vx * 0.55 + j() * 3, vy: b.vy * 0.5 + j() * 2, vz: b.vz * 0.55 + j() * 3, g: -0.8, drag: 0.3, size: 0.08 + R() * 0.07, color: R() < 0.6 ? sg.col : sg.pale, life: 0.28 + R() * 0.22, shape: 'petal', spin: 6 });
}
// The first touch of the ground.
export function sigImpact(P, sg, b) {
  const { x, y, z } = b; if (!sg.quake) return P.burst(16, (i, u) => { const a = u * TAU, s = 0.8 + R() * 1.6; return { x, y: y + 0.1, z, vx: Math.cos(a) * s, vz: Math.sin(a) * s, vy: 0.8 + R() * 1.6, g: -2, drag: 1.4, size: 0.06 + R() * 0.05, color: i % 3 ? sg.col : '#ffffff', life: 0.7 + R() * 0.4, shape: 'petal', spin: 5 }; });
  P.burst(18, (i, u) => { const a = u * TAU, s = 2.5 + R() * 2.5; return { x, y: y + 0.1, z, vx: Math.cos(a) * s, vz: Math.sin(a) * s, vy: 2 + R() * 3.5, size: 0.06 + R() * 0.09, color: [sg.col, sg.pale, '#7a4a2a'][i % 3], life: 0.6 + R() * 0.5, shape: i % 3 === 2 ? 'shard' : 'dot', spin: 8 }; });
}
