// Course integrity, ball physics, aiming, AI and scoring rules, no browser needed.
// node tests/physics.test.mjs [hole ids... | rules]   With no arguments the holes are shared out over a few processes.
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process'; import { fileURLToPath } from 'node:url'; import { readFileSync } from 'node:fs';
import { HOLES as ALL, COURSE_PAR } from '../src/holes.js';
import { TREE } from '../src/terrain.js';
import { THEMES } from '../src/gfx.js';
import { treeGeo } from '../src/models.js';
import { portrait } from '../src/portraits.js';
import { LINES } from '../src/lines.js';
import { LENGTHS, makeRound, loadBests, tuning, pickPower, golferRank, courseRank, evenish } from '../src/course.js';
import { World, POWERS } from '../src/world.js';
import { simulate, CLUBS, launch, step, makeBall } from '../src/physics.js';
import { rng } from '../src/util.js';
import { castPower, planNow, Spirit } from '../src/ai.js';
import { teeBall, playHole } from '../src/turn.js';
import { clearWorld, rangeOf, powerFor, landing, solveSpot, touch, gaugeSpeed, strikePass, canStrike } from '../src/aim.js';
import { holeCall, holeVoice } from '../src/holeout.js';
const args = process.argv.slice(2);
if (!args.length) {
  const jobs = [['rules'], ...[0, 1, 2, 3, 4, 5].map((k) => ALL.filter((_, i) => i % 6 === k).map((h) => h.id))], res = await Promise.all(jobs.map((j) => new Promise((ok) => execFile(process.execPath, [fileURLToPath(import.meta.url), ...j], { maxBuffer: 1e7 }, (e, out, err) => ok({ e, out, err })))));
  let sum = 0; for (const r of res) { process.stdout.write(r.out.replace(/^(\d+) passed\n$/m, (_, k) => { sum += +k; return ''; })); process.stderr.write(r.err); }
  const bad = res.filter((r) => r.e).length; console.log(bad ? `FAILED: ${bad} of ${jobs.length} physics groups` : `${sum} physics tests passed`); process.exit(bad ? 1 : 0);
}
for (const a of args) assert.ok(a === 'rules' || ALL.some((h) => h.id === a), `unknown hole "${a}"`);
const HOLES = ALL.filter((h) => args.includes(h.id));
let n = 0; const t = (name, f) => { f(); n++; console.log('ok  ' + name); };
for (const h of HOLES) {
  const W = new World(h), b = teeBall(W), T = W.T;
  t(`${h.id}: tee, pin and greens are sane`, () => {
    assert.equal(W.surface(b.x, b.z), 'fairway'); assert.equal(W.surface(T.pin.x, T.pin.z), 'green');
    assert.ok(T.height(b.x, b.z) > T.level + 0.5); assert.ok(T.height(T.pin.x, T.pin.z) > T.level + 0.3);
    assert.ok(W.trees.length > 10); for (const v of T.h) assert.ok(Number.isFinite(v));
  });
  t(`${h.id}: simulation is deterministic and matches a live ball`, () => {
    const shot = { club: 'iron', power: 0.9, aim: 0.05 }, s = simulate(W, b, shot), l = launch(makeBall(b.x, b.y, b.z), W, shot);
    while (l.mode !== 'done' && l.t < 26) step(l, W); assert.equal(l.x, s.b.x); assert.equal(l.z, s.b.z);
  });
  t(`${h.id}: hazards rise where cast, never on the green`, () => {
    const c = castPower(W, 'bunker', { target: T.pin, dir: { x: 1, z: 0 }, avoid: b }); assert.ok(c.ok);
    for (let i = 0; i < 90; i++) W.update(1 / 30);
    assert.equal(W.surface(c.x, c.z), 'sand'); assert.equal(W.surface(T.pin.x, T.pin.z), 'green');
  });
  t(`${h.id}: green warp tilts then settles back exactly`, () => {
    const x = T.pin.x + 5, z = T.pin.z, h0 = T.height(x, z); castPower(W, 'warp', { dir: { x: 1, z: 0 } });
    for (let i = 0; i < 60; i++) W.update(1 / 30); assert.ok(T.height(x, z) < h0 - 0.15);
    for (let i = 0; i < 400; i++) W.update(1 / 30); assert.ok(Math.abs(T.height(x, z) - h0) < 1e-4);
  });
  t(`${h.id}: gale changes a drive, planner finds a dry line`, () => {
    const shot = { club: 'iron', power: 1, aim: 0 }, a = simulate(W, b, shot).b.x; castPower(W, 'gale', { dir: { x: 1, z: 0 } });
    for (let i = 0; i < 40; i++) W.update(1 / 30); assert.ok(simulate(W, b, shot).b.x > a + 4);
    const W2 = new World(h); const p = planNow(W2, teeBall(W2)); assert.equal(p.result, 'rest');
  });
}
for (const h of HOLES) t(`${h.id}: the planner always finds a shot, from any lie`, () => {
  const W = new World(h), r = rng(5), T = W.T; let k = 0; castPower(W, 'growth', { target: { x: 0, z: -60 }, dir: { x: 1, z: 0 } }); for (let i = 0; i < 60; i++) W.update(1 / 30);
  for (const [x, z] of [[0, -60], ...Array.from({ length: 400 }, () => [r.range(h.bounds.x0 + 6, h.bounds.x1 - 6), -r.range(h.bounds.d0 + 6, h.bounds.d1 - 6)])]) {
    if (k >= 14) break; if (!T.inBounds(x, z) || W.surface(x, z) === 'water') continue; k++;
    const p = planNow(W, makeBall(x, T.height(x, z), z)); assert.ok(p.shot.club && p.shot.power > 0 && p.path.length > 3);
  }
  assert.ok(k >= 14);
});
for (const h of HOLES) t(`${h.id}: a chosen target spot is reached from the tee and on the green`, () => {
  const W = new World(h), C = clearWorld(W), T = W.T, near = makeBall(T.pin.x + 1, T.height(T.pin.x + 1, T.pin.z + 6), T.pin.z + 6); C.wind = { x: 3, z: 1 };
  for (const [club, b, tol] of [['driver', teeBall(W), 0.04], ['iron', teeBall(W), 0.05], ['wedge', teeBall(W), 0.05], ['putter', near, 0.08]]) {
    const s = { club, power: 0.5, aim: 0, range: 18 }, R = rangeOf(C, b, s), miss = [];
    for (const k of [0.35, 0.5, 0.65, 0.8]) for (const a of [-0.15, 0, 0.15]) { const d = R.max * k, o = solveSpot(C, b, s, { x: b.x + Math.sin(a) * d, z: b.z - Math.cos(a) * d }); assert.ok(o.power >= 0.05 && o.power <= 1); miss.push(o.e / d); }
    miss.sort((x, y) => x - y); assert.ok(miss[6] < tol, `${club} misses by ${miss[6]}`); // cliffs and water leave a few spots no shot can stop on
    assert.equal(powerFor(C, b, s, 999), 1); assert.equal(powerFor(C, b, s, 0), 0.05); assert.ok(landing(C, b, { ...s, power: 0.8 }).d > landing(C, b, { ...s, power: 0.3 }).d);
  }
});
for (const h of HOLES) t(`${h.id}: can be finished, without hazards on the green or a pin on a cliff`, () => {
  const W = new World(h), T = W.T, g = {}; T.grad(T.pin.x, T.pin.z, g, 1.5); assert.ok(Math.hypot(g.x, g.z) < 0.07, 'the cup sits on fair ground');
  let steep = 0; for (let x = -4; x <= 4; x++) for (let z = -4; z <= 4; z++) if (x * x + z * z < 16) { T.grad(T.pin.x + x, T.pin.z + z, g, 1); steep = Math.max(steep, Math.hypot(g.x, g.z)); } assert.ok(steep < 0.085, `a missed putt can stop near the cup (${(steep * 100).toFixed(1)}% slope)`);
  for (let a = 0; a < 6.28; a += 0.3) assert.equal(W.surface(T.pin.x + Math.cos(a) * 5, T.pin.z + Math.sin(a) * 5), 'green');
  const s = [1, 2, 3].map((q) => playHole(h, 'none', q * 11).strokes); assert.ok(Math.min(...s) <= h.par && Math.max(...s) < h.par + 4, `${h.id}: ${s}`);
});
if (args.includes('rules')) {
t('eighteen holes, par 72, every one distinct and fully dressed', () => {
  assert.equal(ALL.length, 18); assert.equal(COURSE_PAR, 72); assert.deepEqual(ALL.map((h) => h.par), [4, 3, 5, 4, 4, 3, 4, 4, 5, 4, 5, 3, 4, 4, 3, 4, 4, 5]);
  for (const k of ['id', 'name', 'jp', 'seed', 'intro']) assert.equal(new Set(ALL.map((h) => h[k])).size, 18, k); assert.equal(new Set(ALL.map((h) => h.spirit.form)).size, 18); assert.equal(new Set(ALL.map((h) => h.spirit.title)).size, 18);
  assert.equal(new Set(ALL.map((h) => portrait('spirit', 'calm', h.spirit.form))).size, 18, 'eighteen looks for the Course'); { const css = readFileSync(new URL('../style.css', import.meta.url), 'utf8'), js = readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8'); for (const h of ALL.slice(1)) { assert.ok(css.includes(`.pt.${h.spirit.form}{`), `${h.id} portrait backdrop`); assert.match(js, new RegExp(`\\b${h.id}: \\[\\d+, \\[`), `${h.id} music`); } }
  for (const k of ['skyTop', 'fog', 'water']) assert.equal(new Set(ALL.map((h) => String(THEMES[h.id][k]))).size, 18, `${k} differs`);
  for (const h of ALL) {
    const th = THEMES[h.id]; assert.ok(h.name.length <= 17, 'fits the HUD plate'); assert.ok(LINES.spirit.greet[h.spirit.form] && LINES.daichi.greet[h.spirit.form], `${h.id} greetings`); assert.ok(portrait('spirit', 'power', h.spirit.form).includes('svg'));
    for (const k of [...h.trees, h.grow]) { assert.ok(TREE[k], k); for (const v of treeGeo(k, true).attributes.position.array) assert.ok(Number.isFinite(v), k); } for (const k of th.outer || []) assert.ok(TREE[k], k); assert.ok(th.amb.length === 4 && th.map && th.tee && th.fl.length); for (const p of h.favours) assert.ok(POWERS[p], p);
    const L = Math.hypot(...h.pin), [lo, hi] = { 3: [130, 200], 4: [300, 400], 5: [430, 520] }[h.par]; assert.ok(L > lo && L < hi, `${h.id} is ${L} m for a par ${h.par}`);
  }
});
t('the course gets harder hole by hole from 1 to 18, and each hole has its own habits', () => {
  const a = ALL.map((_, i) => tuning(i)); for (let i = 1; i < 18; i++) { for (const k of ['energy', 'regen', 'rate', 'power', 'skill']) assert.ok(a[i][k] > a[i - 1][k], k); assert.ok(a[i].ready < a[i - 1].ready); } assert.ok(a[17].power < 1.25 && a[17].skill < 1.25 && a[17].ready > 0.75, 'hard, never absurd'); assert.ok(a[0].power < 1 && a[8].power > 1 && Math.abs(a[4].skill - 1) < 0.05);
  const r = rng(3), n = { gale: 0, bunker: 0, growth: 0 }; for (let i = 0; i < 3000; i++) n[pickPower(['gale', 'bunker', 'growth'], ['bunker'], r)]++; assert.ok(n.bunker > n.gale * 2 && n.gale > 200); assert.equal(pickPower([], ['gale']), null); assert.equal(pickPower(['gale'], ['warp'], r), 'gale');
});
t('rounds of 3, 6, 9 and 18 holes', () => {
  assert.deepEqual(LENGTHS, [3, 6, 9, 18]); const R = [[3], [6], [9], [9, true], [18]].map((a) => makeRound(...a)); assert.deepEqual(R.map((r) => [r.id, r.from, r.holes.length, r.par]), [['3', 0, 3, 12], ['6', 0, 6, 23], ['9f', 0, 9, 36], ['9b', 9, 9, 36], ['18', 0, 18, 72]]);
  assert.equal(R[3].holes[0], ALL[9]); assert.equal(R[3].holes[8], ALL[17]); for (const r of R) assert.equal(r.holes.length, r.len); assert.equal(new Set(R.map((r) => r.label)).size, 5);
  assert.equal(makeRound(18, true).from, 0, 'only a nine has a back'); for (const bad of [0, 7, null, undefined, '9', NaN, {}]) assert.equal(makeRound(bad).id, '9f', 'a bad saved length falls back');
});
t('ranks scale with the round', () => {
  assert.deepEqual([-9, -6, -5, -2, 0, 3, 4, 11, 12].map((d) => golferRank(d)).join(''), 'SSAABBCCD'); assert.deepEqual([[9, 0], [7, 1], [5, 2], [4, 3], [3, 3], [2, 5]].map(([w, l]) => courseRank(w, l)).join(''), 'SSABCD');
  assert.deepEqual([-12, -11, -4, 0, 6, 7, 22, 23].map((d) => golferRank(d, 18)).join(''), 'SAABBCCD'); assert.deepEqual([-2, -1, 0, 1, 2, 4, 5].map((d) => golferRank(d, 3)).join(''), 'SABBCCD'); assert.deepEqual([[18, 0], [13, 1], [8, 2], [7, 6], [5, 5], [1, 3]].map(([w, l]) => courseRank(w, l, 18)).join(''), 'SSABCD'); assert.deepEqual([[3, 0], [2, 0], [2, 1], [1, 1], [0, 1]].map(([w, l]) => courseRank(w, l, 3)).join(''), 'SABCD');
  for (const n of LENGTHS) { let o = 0; for (let d = -30; d < 40; d++) { const k = 'SABCD'.indexOf(golferRank(d, n)); assert.ok(k >= o); o = k; } assert.equal(golferRank(evenish(n), n), 'B'); assert.equal(courseRank(n, 0, n), 'S', 'a sweep is always an S'); }
});
t('best scores are kept per round, and old ones carry over', () => {
  const get = (o) => (k, d) => o[k] ?? d; assert.deepEqual(loadBests(get({})), {}); assert.deepEqual(loadBests(get({ 'fs-best9': { golfer: -2, course: 5 }, 'fs-best': { golfer: 1 } })), { '9f': { golfer: -2, course: 5 }, 3: { golfer: 1 } }); assert.deepEqual(loadBests(get({ 'fs-bests': { 18: { golfer: 4 } }, 'fs-best9': { golfer: -2 } })), { 18: { golfer: 4 } });
});
t('gauge slows with club and distance, and the strike pass is fair', () => {
  const v = (c, p, m) => gaugeSpeed(touch(c, p, m)); assert.equal(v('driver', 1, 218), 0.95); assert.ok(v('iron', 1, 152) > v('wedge', 1, 88)); assert.ok(v('wedge', 1, 88) > v('wedge', 0.5, 44)); assert.ok(v('wedge', 0.5, 44) >= v('wedge', 0.2, 18)); assert.ok(v('wedge', 0.3, 26) < 0.45 && v('putter', 0.5, 6) < 0.45); assert.ok(v('iron', 0.35, 50) < v('iron', 1, 152) * 0.75);
  for (const [c, l, m] of [['wedge', 0.1, 9], ['wedge', 0.5, 44], ['putter', 0.4, 5], ['driver', 1, 218]]) { const s = strikePass(l, v(c, l, m)); assert.ok(s.hold + l / s.v > 0.7, `${c} ${l}`); }
  assert.ok(!canStrike(0.2, 0.2, 0.05, 0.05)); assert.ok(canStrike(0.02, 0.2, 0.05, 0.6)); assert.ok(!canStrike(0.6, 1, 0.05, 0.5));
});
t('hole-out callouts match the score and the shot', () => {
  const c = (strokes, par, club = 'putter', metres = 3, course) => holeCall({ strokes, par, club, metres, course }, () => 0), T = (...a) => c(...a).text;
  for (const par of [3, 4, 5]) { assert.equal(T(1, par, 'iron', 150), 'HOLE IN ONE!'); assert.equal(T(par, par), 'PAR!'); assert.equal(T(par - 1, par), 'BIRDIE!'); assert.equal(T(par + 1, par), 'BOGEY'); assert.equal(T(par + 2, par), 'DOUBLE BOGEY'); assert.equal(T(par, par, 'wedge', 12), 'CHIP-IN!'); }
  assert.equal(T(2, 4, 'wedge', 20), 'EAGLE!'); assert.equal(T(3, 5), 'EAGLE!'); assert.equal(T(2, 5, 'driver', 210), 'ALBATROSS!'); assert.equal(T(3, 4, 'iron', 120), 'HOLED OUT!'); assert.equal(T(8, 4), 'PLUS 4');
  const h = [c(5, 4), c(4, 4), c(3, 4), c(2, 4), c(1, 4)].map((o) => o.hype); assert.deepEqual(h, [0, 1, 2, 3, 4]); assert.ok(c(3, 4, 'wedge', 9).hype > c(3, 4).hype); assert.equal(c(4, 4, 'putter', 3, true).sub, 'Hole halved'); assert.equal(c(3, 4, 'putter', 3, true).sub, 'Ren takes the hole');
});
t('hole-out voice lines match the score', () => {
  const v = (strokes, par, club = 'putter', metres = 3) => holeVoice(holeCall({ strokes, par, club, metres }), strokes);
  for (const par of [3, 4, 5]) assert.equal(v(1, par, 'iron', 150), 'hio'); assert.equal(v(2, 4), 'eagle'); assert.equal(v(2, 5, 'driver', 210), 'eagle'); assert.equal(v(3, 4), 'birdie'); assert.equal(v(4, 4, 'wedge', 12), 'birdie'); for (const s of [4, 5, 7]) assert.equal(v(s, 4), null);
});
t('every audio clip is listed and on disk', () => { const src = readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8'), files = [...src.matchAll(/'([\w-]+)': '\.\/audio\/([\w-]+)\.mp3'/g)]; assert.equal(files.length, 17); for (const [, key, file] of files) { assert.equal(key, file); assert.ok(readFileSync(new URL(`../audio/${file}.mp3`, import.meta.url)).length > 1000, file); } });
t('club carries hold their order', () => assert.ok(CLUBS.driver.carry > CLUBS.iron.carry && CLUBS.iron.carry > CLUBS.wedge.carry));
t('spirit energy, cooldowns and rush pricing', () => { const s = new Spirit({ start: 100 }); assert.ok(s.cost('bunker', true) > s.cost('bunker')); s.spend('gale'); assert.ok(!s.can('gale')); s.update(POWERS.gale.cd); assert.ok(s.can('gale')); });
}
console.log(`${n} passed`);
