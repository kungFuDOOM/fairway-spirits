// End-to-end: full 3-hole rounds in both modes at desktop, iPhone portrait and iPhone landscape.
// Game time is stepped manually (software GL is slow); every input goes through real DOM events.
// node tests/browser.mjs [view] [mode]
import assert from 'node:assert/strict';
import { serve, launch, open, press, SHOTS } from './lib.mjs';
const [, , onlyV, onlyM] = process.argv, srv = await serve(), errs = [], out = [];

const driver = () => {
  const g = window.__game; g.manual = true; window.T = {}; T.res = (r) => { g.pr = r; g.resize(); }; T.res(0.35);
  const ev = (sel) => { const n = document.querySelector(sel); if (!n || n.closest('.hide')) return false; if (n.dataset.a) n.click(); else n.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerId: 1 })); return true; };
  let n = 0, tick = 0; const seen = (T.seen = {});
  T.step = async (k, bot) => { for (let i = 0; i < k; i++) { g.update(1 / 30); for (let j = 0; j < 4; j++) await null; if (bot) bot(); if (++n % 40 === 0) await new Promise((r) => setTimeout(r)); if (g.phase === 'fly' && g.ball.t > 1 && T.drawn !== g.W) { T.drawn = g.W; g.render(); seen.drawn = (seen.drawn || 0) + 1; } if (g.phase) seen[g.phase] = 1; } };
  T.until = async (f, max, bot) => { for (let i = 0; i < max; i++) { if (f()) return true; await T.step(1, bot); } throw new Error(`stuck: ${g.state}/${g.phase} hole ${g.hi} strokes ${g.strokes} ball ${g.ball.mode}`); };
  T.golfer = () => { tick++; if (g.counterCb && tick % 3 === 0) { ev('.counter'); seen.counter = 1; } if (g.phase !== 'aim') return; const q = g.g; if (!q.phase) { if (tick % 30 === 0) { if (g.spirit >= 100 && !g.spOn && ev('.sup')) { seen.spirit = 1; return; } ev('.swing'); } } else if (q.phase === 1) { if (q.p >= Math.min(1, q.target) - 0.012) ev('.swing'); } else if (q.p < 0.012 + Math.random() * 0.03) ev('.swing'); };
  T.course = () => { tick++; const near = g.warpOk && g.plan && g.warpOk(), want = g.phase === 'swing' ? (near ? 'warp' : 'gale') : g.phase === 'fly' && g.ball.t > 1.5 ? 'bunker' : g.phase === 'ready' && tick % 90 === 0 ? ['growth', 'tempest', 'bunker'][(tick / 90) % 3] : null; if (want && g.canCast(want)) { ev(`[data-p=${want}]`); (seen.cast ||= {})[want] = 1; } };
};
const layout = () => { // visible controls: on-screen, big enough, not overlapping
  const N = [...document.querySelectorAll('#hud button, #hud .spin, #hud .dial, #hud .gauge, #hud .plate, #hud .foe, #hud .wind, #mini')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && !e.closest('.hide'); }).map((e) => ({ n: e.dataset.club || e.dataset.p || e.dataset.a || e.className || e.id, b: e.tagName === 'BUTTON', r: e.getBoundingClientRect() })), bad = [];
  for (const a of N) { if (a.r.left < -1 || a.r.top < -1 || a.r.right > innerWidth + 1 || a.r.bottom > innerHeight + 1) bad.push(`${a.n} offscreen`); if (a.b && (a.r.width < 42 || a.r.height < 42)) bad.push(`${a.n} too small ${a.r.width | 0}x${a.r.height | 0}`); for (const c of N) if (a !== c && a.n < c.n) { const w = Math.min(a.r.right, c.r.right) - Math.max(a.r.left, c.r.left), h = Math.min(a.r.bottom, c.r.bottom) - Math.max(a.r.top, c.r.top); if (w > 3 && h > 3) bad.push(`${a.n} overlaps ${c.n} by ${w | 0}x${h | 0}`); } }
  if (document.documentElement.scrollWidth > innerWidth) bad.push('page scrolls sideways'); return bad;
};
async function round(view, mode) {
  const browser = await launch(), touch = view !== 'desktop', t0 = Date.now(), p = await open(browser, srv.url, view, errs); p.setDefaultTimeout(20000); await p.evaluate(driver);
  const click = async (s) => { await press(p, s, touch); }, snap = async (n) => { await p.evaluate(() => { T.res(1); __game.render(); }); await p.screenshot({ path: `${SHOTS}/${view}-${mode}-${n}.png` }); await p.evaluate(() => T.res(0.35)); };
  await p.evaluate(() => { __game.spirit = 0; }); await click(`.mode.${mode[0]}`); assert.ok(await p.isVisible('.sheet')); await click('[data-go=ok]');
  await p.evaluate((ph) => T.until(() => __game.phase === ph, 900), mode === 'golfer' ? 'aim' : 'ready'); await p.evaluate(() => T.step(20));
  const bad = await p.evaluate(layout); if (bad.length) errs.push(`[${view} ${mode}] layout: ${bad.join('; ')}`);
  // real input checks
  if (mode === 'golfer') {
    const a0 = await p.evaluate(() => __game.aim); const { width: w, height: h } = p.viewportSize(); await p.mouse.move(w * 0.6, h * 0.42); await p.mouse.down(); await p.mouse.move(w * 0.6 + 60, h * 0.42, { steps: 4 }); await p.mouse.up(); assert.ok((await p.evaluate(() => __game.aim)) > a0 + 0.05, 'drag aims'); await p.evaluate((a) => { __game.aim = a; __game.dirty = true; }, a0);
    await click('[data-club=iron]'); assert.equal(await p.evaluate(() => __game.club), 'iron'); await click('[data-club=driver]'); if (!touch) { await p.keyboard.press('s'); assert.ok(await p.evaluate(() => __game.spinV.y > 0), 'spin key'); await p.keyboard.press('q'); }
  } else { const m = await p.locator('#mini').boundingBox(); await (touch ? p.touchscreen.tap(m.x + m.width / 2, m.y + m.height / 3) : p.mouse.click(m.x + m.width / 2, m.y + m.height / 3)); assert.ok(await p.evaluate(() => __game.retSet), 'map moves reticle'); await click('[data-p=bunker]'); assert.equal(await p.evaluate(() => __game.W.bunkers.length), 1, 'bunker raised'); }
  // pause / resume / mute
  await click('[data-a=pause]'); assert.ok(await p.evaluate(() => __game.paused)); await click('[data-go=resume]'); assert.ok(!(await p.evaluate(() => __game.paused))); await click('[data-a=mute]'); assert.ok(await p.evaluate(() => __audio.muted)); await click('[data-a=mute]');
  const holes = [];
  for (let i = 0; i < 3; i++) { await p.evaluate((m) => T.until(() => document.querySelector('[data-go=next]'), 9000, T[m]), mode); holes.push(await p.evaluate(() => __game.rec[__game.rec.length - 1])); if (i === 0) await snap('result'); await click('[data-go=next]'); await p.evaluate(() => T.step(3)); }
  assert.equal(await p.evaluate(() => __game.state), 'final'); await snap('final');
  await click('[data-go=again]'); await p.evaluate(() => T.step(8)); assert.equal(await p.evaluate(() => __game.hi + '/' + __game.rec.length + '/' + __game.playing), '0/0/true', 'restart');
  await p.keyboard.press('Escape'); await click('[data-go=title]'); assert.equal(await p.evaluate(() => __game.state), 'title');
  const seen = await p.evaluate(() => T.seen); out.push(`ok  ${view} ${mode}: ${holes.map((h) => h.strokes + (h.broke ? '(broke)' : '')).join(' ')}  seen ${JSON.stringify(seen)}  ${((Date.now() - t0) / 1000).toFixed(0)}s`); await browser.close();
}
// Every control stays visible, tappable and clear of its neighbours, incl. notch insets and Safari's toolbars.
async function sweep() {
  const b = await launch(), p = await open(b, srv.url, 'portrait', errs); await p.evaluate(driver); const S = [[440, 956, 62, 34, 0], [440, 780, 0, 0, 0], [390, 844, 47, 34, 0], [375, 667, 0, 0, 0], [956, 440, 0, 21, 62], [956, 372, 0, 21, 62], [844, 390, 0, 21, 47], [667, 375, 0, 0, 0], [768, 1024, 0, 0, 0], [1024, 768, 0, 0, 0], [1920, 1080, 0, 0, 0]]; let n = 0;
  for (const mode of ['golfer', 'course']) {
    await p.evaluate(async (m) => { const g = __game; g.ui.closeScreen(); g.run(m, 0); await T.until(() => g.phase === (m === 'golfer' ? 'aim' : 'ready'), 900); g.spirit = 100; g.spOn = true; await T.step(1); }, mode);
    for (const [w, h, t, bt, s] of S) { await p.setViewportSize({ width: w, height: h }); await p.evaluate(([t, b, s]) => { const r = document.documentElement.style; for (const [k, v] of [['--st', Math.max(8, t)], ['--sb', Math.max(10, b)], ['--sl', Math.max(12, s)], ['--sr', Math.max(12, s)]]) r.setProperty(k, v + 'px'); }, [t, bt, s]); const bad = await p.evaluate(layout); n++; if (bad.length) errs.push(`[${mode} ${w}x${h}] layout: ${bad.join('; ')}`); }
  }
  for (const [w, h] of [[440, 956], [440, 780], [956, 440], [956, 372], [1280, 720]]) { await p.setViewportSize({ width: w, height: h }); const r = await p.evaluate(() => { const g = __game, H = [{ name: 'Sakura Fairway', par: 4 }, { name: 'Cliffside Tempest', par: 3 }, { name: 'Neon Shrine', par: 5 }]; g.paused = true; g.ui.result({ who: 'spirit', mood: 'power', form: 'neon', head: 'The Course prevails!', quote: 'Every blade of grass is laughing.', stats: ['Rank S', 'Rival', 'New best!', 'Powers cast: 25', 'Perfect timings: 8', 'Breakdowns: 1'], card: g.ui.card(H, [{ strokes: 5, over: 1, win: 1 }, { strokes: 4, win: 1 }, { strokes: 4, broke: 1, win: 1 }], 'course', -1), btns: [['title', 'Title'], ['swap', 'Play as Golfer'], ['again', 'Play again', 1]] }); return document.querySelector('.sheet .pri').getBoundingClientRect().bottom - innerHeight; }); n++; if (r > 1) errs.push(`results buttons below the fold at ${w}x${h} by ${r | 0}px`); }
  out.push(`ok  layout sweep: ${n} size/mode combinations`); await b.close();
}
const jobs = []; if (!onlyV || onlyV === 'layout') jobs.push(sweep().catch((e) => errs.push('[sweep] ' + e.message.slice(0, 400)))); for (const v of ['desktop', 'portrait', 'landscape']) for (const m of ['golfer', 'course']) if ((!onlyV || onlyV === v) && (!onlyM || onlyM === m)) jobs.push(round(v, m).catch((e) => errs.push(`[${v} ${m}] ${e.message.slice(0, 500)}`)));
await Promise.all(jobs); console.log(out.join('\n')); console.log(errs.length ? 'FAILED\n' + errs.join('\n') : 'All browser runs passed with zero console errors'); srv.close(); process.exit(errs.length ? 1 : 0);
