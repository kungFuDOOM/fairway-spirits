// Headless balance: AI golfer vs no / random / smart Course, and one that leans on the deeper powers. One process per hole+mode.
// node tests/balance.mjs [rounds]
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import os from 'node:os';
import { HOLES } from '../src/holes.js';
import { playHole } from '../src/turn.js';
import { tuning } from '../src/course.js';
const [, , a = '12', mode, hid] = process.argv, N = +a;
if (mode) {
  const at = HOLES.findIndex((q) => q.id === hid), h = HOLES[at], dist = {}; let sum = 0, win = 0, tie = 0, brk = 0;
  for (let i = 0; i < N; i++) { const r = playHole(h, mode, i * 7 + 3, tuning(at).skill), k = r.strokes - h.par; sum += r.strokes; brk += r.broken ? 1 : 0; if (k > 0 || r.broken) win++; else if (!k) tie++; dist[k] = (dist[k] || 0) + 1; }
  console.log(`${mode.padEnd(7)} ${hid.padEnd(7)} avg ${(sum / N).toFixed(2)} (par ${h.par})  course ${win}  halved ${tie}  golfer ${N - win - tie}  broke ${brk}  ${JSON.stringify(dist)}`);
} else {
  const jobs = []; for (const m of ['none', 'random', 'smart', 'deep']) for (const h of HOLES) jobs.push([m, h.id]);
  const res = []; const self = fileURLToPath(import.meta.url);
  const worker = async () => { while (jobs.length) { const j = jobs.shift(); res.push(await new Promise((ok, no) => execFile(process.execPath, [self, a, ...j], (e, o) => (e ? no(e) : ok(o.trim()))))); } };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(6, os.cpus().length - 2)) }, worker));
  console.log(res.sort().join('\n'));
}
