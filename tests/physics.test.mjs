// Course integrity, ball physics, aiming, AI and scoring rules, no browser needed.
// node tests/physics.test.mjs [hole ids... | rules]   With no arguments the holes are shared out over a few processes.
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process'; import { fileURLToPath } from 'node:url'; import { readFileSync } from 'node:fs';
import { HOLES as ALL, COURSE_PAR } from '../src/holes.js';
import { TREE } from '../src/terrain.js';
import { THEMES } from '../src/gfx.js';
import { treeGeo } from '../src/models.js';
import { portrait } from '../src/portraits.js';
import { LINES } from '../src/lines.js'; import { Voice } from '../src/voice.js';
import { LENGTHS, makeRound, loadBests, tuning, pickPower, golferRank, courseRank, evenish } from '../src/course.js';
import { World, POWERS } from '../src/world.js';
import { simulate, CLUBS, SURF, G, launch, step, makeBall } from '../src/physics.js';
import { rng } from '../src/util.js';
import { castPower, planNow, Spirit } from '../src/ai.js';
import { teeBall, playHole } from '../src/turn.js';
import { clearWorld, rangeOf, powerFor, landing, solveSpot, touch, gaugeSpeed, strikePass, canStrike } from '../src/aim.js';
import { holeCall, holeVoice } from '../src/holeout.js';
import { SIGNATURES, QUAKE, METER, SpiritMeter, swingCharge, landingCharge, holeCharge } from '../src/signatures.js';
import { DEEP_POWERS, MIRE, BLOOM_GAP, WELL, MISREAD, misread, undertow, castBlock, foeDeck, leanOf } from '../src/course-powers.js';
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
// ---- Signature Shots and the deeper powers, on every hole ----
const grow = (W, s) => { for (let i = 0; i < s * 30; i++) W.update(1 / 30); }, fly = (W, b, shot, each) => { const l = launch(makeBall(b.x, b.y, b.z), W, shot); let i = 0; while (l.mode !== 'done' && l.t < 26) { step(l, W); if (each && ++i % 4 === 0) each(l); } return l; };
for (const h of HOLES) t(`${h.id}: Signature Shots fly exactly as previewed`, () => {
  const W = new World(h), b = teeBall(W); castPower(W, 'gale', { dir: { x: 1, z: 0 } }); grow(W, 1.5); W.well(b.x, b.z - 150, 1, 16); W.bloom(b.x + 4, b.z - 165, 5.6); grow(W, 1.2);
  for (const sig of ['hana', 'daichi']) for (const club of ['driver', 'iron', 'wedge']) for (const [power, spinY, spinX] of [[1, 0, 0], [0.7, 1, -0.5]]) {
    const shot = { club, power, aim: 0.04, spinY, spinX, sig }, path = [], s = simulate(W, b, shot, path), l = fly(W, b, shot); assert.deepEqual([l.x, l.y, l.z, l.t, l.result], [s.b.x, s.b.y, s.b.z, s.b.t, s.b.result], `${sig} ${club}`); assert.deepEqual(path.slice(-3), [l.x, l.y, l.z], 'the drawn arc ends where the ball does'); assert.deepEqual(simulate(W, b, shot).b, s.b, 'and drawing it changes nothing');
  }
});
for (const h of HOLES) t(`${h.id}: Bunker Bloom never touches the green, however often it is cast or expanded`, () => {
  const W = new World(h), T = W.T, r = rng(9), p = T.pin, green = [], near = []; for (let x = -26; x <= 26; x += 1.3) for (let z = -26; z <= 26; z += 1.3) if (W.surface(p.x + x, p.z + z) === 'green') green.push([p.x + x, p.z + z]); assert.ok(green.length > 60);
  let cast = 0; for (let i = 0; i < 40; i++) { const a = r() * 6.28, d = r() * 22, c = castPower(W, 'bunker', { target: { x: p.x + Math.cos(a) * d, z: p.z + Math.sin(a) * d } }); if (c.ok) cast++; if (i % 8 === 0) near.push(...W.bunkers.map((b) => ({ ...b }))); if (i % 4 === 0) grow(W, 1.2); }
  assert.ok(cast > 20, `${cast} blooms landed`); near.push(...W.bunkers); for (const b of near) for (let a = 0; a < 6.28; a += 0.2) for (const k of [1, 0.6]) { const x = b.x + Math.cos(a) * (b.r + MIRE) * k, z = b.z + Math.sin(a) * (b.r + MIRE) * k; assert.ok(T.bilinear(T.green, x, z) > 0, 'sand and mire stay off the green'); }
  grow(W, 2); for (const [x, z] of green) assert.equal(W.surface(x, z), 'green'); assert.ok(W.bunkers.every((b) => b.r <= 8.5 && T.bilinear(T.green, b.x, b.z) >= b.r + MIRE + BLOOM_GAP - 1e-9));
  W.bunkers.push({ x: p.x, z: p.z, r: 6, grow: 1, target: 1 }); assert.equal(W.surface(p.x, p.z), 'green', 'even one forced onto the cup would not play as sand');
});
for (const h of HOLES) t(`${h.id}: Spirit Undertow stays off the green, lets every ball settle, and is deterministic`, () => {
  const W = new World(h), T = W.T, p = T.pin, r = rng(4); let n = 0, moved = 0;
  for (let i = 0; i < 6; i++) {
    const a = r() * 6.28, c = castPower(W, 'undertow', { target: { x: p.x + Math.cos(a) * i * 4, z: p.z + Math.sin(a) * i * 4 } }); if (!c.ok) continue; n++; for (let q = 0; q < 6.28; q += 0.2) assert.ok(T.bilinear(T.green, c.x + Math.cos(q) * WELL.r, c.z + Math.sin(q) * WELL.r) > 0, 'the pull never reaches the green'); grow(W, 1);
    for (let j = 0; j < 8; j++) { const q = r() * 6.28, d = 3 + r() * 9, x = c.x + Math.cos(q) * d, z = c.z + Math.sin(q) * d; if (W.surface(x, z) === 'water' || !T.inBounds(x, z)) continue; const go = () => { const b = makeBall(x, T.height(x, z), z); b.mode = 'roll'; b.vx = -Math.cos(q + 0.5) * 6; b.vz = -Math.sin(q + 0.5) * 6; while (b.mode !== 'done') step(b, W); return b; }; const b = go(), b2 = go(); assert.deepEqual([b.x, b.z, b.t], [b2.x, b2.z, b2.t]); assert.ok(b.t < 14 && b.result !== null, `settles (${b.t.toFixed(1)} s)`); const w = W.wells.splice(0), dry = go(); W.wells = w; if (Math.hypot(b.x - dry.x, b.z - dry.z) > 0.3) moved++; }
  }
  assert.ok(n >= 3 && W.wells.length <= WELL.max, `${n} wells`); assert.ok(moved > 5, `${moved} balls felt it`); grow(W, DEEP_POWERS.undertow.dur + 1); assert.equal(W.wells.length, 0, 'and it fades');
});
if (args.includes('rules')) {
// A flat, endless lawn to measure on.
const lawn = (surf = 'fairway', wind = { x: 0, z: 0 }) => ({ T: { height: () => 0, grad: (x, z, o) => Object.assign(o, { x: 0, z: 0 }), level: -99, pin: { x: 1e5, z: 1e5 }, inBounds: () => true, x0: -1e6, nx: 1e7 }, wind, rain: 0, wells: [], treesNear: () => null, surface: typeof surf === 'function' ? surf : () => surf }), FULL = ['driver', 'iron', 'wedge'], hit = (W, club, sig, o) => simulate(W, makeBall(), { club, power: 1, aim: 0, sig, ...o });
t('Spirit Meter: starts part full, caps at 100, arms freely, pays on the swing', () => {
  const m = new SpiritMeter(); assert.ok(m.value >= 35 && m.value <= 40); assert.equal(m.toggle(), false, 'nothing to arm yet'); assert.equal(m.armed, false); assert.equal(m.spend(), false); assert.equal(m.value, METER.start, 'a plain swing costs nothing');
  assert.equal(m.gain(30), false); assert.equal(m.gain(500), true, 'says when it fills'); assert.equal(m.value, 100); assert.equal(m.gain(10), false, 'but only once'); assert.equal(m.value, 100); m.gain(-50); assert.equal(m.value, 100, 'charging never drains');
  for (const on of [true, false, true, false]) { assert.equal(m.toggle(), true); assert.equal(m.armed, on); assert.equal(m.value, 100, 'arming is free and reversible'); } assert.equal(m.spend(), false); assert.equal(m.value, 100);
  m.toggle(); assert.equal(m.spend(), true); assert.deepEqual([m.value, m.armed], [0, false]); assert.equal(m.spend(), false); for (const bad of [NaN, undefined, -5]) { m.value = bad; assert.equal(m.value, 0); }
});
t('Spirit Meter: charges for good golf, fast enough for a three-hole round', () => {
  const S = (perfect, good, o) => swingCharge({ perfect, good, ...o }); assert.ok(S(true, true) >= 30 && S(true, true) <= 35 && S(false, true) >= 15 && S(false, true) <= 20); assert.equal(S(false, false), 0); assert.ok(S(true, true, { putt: true }) < S(true, true)); assert.equal(S(true, true, { signature: true }), 0, 'a Signature Shot never pays for the next');
  const L = (tag, strokes, par) => landingCharge({ tag, strokes, par }); assert.ok(L('fairway', 1, 4) >= 15 && L('fairway', 1, 4) <= 20); assert.ok(L('green', 2, 4) >= 15 && L('green', 2, 4) <= 20 && L('green', 3, 4) < L('green', 2, 4), 'greens in regulation'); assert.ok(L('pin', 2, 4) > L('green', 2, 4)); for (const k of ['water', 'ob']) assert.equal(L(k, 1, 4), 0); for (const k of ['sand', 'mire', 'rough', 'short']) assert.ok(L(k, 1, 4) < 10);
  const H = (strokes, par, putt = true) => holeCharge({ strokes, par, putt }); assert.ok(H(3, 4) >= 25 && H(2, 4) > H(3, 4) && H(2, 4) <= 40 && H(1, 3) >= H(2, 4)); assert.ok(H(4, 4, false) > H(4, 4)); assert.equal(H(6, 4), 0);
  // three tidy but unspectacular holes, and nothing but good (never perfect) swings
  const m = new SpiritMeter(); let shots = 0; const arm = () => { if (m.full) { m.toggle(); m.spend(); shots++; } }; for (const par of [4, 3, 5]) { for (let s = 1; s <= par; s++) { const putt = s > par - 2; if (!putt) arm(); m.gain(S(false, true, { putt })); if (!putt) m.gain(L(s === par - 2 ? 'green' : 'fairway', s, par)); } m.gain(H(par, par)); } assert.ok(shots >= 1 && shots <= 4, `${shots} in three holes`);
});
t('Gale-Piercer: no wind touches it, more carry, a flatter arc, and it sits down', () => {
  for (const club of FULL) for (const surf of ['fairway', 'green']) {
    const W = lawn(surf), a = hit(W, club), s = hit(W, club, 'hana'), carry = -s.land.z / -a.land.z; assert.ok(carry > 1.11 && carry < 1.16, `${club} carries ${carry.toFixed(3)}x`); assert.ok(s.apex < a.apex * 0.92, 'lower'); const run = (r) => Math.hypot(r.b.x - r.land.x, r.b.z - r.land.z); assert.ok(run(s) < 6 && run(s) < run(a) * 0.6, `${club} runs ${run(s).toFixed(1)} m on ${surf}, not ${run(a).toFixed(1)}`);
    for (const wind of [{ x: 14, z: 0 }, { x: -9, z: 11 }, { x: 0, z: -16 }]) { const g = hit(lawn(surf, wind), club, 'hana'); assert.deepEqual([g.b.x, g.b.z, g.apex], [s.b.x, s.b.z, s.apex], 'identical in a gale'); assert.ok(Math.hypot(hit(lawn(surf, wind), club).b.x - a.b.x, hit(lawn(surf, wind), club).b.z - a.b.z) > 5, 'which moves an ordinary shot'); }
  }
  const W = new World(ALL[1]), b = teeBall(W), shot = { club: 'iron', power: 0.8, aim: 0, sig: 'hana' }, calm = simulate(W, b, shot).b; castPower(W, 'gale', { dir: { x: 1, z: 0 } }); const l = fly(W, b, shot, () => W.update(4 / 120)); assert.deepEqual([l.x, l.z], [calm.x, calm.z], 'even when the Course casts mid-flight');
});
t('Earthshaker: more power, bites back, and breaks the ground it lands in', () => {
  for (const club of FULL) for (const surf of ['fairway', 'green']) { const W = lawn(surf), a = hit(W, club), s = hit(W, club, 'daichi'), carry = s.land.z / a.land.z, back = s.b.z - s.land.z; assert.ok(carry > 1.09 && carry < 1.13, `${club} carries ${carry.toFixed(3)}x`); assert.ok(back > 0.1 && back < 5, `${club} pulls back ${back.toFixed(2)} m on ${surf}`); assert.ok(a.b.z < a.land.z - 5, 'an ordinary one runs on'); }
  for (const surf of ['sand', 'mire', 'rough', 'jungle']) { const ev = [], W = lawn(surf), b = launch(makeBall(), W, { club: 'iron', power: 1, aim: 0, sig: 'daichi' }); W.surface = (x, z) => (-z > 30 ? surf : 'fairway'); while (b.mode !== 'done') step(b, W, (k, d) => ev.push([k, d])); const q = ev.filter((e) => e[0] === 'quake'); assert.equal(q.length, 1, 'one tremor'); assert.deepEqual(q[0][1], { surf, broke: true }); assert.equal(ev.find((e) => e[0] === 'bounce')[1].surf, 'fairway', `${surf} is broken before it can grab the ball`); assert.equal(b.crater.r, QUAKE.r); }
  const ok = hit(lawn('green'), 'iron', 'daichi').b; assert.equal(ok.crater, null, 'greens and fairways are left alone'); assert.equal(hit(lawn('water'), 'iron', 'daichi').result, 'water', 'and water is still water');
  // a real bloom: the lie is clean, the hazard crumbles, and only that one
  const W = new World(ALL[0]), b = teeBall(W), shot = { club: 'iron', power: 0.9, aim: 0, sig: 'daichi' }, L = simulate(W, b, shot).land; W.bloom(L.x, L.z, 5.6); W.bloom(L.x + 24, L.z, 5.6); grow(W, 1.5); const s = simulate(W, b, shot); assert.equal(W.surface(s.land.x, s.land.z), 'sand'); assert.ok(s.b.crater);
  const l = fly(W, b, shot); assert.deepEqual([l.x, l.z], [s.b.x, s.b.z]); assert.equal(W.cleared.length, 0, 'the world only changes once the ball is down'); const hitOne = W.shatter(l.crater); assert.equal(hitOne, W.bunkers[0]); assert.equal(W.surface(l.crater.x, l.crater.z), 'fairway'); grow(W, 2); assert.equal(W.bunkers.length, 1, 'the other bloom stands'); assert.equal(W.surface(l.x, l.z), 'fairway');
  W.shatter({ x: W.T.pin.x, z: W.T.pin.z, r: 3 }); assert.equal(W.surface(W.T.pin.x, W.T.pin.z), 'green');
});
t('Signature Shots are never putts, and an unknown one is an ordinary shot', () => { const W = lawn('green'), p = { club: 'putter', power: 0.5, range: 18, aim: 0 }; assert.deepEqual(simulate(W, makeBall(), { ...p, sig: 'hana' }).b, simulate(W, makeBall(), p).b); assert.deepEqual(hit(W, 'iron', 'nobody').b, hit(W, 'iron').b); assert.deepEqual(Object.keys(SIGNATURES).sort(), ['daichi', 'hana']); const C = clearWorld(lawn()), b = makeBall(); for (const sig of ['hana', 'daichi']) for (const club of FULL) { const s = { club, power: 0.5, aim: 0, sig }, R = rangeOf(C, b, s), o = solveSpot(C, b, s, { x: 0, z: -R.max * 0.7 }); assert.ok(o.e < R.max * 0.01, `${sig} ${club}: the target solver knows the shot`); assert.ok(R.max > rangeOf(C, b, { ...s, sig: null }).max * 1.08); } });
t('Undertow pull is bounded: weaker than any friction it meets, silent at the centre, tiring', () => {
  const W = lawn(), o = {}; W.wells = [{ x: 0, z: 0, r: WELL.r, k: 1, grow: 1 }, { x: 2, z: 0, r: WELL.r, k: 1, grow: 1 }]; let top = 0; for (let x = -12; x <= 12; x += 0.25) for (let z = -12; z <= 12; z += 0.5) if (undertow({ x, z, pulled: 0 }, W, o, false)) top = Math.max(top, Math.hypot(o.x, o.z)); assert.ok(top > 1.5 && top <= WELL.pull + 1e-9); for (const k of ['fairway', 'rough', 'mire', 'sand', 'jungle']) assert.ok(WELL.pull < SURF[k].mu * G, k);
  W.wells.length = 1; assert.ok(!undertow({ x: 0, z: 0 }, W, o, false)); undertow({ x: 0.05, z: 0, pulled: 0 }, W, o, false); assert.ok(Math.hypot(o.x, o.z) < 0.05); undertow({ x: 4, z: 0, pulled: 0 }, W, o, false); assert.ok(o.x < -1 && Math.abs(o.z) < 1e-9, 'toward the centre'); assert.ok(!undertow({ x: 4, z: 0, pulled: WELL.hold }, W, o, false), 'it lets go'); assert.ok(!undertow({ x: WELL.r + 0.1, z: 0, pulled: 0 }, W, o, false));
  // rolling past one bends toward it; high in the air nothing happens; a resting ball stays put
  const roll = (wells) => { const w = lawn(), b = makeBall(); w.wells = wells; b.mode = 'roll'; b.vz = -9; while (b.mode !== 'done') step(b, w); return b; }, a = roll([]), c = roll([{ x: 5, z: -12, r: WELL.r, k: 1, grow: 1 }]); assert.ok(c.x > 0.5 && c.x < 5 && a.x === 0, `bends ${c.x.toFixed(2)} m`); assert.ok(c.t < a.t + WELL.hold);
  const hi = makeBall(3, 40, 0); hi.mode = 'air'; step(hi, W); assert.equal(hi.pulled, 0); assert.equal(hi.vx, 0);
});
t('Mirage Mist only clouds the reading, by a bounded amount, and lifts', () => {
  const r = rng(8); let side = 0; for (let i = 0; i < 4000; i++) for (const club of ['driver', 'putter']) { const k = club === 'putter' ? MISREAD.putt : 1, s = misread({ club, aim: 0.3, power: 0.8 }, r), d = Math.abs(s.aim - 0.3); assert.ok(d >= MISREAD.aimMin * k - 1e-12 && d <= MISREAD.aimMax * k + 1e-12 && Math.abs(s.power / 0.8 - 1) <= MISREAD.power * k + 1e-12); side += Math.sign(s.aim - 0.3); } assert.ok(Math.abs(side) < 400, 'either way'); assert.ok(MISREAD.aimMax < 0.06, 'under three and a half degrees');
  const W = new World(ALL[0]), b = teeBall(W), shot = { club: 'iron', power: 1, aim: 0 }, v = W.version, a = simulate(W, b, shot).b; assert.ok(castPower(W, 'mist', {}).ok); grow(W, 1); assert.ok(W.misted && W.fog === 1); assert.equal(W.version, v, 'nothing for Ren to plan around'); W.wind = { ...W.baseWind }; assert.deepEqual([simulate(W, b, shot).b.x, simulate(W, b, shot).b.z], [a.x, a.z], 'the ball never sees it'); grow(W, DEEP_POWERS.mist.dur + 1); assert.ok(!W.misted && W.fog === 0);
});
t('the deeper powers: prices, when they can be cast, and a fair AI Course', () => {
  const s = new Spirit({ start: 100 }); for (const id of ['mist', 'undertow']) { assert.ok(s.can(id)); s.spend(id); assert.ok(!s.can(id)); } assert.equal(s.energy, 100 - DEEP_POWERS.mist.cost - DEEP_POWERS.undertow.cost); assert.ok(s.cost('undertow', true) > s.cost('undertow')); s.update(20); assert.ok(s.can('mist') && s.can('undertow')); assert.deepEqual(Object.values(POWERS).map((p) => p.key), ['1', '2', '3', '4', '5', '6', '7']);
  assert.ok(castBlock('mist', { fly: true }) && castBlock('mist', { misted: true }) && !castBlock('mist', {})); assert.ok(castBlock('undertow', { putting: true }) && !castBlock('undertow', { fly: true })); assert.equal(castBlock('gale', { fly: true, putting: true }), '');
  const r = rng(2), share = (hi) => { let n = 0; for (let i = 0; i < 2000; i++) n += foeDeck(hi, 'aim', false, new Set(), r).length > 0; return n / 2000; }; assert.equal(share(0) + share(1), 0, 'the first two holes stay gentle'); assert.ok(share(4) > 0.15 && share(4) < 0.45 && share(9) > 0.65 && share(17) < 0.95, 'the back nine leans on them'); assert.deepEqual(foeDeck(12, 'aim', true, new Set(), () => 0), [], 'never against a putt'); assert.deepEqual(foeDeck(12, 'aim', false, new Set(['mist', 'undertow']), () => 0), [], 'each once a hole'); for (const h of ALL.slice(9)) assert.ok(leanOf(h).some((p) => DEEP_POWERS[p]), h.id); for (const h of ALL) for (const p of leanOf(h)) assert.ok(POWERS[p]);
  for (const w of ['spirit', 'ren', 'daichi']) for (const id of ['mist', 'undertow']) assert.ok(LINES[w][id].length > 1, `${w} on ${id}`); for (const w of ['hana', 'daichi']) assert.ok(LINES[w].spirit.length > 1);
});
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
t('"clever course" is said once a round, loaded or not, and never uses its turn up in silence', () => {
  for (const loaded of [true, false]) {
    const heard = [], E = { ctx: { state: 'running', currentTime: 0 }, bus: {}, voice: true, muted: false, duck() {}, tone() {}, clip: (k) => { heard.push(k); return loaded ? { d: 1.4, g: { gain: { setTargetAtTime() {} } }, s: { stop() {} } } : null; } }, V = new Voice(E), say = (w, k) => { E.ctx.currentTime += 60; V.quiet = 0; V.rnd = () => 0; return V.say(w, k); }; // a minute apart, so the usual gap is never what keeps it quiet
    V.rnd = () => 0; for (const off of [{ muted: true }, { voice: false }]) { Object.assign(E, off); assert.equal(say('ren', 'hazard'), false); Object.assign(E, { muted: false, voice: true }); }
    for (let round = 0; round < 3; round++) {
      V.newRound(); heard.length = 0; const said = Array.from({ length: 40 }, () => say('ren', 'hazard')); assert.ok(said[0]); assert.equal(heard.filter((k) => k === 'ren-hazard').length, 1); assert.ok(said.filter(Boolean).length >= 1);
      assert.ok(say('ren', 'birdie') && say('ren', 'birdie')); assert.ok(!heard.slice(heard.lastIndexOf('ren-hazard') + 1).includes('ren-hazard'), 'other lines do not bring it back'); for (const w of ['hana', 'daichi']) assert.ok(say(w, 'hazard') && say(w, 'hazard'), `${w} has other words, and keeps them`); assert.equal(heard.filter((k) => k === 'ren-hazard').length, 1);
    }
  }
});
t('every audio clip is listed and on disk', () => { const src = readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8'), files = [...src.matchAll(/'([\w-]+)': '\.\/audio\/([\w-]+)\.mp3'/g)]; assert.equal(files.length, 17); for (const [, key, file] of files) { assert.equal(key, file); assert.ok(readFileSync(new URL(`../audio/${file}.mp3`, import.meta.url)).length > 1000, file); } for (const who of ['hana', 'daichi', 'ren']) { for (const name of [...[2, 3, 4, 5].map((i) => `${who}-hazard-${i}`), ...[1, 2, 3, 4].map((i) => `${who}-course-${i}`), ...[1, 2, 3].map((i) => `${who}-great-${i}`)]) { const f = new URL(`../audio/${name}.mp3`, import.meta.url); assert.ok(readFileSync(f).length > 1000, name); } } });
t('club carries hold their order', () => assert.ok(CLUBS.driver.carry > CLUBS.iron.carry && CLUBS.iron.carry > CLUBS.wedge.carry));
t('spirit energy, cooldowns and rush pricing', () => { const s = new Spirit({ start: 100 }); assert.ok(s.cost('bunker', true) > s.cost('bunker')); s.spend('gale'); assert.ok(!s.can('gale')); s.update(POWERS.gale.cd); assert.ok(s.can('gale')); });
}
console.log(`${n} passed`);
