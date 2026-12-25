// The smallest TURN server that lets two browsers on this machine reach each other over TCP. Real WebRTC (ICE, DTLS, SCTP) runs through it, no packet leaves the
// computer, and it also works where a browser policy forbids WebRTC over UDP. Tests only: relayed addresses are made up and exist only in here.
import net from 'node:net'; import crypto from 'node:crypto';
const COOKIE = 0x2112a442, IP = 0xc0000201 /* 192.0.2.1, reserved for examples */, USER = 'test', PASS = 'test', REALM = 'golf', KEY = crypto.createHash('md5').update(`${USER}:${REALM}:${PASS}`).digest(), pad = (n) => (4 - (n % 4)) % 4;
const attr = (t, v) => { const h = Buffer.alloc(4); h.writeUInt16BE(t); h.writeUInt16BE(v.length, 2); return Buffer.concat([h, v, Buffer.alloc(pad(v.length))]); };
const addr = (t, ip, port) => { const b = Buffer.alloc(8); b[1] = 1; b.writeUInt16BE(port ^ (COOKIE >>> 16), 2); b.writeUInt32BE((ip ^ COOKIE) >>> 0, 4); return attr(t, b); }, u32 = (t, n) => { const b = Buffer.alloc(4); b.writeUInt32BE(n); return attr(t, b); };
const message = (type, id, attrs, sign) => { let body = Buffer.concat(attrs); const h = Buffer.alloc(8); h.writeUInt16BE(type); h.writeUInt32BE(COOKIE, 4); h.writeUInt16BE(body.length + (sign ? 24 : 0), 2); if (sign) body = Buffer.concat([body, attr(8, crypto.createHmac('sha1', KEY).update(Buffer.concat([h, id, body])).digest())]); return Buffer.concat([h, id, body]); };
export const turn = () => new Promise((ok) => {
  const at = new Map(), open = new Set(); let next = 50000; // relayed port > client
  const deliver = (from, port, data) => { const to = at.get(port); if (!to || !from.port) return; const ch = to.byPort.get(from.port); if (!ch) return void to.s.write(message(0x0017, crypto.randomBytes(12), [addr(0x12, IP, from.port), attr(0x13, data)])); const h = Buffer.alloc(4); h.writeUInt16BE(ch); h.writeUInt16BE(data.length, 2); to.s.write(Buffer.concat([h, data, Buffer.alloc(pad(data.length))])); };
  const hear = (c, m) => {
    const type = m.readUInt16BE(0), id = m.subarray(8, 20), A = {}; for (let i = 20; i + 4 <= m.length; ) { const n = m.readUInt16BE(i + 2); A[m.readUInt16BE(i)] ??= m.subarray(i + 4, i + 4 + n); i += 4 + n + pad(n); }
    const peer = A[0x12] && (A[0x12].readUInt16BE(2) ^ (COOKIE >>> 16)), good = (...a) => c.s.write(message(type | 0x100, id, a, true)), mapped = () => addr(0x20, 0x7f000001, c.s.remotePort || 1);
    if (type === 0x0016) return deliver(c, peer, A[0x13]); if (type === 1) return void c.s.write(message(0x101, id, [mapped()]));
    if (!A[8]) return void c.s.write(message(type | 0x110, id, [attr(9, Buffer.concat([Buffer.from([0, 0, 4, 1]), Buffer.from('Unauthorized')])), attr(0x14, Buffer.from(REALM)), attr(0x15, Buffer.from('nonce'))]));
    if (type === 3) { c.port ||= next++; at.set(c.port, c); return good(addr(0x16, IP, c.port), mapped(), u32(0x0d, 600)); } if (type === 4) return good(A[0x0d] ? attr(0x0d, A[0x0d]) : u32(0x0d, 600));
    if (type === 9) { const ch = A[0x0c].readUInt16BE(0); c.byChannel.set(ch, peer); c.byPort.set(peer, ch); } good();
  };
  const srv = net.createServer((s) => {
    const c = { s, byChannel: new Map(), byPort: new Map() }; let q = Buffer.alloc(0); open.add(s); s.setNoDelay(true); s.on('error', () => {}); s.on('close', () => { open.delete(s); at.delete(c.port); });
    s.on('data', (d) => { q = Buffer.concat([q, d]); while (q.length >= 4) { const n = q.readUInt16BE(2), chan = q[0] >= 0x40, size = chan ? 4 + n + pad(n) : 20 + n; if (q.length < size) return; const m = q.subarray(0, size); q = q.subarray(size); if (chan) deliver(c, c.byChannel.get(m.readUInt16BE(0)), m.subarray(4, 4 + n)); else hear(c, m); } });
  }).listen(0, '127.0.0.1', () => ok({ ice: { urls: `turn:127.0.0.1:${srv.address().port}?transport=tcp`, username: USER, credential: PASS }, close: () => { for (const s of open) s.destroy(); srv.close(); } }));
});
// Runs in the page before anything else: the game's own connection code, pointed at the relay above instead of the public servers.
export const useTurn = (ice) => { const Real = window.RTCPeerConnection; window.RTCPeerConnection = class extends Real { constructor(c) { super({ ...c, iceServers: [ice] }); } }; };
