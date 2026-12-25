// One room, two browsers. A WebRTC data channel set up through PeerJS's public broker, so the game itself needs no server.
// PeerJS ships with the game (vendor/) and is only loaded when someone opens an online room.
import { PROTOCOL, makeCode, encode, decode } from './pvp.js';

const PREFIX = 'fairway-spirits-', LIB = 'vendor/peerjs.min.js';
export const WAITS = { lib: 12000, broker: 15000, join: 25000, beat: 3000, weak: 9000, lost: 30000, revive: 1500 };
export const TROUBLE = {
  offline: 'You seem to be offline. Pass & Play works without a connection.',
  lib: 'The online part of the game did not load. Check your connection and try again.',
  webrtc: 'This browser cannot open a direct connection. Try a current Safari, Chrome, Edge or Firefox.',
  broker: 'The matchmaking server cannot be reached right now. Try again in a moment, or play Pass & Play.',
  'no-room': 'No open room has that code. Check it with your friend, and make sure their room is still open.',
  'no-answer': 'The other player did not answer. Make sure their room is still open, then try again.',
  nat: 'Your two networks would not connect directly. Try the same Wi-Fi, or switch one phone to mobile data.',
  full: 'That room already has two players.',
  version: 'You two have different versions of the game. Reload the page on both devices.',
};

// A time limit that only counts time the page was awake. An invite link connects while the game is still starting up, and a slow phone can freeze for longer than
// the whole limit there; one long timer would then go off before the answer that had already arrived was looked at. Returns a function that calls it off.
const limit = (ms, f) => { let n = 8, t; const go = () => { t = setTimeout(() => (--n ? go() : f()), ms / 8); }; go(); return () => clearTimeout(t); };

let lib = null;
export function loadPeerJs(ms = WAITS.lib) {
  if (window.Peer) return Promise.resolve(window.Peer);
  return (lib ||= new Promise((ok, no) => {
    const s = document.createElement('script'), end = (f, v) => { stop(); if (f === no) { lib = null; s.remove(); } f(v); }, stop = limit(ms, () => end(no, new Error('timeout')));
    s.src = LIB; s.async = true; s.onload = () => (window.Peer ? end(ok, window.Peer) : end(no, new Error('no Peer'))); s.onerror = () => end(no, new Error('load failed')); document.head.append(s);
  }));
}

// States: idle > opening > waiting (host) or joining (guest) > connected > lost, or failed / closed.
// Calls on.state(state), on.message(msg), on.link('ok' | 'weak'), on.lost('left' | 'dropped') and on.fail(reason).
export class Room {
  constructor(on, o = {}) { this.on = on; this.load = o.load || loadPeerJs; this.wait = { ...WAITS, ...o.wait }; this.newCode = o.makeCode || makeCode; this.online = o.online || (() => globalThis.navigator?.onLine !== false); this.state = 'idle'; this.timers = new Set(); this.dead = false; this.tries = 0; this.link = 'ok'; }
  set(s) { if (this.dead || this.state === s) return; this.state = s; this.on.state?.(s); }
  after(ms, f) { const stop = limit(ms, () => { this.timers.delete(stop); if (!this.dead) f(); }); this.timers.add(stop); return stop; }
  drop(stop) { stop?.(); this.timers.delete(stop); }

  host() { this.isHost = true; return this.open(() => this.claim()); }
  join(code) { this.isHost = false; this.code = code; return this.open(() => this.call()); }
  async open(go) {
    if (!this.online()) return this.fail('offline'); this.set('opening');
    try { this.Peer = await this.load(); } catch { return this.fail('lib'); }
    if (this.dead) return; try { go(); } catch { this.fail('webrtc'); }
  }
  peerFor(id) {
    const p = (this.peer = new this.Peer(id, { debug: 0 })), mine = (f) => (...a) => { if (!this.dead && this.peer === p) f(...a); }; this.opened = false;
    this.drop(this.brokerT); this.brokerT = this.after(this.wait.broker, () => { if (!this.opened) this.fail('broker'); });
    p.on('open', mine(() => { this.drop(this.brokerT); this.opened = true; this.tries = 0; this.ready(); }));
    p.on('error', mine((e) => this.trouble(e?.type))); p.on('disconnected', mine(() => this.revive())); return p;
  }
  claim() { this.code = this.newCode(); this.ready = () => { if (!this.conn) this.set('waiting'); }; this.peerFor(PREFIX + this.code).on('connection', (c) => this.greet(c)); }
  call() {
    this.ready = () => { if (this.conn) return; this.set('joining'); this.adopt(this.peer.connect(PREFIX + this.code, { reliable: true, serialization: 'json' })); };
    this.after(this.wait.join, () => { if (this.state !== 'connected' && this.state !== 'lost') this.fail('no-answer'); }); this.peerFor(`${PREFIX}guest-${Array.from({ length: 4 }, () => this.newCode()).join('')}`);
  }
  trouble(type) {
    if (this.state === 'connected') return; // the broker is only needed to meet
    if (type === 'unavailable-id' && !this.opened && this.isHost && ++this.tries < 5) { this.scrap(this.peer); return this.claim(); }
    if (type === 'peer-unavailable') return this.fail('no-room'); if (type === 'browser-incompatible') return this.fail('webrtc');
    if (this.isHost && this.opened) return; // 'disconnected' follows if it matters, and revive() deals with that
    this.fail(type === 'webrtc' ? 'nat' : 'broker');
  }
  // Phones cut the broker connection when the host hops to a chat app to send the invite. Take the room back up with the same code.
  revive() {
    if (this.conn || !this.opened || this.reviving) return; if (!this.isHost) return this.fail('broker'); if (++this.tries > 8) return this.fail('broker');
    this.reviving = true; this.after(this.wait.revive * Math.min(this.tries, 4), () => { this.reviving = false; if (this.conn || !this.peer.disconnected) return; if (this.peer.destroyed) return this.fail('broker'); this.set('opening'); try { this.peer.reconnect(); } catch { this.fail('broker'); } });
  }
  greet(c) {
    if (this.dead) return; c.on('error', () => {}); if (!this.conn) return this.adopt(c);
    c.on('open', () => { try { c.send(encode('full')); } catch { /* gone already */ } setTimeout(() => c.close(), 800); });
  }
  adopt(c) {
    this.conn = c; const mine = (f) => (...a) => { if (!this.dead && this.conn === c) f(...a); };
    c.on('open', mine(() => this.send('hello', { v: PROTOCOL }))); c.on('data', mine((d) => this.hear(d))); c.on('close', mine(() => this.gone('dropped'))); c.on('error', mine(() => { if (!c.open) this.gone('dropped'); }));
    if (this.isHost) this.after(this.wait.join, mine(() => { if (this.state !== 'connected') this.gone('dropped'); })); // a guest who never got through must not block the door
  }
  hear(raw) {
    const m = decode(raw); if (!m) return; this.seen = Date.now(); this.quality('ok');
    if (m.t === 'full') return this.fail('full'); if (m.t === 'bye') return this.gone('left'); if (m.t === 'ping') return;
    if (m.t === 'hello') { if (m.v !== PROTOCOL) return this.isHost ? this.gone('dropped') : this.fail('version'); if (this.state === 'connected') return; this.set('connected'); clearInterval(this.beatT); this.tick = Date.now(); this.beatT = setInterval(() => this.beat(), this.wait.beat); return; }
    if (this.state === 'connected') this.on.message?.(m);
  }
  beat() {
    const now = Date.now(); if (now - this.tick > this.wait.beat * 3) this.seen = now; this.tick = now; // this phone was asleep: that silence was ours
    this.send('ping'); const quiet = now - this.seen; if (quiet > this.wait.lost) this.gone('dropped'); else this.quality(quiet > this.wait.weak ? 'weak' : 'ok');
  }
  quality(q) { if (q !== this.link) { this.link = q; this.on.link?.(q); } }
  send(t, data) { const s = encode(t, data); if (!this.conn?.open) return false; try { this.conn.send(s); return true; } catch { return false; } }
  gone(why) {
    const was = this.state, c = this.conn; this.conn = null; clearInterval(this.beatT); try { c?.close(); } catch { /* already closed */ }
    if (was === 'connected') { this.set('lost'); this.on.lost?.(why); } else if (!this.isHost) this.fail('nat'); else if (this.peer?.disconnected) this.revive(); else this.set('waiting');
  }
  // The guest left the lobby: keep the same room open for them, or for someone else.
  reopen() { if (this.dead || !this.isHost || !this.peer || this.peer.destroyed) return this.fail('broker'); this.tries = 0; this.link = 'ok'; if (this.peer.disconnected) this.revive(); else this.set('waiting'); }
  fail(why) { if (this.dead) return; this.shut(); this.state = 'failed'; this.on.fail?.(why); }
  close() { if (this.dead) return; const c = this.conn; if (this.state === 'connected') this.send('bye'); this.shut(c ? 300 : 0); this.state = 'closed'; } // a moment for the goodbye to get out
  scrap(p) { try { p?.destroy(); } catch { /* never opened */ } }
  shut(ms = 0) { this.dead = true; clearInterval(this.beatT); for (const stop of this.timers) stop(); this.timers.clear(); const p = this.peer; if (ms) setTimeout(() => this.scrap(p), ms); else this.scrap(p); }
}
