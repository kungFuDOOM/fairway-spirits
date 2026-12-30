// Film a trailer: node trailers/film.mjs <opening|villain|duel|pov|fighter|reborn|anime|henshin|stream> [portrait|landscape] [--still 1.2,3.4 | --sound]
// --sound replaces only the soundtrack of a film that is already there.
// Renders every frame and the soundtrack offline, then joins them with ffmpeg into trailers/out/<show>-<view>.mp4.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawnSync } from 'node:child_process'; import { build } from 'esbuild'; import { serve, launch, ROOT } from '../tests/lib.mjs';
const [name = 'villain', view = 'portrait'] = process.argv.slice(2).filter((a, i, all) => !a.startsWith('--') && all[i - 1] !== '--still'), si = process.argv.indexOf('--still'), stills = si > 0 && process.argv[si + 1].split(',').map(Number);
const FPS = 30, RATE = 44100, OUT = path.join(ROOT, 'trailers/out'), TMP = path.join(OUT, `.${name}-${view}`), size = view === 'portrait' ? [540, 960, 2] : [1280, 720, 1.5]; fs.rmSync(TMP, { recursive: true, force: true }); fs.mkdirSync(TMP, { recursive: true });
const js = (await build({ entryPoints: [path.join(ROOT, 'trailers/studio.js')], bundle: true, format: 'iife', target: 'es2020', write: false, loader: { '.css': 'text' } })).outputFiles[0].text, srv = await serve(), errs = [];
async function studio(init) {
  const b = await launch(), p = await (await b.newContext({ viewport: { width: size[0], height: size[1] }, deviceScaleFactor: size[2] })).newPage(); p.on('pageerror', (e) => errs.push(e.stack.slice(0, 600))); p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 600)));
  await p.route('**/game.js', (r) => r.fulfill({ contentType: 'text/javascript', body: js })); await p.addInitScript(() => localStorage.setItem('fs-op', '1')); if (init) await p.addInitScript(init, RATE); await p.goto(srv.url); await p.waitForFunction(() => window.__studio && window.__game && __game.state === 'title', null, { timeout: 60000 }); return [b, p];
}
async function frames(times, file) {
  const [b, p] = await studio(); await p.evaluate(async ([n, pr]) => {
    await __studio.start(n, pr); const g = __game, seen = new Map(), css = () => { const t = g.op.t; for (const a of document.getAnimations()) { if (!seen.has(a)) { seen.set(a, t); a.pause(); } a.currentTime = (t - seen.get(a)) * 1000; } };
    window.__to = (t) => { while (g.op && g.op.t < t - 1e-4) { g.update(Math.min(1 / 30, t - g.op.t)); if (g.op) css(); } if (!window.__paint) g.render(); else window.__paint(); css(); }; css();
  }, [name, size[2]]);
  for (const [i, t] of times) { await p.evaluate((x) => __to(x), t); await p.screenshot({ path: file(i), type: 'jpeg', quality: 94 }); } await b.close();
}
async function sound() { // the song and every effect, played into an offline context by a fake clock
  const [b, p] = await studio((rate) => { window.__now = 0; window.AudioContext = function () { const c = new OfflineAudioContext(2, rate * 45, rate); Object.defineProperty(c, 'currentTime', { get: () => __now }); Object.defineProperty(c, 'state', { get: () => 'running' }); return (window.__off = c); }; });
  const b64 = await p.evaluate(async ([n, rate]) => {
    await __studio.start(n, 0.1); const g = __game, t0 = __audio.song.t0, len = __studio.length(n); while (g.op && g.op.t < len - 0.04) { __now = g.op.t + t0; g.update(1 / 60); }
    const buf = await OfflineAudioContext.prototype.startRendering.call(__off), L = buf.getChannelData(0), R = buf.getChannelData(1), a = Math.round(t0 * rate), N = Math.round(len * rate), o = new Int16Array(N * 2); for (let i = 0; i < N; i++) { o[i * 2] = Math.max(-1, Math.min(1, L[i + a] * 0.9)) * 32767; o[i * 2 + 1] = Math.max(-1, Math.min(1, R[i + a] * 0.9)) * 32767; }
    let s = ''; const u = new Uint8Array(o.buffer); for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s);
  }, [name, RATE]); fs.writeFileSync(path.join(TMP, 'sound.raw'), Buffer.from(b64, 'base64')); await b.close();
}
const mix = (len) => `loudnorm=I=-14:TP=-1.5:LRA=9,alimiter=limit=0.84:level=0,afade=t=out:st=${len - 0.5}:d=0.5`;
if (stills) { const n = Math.min(3, stills.length), all = stills.map((t) => [t.toFixed(2).padStart(5, '0'), t]); await Promise.all(Array.from({ length: n }, (_, k) => frames(all.slice(Math.floor((k * all.length) / n), Math.floor(((k + 1) * all.length) / n)), (i) => path.join(TMP, `s${i}.jpg`)))); console.log(TMP); }
else if (process.argv.includes('--sound')) {
  const mp4 = path.join(OUT, `${name}-${view}.mp4`), was = path.join(TMP, 'was.mp4'); if (!fs.existsSync(mp4)) throw new Error(`film ${mp4} first`); fs.copyFileSync(mp4, was); await sound(); const len = fs.statSync(path.join(TMP, 'sound.raw')).size / 4 / RATE;
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', was, '-f', 's16le', '-ar', RATE, '-ac', '2', '-i', path.join(TMP, 'sound.raw'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', mix(len), '-c:a', 'aac', '-ar', '48000', '-b:a', '192k', '-movflags', '+faststart', mp4].map(String), { stdio: 'inherit' }); if (r.status) { errs.push('ffmpeg failed'); fs.copyFileSync(was, mp4); } else { fs.rmSync(TMP, { recursive: true }); console.log(mp4); }
}
else {
  const [b, p] = await studio(), len = await p.evaluate((n) => __studio.length(n), name); await b.close(); const N = Math.floor(len * FPS), all = Array.from({ length: N }, (_, i) => [i, i / FPS + 0.001]), k = Math.min(4, os.cpus().length);
  await sound(); await Promise.all(Array.from({ length: k }, (_, j) => frames(all.slice(Math.floor((j * N) / k), Math.floor(((j + 1) * N) / k)), (i) => path.join(TMP, `${String(i).padStart(5, '0')}.jpg`))));
  const mp4 = path.join(OUT, `${name}-${view}.mp4`), r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-framerate', FPS, '-i', path.join(TMP, '%05d.jpg'), '-f', 's16le', '-ar', RATE, '-ac', '2', '-i', path.join(TMP, 'sound.raw'), '-af', mix(len), '-t', N / FPS, '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-ar', '48000', '-b:a', '192k', '-movflags', '+faststart', mp4].map(String), { stdio: 'inherit' }); if (r.status) errs.push('ffmpeg failed'); else { fs.rmSync(TMP, { recursive: true }); console.log(mp4); }
}
srv.close(); if (errs.length) console.log('PROBLEMS\n' + [...new Set(errs)].join('\n')); process.exit(errs.length ? 1 : 0);
