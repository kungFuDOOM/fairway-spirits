// Shuffle and Continue, in the browser. node tests/qol.mjs [desktop|portrait|landscape]
import assert from 'node:assert/strict';
import { serve, launch, open, press, SHOTS } from './lib.mjs';
import { HOLES } from '../src/holes.js';

const view = process.argv[2] || 'portrait', srv = await serve(), errs = [], b = await launch(), touch = view !== 'desktop';
const p = await open(b, srv.url, view, errs); p.setDefaultTimeout(30000);
const tap = (s) => press(p, s, touch);
const titleFit = () => p.evaluate(() => {
  const t = document.querySelector('.title'), bad = [];
  if (t.scrollHeight > t.clientHeight + 1 || t.scrollWidth > t.clientWidth + 1) bad.push(`title scrolls ${t.scrollWidth - t.clientWidth}x${t.scrollHeight - t.clientHeight}`);
  for (const e of document.querySelectorAll('.tbar button, .shuf, .cont, .len button, .mode, .hero')) {
    const r = e.getBoundingClientRect(); if (!r.width) continue;
    if (r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1) bad.push(`${e.className || e.dataset.go} offscreen`);
  }
  return bad;
});

await tap('.len [data-n="3"]');
assert.equal(await p.locator('.shuf:not(.hide)').count(), 1, 'shuffle shows for three holes');
assert.deepEqual(await titleFit(), []);
await tap('.shuf');
assert.equal(await p.evaluate(() => [__game.round.id, __game.round.shuffled, localStorage.getItem('fs-shuffle')].join()), '3s,true,true');
assert.match(await p.textContent('.info'), /Shuffled · par 12/);
await p.reload(); await p.waitForFunction(() => window.__game && __game.state === 'title');
assert.equal(await p.evaluate(() => __game.round.id), '3s', 'shuffle is remembered');
await tap('.len [data-n="9"]');
assert.equal(await p.locator('.shuf.hide').count(), 1, 'shuffle hides for a nine');
await tap('.len [data-n="3"]');

await p.evaluate(() => localStorage.setItem('fs-seen', JSON.stringify({ golfer: 1, course: 1 })));
await tap('.mode.g');
await p.waitForFunction(() => __game.playing && __game.round.order && __game.phase, null, { timeout: 30000 });
const started = await p.evaluate(() => ({ order: __game.round.order, hi: __game.hi, id: __game.round.id, save: JSON.parse(localStorage.getItem('fs-round')) }));
assert.equal(started.id, '3s'); assert.equal(started.order.length, 3); assert.equal(new Set(started.order).size, 3); assert.equal(started.hi, started.order[0]);
assert.equal(started.save.v, 1); assert.deepEqual(started.save.round.order, started.order); assert.equal(HOLES[started.hi].id, await p.evaluate(() => __game.W.hole.id));

await p.reload(); await p.waitForFunction(() => window.__game && __game.state === 'title');
assert.equal(await p.locator('.cont:not(.hide)').count(), 1, 'Continue is offered after a reload');
assert.deepEqual(await titleFit(), []);
await p.screenshot({ path: `${SHOTS}/${view}-title-continue.png` });
if (view === 'portrait') await p.screenshot({ path: '/opt/cursor/artifacts/title-phone-continue.png' });
await tap('.cont');
await p.waitForFunction(() => __game.playing && __game.phase, null, { timeout: 30000 });
assert.deepEqual(await p.evaluate(() => [__game.mode, __game.hero, __game.round.id, __game.round.order, __game.ri, __game.hi, __game.rec.length]), ['golfer', 'hana', '3s', started.order, 0, started.order[0], 0], 'Continue restores the shuffled round at the hole they were on');

await p.evaluate(() => { __game.playing = false; localStorage.setItem('fs-round', '{nope'); });
await p.reload(); await p.waitForFunction(() => window.__game && __game.state === 'title');
assert.equal(await p.locator('.cont:not(.hide)').count(), 0, 'rubbish saves are ignored');

await p.evaluate(() => { localStorage.setItem('fs-round', JSON.stringify({ v: 1, mode: 'golfer', hero: 'hana', diff: 1, round: { id: '3', len: 3, back: false, shuffled: false, order: null }, ri: 0, done: false, rec: [], spirit: 38, meterAt: [38], stat: { best: 0, perfect: 0, counters: 0, casts: 0, timed: 0, penal: 0 } })); __game.toTitle(); });
await tap('.tkt'); await tap('.dly [data-go=golfer]');
await p.waitForFunction(() => __game.round && __game.round.date, null, { timeout: 30000 });
assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('fs-round')).round.id), '3', 'Daily does not overwrite a solo save');

assert.equal(errs.length, 0, errs.join('\n'));
console.log(`ok  ${view} shuffle and continue`);
await b.close(); srv.close();
