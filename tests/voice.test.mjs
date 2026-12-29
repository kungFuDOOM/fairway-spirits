// Voice groups, rotation, ordinary-line hush, and the recorded clips. No browser needed.
// node tests/voice.test.mjs
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { Voice } from '../src/voice.js';
import { CLIPS } from '../src/audio.js';
import { WHO, GROUP, extraClips, CORE_VOICE, CHANCE, BREATHE, Rotation } from '../src/voice-bank.js';

let n = 0; const t = (name, f) => { f(); n++; console.log('ok  ' + name); };
const engine = (loaded = true, bufs) => {
  const heard = [], E = { ctx: { state: 'running', currentTime: 0 }, bus: {}, bufs, voice: true, muted: false, duck() {}, tone() {}, clip: (k) => { heard.push(k); return loaded && (!bufs || bufs[k]) ? { d: 1.4, g: { gain: { setTargetAtTime() {} } }, s: { stop() {} } } : null; } };
  const V = new Voice(E); V.rnd = () => 0; const say = (w, k) => { E.ctx.currentTime += 60; V.quiet = 0; V.free = 0; return V.say(w, k); };
  return { E, V, heard, say };
};

t('every listed clip has a matching file path, and extras cover the new groups', () => {
  const extra = extraClips(); assert.equal(Object.keys(CLIPS).length, 17 + Object.keys(extra).length); assert.equal(Object.keys(extra).length, 33);
  for (const [k, p] of Object.entries(CLIPS)) { assert.equal(p, `./audio/${k}.mp3`); }
  for (const who of WHO) {
    assert.deepEqual(GROUP[who].hazard, [`${who}-hazard`, `${who}-hazard-2`, `${who}-hazard-3`, `${who}-hazard-4`, `${who}-hazard-5`]);
    assert.deepEqual(GROUP[who].course.filter((k) => k !== 'ren-hazard'), [`${who}-course-1`, `${who}-course-2`, `${who}-course-3`, `${who}-course-4`]);
    assert.deepEqual(GROUP[who].great, [`${who}-great-1`, `${who}-great-2`, `${who}-great-3`]);
  }
  assert.ok(GROUP.ren.course.includes('ren-hazard')); assert.ok(!GROUP.hana.course.includes('hana-hazard'));
  for (const k of CORE_VOICE) assert.ok(CLIPS[k]); for (const k of Object.keys(extra)) assert.ok(!CORE_VOICE.includes(k));
});
t('every audio clip is listed and on disk', () => {
  for (const [k, p] of Object.entries(CLIPS)) { const f = new URL(`../audio/${k}.mp3`, import.meta.url); assert.equal(p, `./audio/${k}.mp3`); assert.ok(existsSync(f), `${k} is missing`); assert.ok(readFileSync(f).length > 1000, k); }
});
t('rotation uses every clip in a group before repeating, and never the same line twice running', () => {
  const R = new Rotation(() => 0), keys = ['a', 'b', 'c', 'd'], seen = [];
  for (let i = 0; i < 12; i++) seen.push(R.next('g', keys));
  for (let i = 1; i < seen.length; i++) assert.notEqual(seen[i], seen[i - 1], `back to back ${seen[i]}`);
  for (let c = 0; c < 3; c++) assert.deepEqual([...new Set(seen.slice(c * 4, c * 4 + 4))].sort(), keys);
});
t('ordinary reactions stay quiet unless the dice and the hush allow them, big moments do not', () => {
  const { E, V, say } = engine(); V.rnd = () => 0.99; assert.equal(say('hana', 'hazard'), false); assert.equal(say('hana', 'course'), false); assert.equal(say('hana', 'great'), false);
  V.rnd = () => 0; assert.equal(say('hana', 'hazard'), true); E.ctx.currentTime += 0.2; V.free = 0; assert.equal(V.say('hana', 'course'), false, 'breathing room holds ordinary lines');
  E.ctx.currentTime += BREATHE; V.free = 0; V.quiet = 0; assert.equal(V.say('hana', 'hio'), true); E.ctx.currentTime += 0.2; assert.equal(V.say('hana', 'birdie'), false, 'the usual gap still holds');
  V.stop(); E.ctx.currentTime += 0.2; assert.equal(V.say('hana', 'birdie'), true, 'a big moment is reliable');
  assert.ok(CHANCE < 0.5);
});
t('course, hazard and great rotate on their own, and a great shot does not spend a birdie line once great clips exist', () => {
  const bufs = Object.fromEntries(Object.keys(CLIPS).map((k) => [k, { duration: 1 }]));
  const { V, heard, say } = engine(true, bufs);
  const take = (kind, n) => Array.from({ length: n }, () => { say('hana', kind); return V.last.key; });
  const hazard = take('hazard', 5), course = take('course', 4), great = take('great', 3);
  assert.deepEqual([...hazard].sort(), GROUP.hana.hazard.slice().sort()); assert.deepEqual([...course].sort(), GROUP.hana.course.slice().sort()); assert.deepEqual([...great].sort(), GROUP.hana.great.slice().sort());
  assert.ok(!heard.includes('hana-birdie')); assert.equal(say('hana', 'birdie') && V.last.key, 'hana-birdie');
});
t('course casts and great shots stay inside their own groups, and a clip still loading uses the stand-in', () => {
  const bufs = Object.fromEntries(Object.keys(CLIPS).map((k) => [k, { duration: 1 }]));
  { const { V, heard, say } = engine(true, bufs); assert.equal(say('hana', 'course'), true); assert.ok(GROUP.hana.course.includes(V.last.key)); assert.equal(say('hana', 'great'), true); assert.ok(GROUP.hana.great.includes(V.last.key)); assert.ok(!heard.includes('hana-hazard') && !heard.includes('hana-birdie')); }
  { const { V, say } = engine(false, {}); assert.equal(say('daichi', 'course'), true); assert.equal(V.last.clip, false); assert.ok(GROUP.daichi.course.includes(V.last.key)); assert.equal(say('ren', 'great'), true); assert.equal(V.last.clip, false); assert.ok(GROUP.ren.great.includes(V.last.key)); }
});
t('"clever course" is one option in Ren\'s rotation, still at most once a round, loaded or not', () => {
  for (const loaded of [true, false]) {
    const bufs = loaded ? Object.fromEntries(['ren-hazard', 'ren-hazard-2', 'ren-hazard-3', 'ren-hazard-4', 'ren-hazard-5', 'ren-course-1', 'ren-course-2', 'ren-course-3', 'ren-course-4', 'ren-birdie', 'ren-great-1', 'ren-great-2', 'ren-great-3'].map((k) => [k, { duration: 1 }])) : {};
    const { V, heard, say } = engine(loaded, loaded ? bufs : undefined);
    for (let round = 0; round < 3; round++) {
      V.newRound(); heard.length = 0;
      for (let i = 0; i < 20; i++) { say('ren', 'course'); say('ren', 'hazard'); }
      assert.equal(heard.filter((k) => k === 'ren-hazard').length, 1, `round ${round} loaded=${loaded}`);
      assert.ok(heard.some((k) => k !== 'ren-hazard'), 'other lines carry the rest of the round');
      assert.ok(say('ren', 'birdie')); assert.equal(heard.filter((k) => k === 'ren-hazard').length, 1);
    }
  }
});
t('muted or silenced voices never spend a line, and unknown kinds stay quiet', () => {
  const { E, V, say } = engine();
  for (const off of [{ muted: true }, { voice: false }]) { Object.assign(E, off); assert.equal(say('ren', 'course'), false); Object.assign(E, { muted: false, voice: true }); }
  assert.equal(say('nobody', 'hio'), false); assert.equal(say('hana', 'nope'), false); assert.equal(V.spent.size, 0);
});
console.log(`${n} passed`);
