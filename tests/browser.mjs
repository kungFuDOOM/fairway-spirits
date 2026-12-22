// End-to-end: full 3-hole rounds as each golfer and as the Course, at desktop, iPhone portrait and iPhone landscape.
// Game time is stepped manually (software GL is slow); every input goes through real DOM events.
// node tests/browser.mjs [view|layout|picker] [golfer|daichi|course]
import assert from 'node:assert/strict'; import os from 'node:os';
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
// The golfer picker: visible, big, tappable, clear of everything else, and readable.
const pickLayout = () => {
  const R = (s) => [...document.querySelectorAll(s)].map((e) => ({ n: e.dataset.h || e.className, r: e.getBoundingClientRect() })), bad = [], H = R('.hero'), rest = [...R('.mode'), ...R('.tbar button'), ...R('.logo')], all = [...H, ...R('.pick .ph'), ...R('.mode'), ...R('.tbar button')];
  if (H.length !== 2) bad.push(`${H.length} golfers`); for (const a of all) if (a.r.left < 0 || a.r.top < 0 || a.r.right > innerWidth || a.r.bottom > innerHeight) bad.push(`${a.n} offscreen`);
  for (const a of H) { if (a.r.height < 58 || a.r.width < 150) bad.push(`${a.n} too small ${a.r.width | 0}x${a.r.height | 0}`); for (const c of [...rest, ...H]) if (a.n !== c.n) { const w = Math.min(a.r.right, c.r.right) - Math.max(a.r.left, c.r.left), h = Math.min(a.r.bottom, c.r.bottom) - Math.max(a.r.top, c.r.top); if (w > 0 && h > 0) bad.push(`${a.n} overlaps ${c.n}`); } }
  for (const [s, min] of [['.hero b', 26], ['.hero small', 12.5], ['.pick .ph', 19]]) for (const e of document.querySelectorAll(s)) { if (parseFloat(getComputedStyle(e).fontSize) < min) bad.push(`${s} text too small`); const p = e.closest('.hero') || e, a = e.getBoundingClientRect(), b = p.getBoundingClientRect(); if (a.right > b.right + 1 || a.bottom > b.bottom + 1 || a.top < b.top - 1) bad.push(`${s} text spills out`); }
  for (const m of document.querySelectorAll('.mode')) if (m.querySelector('h2').getBoundingClientRect().top < m.getBoundingClientRect().top + 4) bad.push('mode title clipped');
  const t = document.querySelector('.title'); if (t.scrollHeight > t.clientHeight + 1 || t.scrollWidth > t.clientWidth + 1) bad.push(`title scrolls ${t.scrollWidth - t.clientWidth}x${t.scrollHeight - t.clientHeight}`); return bad;
};
const chosen = () => ({ on: [...document.querySelectorAll('.hero[aria-checked=true]')].map((b) => b.dataset.h).join(), shown: Object.keys(__game.golfers).filter((k) => __game.golfers[k].root.visible).join(), saved: localStorage.getItem('fs-golfer') });
async function picker(view) {
  const b = await launch(), touch = view !== 'desktop', p = await open(b, srv.url, view, errs), base = p.viewportSize(); await p.evaluate(driver); const shot = async (n) => { await p.evaluate(async () => { await T.step(45); T.res(1); __game.render(); }); await p.screenshot({ path: `${SHOTS}/${view}-picker-${n}.png` }); await p.evaluate(() => T.res(0.35)); };
  assert.deepEqual(await p.evaluate(chosen), { on: 'hana', shown: 'hana', saved: null }, 'Hana is the default'); await shot('hana');
  await press(p, '[data-h=daichi]', touch); assert.deepEqual(await p.evaluate(chosen), { on: 'daichi', shown: 'daichi', saved: '"daichi"' }, 'picking Daichi'); await shot('daichi');
  let n = 0; for (const [w, h] of { portrait: [[440, 956], [440, 780], [390, 844], [390, 664], [375, 667], [768, 1024]], landscape: [[956, 440], [956, 372], [844, 390], [667, 375]], desktop: [[1280, 720], [1024, 768], [1920, 1080]] }[view]) { await p.setViewportSize({ width: w, height: h }); const bad = await p.evaluate(pickLayout); n++; if (bad.length) errs.push(`[picker ${w}x${h}] ${bad.join('; ')}`); } await p.setViewportSize(base);
  await press(p, '[data-go=diff][data-d="0"]', touch); assert.equal((await p.evaluate(chosen)).on, 'daichi', 'survives a difficulty change');
  await p.reload(); await p.waitForFunction(() => window.__game && __game.state === 'title', null, { timeout: 60000 }); assert.deepEqual(await p.evaluate(chosen), { on: 'daichi', shown: 'daichi', saved: '"daichi"' }, 'remembered after a reload');
  if (!touch) { await p.focus('[data-h=daichi]'); await p.keyboard.press('ArrowUp'); assert.equal((await p.evaluate(chosen)).on, 'hana', 'arrow keys pick'); await p.keyboard.press('ArrowDown'); assert.equal((await p.evaluate(chosen)).on, 'daichi'); }
  // choosing a golfer never leaks into Course mode
  await p.evaluate(driver); await press(p, '.mode.c', touch); await press(p, '[data-go=ok]', touch); await p.evaluate(() => T.until(() => __game.phase === 'ready', 900)); assert.deepEqual(await p.evaluate(() => [__game.me === __game.golfers.ren, document.querySelector('.foe .n').textContent, document.querySelector('.foe .pt').classList.contains('ren')]), [true, 'Ren Aokaze', true], 'Course mode still faces Ren');
  // a bad saved value falls back to Hana
  await p.evaluate(() => localStorage.setItem('fs-golfer', '"nobody"')); await p.reload(); await p.waitForFunction(() => window.__game && __game.state === 'title', null, { timeout: 60000 }); assert.equal((await p.evaluate(chosen)).on, 'hana', 'unknown golfer falls back');
  out.push(`ok  ${view} picker: ${n} sizes, choice remembered`); await b.close();
}
async function round(view, kind) {
  const mode = kind === 'course' ? 'course' : 'golfer', who = kind === 'daichi' ? 'daichi' : 'hana', nm = who === 'daichi' ? 'Daichi' : 'Hana', other = who === 'daichi' ? /Hana|SPIRIT DRIVE/ : /Daichi|QUAKE/;
  const browser = await launch(), touch = view !== 'desktop', t0 = Date.now(), p = await open(browser, srv.url, view, errs); p.setDefaultTimeout(20000); await p.evaluate(driver);
  const click = async (s) => { await press(p, s, touch); }, snap = async (n) => { await p.evaluate(() => { T.res(1); __game.render(); }); await p.screenshot({ path: `${SHOTS}/${view}-${kind}-${n}.png` }); await p.evaluate(() => T.res(0.35)); };
  // everything on screen names and shows the chosen golfer, and never the other one
  const mine = async (where, sel) => { if (mode !== 'golfer') return; const r = await p.evaluate((s) => { const n = document.querySelector(s); return { text: n.textContent, face: n.querySelector('.pt').className }; }, sel); assert.ok(r.text.includes(nm), `${where} names ${nm}`); assert.ok(!other.test(r.text), `${where} names only ${nm}`); assert.ok(r.face.includes(who), `${where} shows ${nm}`); };
  await p.evaluate(() => { __game.spirit = 0; window.__calls = new Set(); const u = __game.ui; for (const k of ['call', 'cut', 'say']) { const f = u[k].bind(u); u[k] = (...a) => { __calls.add(k === 'cut' ? `cut ${a[0].who} ${a[0].text}` : k === 'say' ? `say ${a[0]} ${a[1]}` : a[0]); return f(...a); }; } }); if (who === 'daichi') await click('[data-h=daichi]'); await click(`.mode.${mode[0]}`); assert.ok(await p.isVisible('.sheet')); if (mode === 'golfer') { const t = await p.textContent('.sheet'); assert.ok(t.includes(nm) && !other.test(t), 'how to play matches the golfer'); } await click('[data-go=ok]');
  await p.evaluate((ph) => T.until(() => __game.phase === ph, 900), mode === 'golfer' ? 'aim' : 'ready'); await p.evaluate(() => T.step(20));
  if (who === 'daichi') await snap('aim'); if (mode === 'golfer') assert.equal(await p.evaluate(() => __game.me === __game.golfers[__game.hero] && __game.hero), who); await mine('HUD', '.me');
  if (who === 'daichi') { const hit = await p.evaluate(() => { const r = document.querySelector('.me .say'), b = { l: r.offsetLeft, t: r.offsetTop, w: r.offsetWidth, h: r.offsetHeight }, m = r.offsetParent.getBoundingClientRect(), x = m.left + b.l, y = m.top + b.t; return [...document.querySelectorAll('.gp button, .gp .gauge, .gp .spin, #mini')].filter((n) => { const q = n.getBoundingClientRect(); return q.width && !n.closest('.hide') && Math.min(q.right, x + b.w) - Math.max(q.left, x) > 3 && Math.min(q.bottom, y + b.h) - Math.max(q.top, y) > 3; }).map((n) => n.className || n.dataset.club || n.id); }); assert.deepEqual(hit, [], 'speech bubble clear of the controls'); }
  const bad = await p.evaluate(layout); if (bad.length) errs.push(`[${view} ${mode}] layout: ${bad.join('; ')}`);
  // real input checks
  if (mode === 'golfer') {
    const a0 = await p.evaluate(() => __game.aim); const { width: w, height: h } = p.viewportSize(); await p.mouse.move(w * 0.6, h * 0.42); await p.mouse.down(); await p.mouse.move(w * 0.6 + 60, h * 0.42, { steps: 4 }); await p.mouse.up(); assert.ok((await p.evaluate(() => __game.aim)) > a0 + 0.05, 'drag aims'); await p.evaluate((a) => { __game.aim = a; __game.dirty = true; }, a0);
    await click('[data-club=iron]'); assert.equal(await p.evaluate(() => __game.club), 'iron'); await click('[data-club=driver]'); if (!touch) { await p.keyboard.press('s'); assert.ok(await p.evaluate(() => __game.spinV.y > 0), 'spin key'); await p.keyboard.press('q'); }
  } else { const m = await p.locator('#mini').boundingBox(); await (touch ? p.touchscreen.tap(m.x + m.width / 2, m.y + m.height / 3) : p.mouse.click(m.x + m.width / 2, m.y + m.height / 3)); assert.ok(await p.evaluate(() => __game.retSet), 'map moves reticle'); await click('[data-p=bunker]'); assert.equal(await p.evaluate(() => __game.W.bunkers.length), 1, 'bunker raised'); }
  // pause / resume / mute
  await click('[data-a=pause]'); assert.ok(await p.evaluate(() => __game.paused)); await mine('pause', '.sheet'); if (who === 'daichi') await snap('pause'); await click('[data-go=resume]'); assert.ok(!(await p.evaluate(() => __game.paused))); await click('[data-a=mute]'); assert.ok(await p.evaluate(() => __audio.muted)); await click('[data-a=mute]');
  const holes = [];
  for (let i = 0; i < 3; i++) { await p.evaluate((m) => T.until(() => document.querySelector('[data-go=next]'), 9000, T[m]), mode); holes.push(await p.evaluate(() => __game.rec[__game.rec.length - 1])); await mine(`hole ${i + 1} result`, '.sheet'); if (i === 0) await snap('result'); await click('[data-go=next]'); await p.evaluate(() => T.step(3)); }
  assert.equal(await p.evaluate(() => __game.state), 'final'); await mine('round result', '.sheet'); await snap('final');
  if (mode === 'golfer') { const c = await p.evaluate(() => [...__calls]), cuts = c.filter((x) => x.startsWith('cut ')), said = c.filter((x) => x.startsWith('say me')); assert.ok(cuts.every((x) => x.startsWith(`cut ${who} `)), 'cut-ins show the golfer'); assert.ok(!c.some((x) => other.test(x)), 'callouts belong to the golfer'); if (who === 'daichi') { assert.ok(said.length >= 5, 'Daichi talks'); assert.ok(!c.some((x) => ['NICE SHOT!', 'PERFECT!'].includes(x)), 'Daichi has his own callouts'); } else assert.equal(said.length, 0, 'Hana is unchanged'); }
  await click('[data-go=again]'); await p.evaluate(() => T.step(8)); assert.equal(await p.evaluate(() => __game.hi + '/' + __game.rec.length + '/' + __game.playing), '0/0/true', 'restart'); if (mode === 'golfer') assert.equal(await p.evaluate(() => __game.me === __game.golfers[__game.hero] && __game.hero), who, 'same golfer after replay');
  await p.keyboard.press('Escape'); await click('[data-go=title]'); assert.equal(await p.evaluate(() => __game.state), 'title');
  const seen = await p.evaluate(() => T.seen); out.push(`ok  ${view} ${kind}: ${holes.map((h) => h.strokes + (h.broke ? '(broke)' : '')).join(' ')}  seen ${JSON.stringify(seen)}  ${((Date.now() - t0) / 1000).toFixed(0)}s`); await browser.close();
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
// Independent runs share the machine: one browser per core (at most 8), longest first.
const views = ['desktop', 'portrait', 'landscape'], jobs = [], add = (tag, f) => jobs.push(() => f().catch((e) => errs.push(`[${tag}] ${e.message.slice(0, 500)}`)));
for (const m of ['golfer', 'daichi', 'course']) for (const v of views) if ((!onlyV || onlyV === v) && (!onlyM || onlyM === m)) add(`${v} ${m}`, () => round(v, m));
if (!onlyM) { if (!onlyV || onlyV === 'layout') add('sweep', sweep); for (const v of views) if (!onlyV || onlyV === 'picker') add(`picker ${v}`, () => picker(v)); }
if (!jobs.length) errs.push(`nothing matches "${onlyV} ${onlyM || ''}"`);
await Promise.all(Array.from({ length: Math.min(8, os.cpus().length, jobs.length) }, async () => { while (jobs.length) await jobs.shift()(); }));
console.log(out.join('\n')); console.log(errs.length ? 'FAILED\n' + errs.join('\n') : 'All browser runs passed with zero console errors'); srv.close(); process.exit(errs.length ? 1 : 0);
