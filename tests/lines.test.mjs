// Dialogue pools and no-repeat rotation. node tests/lines.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LINES, CAST, pick } from '../src/lines.js';
import { rng } from '../src/util.js';
import { dailyChallenge } from '../src/daily.js';

let n = 0; const t = (name, f) => { f(); n++; console.log('ok  ' + name); };

const KEPT = {
  'spirit.lose': ['Fine. Take your little flag.'],
  'spirit.win': ['The turf always wins.'],
  'hana.cup': ['In the hole!', 'Did you SEE that?!'],
  'daichi.cup': ['BOOM! STRAIGHT TO THE CUP!', 'FEEL THE EARTH ROAR!'],
  'ren.cup': ["LET'S GO!", 'Read it ALL the way!'],
  'ren.broke': ['I... need to sit down.'],
};
const at = (path) => path.split('.').reduce((o, k) => o[k], LINES);
const pools = (o, p = '') => Array.isArray(o) ? [[p, o]] : o && typeof o === 'object' ? Object.entries(o).flatMap(([k, v]) => pools(v, p ? `${p}.${k}` : k)) : [];

t('existing lines stay, including Daichi\'s hole-out cup lines', () => {
  for (const [path, lines] of Object.entries(KEPT)) for (const line of lines) assert.ok(at(path).includes(line), `${path} lost "${line}"`);
  assert.equal(CAST.hana.talks, undefined, 'Hana still does not use the speech bubble');
  assert.equal(CAST.daichi.talks, 1);
});
t('no written line says "clever course"', () => {
  const text = JSON.stringify(LINES); assert.equal(/clever course/i.test(text), false);
});
t('new lines stay in the same length band as the pools they join', () => {
  const caps = { spirit: 56, ren: 35, hana: 36, daichi: 47 };
  for (const [who, cap] of Object.entries(caps)) for (const [path, lines] of pools(LINES[who], who)) for (const line of lines) {
    assert.equal(typeof line, 'string'); assert.ok(line.length > 0 && line.length <= cap, `${path}: "${line}" is ${line.length} chars`);
  }
});
t('frequent thin pools grew, and greetings now have a spare line', () => {
  for (const path of ['spirit.good', 'spirit.bad', 'spirit.gale', 'ren.think', 'ren.driver', 'ren.good', 'ren.bad', 'hana.cup', 'hana.par', 'daichi.land', 'daichi.miss', 'daichi.cup']) assert.ok(at(path).length >= 3, path);
  for (const form of Object.keys(LINES.spirit.greet)) { assert.ok(LINES.spirit.greet[form].length >= 2, `spirit ${form}`); assert.ok(LINES.daichi.greet[form].length >= 2, `daichi ${form}`); }
  for (const path of ['spirit.lose', 'spirit.win', 'ren.par', 'ren.over', 'ren.broke', 'hana.counter', 'hana.perfect', 'hana.good']) assert.ok(at(path).length >= 2, path);
});

const drain = (pool, times) => Array.from({ length: times }, () => pick(pool));
const assertNoBackToBack = (seq, why) => { for (let i = 1; i < seq.length; i++) assert.notEqual(seq[i], seq[i - 1], `${why} repeated "${seq[i]}" at ${i}`); };
const assertFullCycles = (pool, seq) => {
  for (let i = 0; i + pool.length <= seq.length; i += pool.length) assert.deepEqual([...new Set(seq.slice(i, i + pool.length))].sort(), [...pool].sort(), `cycle at ${i} missed a line`);
};

t('pick walks every line in a pool before any line repeats', () => {
  for (const pool of [['a', 'b'], ['a', 'b', 'c'], ['a', 'b', 'c', 'd', 'e'], LINES.spirit.good, LINES.ren.driver, LINES.daichi.land, LINES.hana.cup]) {
    const seq = drain(pool, pool.length * 12); assertFullCycles(pool, seq); assertNoBackToBack(seq, pool.join(','));
    for (const line of seq) assert.ok(pool.includes(line));
  }
});
t('a one-line pool still returns that line', () => {
  const pool = ['only']; assert.deepEqual(drain(pool, 5), ['only', 'only', 'only', 'only', 'only']);
});
t('separate pools rotate on their own', () => {
  const a = ['a1', 'a2', 'a3'], b = ['b1', 'b2'];
  const mixed = []; for (let i = 0; i < 12; i++) { mixed.push(pick(a)); mixed.push(pick(b)); }
  assertFullCycles(a, mixed.filter((s) => s.startsWith('a'))); assertFullCycles(b, mixed.filter((s) => s.startsWith('b')));
  assertNoBackToBack(mixed.filter((s) => s.startsWith('a')), 'pool a'); assertNoBackToBack(mixed.filter((s) => s.startsWith('b')), 'pool b');
});
t('the same pool used from two call sites still never repeats back to back', () => {
  const pool = ['x', 'y', 'z'];
  const seq = []; for (let i = 0; i < 18; i++) seq.push(i % 2 ? pick(pool) : pick(pool));
  assertFullCycles(pool, seq); assertNoBackToBack(seq, 'shared pool');
});
t('dialogue rotation does not consume Daily Challenge or seeded gameplay dice', () => {
  const before = dailyChallenge('2026-12-25', 3);
  const r = rng(99), first = [r(), r(), r()];
  drain(LINES.spirit.bad, 20); drain(LINES.ren.think, 20); drain(LINES.daichi.greet.sakura, 8);
  const r2 = rng(99); assert.deepEqual([r2(), r2(), r2()], first);
  assert.deepEqual(dailyChallenge('2026-12-25', 3), before);
});
t('two-player still draws Course and golfer lines through pick()', () => {
  const src = readFileSync(new URL('../src/pvp-game.js', import.meta.url), 'utf8');
  assert.match(src, /import \{ LINES, CAST, pick \} from '\.\/lines\.js'/);
  assert.match(src, /pick\(say\)/); assert.match(src, /pick\(LINES\[g\.hero\]\.spirit\)/);
  const game = readFileSync(new URL('../src/game.js', import.meta.url), 'utf8');
  assert.match(game, /import \{ LINES, CAST, HEROES, pick \} from '\.\/lines\.js'/);
});
t('pick still returns a pool line when Math.random is pinned', () => {
  const rnd = Math.random; Math.random = () => 0;
  try { const pool = ['p', 'q', 'r'], seq = drain(pool, 9); assertFullCycles(pool, seq); assertNoBackToBack(seq, 'pinned random'); }
  finally { Math.random = rnd; }
});

console.log(`${n} passed`);
