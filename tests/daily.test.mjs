// The Daily Challenge and the emoji scorecard, no browser needed. node tests/daily.test.mjs
import assert from 'node:assert/strict';
import { EPOCH, SITE, utcDate, dailyNumber, dayBefore, dailyChallenge, luck, loadDaily, saveDaily, streakOn, bestOn, completeDaily, tile, tiles, scoresOf, roundName, shareText, share, wrapUp, leaveDaily, NO_BEST } from '../src/daily.js';
import { HOLES } from '../src/holes.js'; import { makeRound, pickPower } from '../src/course.js';
import { World } from '../src/world.js'; import { Terrain } from '../src/terrain.js'; import { playHole } from '../src/turn.js';
let n = 0; const t = async (name, f) => { await f(); n++; console.log('ok  ' + name); };
const DAY = 864e5, days = (k, from = Date.parse(EPOCH)) => Array.from({ length: k }, (_, i) => utcDate(from + i * DAY)), YEAR = days(365), fresh = () => ({ streak: 0, last: null, days: {} });
const run = (date, strokes, o = {}) => ({ date, len: 3, mode: 'golfer', who: 'hana', strokes, par: 12, holes: [strokes - 8, 4, 4], ...o });

// The same hole cut down to the ground around its green, on the same grid, so hundreds of pins can be checked in seconds.
const nearGreen = (h) => { const B = h.bounds, on = (v, o) => o + Math.round((v - o) / 1.5) * 1.5; return { ...h, bounds: { x0: on(h.pin[0] - 18, B.x0), x1: on(h.pin[0] + 18, B.x0), d0: on(h.pin[1] - 18, B.d1), d1: on(h.pin[1] + 18, B.d1) } }; };

// ---- dates ----
await t('challenge #1 is the epoch, and every UTC day adds one', () => {
  assert.equal(dailyNumber('2026-12-25'), 1); assert.equal(dailyNumber('2026-12-26'), 2); assert.equal(dailyNumber('2027-01-01'), 8); assert.equal(dailyNumber('2027-12-25'), 366); assert.equal(dailyNumber('2028-03-01') - dailyNumber('2028-02-28'), 2, 'leap day');
  YEAR.forEach((d, i) => assert.equal(dailyNumber(d), i + 1));
});
await t('the day turns over at midnight UTC, whatever the local clock says', () => {
  const at = Date.UTC(2026, 11, 26); assert.equal(utcDate(at - 1), '2026-12-25'); assert.equal(utcDate(at), '2026-12-26'); assert.equal(utcDate(new Date('2026-12-25T23:30:00-05:00').getTime()), '2026-12-26'); assert.equal(utcDate(new Date('2026-12-26T08:00:00+09:00').getTime()), '2026-12-25');
  assert.equal(dayBefore('2027-01-01'), '2026-12-31'); assert.equal(dayBefore('2028-03-01'), '2028-02-29');
});
// ---- the challenge ----
await t('the same date gives the same holes, wind, pins and AI seeds; the two lengths differ', () => {
  for (const d of YEAR.slice(0, 40)) for (const len of [3, 9]) assert.deepEqual(dailyChallenge(d, len), dailyChallenge(d, len));
  const a = dailyChallenge(EPOCH, 3), b = dailyChallenge(EPOCH, 9); assert.notDeepEqual(a.ai, b.ai.slice(0, 3)); assert.notEqual(a.id, b.id); assert.equal(dailyChallenge(EPOCH, 7).len, 3, 'an odd length falls back');
});
await t('pinned: day one never changes for players already on it', () => {
  const c = dailyChallenge('2026-12-25', 3); assert.deepEqual([c.order, c.ai, c.holes.map((h) => [h.pin, h.wind.speed])], [[13, 8, 1], [597245373, 265401376, 673894313], [[[1.26, 361.32], 5], [[-0.08, 471.27], 4.7], [[10.02, 147.11], 4.1]]]);
});
await t('different dates differ in conditions every day, and nearly always in lineup', () => {
  for (const len of [3, 9]) { const C = YEAR.map((d) => dailyChallenge(d, len)); for (const f of [(c) => c.holes.map((h) => h.wind.angle), (c) => c.holes.map((h) => h.pin), (c) => c.ai]) assert.equal(new Set(C.map((c) => String(f(c)))).size, 365); assert.ok(new Set(C.map((c) => String(c.order))).size > 200); assert.ok(C.filter((c, i) => i && String(c.order) === String(C[i - 1].order)).length <= 2); }
});
await t('lineups: real holes, no repeats, both nines, mixed pars, and every hole gets its day', () => {
  for (const len of [3, 9]) {
    const seen = new Set(); for (const d of YEAR) {
      const c = dailyChallenge(d, len), front = c.order.filter((i) => i < 9).length; assert.equal(c.order.length, len); assert.equal(c.holes.length, len); assert.equal(new Set(c.order).size, len, 'no repeats'); for (const i of c.order) { assert.ok(Number.isInteger(i) && i >= 0 && i < 18); seen.add(i); }
      assert.ok(front >= 1 && len - front >= 1 && Math.abs(2 * front - len) <= 1, `${front} of ${len} from the front`); assert.equal(new Set(c.holes.map((h) => h.par)).size, 3, 'a par 3, 4 and 5'); assert.equal(c.par, len === 3 ? 12 : 36); assert.equal(new Set(c.holes.map((h) => h.id)).size, len); c.holes.forEach((h, k) => assert.equal(h.id, HOLES[c.order[k]].id));
    } assert.equal(seen.size, 18);
  }
});
await t('wind is sane, and the course itself is never edited', () => {
  const before = JSON.stringify(HOLES), dirs = new Set(); for (const d of YEAR) for (const h of dailyChallenge(d, 9).holes) { const w = HOLES.find((q) => q.id === h.id).wind.speed; assert.ok(h.wind.speed >= w * 0.75 - 0.06 && h.wind.speed <= w * 1.3 + 0.06 && h.wind.speed < 10); assert.ok(Math.abs(h.wind.angle) <= Math.PI); dirs.add(Math.floor(h.wind.angle)); } assert.equal(dirs.size, 8, 'from every side'); assert.equal(JSON.stringify(HOLES), before);
  const c = dailyChallenge(EPOCH), W = new World(c.holes[0]); assert.ok(Math.abs(Math.hypot(W.wind.x, W.wind.z) - c.holes[0].wind.speed) < 1e-9); assert.deepEqual([W.T.pin.x, -W.T.pin.z], c.holes[0].pin);
});
await t('every pin sits well inside the green, on fair ground, on every hole', () => {
  const pins = new Map(HOLES.map((h) => [h.id, []])); for (const d of YEAR) for (const h of dailyChallenge(d, 9).holes) pins.get(h.id).push(h);
  { const h = dailyChallenge(EPOCH).holes[0], a = new Terrain(h), b = new Terrain(nearGreen(h)); for (let x = -8; x <= 8; x += 2) assert.ok(Math.abs(a.height(a.pin.x + x, a.pin.z + x) - b.height(b.pin.x + x, b.pin.z + x)) < 1e-6, 'the cut-down hole is the same ground'); }
  for (const [id, all] of pins) {
    const base = HOLES.find((h) => h.id === id).pin, ang = (h) => Math.atan2(h.pin[0] - base[0], h.pin[1] - base[1]); all.sort((a, b) => ang(a) - ang(b)); const pick = Array.from({ length: 60 }, (_, i) => all[Math.floor((i * (all.length - 1)) / 59)]); // spread over every direction it can go
    for (const h of all) { const m = Math.hypot(h.pin[0] - base[0], h.pin[1] - base[1]); assert.ok(m > 1.98 && m < 3.27, `${id} moved ${m}`); }
    for (const h of pick) {
      const T = new Terrain(nearGreen(h)), g = {}, p = T.pin, on = (x, z) => T.bilinear(T.green, x, z) < 0 && T.bilinear(T.sand, x, z) >= 0 && T.height(x, z) > T.level + 0.3, tag = `${id} ${h.pin}`; T.grad(p.x, p.z, g, 1.5); assert.ok(Math.hypot(g.x, g.z) < 0.07, `${tag}: cup on a slope`);
      for (let a = 0; a < 6.28; a += 0.3) for (const r of [0, 2, 4]) assert.ok(on(p.x + Math.cos(a) * r, p.z + Math.sin(a) * r), `${tag}: off the green`);
      for (let x = -4; x <= 4; x++) for (let z = -4; z <= 4; z++) if (x * x + z * z < 16) { T.grad(p.x + x, p.z + z, g, 1); const s = Math.hypot(g.x, g.z); assert.ok(s < 0.085, `${tag}: ${(s * 100).toFixed(1)}% beside the cup`); }
    }
  }
});
await t('daily holes can be finished', () => { for (const h of dailyChallenge(EPOCH, 3).holes) { const s = playHole(h, 'none', 11).strokes; assert.ok(s < h.par + 4, `${h.id}: ${s}`); } });
await t('AI dice depend only on the day, hole, stroke and decision', () => {
  const c = dailyChallenge(EPOCH, 3), roll = (...a) => { const r = luck(...a); return [r(), r(), r()]; }; assert.deepEqual(roll(c, 0, 1, 'aim'), roll(dailyChallenge(EPOCH, 3), 0, 1, 'aim')); const all = []; for (const ch of [c, dailyChallenge('2026-12-26', 3)]) for (const k of [0, 1, 2]) for (const s of [0, 1, 2]) for (const tag of ['aim', 'fly', 'replan', 'swing', 'wait']) all.push(String(roll(ch, k, s, tag))); assert.equal(new Set(all).size, all.length);
  const casts = () => c.holes.flatMap((h, k) => [0, 1, 2, 3].map((s) => pickPower(['gale', 'bunker', 'growth', 'tempest'], h.favours, luck(c, k, s, 'aim')))); assert.deepEqual(casts(), casts()); for (const v of all.flatMap((q) => q.split(',').map(Number))) assert.ok(v >= 0 && v < 1);
});
await t('normal rounds keep rolling Math.random and carry nothing daily', () => { for (const a of [[3], [6], [9], [9, true], [18]]) { const r = makeRound(...a); assert.equal(luck(r, 0, 1, 'aim'), Math.random); assert.ok(!r.date && !r.order && !r.ai); } const g = { round: 1, diff: 2 }; leaveDaily(g); assert.deepEqual(g, { round: 1, diff: 2 }); });

// ---- streak and bests ----
await t('streak: first is 1, a replay keeps it, the next day adds one, a missed day resets', () => {
  let s = fresh(); assert.equal(streakOn(s, EPOCH), 0); s = completeDaily(s, run('2026-12-30', 13)).state; assert.deepEqual([s.streak, s.last], [1, '2026-12-30']);
  s = completeDaily(s, run('2026-12-30', 12)).state; s = completeDaily(s, run('2026-12-30', 40, { len: 9, par: 36 })).state; assert.equal(s.streak, 1, 'same day, either length'); s = completeDaily(s, run('2026-12-31', 12)).state; assert.equal(s.streak, 2); s = completeDaily(s, run('2027-01-01', 12)).state; assert.equal(s.streak, 3, 'over new year');
  assert.deepEqual(['2027-01-01', '2027-01-02', '2027-01-03'].map((d) => streakOn(s, d)), [3, 3, 0], 'stands today and tomorrow, gone after that'); s = completeDaily(s, run('2027-01-03', 12)).state; assert.equal(s.streak, 1);
});
await t('finishing yesterday\'s run after today\'s changes no streak; a clock set far ahead does not jam it', () => {
  let s = completeDaily(completeDaily(fresh(), run('2027-01-01', 12)).state, run('2027-01-02', 12)).state; s = completeDaily(s, run('2027-01-01', 10)).state; assert.deepEqual([s.streak, s.last, bestOn(s, '2027-01-01', 3, 'golfer').diff], [2, '2027-01-02', -2]); s = completeDaily({ ...s, last: '2030-01-01' }, run('2027-01-03', 12)).state; assert.deepEqual([s.streak, s.last], [1, '2027-01-03']);
});
await t('the best run of the day is kept with its holes, per length and side', () => {
  let s = fresh(), r = completeDaily(s, run(EPOCH, 13)); assert.ok(r.newBest); r = completeDaily(r.state, run(EPOCH, 15)); assert.ok(!r.newBest); assert.equal(bestOn(r.state, EPOCH, 3, 'golfer').diff, 1); r = completeDaily(r.state, run(EPOCH, 13)); assert.ok(!r.newBest, 'a tie is not better');
  r = completeDaily(r.state, run(EPOCH, 10, { who: 'daichi' })); assert.ok(r.newBest); assert.deepEqual(bestOn(r.state, EPOCH, 3, 'golfer'), { diff: -2, strokes: 10, par: 12, holes: [2, 4, 4], who: 'daichi' }); assert.equal(bestOn(r.state, EPOCH, 9, 'golfer'), null);
  const c = (k) => run(EPOCH, k, { mode: 'course', who: 'course' }); r = completeDaily(r.state, c(14)); r = completeDaily(r.state, c(13)); assert.ok(!r.newBest); r = completeDaily(r.state, c(17)); assert.ok(r.newBest, 'the Course wants Ren over par'); assert.equal(bestOn(r.state, EPOCH, 3, 'course').diff, 5); assert.equal(bestOn(r.state, EPOCH, 3, 'golfer').diff, -2); assert.deepEqual(s, fresh(), 'input untouched');
  s = fresh(); for (const d of YEAR.slice(0, 100)) s = completeDaily(s, run(d, 12)).state; assert.equal(s.streak, 100); assert.equal(Object.keys(s.days).length, 60); assert.ok(s.days[YEAR[99]] && !s.days[YEAR[0]], 'old days are dropped');
});
await t('storage: round trip, rubbish, and none at all', () => {
  const box = {}; globalThis.localStorage = { getItem: (k) => box[k] ?? null, setItem: (k, v) => { box[k] = v; } }; assert.deepEqual(loadDaily(), fresh()); const s = completeDaily(fresh(), run(EPOCH, 11)).state; saveDaily(s); assert.deepEqual(loadDaily(), s);
  for (const bad of ['{', '7', 'null', '[]', '"x"', '{"streak":"lots","last":"2026-12-25"}', '{"streak":3}', '{"streak":3,"last":5}']) { box['fs-daily'] = bad; assert.deepEqual(loadDaily(), fresh(), bad); } box['fs-daily'] = JSON.stringify({ streak: 2, last: EPOCH, days: { [EPOCH]: { '3g': 4, '9g': { diff: 1, holes: [] } }, x: {}, '2026-12-24': 9 } }); assert.deepEqual(loadDaily().days, { [EPOCH]: { '9g': { diff: 1, holes: [] } } });
  const no = () => { throw new Error('blocked'); }; globalThis.localStorage = { getItem: no, setItem: no }; assert.deepEqual(loadDaily(), fresh()); saveDaily(s); const round = dailyChallenge(EPOCH), w = wrapUp({ round, mode: 'golfer', hero: 'hana', rec: round.holes.map((h) => ({ strokes: h.par })) }); assert.ok(w.text.includes('Hana • E (12/12)')); delete globalThis.localStorage; assert.deepEqual(loadDaily(), fresh());
});
// ---- scorecard ----
const recOf = (round, d) => round.holes.map((h, i) => ({ strokes: h.par + d[i % d.length] })), daily = (date, len) => dailyChallenge(date, len);
await t('a tile for every score', () => {
  for (const par of [3, 4, 5]) { assert.equal(tile(1, par), '🏆'); assert.equal(tile(par - 1, par), '🐦'); assert.equal(tile(par, par), '⛳'); assert.equal(tile(par + 1, par), '🟧'); for (const d of [2, 3, 4]) assert.equal(tile(par + d, par), '🟥'); } assert.equal(tile(2, 4), '🦅'); assert.equal(tile(3, 5), '🦅'); assert.equal(tile(2, 5), '🦅', 'an albatross flies too');
});
await t('daily 3 holes, to the letter, with the streak from two days on', () => {
  const round = daily(EPOCH, 3), rec = recOf(round, [-1, 0, -1]), o = { round, rec, mode: 'golfer', hero: 'hana' }; assert.equal(shareText({ ...o, streak: 3 }), '⛳ Fairway Spirits\nDaily #1 (2026-12-25) 🔥 3\nHana • -2 (10/12)\n🐦⛳🐦\nhttps://fairwayspirits.xyz/'); assert.ok(!shareText({ ...o, streak: 1 }).includes('🔥')); assert.ok(shareText({ ...o, streak: 2, hero: 'daichi' }).includes('🔥 2\nDaichi • -2'));
});
await t('daily 9 holes is tagged 9H and shows every kind of tile on one row', () => {
  const round = daily('2026-12-27', 9), k = round.holes.findIndex((h) => h.par === 3), want = [], q = [-2, -1, 0, 1, 2, 4]; let j = 0; const rec = round.holes.map((h, i) => { const s = i === k ? 1 : h.par === 3 ? 3 : h.par + q[j++ % 6]; want.push(tile(s, h.par)); return { strokes: s }; }), L = shareText({ round, rec, mode: 'golfer', hero: 'hana' }).split('\n'); assert.equal(L[1], 'Daily #3 (2026-12-27) 9H'); assert.equal(L[3], want.join('')); assert.equal([...L[3]].length, 9); assert.equal(new Set([...L[3]]).size, 6); assert.equal(L.length, 5);
});
await t('normal rounds: names, totals and nine tiles a row', () => {
  assert.deepEqual([[3], [6], [9], [9, true], [18]].map((a) => roundName(makeRound(...a))), ['3-Hole Round', '6-Hole Round', 'Front 9', 'Back 9', '18-Hole Round']);
  const L = (a, d) => { const round = makeRound(...a); return shareText({ round, rec: recOf(round, d), mode: 'golfer', hero: 'daichi', streak: 9 }).split('\n'); };
  assert.deepEqual(L([3], [1, 0, -1]), ['⛳ Fairway Spirits', '3-Hole Round', 'Daichi • E (12/12)', '🟧⛳🐦', SITE]); assert.deepEqual(L([9, true], [1]).slice(1, 4), ['Back 9', 'Daichi • +9 (45/36)', '🟧'.repeat(9)]); const e = L([18], [0]); assert.deepEqual(e.slice(1), ['18-Hole Round', 'Daichi • E (72/72)', '⛳'.repeat(9), '⛳'.repeat(9), SITE]); assert.equal(tiles([4, 3, 5, 4, 4, 3], makeRound(6).holes), '⛳'.repeat(6));
});
await t('as the Course: Ren\'s score, and a broken Ren is a disaster, not an ace', () => {
  const round = makeRound(3), rec = [{ strokes: 1, broke: true, win: 1 }, { strokes: 4, over: true, win: 1 }, { strokes: 7, broke: true, win: 1 }]; assert.deepEqual(scoresOf(rec, round.holes), [6, 4, 7]); assert.deepEqual(shareText({ round, rec, mode: 'course', hero: 'hana' }).split('\n').slice(1, 4), ['3-Hole Round', 'Course vs Ren • +5 (17/12)', '🟥🟧🟥']);
  assert.match(shareText({ round: daily(EPOCH, 3), rec: recOf(round, [0]), mode: 'course', hero: 'hana', streak: 4 }), /^⛳ Fairway Spirits\nDaily #1 \(2026-12-25\) 🔥 4\nCourse vs Ren • /);
});
await t('a finished daily is saved once with its streak; a normal round leaves no trace', () => {
  const box = {}; globalThis.localStorage = { getItem: (k) => box[k] ?? null, setItem: (k, v) => { box[k] = v; } }; const round = daily(EPOCH, 3), game = { round, mode: 'golfer', hero: 'hana', rec: recOf(round, [0]) }; assert.deepEqual(wrapUp(game).stats, ["Today's best!", '🔥 1 day']); assert.deepEqual(wrapUp(game).stats, ['🔥 1 day']); const r2 = daily('2026-12-26', 3), w = wrapUp({ ...game, round: r2, rec: recOf(r2, [1]) }); assert.deepEqual(w.stats, ["Today's best!", '🔥 2 days']); assert.ok(w.text.includes('Daily #2 (2026-12-26) 🔥 2')); assert.deepEqual(bestOn(loadDaily(), EPOCH, 3, 'golfer').holes, round.holes.map((h) => h.par));
  const saved = box['fs-daily'], m = makeRound(3), x = wrapUp({ ...game, round: m, rec: recOf(m, [0]) }); assert.deepEqual(x.stats, []); assert.ok(!x.text.includes('🔥')); assert.equal(box['fs-daily'], saved); assert.ok(!(-20 < NO_BEST.golfer) && !(18 > NO_BEST.course)); delete globalThis.localStorage;
});
await t('sharing: the share sheet on touch, else the clipboard, else a textarea', async () => {
  const log = [], nav = (o) => Object.defineProperty(globalThis, 'navigator', { value: o, configurable: true }), clip = { writeText: async (s) => { log.push(['clip', s]); } }, deny = { writeText: async () => { throw new Error('denied'); } }, sheet = async (o) => { log.push(['share', o]); }, abort = async () => { throw Object.assign(new Error('x'), { name: 'AbortError' }); }, touch = (y) => { globalThis.matchMedia = () => ({ matches: y }); }; let can = true;
  globalThis.document = { activeElement: null, body: { append: () => {} }, createElement: () => ({ style: {}, focus() {}, setSelectionRange() {}, remove() { log.push(['gone']); } }), execCommand: () => can }; const go = async (o, y) => { log.length = 0; nav(o); touch(y); return share('hi'); };
  assert.equal(await go({ share: sheet, clipboard: clip }, true), 'shared'); assert.deepEqual(log, [['share', { title: 'Fairway Spirits', text: 'hi' }]]); assert.equal(await go({ share: sheet, clipboard: clip }, false), 'copied', 'a desktop just copies'); assert.deepEqual(log, [['clip', 'hi']]); assert.equal(await go({ share: abort, clipboard: clip }, true), 'copied', 'dismissed'); assert.deepEqual(log, [['clip', 'hi']]);
  assert.equal(await go({}, true), 'copied', 'no clipboard API'); assert.deepEqual(log, [['gone']]); can = false; assert.equal(await go({ clipboard: deny }, false), 'failed');
});
console.log(`${n} daily tests passed`);
