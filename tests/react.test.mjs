// Shot-reaction rotation, intensity, and caller names. No browser needed.
// node tests/react.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GOOD_REACTS, BAD_REACTS, pickReact, reactShape } from '../src/character.js';

let n = 0; const t = (name, f) => { f(); n++; console.log('ok  ' + name); };
const who = ['hana', 'daichi', 'ren'];
const seq = (vals) => { let i = 0; return () => vals[i++ % vals.length]; };

t('each golfer has a couple of good and bad variations', () => {
  assert.ok(GOOD_REACTS.length >= 3); assert.ok(BAD_REACTS.length >= 3);
  assert.equal(new Set(GOOD_REACTS).size, GOOD_REACTS.length); assert.equal(new Set(BAD_REACTS).size, BAD_REACTS.length);
});

t('the same variation is not picked twice in a row', () => {
  for (const name of who) for (const kind of ['cheer', 'sad']) {
    const list = kind === 'cheer' ? GOOD_REACTS : BAD_REACTS; let last = null;
    for (let i = 0; i < 24; i++) { const next = pickReact(name, kind, last, seq([0, 0.34, 0.67, 0.99, 0.1])); assert.ok(list.includes(next), next); if (last) assert.notEqual(next, last); last = next; }
  }
});

t('think, shiver and point stay themselves', () => {
  for (const name of ['think', 'shiver', 'point', null]) assert.equal(pickReact('hana', name, 'cheer'), name);
});

t('good and bad poses differ, and heat scales the motion', () => {
  for (const name of who) {
    const hi = reactShape(name, 'cheer', 1, 0.22, 1), lo = reactShape(name, 'cheer', 0.42, 0.22, 1);
    assert.ok(hi.jump > lo.jump); assert.ok(hi.lh[1] > lo.lh[1]);
    const poses = [...GOOD_REACTS, ...BAD_REACTS].map((v) => JSON.stringify(reactShape(name, v, 1, 0.2, 1)));
    assert.equal(new Set(poses).size, poses.length, name + ' poses should be distinct');
    const sadHi = reactShape(name, 'sad', 1, 0, 1), sadLo = reactShape(name, 'sad', 0.6, 0, 1);
    assert.ok(sadHi.slump > sadLo.slump);
  }
});

t('the three golfers do not share identical flavour', () => {
  const hop = who.map((n) => reactShape(n, 'hop', 1, 0.2, 1).jump);
  assert.ok(hop[0] > hop[2] && hop[2] > hop[1]);
  assert.notEqual(reactShape('hana', 'turn', 1, 0, 1).headY, reactShape('ren', 'turn', 1, 0, 1).headY);
  assert.notDeepEqual(reactShape('ren', 'nod', 1, 0, 1).lh, reactShape('daichi', 'nod', 1, 0, 1).lh);
  assert.ok(reactShape('hana', 'hop', 1, 0, 1).lh[0] > reactShape('hana', 'nod', 1, 0, 1).lh[0]);
  assert.ok(reactShape('hana', 'wilt', 1, 0, 1).lh[2] > 0.15);
});

t('existing callers still use cheer and sad, and cup-in still reacts', () => {
  const game = readFileSync(new URL('../src/game.js', import.meta.url), 'utf8'), pvp = readFileSync(new URL('../src/pvp-game.js', import.meta.url), 'utf8');
  assert.match(game, /react\(d > 0 && k < 2 \? 'sad' : 'cheer'/); assert.match(game, /react\(good \? 'cheer' : 'sad'/);
  assert.match(game, /react\('cheer'\)/); assert.match(game, /react\('sad'\)/);
  assert.match(pvp, /react\(w\.who === 'spirit' \? 'sad' : 'cheer'\)/); assert.match(pvp, /react\('shiver'\)/); assert.match(pvp, /react\('think'\)/);
});

console.log(n + ' reaction tests passed');
