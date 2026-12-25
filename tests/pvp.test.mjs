// Two-player rules, protocol and transport, no browser needed.
// node tests/pvp.test.mjs
import assert from 'node:assert/strict';
import { CODE_CHARS, CODE_LEN, PROTOCOL, SCHEMA, makeCode, validCode, cleanCode, roomFromUrl, inviteUrl, newSeed, encode, decode, other, Inbox, Match, scoreHole, tally, windFor, setWind, stageWorld, expire, settle, applyCast, outcome, crater, follow } from '../src/pvp.js';
import { Room, TROUBLE } from '../src/pvp-net.js';
import { HOLES } from '../src/holes.js'; import { World, POWER_IDS } from '../src/world.js'; import { castPower } from '../src/ai.js'; import { teeBall } from '../src/turn.js'; import { step, launch, makeBall, simulate } from '../src/physics.js';
let n = 0; const t = async (name, f) => { await f(); n++; console.log('ok  ' + name); }, tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));

// ---- codes and links ----
await t('room codes: five clear characters, well spread', () => {
  for (const c of '0O1IL') assert.ok(!CODE_CHARS.includes(c)); assert.equal(new Set(CODE_CHARS).size, CODE_CHARS.length); assert.match(CODE_CHARS, /^[A-Z2-9]+$/); const seen = new Set(), used = new Set();
  for (let i = 0; i < 3000; i++) { const c = makeCode(); assert.equal(c.length, CODE_LEN); assert.ok(validCode(c), c); seen.add(c); for (const q of c) used.add(q); } assert.ok(seen.size > 2985); assert.equal(used.size, CODE_CHARS.length);
  for (const bad of ['', 'ABCD', 'ABCDEF', 'ABCD0', 'ABCDO', 'ABCD1', 'ABCDI', 'ABCDL', 'abcde', 'AB DE', null, undefined, 12345, ['A', 'B', 'C', 'D', 'E']]) assert.ok(!validCode(bad), String(bad));
});
await t('typed or pasted codes are cleaned up', () => { assert.equal(cleanCode(' ab-c d2 '), 'ABCD2'); assert.equal(cleanCode('https://fairwayspirits.xyz/?room=QK7MP&x=1'), 'QK7MP'); assert.equal(cleanCode('ABCDEFGH'), 'ABCDE'); assert.equal(cleanCode('a0o1ilb'), 'AB'); assert.equal(cleanCode(null), ''); });
await t('?room= is read from any address, and junk is ignored', () => {
  for (const [u, want] of [['?room=ABCDE', 'ABCDE'], ['?room=abcde', 'ABCDE'], ['?a=1&room=QK7MP#top', 'QK7MP'], ['https://fairwayspirits.xyz/?room=QK7MP', 'QK7MP'], ['?room=%20ABCDE', 'ABCDE'], ['', null], ['?room=', null], ['?room=ABC', null], ['?room=ABCD0', null], ['?room=ABCDEF', null], ['?room=%E0%A4%A', null], ['?room=<img>', null], ['?bedroom=ABCDE', null], [undefined, null]]) assert.equal(roomFromUrl(u), want, String(u));
});
await t('invite links keep the page and replace everything else', () => { assert.equal(inviteUrl('https://fairwayspirits.xyz/', 'QK7MP'), 'https://fairwayspirits.xyz/?room=QK7MP'); assert.equal(inviteUrl('http://127.0.0.1:81/golf/index.html?room=AAAAA#x', 'QK7MP'), 'http://127.0.0.1:81/golf/index.html?room=QK7MP'); const c = makeCode(); assert.equal(roomFromUrl(inviteUrl('https://a.b/c/', c)), c); });

// ---- messages ----
const swing = { club: 'driver', power: 0.93, aim: 0.1234567890123, range: 60, spinX: 0, spinY: 0.5, curve: -0.1 }, GOOD = {
  hello: { v: 1 }, full: {}, ping: {}, bye: {}, lobby: { role: 'golfer', len: 9, back: true, hero: 'hana', diff: 1 }, pick: { hero: 'daichi' }, ready: { on: true }, start: { seed: 42, role: 'course', len: 18, back: false, hero: 'daichi', diff: 2 }, hole: { i: 4, seed: 42, angle: 1.25, speed: 6.5 },
  cast: { id: 'gale', x: 1, z: -200.5, dx: 0.6, dz: -0.8, energy: 40 }, lock: { stroke: 2, casts: 1 }, shot: { stroke: 2, x: 1, z: -99.123456789, power: 20, shot: swing, grade: { perfect: true, good: true, spirit: false, err: 0.02 }, end: { x: 4, z: -210, result: 'rest' } }, score: { i: 0, strokes: 5 }, next: { i: 0 }, rematch: {},
};
await t('every message survives the trip bit for bit', () => { assert.deepEqual(Object.keys(GOOD).sort(), Object.keys(SCHEMA).sort()); for (const k in GOOD) { const s = encode(k, GOOD[k]); assert.equal(typeof s, 'string'); assert.ok(s.length < 1000); assert.deepEqual(decode(s), { t: k, ...GOOD[k] }); } });
await t('broken, hostile or unknown messages are refused', () => {
  for (const bad of [null, undefined, 7, '', '{', '[]', '"x"', 'null', '{}', '{"t":"nope"}', '{"t":"constructor"}', '{"t":"__proto__"}', { t: 5 }, 'x'.repeat(5000)]) assert.equal(decode(bad), null, String(bad).slice(0, 30));
  const no = (k, path, v) => { const m = structuredClone({ t: k, ...GOOD[k] }); let o = m; for (const q of path.slice(0, -1)) o = o[q]; if (v === undefined) delete o[path.at(-1)]; else o[path.at(-1)] = v; assert.equal(decode(m), null, `${k}.${path.join('.')}=${v}`); };
  no('cast', ['id'], 'nuke'); no('cast', ['x'], 1e9); no('cast', ['dx'], 50); no('cast', ['energy'], 101); no('cast', ['x'], '1'); no('cast', ['z']); no('shot', ['shot', 'club'], 'bazooka'); no('shot', ['shot', 'power'], 9); no('shot', ['shot', 'aim'], NaN); no('shot', ['shot', 'aim'], Infinity); no('shot', ['shot'], null); no('shot', ['shot'], []); no('shot', ['end', 'result'], 'win'); no('shot', ['grade', 'perfect'], 1); no('shot', ['end']); no('lobby', ['len'], 7); no('lobby', ['hero'], '<b>'); no('lobby', ['role'], 'both'); no('hole', ['i'], 18); no('hole', ['i'], 1.5); no('hole', ['speed'], -1); no('start', ['seed'], 0); no('score', ['strokes'], 0);
  assert.deepEqual(decode({ t: 'pick', hero: 'hana', extra: '<script>' }), { t: 'pick', hero: 'hana' }, 'unknown fields are dropped'); assert.throws(() => encode('cast', { id: 'gale' })); assert.throws(() => encode('dance'));
});
await t('messages wait their turn, in order, and strays are dropped', async () => {
  const q = new Inbox(); q.push({ t: 'cast', k: 1 }); q.push({ t: 'cast', k: 2 }); q.push({ t: 'lock' }); assert.equal((await q.take('cast', 'lock')).k, 1); assert.equal((await q.take('cast', 'lock')).k, 2); assert.equal((await q.take('cast', 'lock')).t, 'lock');
  const p = q.take('shot'); q.push({ t: 'cast' }); q.push({ t: 'shot', k: 9 }); assert.equal((await p).k, 9); let late = 0; q.take('pick').then(() => late++); q.idle(); q.push({ t: 'pick' }); await tick(); assert.equal(late, 0, 'an idle listener hears nothing'); assert.equal((await q.take('pick')).t, 'pick', 'but the message is kept'); q.push({ t: 'next' }); q.clear(); q.push({ t: 'score' }); assert.equal((await q.take('next', 'score')).t, 'score');
});

// ---- turn order ----
await t('Pass & Play: the device changes hands before every prep and every swing', () => {
  const m = new Match({ local: true, pars: [4, 3] }), log = [], go = (e, s) => { m.do(e, s); log.push(`${m.phase}:${m.turn}`); };
  assert.equal(m.turn, null); go('tee'); go('ready'); go('cast'); go('cast'); assert.equal(m.casts, 2); go('lock'); go('ready'); go('shot'); go('rest', 1); assert.deepEqual([m.stroke, m.casts], [2, 0]); go('ready'); go('lock'); go('ready'); go('shot'); go('holed', 4); go('next');
  assert.deepEqual(log, ['pass-course:course', 'prep:course', 'prep:course', 'prep:course', 'pass-golfer:golfer', 'aim:golfer', 'flight:golfer', 'pass-course:course', 'prep:course', 'pass-golfer:golfer', 'aim:golfer', 'flight:golfer', 'card:null', 'hole:null']); assert.ok(m.plays('golfer') && m.plays('course')); assert.equal(m.hole, 1);
  for (const e of ['tee', 'ready', 'lock', 'ready', 'shot']) m.do(e); m.do('holed', 5); assert.equal(m.do('next'), 'final'); assert.deepEqual(tally(m.rec), { golfer: 1, course: 1, winner: null }); m.do('rematch'); assert.deepEqual([m.phase, m.hole, m.rec.length, m.stroke], ['hole', 0, 0, 1]);
});
await t('online: no hand-overs, each side plays one role', () => { for (const role of ['golfer', 'course']) { const m = new Match({ role, pars: [4] }), seen = ['tee', 'cast', 'lock', 'shot'].map((e) => m.do(e)); assert.deepEqual(seen, ['prep', 'prep', 'aim', 'flight']); assert.ok(m.plays(role) && !m.plays(other(role))); assert.equal(m.do('rest', 3), 'prep'); assert.equal(m.stroke, 4); } });
await t('moves out of turn are refused and change nothing', () => { const m = new Match({ local: true, pars: [4] }); for (const [to, bad] of [[null, ['ready', 'cast', 'lock', 'shot', 'rest', 'holed', 'next', 'rematch']], ['tee', ['cast', 'lock', 'shot', 'tee']], ['ready', ['shot', 'ready', 'rest']], ['lock', ['cast', 'shot', 'lock']], ['ready', ['cast', 'lock']], ['shot', ['shot', 'cast', 'next']]]) { if (to) m.do(to); const was = m.phase; for (const e of bad) { assert.ok(!m.can(e)); assert.throws(() => m.do(e), /makes no sense/); assert.equal(m.phase, was); } } });
await t('par or better is the golfer\'s hole, over par the Course\'s', () => { assert.deepEqual([2, 3, 4, 5, 8].map((s) => scoreHole(s, 4).win), [-1, -1, -1, 1, 1]); assert.equal(tally([scoreHole(4, 4), scoreHole(3, 3), scoreHole(9, 5)]).winner, 'golfer'); assert.equal(tally([scoreHole(5, 4)]).winner, 'course'); assert.equal(tally([]).winner, null); });

// ---- two devices, one board ----
await t('wind comes from the seed alone', () => { for (let i = 0; i < 18; i++) { const h = HOLES[i], a = windFor(h, 77, i); assert.deepEqual(a, windFor(h, 77, i)); assert.notDeepEqual(a, windFor(h, 78, i)); assert.ok(Math.abs(a.angle - h.wind.angle) <= 0.45 && a.speed >= h.wind.speed * 0.85 && a.speed <= h.wind.speed * 1.15); assert.ok(decode(encode('hole', { i, seed: 77, ...a }))); } for (let i = 0; i < 50; i++) { const s = newSeed(); assert.ok(Number.isInteger(s) && s > 0 && s < 2 ** 31); } });
const board = (W) => JSON.stringify([W.wind, W.rain, W.tilt, W.bunkers, W.patches.map(({ x, z, r, grow, target }) => [x, z, r, grow, target]), W.wells, W.cleared, W.misted, W.dynTrees.map((q) => [q.x, q.y, q.z, q.R, q.grow]), [...W.T.h].reduce((a, v, i) => (a + v * ((i % 97) + 1)) % 1e9, 0)]);
for (const i of [0, 1, 8]) await t(`${HOLES[i].id}: different frame rates, late messages, same board, same ball`, () => {
  const h = HOLES[i], A = new World(h), B = new World(h), wind = windFor(h, 5, i), a = stageWorld(A), b = stageWorld(B), ball = teeBall(A), P = A.T.pin; setWind(A, wind); setWind(B, wind);
  for (let round = 0; round < 3; round++) {
    if (round) { expire(A); expire(B); } a.still = b.still = false; let k = 0;
    for (const id of round === 2 ? ['bunker', 'warp'] : [...POWER_IDS, 'bunker', 'bunker']) { // bunkers stack, spread and push out the oldest
      const target = { x: P.x * 0.5 + (k % 4) * 9 - 12, z: P.z * (0.3 + 0.11 * k) }, dir = { x: Math.sin(k + 1), z: -Math.cos(k + 1) }, r = castPower(A, id, { target, dir, avoid: ball }); k++; if (!r.ok) continue;
      const m = decode(encode('cast', { id, x: r.x ?? target.x, z: r.z ?? target.z, dx: dir.x, dz: dir.z, energy: 50 })); assert.ok(applyCast(B, m, ball).ok); assert.ok(!Object.hasOwn(B, 'legalSpot'));
      for (let q = 0; q < 7 + k; q++) A.update(1 / 60); for (let q = 0; q < k % 3; q++) B.update(1 / 11);
    }
    settle(A); settle(B); a.still = b.still = true; assert.equal(board(A), board(B), `round ${round}`); const before = board(A); for (let q = 0; q < 60; q++) A.update(1 / 30); assert.equal(board(A), before, 'nothing moves while the golfer thinks'); if (round < 2) assert.ok(A.gust && A.rain === 1 && A.bunkers.length <= 5);
    for (const shot of [{ club: 'driver', power: 0.9, aim: 0.05, range: 60, spinY: 0.4 }, { club: 'iron', power: 1, aim: -0.1, range: 60, curve: 0.3 }]) { const end = outcome(A, ball, shot); assert.deepEqual(outcome(B, ball, JSON.parse(JSON.stringify(shot))), end); assert.equal(follow(B, ball, shot, end), null, 'agreed: no correction'); const live = launch(makeBall(ball.x, ball.y, ball.z), B, shot); while (live.mode !== 'done') step(live, B); assert.deepEqual([live.x, live.z, live.result], [end.x, end.z, end.result], 'the ball on screen ends where the message says'); }
  }
  expire(A); settle(A); assert.deepEqual([A.gust, A.rain, A.tilt.x, A.wind.x], [null, h.rainy || 0, 0, A.baseWind.x], 'timed powers last one shot');
});
await t('Signature Shots cross the wire, and an Earthshaker breaks the same ground on both boards', () => {
  let broke = 0; for (const sig of ['hana', 'daichi']) for (const club of ['driver', 'iron']) {
    const A = new World(HOLES[0]), B = new World(HOLES[0]), ball = teeBall(A); for (const W of [A, B]) { setWind(W, { angle: 1.2, speed: 9 }); stageWorld(W); }
    const plain = { club, power: 0.9, aim: 0, range: 60, curve: 0 }, shot = { ...plain, sig }; for (const W of [A, B]) { castPower(W, 'gale', { dir: { x: 1, z: 0 } }); settle(W); } const L = simulate(A, ball, shot).land; for (const W of [A, B]) { W.bloom(L.x, L.z, 5.6); settle(W); } // sand right where it comes down
    const end = outcome(A, ball, shot), m = decode(encode('shot', { ...GOOD.shot, shot, end })); assert.deepEqual([m.shot, m.end], [shot, end]); assert.ok(Math.hypot(outcome(A, ball, plain).x - end.x, outcome(A, ball, plain).z - end.z) > 1, 'not a plain swing');
    assert.equal(follow(B, ball, m.shot, m.end), null, 'both devices fly it alike'); const live = launch(makeBall(ball.x, ball.y, ball.z), A, shot); while (live.mode !== 'done') step(live, A); if (live.crater) { broke++; A.shatter(live.crater); } crater(B, m.end); assert.equal(B.cleared.length, live.crater ? 1 : 0);
    for (const W of [A, B]) { expire(W); settle(W); } assert.equal(board(A), board(B), `${sig} ${club}`);
  } assert.ok(broke, 'an Earthshaker broke something'); const no = (s, e) => assert.equal(decode({ t: 'shot', ...GOOD.shot, shot: { ...swing, ...s }, end: { ...GOOD.shot.end, ...e } }), null); no({ sig: 'nobody' }); no({ sig: null }); no({}, { cx: 1e9, cz: 0 });
});
await t('mist holds until the swing, then lifts even though the board is frozen', () => {
  const W = new World(HOLES[0]), s = stageWorld(W); castPower(W, 'mist', {}); for (let i = 0; i < 1200; i++) W.update(1 / 30); assert.ok(W.misted, 'thinking time does not burn it off'); settle(W); s.still = true; for (let i = 0; i < 600; i++) W.update(1 / 30); assert.ok(W.misted && W.fog === 1); W.mistT = 0; for (let i = 0; i < 60; i++) W.update(1 / 30); assert.equal(W.fog, 0);
});
await t('if two browsers ever disagree, the golfer\'s ending wins, smoothly', () => {
  const W = new World(HOLES[0]), b0 = teeBall(W), shot = { club: 'iron', power: 0.8, aim: 0, range: 60 }, mine = outcome(W, b0, shot);
  for (const end of [{ x: mine.x + 6, z: mine.z - 4, result: 'rest' }, { x: W.T.pin.x, z: W.T.pin.z, result: 'cup' }, { x: mine.x, z: mine.z, result: 'water' }]) {
    const f = follow(W, b0, shot, end); assert.ok(f); const b = launch(makeBall(b0.x, b0.y, b0.z), W, shot), ev = []; let k = 0, jump = 0, px = b.x, pz = b.z; while (b.mode !== 'done' && k++ < 9000) { f(b, W, (e) => ev.push(e)); assert.ok(b.y >= W.T.height(b.x, b.z) - 1e-6); jump = Math.max(jump, Math.hypot(b.x - px, b.z - pz)); px = b.x; pz = b.z; }
    assert.deepEqual([b.x, b.z, b.result, b.mode], [end.x, end.z, end.result, 'done']); assert.deepEqual(ev, [{ rest: 'stop', cup: 'cup', water: 'splash' }[end.result]]); assert.ok(jump < 2.5, `jumps ${jump}`);
  }
});

// ---- transport, against a pretend PeerJS ----
class Emitter { constructor() { this.h = {}; } on(e, f) { (this.h[e] ||= []).push(f); return this; } emit(e, ...a) { for (const f of this.h[e] || []) f(...a); } }
const broker = () => {
  const ids = new Map(), net = { ids, down: false, taken: 0, peers: [], wires: [] };
  class Conn extends Emitter { constructor() { super(); this.open = false; } send(d) { if (!this.open) throw new Error('closed'); const o = this.far; if (!net.mute) setTimeout(() => o.open && o.emit('data', d)); } close() { if (this.shut) return; this.shut = true; const was = this.open; this.open = false; if (was) this.emit('close'); setTimeout(() => this.far.close()); } }
  net.Peer = class extends Emitter {
    constructor(id) { super(); this.id = id; this.destroyed = this.disconnected = false; net.peers.push(this); setTimeout(() => this.enter()); }
    enter() { if (this.destroyed) return; if (net.down) { this.disconnected = true; return this.emit('error', { type: 'network' }); } if (net.taken-- > 0) return this.emit('error', { type: 'unavailable-id' }); ids.set(this.id, this); this.disconnected = false; this.emit('open', this.id); }
    connect(id) { const a = new Conn(), b = new Conn(); a.far = b; b.far = a; net.wires.push(a); setTimeout(() => { const p = ids.get(id); if (!p) return this.emit('error', { type: 'peer-unavailable' }); if (net.silent) return; p.emit('connection', b); a.open = b.open = true; a.emit('open'); b.emit('open'); }); return a; }
    cut() { this.disconnected = true; ids.delete(this.id); this.emit('disconnected'); } reconnect() { setTimeout(() => this.enter()); } destroy() { this.destroyed = true; ids.delete(this.id); for (const w of net.wires) if (w.shut !== true && (w.mine === this)) w.close(); }
  }; return net;
};
const seat = (net, o = {}) => { const log = [], r = new Room({ state: (s) => log.push(s), message: (m) => log.push(m), link: (q) => log.push(`link ${q}`), lost: (w) => log.push(`lost ${w}`), fail: (w) => log.push(`fail ${w}`) }, { load: async () => net.Peer, online: () => true, wait: { broker: 60, join: 90, beat: 15, weak: 45, lost: 120, revive: 5 }, ...o }); r.log = log; return r; };
const pair = async (net) => { const h = seat(net), g = seat(net); await h.host(); await tick(10); await g.join(h.code); await tick(20); return [h, g]; };
await t('host and guest meet, talk and part', async () => {
  const net = broker(), [h, g] = await pair(net); assert.ok(validCode(h.code)); assert.deepEqual(h.log, ['opening', 'waiting', 'connected']); assert.deepEqual(g.log, ['opening', 'joining', 'connected']); assert.ok(h.send('ready', { on: true })); g.send('pick', { hero: 'hana' }); g.conn.send('garbage'); g.conn.send('{"t":"cast"}'); await tick(10); assert.deepEqual(g.log.at(-1), { t: 'ready', on: true }); assert.deepEqual(h.log.at(-1), { t: 'pick', hero: 'hana' }, 'junk never reaches the game');
  const third = seat(net); await third.join(h.code); await tick(30); assert.equal(third.log.at(-1), 'fail full'); assert.equal(h.state, 'connected', 'a third player disturbs nobody'); g.close(); await tick(10); assert.equal(h.log.at(-1), 'lost left'); h.reopen(); assert.equal(h.state, 'waiting'); const g2 = seat(net); await g2.join(h.code); await tick(20); assert.equal(h.state, 'connected', 'the room takes the next guest'); g2.close(); h.close();
});
await t('every way of not connecting ends in a clear message', async () => {
  const fails = async (net, o, how, prep) => { const r = seat(net, o); prep?.(r); await (how ? r.join(how) : r.host()); await tick(140); const f = r.log.filter((x) => typeof x === 'string' && x.startsWith('fail')); assert.equal(f.length, 1, 'said once'); assert.equal(r.state, 'failed'); assert.ok(TROUBLE[f[0].slice(5)], f[0]); assert.equal(r.send('ping'), false); return f[0].slice(5); };
  assert.equal(await fails(broker(), {}, 'ABCDE'), 'no-room'); assert.equal(await fails(Object.assign(broker(), { down: true })), 'broker'); assert.equal(await fails(Object.assign(broker(), { down: true }), {}, 'ABCDE'), 'broker'); assert.equal(await fails(broker(), { online: () => false }), 'offline'); assert.equal(await fails(broker(), { load: async () => { throw new Error('404'); } }), 'lib');
  assert.equal(await fails({ Peer: class extends Emitter { destroy() {} } }), 'broker', 'a broker that never answers'); { const net = broker(), h = seat(net); await h.host(); await tick(10); net.silent = true; assert.equal(await fails(net, {}, h.code), 'no-answer'); h.close(); }
  { const net = broker(), h = seat(net); await h.host(); await tick(10); const g = seat(net); g.send = (type, d) => Room.prototype.send.call(g, type, type === 'hello' ? { v: PROTOCOL + 1 } : d); h.send = (type, d) => Room.prototype.send.call(h, type, type === 'hello' ? { v: PROTOCOL + 1 } : d); await g.join(h.code); await tick(20); assert.equal(g.log.at(-1), 'fail version'); assert.equal(h.state, 'waiting'); h.close(); }
});
await t('a code already in use is swapped for another', async () => { const net = broker(), codes = ['AAAAA', 'BBBBB', 'CCCCC'], h = seat(net, { makeCode: () => codes.shift() }); net.taken = 2; await h.host(); await tick(30); assert.deepEqual([h.state, h.code], ['waiting', 'CCCCC']); h.close(); });
await t('a waiting host who leaves the browser gets the same room back', async () => { const net = broker(), h = seat(net); await h.host(); await tick(10); const code = h.code; h.peer.cut(); await tick(30); assert.deepEqual([h.state, h.code], ['waiting', code]); const g = seat(net); await g.join(code); await tick(20); assert.equal(h.state, 'connected'); h.peer.cut(); await tick(30); assert.equal(h.state, 'connected', 'once connected, the broker no longer matters'); g.close(); h.close(); });
await t('silence is noticed: first weak, then dropped', async () => {
  const net = broker(), [h, g] = await pair(net), until = async (f) => { for (let i = 0; i < 400; i++) { if (f()) return; await tick(5); } throw new Error(`never: ${f}`); };
  net.mute = true; await until(() => h.log.includes('link weak')); net.mute = false; await until(() => h.log.at(-1) === 'link ok'); net.mute = true; await until(() => h.log.includes('lost dropped') && g.log.some((x) => /^lost /.test(x))); await tick(40); assert.equal(h.log.filter((x) => /^lost /.test(x)).length, 1); h.close(); g.close();
});
await t('a page that freezes while it starts up still gets through', async () => {
  const net = broker(), h = seat(net); await h.host(); await tick(10); const g = seat(net, { wait: { join: 80, broker: 80 } }); await g.join(h.code); const end = Date.now() + 160; while (Date.now() < end); await tick(60); assert.deepEqual(g.log, ['opening', 'joining', 'connected']); g.close(); await tick(20); h.close();
});
await t('closing early leaves nothing running', async () => { const net = broker(), h = seat(net); const p = h.host(); h.close(); await p; await tick(30); assert.deepEqual(h.log, ['opening']); assert.equal(net.peers.length, 0); assert.equal(h.timers.size, 0); });
console.log(`${n} two-player tests passed`);
