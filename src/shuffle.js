// Shuffled short rounds: 3 or 6 distinct holes from the full eighteen, par-matched to the fixed opening so ranks stay comparable.
import { HOLES, parOf } from './holes.js';

export const SHUFFLE_LENS = [3, 6];
export const canShuffle = (len) => SHUFFLE_LENS.includes(len);
// Same pars as holes 1–3 (12) and 1–6 (23).
export const MIX = { 3: { 3: 1, 4: 1, 5: 1 }, 6: { 3: 2, 4: 3, 5: 1 } };
export const shuffledPar = (len) => (len === 3 ? 12 : len === 6 ? 23 : 0);

const shuffle = (a, rnd) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Distinct indices, mixed pars, at least one hole from each nine, then a random play order.
export function lineup(len, rnd = Math.random) {
  if (!canShuffle(len)) return [];
  const mix = MIX[len];
  for (;;) {
    const ids = Object.entries(mix).flatMap(([par, n]) => shuffle(HOLES.map((_, i) => i).filter((i) => HOLES[i].par === +par), rnd).slice(0, n));
    const front = ids.filter((i) => i < 9).length;
    if (front >= 1 && len - front >= 1) return shuffle(ids, rnd);
  }
}

export const validOrder = (order, len) => Array.isArray(order) && order.length === len && new Set(order).size === len && order.every((i) => Number.isInteger(i) && i >= 0 && i < HOLES.length) && parOf(order.map((i) => HOLES[i])) === shuffledPar(len);

// Title-screen stand-in: par and label are known before the holes are drawn.
export function shuffledPreview(len) {
  if (!canShuffle(len)) len = 3;
  return { id: `${len}s`, len, back: false, from: 0, holes: [], par: shuffledPar(len), shuffled: true, label: len === 3 ? 'Three shuffled' : 'Six shuffled' };
}

// Shaped like makeRound() / dailyChallenge(): `order` is each hole's place on the course, `from` stays 0 so HUD and card number the round 1..n.
export function shuffledRound(len, rnd = Math.random, order) {
  if (!canShuffle(len)) len = 3;
  if (!validOrder(order, len)) order = lineup(len, rnd);
  const holes = order.map((i) => HOLES[i]);
  return { id: `${len}s`, len, back: false, from: 0, order, holes, par: parOf(holes), shuffled: true, label: len === 3 ? 'Three shuffled' : 'Six shuffled' };
}
