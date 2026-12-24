// Matched graphics captures of all eighteen holes, for before/after comparisons, plus draw stats.
// node tests/gfx.mjs <before|after> [hole numbers, e.g. 3,8] [desktop|portrait|landscape]   writes tests/shots/<label>-<view>-hole<n>-<shot>.png
// ONLY=tee,mark keeps those shots (tee scout mark mark2 green turf golfer), JOBS=3 caps the browsers, TIME=1 also times a frame (slow, and only fair with JOBS=1).
import os from 'node:os';
import { serve, launch, open, SHOTS } from './lib.mjs';
import { HOLES } from '../src/holes.js';
const [, , label = 'after', only, onlyV] = process.argv, srv = await serve(), errs = [], list = HOLES.map((_, i) => i).filter((i) => !only || only === 'all' || only.split(',').includes(String(i + 1)));
// Two landmark framings per hole: camera [x, metres up, d], target [x, metres up, d]. Metres are above the ground, or above the higher end on the island holes.
const MARK = [
  [[[2, 5, 232], [0, 3, 290]], [[-26, 4, 316], [-44, 5, 352]]], [[[34, 6, 120], [58, 5, 207]], [[-22, 9, 84], [4, -3, 150]]], [[[14, 5, 418], [9, 7, 496]], [[-14, 5, 206], [-4, 3, 262]]],
  [[[-2, 7, 196], [30, 3, 330]], [[34, 4, 306], [52, 9, 356]]], [[[17, 5, 296], [36, 5, 346]], [[-4, 7, 168], [30, 1, 216]]], [[[-20, 7, 132], [-3, 5, 200]], [[-22, 9, 96], [14, 0, 150]]],
  [[[-2, 4, 350], [20, 5, 384]], [[2, 3, 70], [6, 8, 118]]], [[[-1, 4, 62], [6, 9, 110]], [[14, 8, 224], [-4, 0, 272]]], [[[-2, 5, 432], [2, 7, 497]], [[-10, 10, 214], [24, 2, 340]]],
  [[[24, 5, 300], [29, 9, 398]], [[-10, 5, 196], [2, 2, 262]]], [[[-22, 5, 428], [-22, 12, 532]], [[13, 5, 190], [10, 5, 290]]], [[[16, 6, 120], [5, 12, 208]], [[-4, 10, 40], [-10, 8, 110]]],
  [[[-30, 5, 296], [-34, 18, 414]], [[8, 6, 196], [-6, 8, 262]]], [[[2, 6, 290], [4, 14, 432]], [[-14, 5, 180], [-4, 4, 260]]], [[[-14, 7, 130], [-6, 12, 226]], [[4, 8, 60], [-10, 6, 150]]],
  [[[6, 5, 322], [21, 10, 420]], [[0, 5, 84], [4, 9, 150]]], [[[0, 8, 300], [-3, 18, 424]], [[10, 8, 130], [8, 6, 230]]], [[[8, 6, 424], [0, 26, 578]], [[0, 5, 60], [-14, 9, 186]]],
];
const keep = process.env.ONLY?.split(','), want = (n) => !keep || keep.includes(n), jobs = (onlyV ? [onlyV] : ['desktop', 'portrait']).flatMap((v) => list.map((i) => [v, i])), rows = [];
async function capture(p, view, i) {
  const shot = (n) => p.screenshot({ path: `${SHOTS}/${label}-${view}-hole${i + 1}-${n}.png` });
  const st = await p.evaluate(async ([i, time]) => {
    let s = 7 + i; Math.random = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; // same wind, petals and poses every time
    const g = __game; document.getElementById('ui').style.visibility = ''; g.t = 0; g.ui.closeScreen(); g.pr = 1; g.resize(); g.run('golfer', i); for (let n = 0; n < 900 && g.phase !== 'aim'; n++) { await S(1); if (g.sp) g.sp.can = () => false; } // no casts: every shot is in the hole's own weather
    await S(60); for (const n of document.querySelectorAll('.holein')) n.remove(); g.render(); if (g.W.hole.id !== g.round.holes[i].id) throw new Error(`wanted hole ${i + 1}, got ${g.W.hole.id}`); const r = g.r.info.render, o = { hole: i + 1, calls: r.calls, tris: r.triangles };
    if (time) { const gl = g.r.getContext(), px = new Uint8Array(4), T = []; for (let k = 0; k < 7; k++) { const t = performance.now(); g.render(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); T.push(performance.now() - t); } o.ms = +T.sort((a, b) => a - b)[3].toFixed(0); } return o;
  }, [i, !!process.env.TIME]);
  rows.push({ view, ...st }); await p.waitForTimeout(700); if (want('tee')) await shot('tee');
  if (want('scout')) { await p.evaluate(async () => { __game.toggleView(); await S(50); __game.render(); }); await shot('scout'); await p.evaluate(async () => { __game.toggleView(); await S(50); }); }
  const look = (at, to, fov, flat) => p.evaluate(([at, to, fov, flat]) => { const g = __game, c = g.cam, T = g.W.T, g0 = (q) => Math.max(T.height(q[0], -q[2]), T.level), top = flat || T.hole.land ? Math.max(g0(at), g0(to)) : -1e3, h = (q) => Math.max(g0(q), top) + q[1]; document.getElementById('ui').style.visibility = 'hidden'; c.clearViewOffset(); c.fov = fov; c.position.set(at[0], h(at), -at[2]); c.lookAt(to[0], h(to), -to[2]); c.updateProjectionMatrix(); c.updateMatrixWorld(); g.P.update(0, c, g.W.wind); g.render(); }, [at, to, fov, flat]), tall = view === 'portrait';
  for (const k of [0, 1]) if (want(k ? 'mark2' : 'mark')) { await look(...MARK[i][k], tall ? 62 : 46); await shot(k ? 'mark2' : 'mark'); }
  const [gx, gd] = HOLES[i].pin; if (want('green')) { await look([gx + 10, 9, gd - 30], [gx - 1, 0, gd + 1], tall ? 60 : 44, true); await shot('green'); }
  if (view === 'desktop' && want('turf')) { const a = HOLES[i].bunkers[0][0]; await look([a[0] + 9, 5, a[1] - 13], [a[0] + 1, 0, a[1] + 2], 48); await shot('turf'); }
  if (view === 'desktop' && !i && want('golfer')) for (const who of ['hana', 'daichi', 'ren']) { await p.evaluate((who) => { const g = __game, c = g.cam, G = g.golfers[who], o = g.me.root; for (const k in g.golfers) g.golfers[k].root.visible = k === who; G.root.position.copy(o.position); G.root.rotation.copy(o.rotation); G.update(0.016); g.me = G; const P = g.ball; c.fov = 32; c.position.set(P.x + 2.2, P.y + 1.3, P.z + 3.4); c.lookAt(P.x - 0.4, P.y + 0.86, P.z); c.updateProjectionMatrix(); c.updateMatrixWorld(); g.P.update(0, c, g.W.wind); g.render(); }, who); await p.screenshot({ path: `${SHOTS}/${label}-golfer-${who}.png` }); }
}
async function worker() {
  let b, p, at;
  while (jobs.length) {
    const [view, i] = jobs.shift(); if (at !== view) { await b?.close(); b = await launch(); p = await open(b, srv.url, view, errs); at = view; await p.evaluate(() => { const g = __game; g.manual = true; g.pickRound(18); window.S = async (k) => { for (let i = 0; i < k; i++) { g.update(1 / 30); for (let j = 0; j < 4; j++) await null; } }; }); } // the round has to hold every hole we ask for
    await capture(p, view, i).catch((e) => errs.push(`[${view} hole ${i + 1}] ${e.message.slice(0, 400)}`));
  }
  await b?.close();
}
await Promise.all(Array.from({ length: Math.min(+process.env.JOBS || Math.max(1, os.cpus().length - 2), jobs.length) }, worker));
console.table(rows.sort((a, b) => a.view.localeCompare(b.view) || a.hole - b.hole)); srv.close(); console.log(errs.length ? errs.join('\n') : 'no console errors'); process.exit(errs.length ? 1 : 0);
