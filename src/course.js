// The round as a whole: which holes are in it, how the challenge climbs from the first hole to the last, what the Course likes to cast where, and the ranks. DOM-free.
import { lerp } from './util.js';
import { HOLES, parOf } from './holes.js';

// ---- round lengths ----
export const LENGTHS = [3, 6, 9, 18];
// A round is a run of neighbouring holes. `id` keys its best scores, so every length (and each nine) keeps its own.
export function makeRound(len = 9, back = false) {
  if (!LENGTHS.includes(len)) len = 9; back = !!back && len === 9; const from = back ? 9 : 0, holes = HOLES.slice(from, from + len), par = parOf(holes);
  const label = len === 9 ? (back ? 'Back nine' : 'Front nine') : { 3: 'Three holes', 6: 'Six holes', 18: 'All eighteen' }[len];
  return { id: len === 9 ? (back ? '9b' : '9f') : String(len), len, back, from, holes, par, label };
}

// Best scores by round id, each { golfer: strokes against par, course: holes taken }. Scores from when the course was only nine, and before that three, holes long carry over: they were the same holes.
export function loadBests(get) { const b = get('fs-bests', null); if (b && typeof b === 'object') return b; const nine = get('fs-best9', null), three = get('fs-best', null); return { ...(nine ? { '9f': nine } : {}), ...(three ? { 3: three } : {}) }; }

// ---- difficulty ----
// Set by the hole, not by the length of the round. Everything multiplies the chosen difficulty except `energy`, which is added.
// Hole 1 is a warm-up, hole 5 plays as the difficulty says, hole 9 bites, and the back nine keeps climbing, more gently, to the finale.
export function tuning(i) {
  const k = i <= 8 ? i / 8 : 1 + ((i - 8) / 9) * 0.6;
  return {
    // the AI Course, against a human golfer
    energy: lerp(-6, 14, k), regen: lerp(0.88, 1.16, k), rate: lerp(0.86, 1.14, k), power: lerp(0.92, 1.1, k),
    // Ren, against a human Course
    skill: lerp(0.94, 1.1, k), ready: lerp(1.06, 0.92, k),
  };
}

// Which power the AI Course reaches for: usually one this hole favours, sometimes anything it can afford.
export function pickPower(can, favours = [], rnd = Math.random) {
  if (!can.length) return null; const liked = can.filter((p) => favours.includes(p)), from = liked.length && rnd() < 0.6 ? liked : can;
  return from[Math.floor(rnd() * from.length)];
}

// ---- ranks ----
// Written for nine holes and scaled to the round. `d` is strokes against par; `w` and `l` are holes the Course took and lost.
const strokes = (n, len) => Math.max(1, Math.round((n * len) / 9));
export const evenish = (len = 9) => strokes(3, len); // up to here over par still counts as holding your own
export const golferRank = (d, len = 9) => (d <= -strokes(6, len) ? 'S' : d <= -strokes(2, len) ? 'A' : d <= evenish(len) ? 'B' : d <= strokes(11, len) ? 'C' : 'D');
export const courseRank = (w, l, len = 9) => (w - l >= Math.max(3, (len * 2) / 3) ? 'S' : w - l >= Math.max(2, len / 3) ? 'A' : w > l ? 'B' : w === l ? 'C' : 'D');
