import assert from 'node:assert/strict';
import { HOLES } from '../src/holes.js';
import { World, POWERS } from '../src/world.js';
import { simulate, CLUBS, launch, step, makeBall } from '../src/physics.js';
import { rng } from '../src/util.js';
import { castPower, planNow, Spirit } from '../src/ai.js';
import { teeBall } from '../src/turn.js';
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
t('club carries hold their order', () => assert.ok(CLUBS.driver.carry > CLUBS.iron.carry && CLUBS.iron.carry > CLUBS.wedge.carry));
t('spirit energy, cooldowns and rush pricing', () => { const s = new Spirit({ start: 100 }); assert.ok(s.cost('bunker', true) > s.cost('bunker')); s.spend('gale'); assert.ok(!s.can('gale')); s.update(POWERS.gale.cd); assert.ok(s.can('gale')); });
console.log(`${n} physics tests passed`);
