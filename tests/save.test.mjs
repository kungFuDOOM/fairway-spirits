// Continue-round saves, no browser needed. node tests/save.test.mjs
import assert from 'node:assert/strict';
import { makeRound } from '../src/course.js';
import { shuffledRound } from '../src/shuffle.js';
import { SAVE_KEY, SAVE_VER, canSave, snapshot, readSave, writeSave, clearSave, resumeAt, roundFromSave, saveSummary, continueLabel } from '../src/save.js';

let n = 0; const t = (name, f) => { f(); n++; console.log('ok  ' + name); };
const box = () => { const o = {}; return { o, store: { get: (k, d) => (k in o ? o[k] : d), set: (k, v) => { o[k] = v; } } }; };
const game = (over = {}) => ({
  playing: true, pvp: null, mode: 'golfer', hero: 'hana', diff: 1, ri: 1, spirit: 44,
  round: makeRound(3), rec: [{ strokes: 4, broke: false, over: false, win: 0 }],
  meterAt: [38, 44], stat: { best: 210, perfect: 2, counters: 1, casts: 0, timed: 0, penal: 0 }, ...over,
});

t('only a live solo round is saved: not Daily, not two-player, not the title', () => {
  assert.equal(canSave(game()), true); assert.equal(canSave(game({ mode: 'course' })), true);
  assert.equal(canSave(game({ playing: false })), false); assert.equal(canSave(game({ pvp: {} })), false);
  assert.equal(canSave(game({ round: { ...makeRound(3), date: '2026-12-25' } })), false); assert.equal(canSave(game({ mode: null })), false);
});
t('resume is this hole until it is on the card, then the next one', () => {
  const mid = snapshot(game()); assert.equal(mid.done, false); assert.equal(resumeAt(mid), 1);
  const after = snapshot(game({ rec: [{ strokes: 4 }, { strokes: 3 }] })); assert.equal(after.done, true); assert.equal(resumeAt(after), 2);
  const last = snapshot(game({ ri: 2, rec: [{ strokes: 4 }, { strokes: 3 }, { strokes: 5 }] })); assert.equal(resumeAt(last), 3);
});
t('round trip keeps mode, golfer, difficulty, holes, card, meter and stats', () => {
  const order = [1, 5, 0, 3, 9, 2], { o, store } = box(), g = game({ hero: 'daichi', diff: 2, mode: 'course', round: shuffledRound(6, Math.random, order), rec: [{ strokes: 5, broke: true, over: false, win: 1 }], ri: 0, meterAt: [38] });
  assert.equal(writeSave(store, g), true); const s = readSave(store.get); assert.equal(s.v, SAVE_VER); assert.equal(s.hero, 'daichi'); assert.equal(s.mode, 'course'); assert.equal(s.diff, 2);
  assert.deepEqual(s.round.order, order); assert.equal(s.round.id, '6s'); assert.equal(s.done, true); assert.equal(resumeAt(s), 1);
  assert.equal(s.spirit, 44); assert.deepEqual(s.meterAt, [38]); assert.equal(s.stat.best, 210); assert.equal(s.rec[0].broke, true);
  const R = roundFromSave(s.round); assert.deepEqual(R.order, s.round.order); assert.equal(R.holes[0].id, 'cliff');
  clearSave(store); assert.equal(readSave(store.get), null); assert.equal(o[SAVE_KEY], null);
});
t('corrupt, outdated, Daily-shaped and finished saves are ignored', () => {
  const { store } = box(), ok = snapshot(game());
  const bad = [null, 7, '{', [], { ...ok, v: 0 }, { ...ok, mode: 'daily' }, { ...ok, hero: 'ren' }, { ...ok, diff: 9 }, { ...ok, ri: 8 }, { ...ok, rec: [] }, { ...ok, spirit: 140 }, { ...ok, round: { ...ok.round, id: 'nope' } }, { ...ok, round: { id: '3s', len: 3, back: false, shuffled: true, order: [0, 0, 1] } }, { ...ok, stat: { best: -1 } }];
  for (const s of bad) { store.set(SAVE_KEY, s); assert.equal(readSave(store.get), null, JSON.stringify(s)); }
  store.set(SAVE_KEY, { ...ok, ri: 2, done: true, rec: [{ strokes: 4 }, { strokes: 4 }, { strokes: 4 }] }); const last = readSave(store.get); assert.ok(last); assert.equal(resumeAt(last), 3);
  store.set(SAVE_KEY, snapshot(game({ round: { ...makeRound(3), date: '2026-12-25' } }))); assert.equal(writeSave(store, game({ round: { ...makeRound(3), date: '2026-12-25' } })), false);
});
t('a fresh round overwrites the previous save', () => {
  const { store } = box(); writeSave(store, game({ ri: 2, rec: [{ strokes: 4 }, { strokes: 5 }] })); writeSave(store, game({ ri: 0, rec: [], meterAt: [38], spirit: 38 }));
  const s = readSave(store.get); assert.equal(s.ri, 0); assert.equal(s.rec.length, 0); assert.equal(s.done, false);
});
t('continue labels name mode and hole (or results when finished)', () => {
  const mid = snapshot(game({ ri: 4, round: makeRound(9), rec: Array.from({ length: 4 }, () => ({ strokes: 4 })) }));
  assert.equal(saveSummary(mid), 'Golfer, hole 5/9');
  assert.equal(continueLabel(mid), 'Continue: Golfer, hole 5/9');
  const crs = snapshot(game({ mode: 'course', ri: 0, done: false, rec: [{ strokes: 5, win: 1 }] }));
  assert.equal(saveSummary(crs), 'Course, hole 2/3');
  assert.equal(continueLabel(crs), 'Continue: Course, hole 2/3');
  const end = snapshot(game({ ri: 2, rec: [{ strokes: 4 }, { strokes: 4 }, { strokes: 4 }] }));
  assert.equal(saveSummary(end), 'Golfer, results');
  assert.equal(continueLabel(end), 'Continue: Golfer, results');
});
console.log(`${n} save tests passed`);
