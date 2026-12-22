// Shared rules: shot outcomes, drops, composure. Plus a headless hole runner used for balancing.
import { World, POWERS } from './world.js';
import { launch, step, makeBall, DT } from './physics.js';
import { planNow, humanise, Spirit, castPower, harmDir } from './ai.js';
import { hyp, clamp, rng } from './util.js';

export const CAST_RATTLE = { gale: 5, bunker: 5, warp: 6, growth: 5, tempest: 11 };
export const TIMING_BONUS = 1.8; // casting during the backswing

export function teeBall(W) { const t = W.T.tee; return makeBall(t.x, W.T.height(t.x, t.z), t.z); }

// Where to play from after a penalty.
export function dropSpot(W, from) { return { x: from.x, z: from.z }; }

export function pinDist(W, b) { return hyp(b.x - W.T.pin.x, b.z - W.T.pin.z); }

// Composure change + short label for how a shot turned out.
export function judge(W, from, b, club, plan) {
  const d0 = hyp(from.x - W.T.pin.x, from.z - W.T.pin.z), d1 = pinDist(W, b);
  if (b.result === 'cup') return { d: 14, tag: 'cup' };
  if (b.result === 'water') return { d: -24, tag: 'water' };
  if (b.result === 'ob') return { d: -24, tag: 'ob' };
  const s = W.surface(b.x, b.z);
  if (club === 'putter') return d1 < 0.8 ? { d: -7, tag: 'lipout' } : { d: -clamp(8 + d1 * 1.6, 8, 20), tag: 'missputt' };
  if (s === 'sand') return { d: -14, tag: 'sand' };
  if (s === 'jungle') return { d: -14, tag: 'jungle' };
  if (b.hits && b.hits.length) return { d: -11, tag: 'tree' };
  if (s === 'green') return d1 < 4 ? { d: 11, tag: 'pin' } : { d: 6, tag: 'green' };
  if (s === 'fairway') { const off = plan ? hyp(b.x - plan.end.x, b.z - plan.end.z) : 0; return d1 < d0 * 0.75 && off < 30 ? { d: 5, tag: 'fairway' } : { d: -5, tag: 'short' }; }
  return { d: -6, tag: 'rough' };
}

export function playHole(hole, mode, seed, skill = 1) {
  const r = rng(seed), W = new World(hole), sp = new Spirit({ start: 55 });
  let ball = teeBall(W), strokes = 0, comp = 85, pen = 0;
  const cast = (id, plan, phase) => {
    const rush = phase === 'air';
    if (!sp.can(id, rush)) return false;
    let target = plan ? { x: plan.land.x * 0.5 + plan.end.x * 0.5, z: plan.land.z * 0.5 + plan.end.z * 0.5 } : ball;
    if (id === 'growth' && plan) target = plan.end;
    const c = castPower(W, id, { target, dir: harmDir(W, ball, plan), avoid: ball });
    if (!c.ok) return false;
    sp.spend(id, rush); comp -= CAST_RATTLE[id] * (phase === 'swing' ? TIMING_BONUS : phase === 'air' ? 0.6 : 1); return true;
  };
  const run = (t) => { for (let i = 0; i < t; i += 1 / 30) { W.update(1 / 30); sp.update(1 / 30); if (W.rainT > 0) comp -= 0.35 / 30; } };
  while (true) {
    run(1.5);
    let plan = planNow(W, ball), putting = plan.shot.club === 'putter';
    run(1.5);
    if (mode === 'random' && r() < 0.7) { const id = r.pick(Object.keys(POWERS).filter((k) => k !== 'warp' || putting)); if (cast(id, plan, 'ready') && r() < 0.6) { run(1); plan = planNow(W, ball); } }
    run(2.6);
    let rattle = 0;
    if (mode === 'smart') { if (putting ? cast('warp', plan, 'swing') : cast('gale', plan, 'swing')) rattle = 0.7; }
    run(1.4);
    const from = { x: ball.x, y: ball.y, z: ball.z };
    launch(ball, W, humanise(W, ball, plan, comp, rattle, skill, r)); strokes++;
    let i = 0, did = false;
    while (ball.mode !== 'done') { step(ball, W); if (++i % 4 === 0) { W.update(DT * 4); sp.update(DT * 4); } if (mode === 'smart' && !did && !putting && i === 180) did = cast('bunker', plan, 'air') || (comp < 60 && cast('tempest', plan, 'air')); }
    const j = judge(W, from, ball, plan.shot.club, plan); comp = clamp(comp + j.d, 0, 100);
    if (ball.result === 'cup') return { strokes, comp };
    if (ball.result !== 'rest') { strokes++; pen++; const d = dropSpot(W, from); ball = makeBall(d.x, W.T.height(d.x, d.z), d.z); }
    ball.mode = 'rest';
    if (comp <= 0) return { strokes, broken: true };
    if (strokes >= hole.par + 4) return { strokes, comp };
    run(2);
  }
}
