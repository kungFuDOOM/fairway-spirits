// The round as a whole: how the challenge climbs from the first hole to the last, what the Course likes to cast where, and the ranks. DOM-free.
import { lerp } from './util.js';

// Everything multiplies the chosen difficulty except `energy`, which is added. Hole 1 is a warm-up, the middle holes play as the difficulty says, the finale bites.
export function tuning(i, n = 9) {
  const k = n > 1 ? i / (n - 1) : 0;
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

// Nine-hole ranks. `d` is strokes against par; `w` and `l` are holes the Course took and lost.
export const golferRank = (d) => (d <= -6 ? 'S' : d <= -2 ? 'A' : d <= 3 ? 'B' : d <= 11 ? 'C' : 'D');
export const courseRank = (w, l) => (w - l >= 6 ? 'S' : w - l >= 3 ? 'A' : w > l ? 'B' : w === l ? 'C' : 'D');
