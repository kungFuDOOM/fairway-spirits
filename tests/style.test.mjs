// Golfer play styles: Hana's forgiving swing, Daichi's extra distance, and the places that must stay as they were.
// node tests/style.test.mjs
import assert from 'node:assert/strict';
import { HOLES } from '../src/holes.js';
import { World } from '../src/world.js';
import { simulate, CLUBS, launch, makeBall, step } from '../src/physics.js';
import { clearWorld, rangeOf, landing, solveSpot } from '../src/aim.js';
import { planNow } from '../src/ai.js';
import { teeBall } from '../src/turn.js';
import { STYLES, carryMul, zoneMul, clubCarry } from '../src/style.js';
import { encode, decode } from '../src/pvp.js';

let n = 0; const t = (name, f) => { f(); n++; console.log('ok  ' + name); };
const lawn = (surf = 'fairway') => ({ T: { height: () => 0, grad: (x, z, o) => Object.assign(o, { x: 0, z: 0 }), level: -99, pin: { x: 1e5, z: 1e5 }, inBounds: () => true, x0: -1e6, nx: 1e7 }, wind: { x: 0, z: 0 }, rain: 0, wells: [], treesNear: () => null, surface: () => surf });
const hit = (style, club = 'driver', power = 1, extra = {}) => simulate(lawn(), makeBall(), { club, power, aim: 0, style, ...extra });
const carry = (r) => Math.hypot(r.land.x, r.land.z);

t('styles stay modest, and neither golfer is worse than the old shared swing', () => {
  assert.equal(STYLES.hana.carry, 1); assert.equal(STYLES.daichi.zone, 1);
  assert.ok(STYLES.hana.zone > 1 && STYLES.hana.zone <= 1.1, `Hana zone ${STYLES.hana.zone}`);
  assert.ok(STYLES.daichi.carry > 1 && STYLES.daichi.carry <= 1.1, `Daichi carry ${STYLES.daichi.carry}`);
  assert.ok(STYLES.hana.hint.length <= 16 && STYLES.daichi.hint.length <= 16);
  assert.equal(carryMul({ club: 'driver' }), 1); assert.equal(carryMul({ club: 'putter', style: 'daichi' }), 1);
  assert.equal(zoneMul('hana', 'putter'), 1); assert.equal(zoneMul('daichi', 'driver'), 1); assert.equal(zoneMul('ren', 'iron'), 1);
  assert.equal(clubCarry(CLUBS.driver.carry, 'hana'), CLUBS.driver.carry); assert.equal(clubCarry(CLUBS.driver.carry, null), CLUBS.driver.carry);
});

t('Hana matches today\'s distances; Daichi carries a little farther on every full club', () => {
  for (const club of ['driver', 'iron', 'wedge']) {
    const plain = carry(hit(null, club)), hana = carry(hit('hana', club)), daichi = carry(hit('daichi', club));
    assert.ok(Math.abs(hana - plain) < 0.05, `${club}: Hana ${hana} vs today ${plain}`);
    const k = daichi / plain; assert.ok(k > 1.05 && k < 1.09, `${club}: Daichi carries ${k.toFixed(3)}x`);
    assert.ok(clubCarry(CLUBS[club].carry, 'daichi') > CLUBS[club].carry);
  }
});

t('putts, Ren, and unknown styles keep today\'s flight', () => {
  const putt = { club: 'putter', power: 0.55, aim: 0.1, range: 18 };
  assert.deepEqual(simulate(lawn('green'), makeBall(), { ...putt, style: 'hana' }).b, simulate(lawn('green'), makeBall(), putt).b);
  assert.deepEqual(simulate(lawn('green'), makeBall(), { ...putt, style: 'daichi' }).b, simulate(lawn('green'), makeBall(), putt).b);
  assert.deepEqual(hit('ren').b, hit(null).b); assert.deepEqual(hit('nobody').b, hit(null).b);
  const W = lawn(), a = launch(makeBall(), W, { club: 'iron', power: 0.8, aim: 0 }), b = launch(makeBall(), W, { club: 'iron', power: 0.8, aim: 0, style: 'hana' });
  assert.deepEqual([a.vx, a.vy, a.vz], [b.vx, b.vy, b.vz]);
});

t('the same styled shot is deterministic, including after a network round trip', () => {
  const shot = { club: 'driver', power: 0.92, aim: 0.04, range: 60, spinX: 0, spinY: 0.2, curve: 0, style: 'daichi' };
  const W = new World(HOLES[0]), ball = teeBall(W), end = simulate(W, ball, shot).b;
  const packed = decode(encode('shot', { stroke: 1, x: ball.x, z: ball.z, power: 40, shot, grade: { perfect: true, good: true, spirit: false, err: 0 }, end: { x: end.x, z: end.z, result: end.result || 'rest' } }));
  assert.equal(packed.shot.style, 'daichi');
  const again = simulate(W, ball, packed.shot).b; assert.deepEqual([again.x, again.z, again.result], [end.x, end.z, end.result]);
  const live = launch(makeBall(ball.x, ball.y, ball.z), W, packed.shot); while (live.mode !== 'done') step(live, W);
  assert.deepEqual([live.x, live.z], [end.x, end.z]);
  assert.equal(decode({ t: 'shot', stroke: 1, x: 0, z: 0, power: 1, shot: { ...shot, style: 'ren' }, grade: { perfect: true, good: true, spirit: false, err: 0 }, end: { x: 0, z: 0, result: 'rest' } }), null);
});

t('aim preview, Scout solver and power marks follow each golfer\'s distances', () => {
  const C = clearWorld(lawn()), b = makeBall();
  for (const club of ['driver', 'iron', 'wedge']) {
    const plain = rangeOf(C, b, { club, power: 1, aim: 0 }), hana = rangeOf(C, b, { club, power: 1, aim: 0, style: 'hana' }), daichi = rangeOf(C, b, { club, power: 1, aim: 0, style: 'daichi' });
    assert.ok(Math.abs(hana.max - plain.max) < 0.05, `${club} Hana preview`);
    assert.ok(daichi.max > plain.max * 1.05 && daichi.max < plain.max * 1.09, `${club} Daichi preview ${daichi.max} vs ${plain.max}`);
    const want = plain.max * 0.72, spot = { x: 0, z: -want };
    for (const style of ['hana', 'daichi']) {
      const o = solveSpot(C, b, { club, power: 0.5, aim: 0, style }, spot);
      assert.ok(o.e < want * 0.02, `${style} ${club} lands on the Scout target`);
      const L = landing(C, b, { club, power: o.power, aim: o.aim, style });
      assert.ok(Math.abs(L.d - o.land.d) < 0.05);
    }
    const far = solveSpot(C, b, { club, power: 0.5, aim: 0, style: 'daichi' }, { x: 0, z: -plain.max * 1.03 });
    assert.ok(far.land.d > plain.max * 1.01, `${club}: Daichi can still reach past today's max`);
  }
  const putt = rangeOf(clearWorld(lawn('green')), makeBall(), { club: 'putter', power: 1, aim: 0, range: 18, style: 'daichi' });
  assert.ok(Math.abs(putt.max - rangeOf(clearWorld(lawn('green')), makeBall(), { club: 'putter', power: 1, aim: 0, range: 18 }).max) < 1e-6);
});

t('the caddie plans with the golfer\'s own distances, and Ren stays unstyled', () => {
  const W = new World(HOLES[0]), ball = teeBall(W);
  const ren = planNow(W, ball), hana = planNow(W, ball, 1, 'hana'), daichi = planNow(W, ball, 1, 'daichi');
  assert.equal(ren.shot.style, undefined); assert.equal(hana.shot.style, 'hana'); assert.equal(daichi.shot.style, 'daichi');
  const reach = (p) => rangeOf(clearWorld(W), ball, { club: 'driver', power: 1, aim: 0, style: p.shot.style }).max;
  assert.ok(Math.abs(reach(hana) - reach(ren)) < 0.2); assert.ok(reach(daichi) > reach(hana) * 1.05);
});

t('both golfers can still play a dry tee shot on every hole, and Hana still flies as today', () => {
  for (const h of HOLES) {
    const W = new World(h), ball = teeBall(W), aim = Math.atan2(W.T.pin.x - ball.x, -(W.T.pin.z - ball.z));
    const hanaDrive = simulate(W, ball, { club: 'driver', power: 1, aim, style: 'hana' });
    const plain = simulate(W, ball, { club: 'driver', power: 1, aim });
    assert.ok(Math.hypot(hanaDrive.b.x - plain.b.x, hanaDrive.b.z - plain.b.z) < 0.05, `${h.id}: Hana still flies as today`);
    for (const style of ['hana', 'daichi']) {
      const plan = planNow(W, ball, 1, style);
      assert.ok(plan.result !== 'water' && plan.result !== 'ob', `${h.id} ${style} tee plan ended ${plan.result}`);
      const flew = Math.hypot(plan.land.x - ball.x, plan.land.z - ball.z);
      assert.ok(flew > 40, `${h.id} ${style} tee shot only carried ${flew.toFixed(1)} m`);
    }
  }
});

console.log(`${n} passed`);
