import { chromium } from 'playwright-core';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SHOTS = path.join(ROOT, 'tests/shots'); fs.mkdirSync(SHOTS, { recursive: true });
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
export const serve = () => new Promise((ok) => { const s = http.createServer((q, r) => { const f = path.join(ROOT, 'sub' && decodeURIComponent(q.url.split('?')[0]).replace(/^\/golf\//, '/')); const p = f.endsWith('/') ? f + 'index.html' : f; if (!p.startsWith(ROOT) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0, () => ok({ url: `http://127.0.0.1:${s.address().port}/golf/`, close: () => s.close() })); });
// strict: keep Chrome's own autoplay rules, so sound has to be unlocked by a real gesture
export const launch = (strict) => chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', ...(strict ? [] : ['--autoplay-policy=no-user-gesture-required'])] });
export const VIEWS = { desktop: { viewport: { width: 1280, height: 720 } }, portrait: { viewport: { width: 440, height: 956 }, isMobile: true, hasTouch: true }, landscape: { viewport: { width: 956, height: 440 }, isMobile: true, hasTouch: true } };
export async function open(b, url, view, errs, opt = {}) {
  const c = await b.newContext({ ...VIEWS[view], deviceScaleFactor: opt.dpr || 1 }); const p = await c.newPage(); p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver Message/.test(m.text())) errs.push(`[${view}] ${m.type()}: ${m.text().slice(0, 600)}`); }); p.on('pageerror', (e) => errs.push(`[${view}] pageerror: ${e.stack.slice(0, 600)}`)); p.on('requestfailed', (r) => errs.push(`[${view}] failed: ${r.url()}`)); p.on('response', (r) => { if (r.status() >= 400) errs.push(`[${view}] ${r.status()} ${r.url()}`); });
  await p.goto(url); await p.waitForFunction(() => window.__game && window.__game.state === 'title', null, { timeout: 60000 }); return p;
}
export const press = async (p, sel, touch) => (touch ? p.tap(sel) : p.click(sel));
