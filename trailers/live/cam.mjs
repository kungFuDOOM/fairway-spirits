// The camera rig: plays the shipped game on a fake clock and films it. take(): one real match, driven by a script.
import { chromium } from 'playwright-core'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };
export const serve = (root) => new Promise((ok) => { const s = http.createServer((q, r) => { let p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; if (!p.startsWith(root) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0, () => ok({ url: `http://127.0.0.1:${s.address().port}/`, close: () => s.close() })); });
export const launch = () => chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const boot = ({ seed, secs, rate, music }) => {
  let a = seed >>> 0; Math.random = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; window.__seed = (n) => (a = n >>> 0); let z = 99; const aside = (f) => { const s = a; a = z; try { return f(); } finally { z = a; a = s; } }; window.__aside = aside;
  Object.defineProperty(navigator, 'userActivation', { get: () => ({ hasBeenActive: true, isActive: true }) });
  window.__split = () => { for (const k of ['play', 'strike', 'cast', 'fanfare', 'say', 'tick', 'weather', 'unlock']) { const f = __audio[k]; if (f) __audio[k] = function (...x) { return aside(() => f.apply(this, x)); }; } const r = __game.render; __game.render = function () { return aside(() => r.call(this)); }; }; // sound and drawing roll their own dice, so a take plays out the same with or without them
  for (const [k, v] of Object.entries({ 'fs-op': '1', 'fs-seen': '{"golfer":1,"course":1}', 'fs-music': music ? '1' : '0' })) localStorage.setItem(k, v);
  window.__now = 0; if (secs) window.AudioContext = function () { const c = new OfflineAudioContext(2, rate * secs, rate); Object.defineProperty(c, 'currentTime', { get: () => __now }); Object.defineProperty(c, 'state', { get: () => 'running' }); return (window.__off = c); };
  // once hold() is called, timers and thinking run on the film's clock, not the wall's
  const real = window.setTimeout.bind(window), T = []; let held = false, id = 1e6; window.__real = real; window.setTimeout = (f, d = 0, ...x) => { if (!held) return real(f, d, ...x); T.push([++id, __now + d / 1000, () => f(...x)]); return id; }; const cl = window.clearTimeout.bind(window); window.clearTimeout = (i) => { const k = T.findIndex((t) => t[0] === i); if (k >= 0) T.splice(k, 1); else cl(i); };
  const pn = performance.now.bind(performance); performance.now = () => (held ? 1e6 + __now * 1000 : pn());
  const ch = new MessageChannel(), wait = []; ch.port1.onmessage = () => wait.shift()?.(); const breathe = () => new Promise((r) => { wait.push(r); ch.port2.postMessage(0); });
  const seen = new Map(); window.__css = () => { for (const a of document.getAnimations()) { if (!seen.has(a)) { seen.set(a, __now); a.pause(); } a.currentTime = (__now - seen.get(a)) * 1000; } };
  window.__hold = () => { held = true; };
  window.__step = async (dt) => { __now += dt; for (const t of T.filter((t) => t[1] <= __now)) { T.splice(T.indexOf(t), 1); t[2](); } __game.update(dt); for (let i = 0; i < 3; i++) await breathe(); };
};
export async function open(b, url, o = {}) {
  const [w, h, dpr] = o.size || [1280, 720, 1.5], c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, ...(o.touch ? { hasTouch: true } : {}) }), p = await c.newPage(); p.errs = []; p.on('pageerror', (e) => p.errs.push(e.stack.slice(0, 500)));
  await p.addInitScript(boot, { seed: o.seed || 1, secs: o.secs || 0, rate: 44100, music: !!o.music }); await p.goto(url); await p.waitForFunction(() => window.__game && __game.state === 'title', null, { timeout: 60000 }); await p.evaluate(() => __split()); return p;
}
