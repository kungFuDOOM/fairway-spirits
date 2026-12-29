// Shuffled short rounds, no browser needed. node tests/shuffle.test.mjs
import assert from 'node:assert/strict';
import { HOLES, parOf } from '../src/holes.js';
import { makeRound } from '../src/course.js';
import { canShuffle, lineup, shuffledPar, shuffledPreview, shuffledRound, validOrder, MIX } from '../src/shuffle.js';
import { luck } from '../src/daily.js';
import { foeDeck } from '../src/course-powers.js';
import { tuning } from '../src/course.js';

let n = 0; const t = (name, f) => { f(); n++; console.log('ok  ' + name); };
const YEAR = 400;

t('shuffle is only for 3 and 6, and leaves the fixed rounds alone', () => {
  assert.deepEqual([3, 6, 9, 18].map(canShuffle), [true, true, false, false]);
  for (const a of [[3], [6], [9], [9, true], [18]]) { const r = makeRound(...a); assert.ok(!r.shuffled && !r.order); }
  assert.equal(shuffledPar(3), 12); assert.equal(shuffledPar(6), 23); assert.deepEqual(MIX[3], { 3: 1, 4: 1, 5: 1 }); assert.equal(parOf(makeRound(3).holes), 12); assert.equal(parOf(makeRound(6).holes), 23);
});
t('a preview keeps the same par and a separate best-score id', () => {
  for (const len of [3, 6]) { const p = shuffledPreview(len); assert.deepEqual([p.id, p.len, p.from, p.par, p.shuffled, p.holes.length], [`${len}s`, len, 0, shuffledPar(len), true, 0]); assert.notEqual(p.id, makeRound(len).id); }
});
t('lineups are distinct holes from all 18, mixed pars, both nines, and the fixed par', () => {
  const seen = new Set();
  for (const len of [3, 6]) for (let i = 0; i < YEAR; i++) {
    const order = lineup(len, Math.random), holes = order.map((k) => HOLES[k]), front = order.filter((k) => k < 9).length;
    assert.ok(validOrder(order, len)); assert.equal(new Set(order).size, len); assert.equal(parOf(holes), shuffledPar(len));
    assert.ok(front >= 1 && len - front >= 1); for (const k of order) seen.add(k);
    const pars = holes.map((h) => h.par).sort((a, b) => a - b); assert.deepEqual(pars, Object.entries(MIX[len]).flatMap(([p, c]) => Array(+c).fill(+p)).sort((a, b) => a - b));
  }
  assert.equal(seen.size, 18, 'every hole can appear');
});
t('a saved order rebuilds the same holes; a bad order is redrawn', () => {
  const a = shuffledRound(3, Math.random, [13, 1, 8]); assert.deepEqual(a.order, [13, 1, 8]); assert.deepEqual(a.holes.map((h) => h.id), [HOLES[13].id, HOLES[1].id, HOLES[8].id]); assert.equal(a.par, 12);
  assert.equal(validOrder([0, 1, 2], 3), true, 'the fixed opening is a legal lineup'); assert.equal(validOrder([0, 0, 1], 3), false); assert.equal(validOrder([0, 1], 3), false); assert.equal(validOrder([0, 1, 18], 3), false); assert.equal(validOrder([0, 1, 3], 3), false, 'three par-4s is the wrong par');
  const b = shuffledRound(6, () => 0.2); assert.ok(validOrder(b.order, 6)); assert.equal(b.id, '6s');
});
t('play uses order like the Daily: course index drives tuning and back-nine powers', () => {
  const r = shuffledRound(3, Math.random, [0, 11, 17]); assert.equal(luck(r, 0, 1, 'aim'), Math.random); assert.ok(!r.date && !r.ai);
  assert.ok(tuning(r.order[2]).power > tuning(r.order[0]).power); assert.deepEqual(foeDeck(0, 'aim', false, new Set(), () => 0), []); assert.ok(r.order[1] >= 9);
});
console.log(`${n} shuffle tests passed`);
