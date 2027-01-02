// The Daily Challenge (one lineup, wind, pin and AI seed per UTC day, the same for everyone) and the emoji scorecard any round can share.
// Everything above "screens" is DOM-free. Game hooks: luck(), mountDaily(), leaveDaily(), wrapUp(), mountShare().
import { rng } from './util.js';
import { HOLES, parOf } from './holes.js';
import { CAST } from './lines.js';
import { fmt } from './ui.js';

export const EPOCH = '2026-12-25'; // Daily #1
export const DAILY_LENGTHS = [3, 9];
export const SITE = 'https://fairwayspirits.xyz/';
const DAY = 864e5, KEY = 'fs-daily', KEEP = 60, RIVAL = 1; // everyone plays the Daily on Rival, or the same shots would meet a different Course

// ---- dates ---- always UTC, always YYYY-MM-DD
export const utcDate = (t = Date.now()) => new Date(t).toISOString().slice(0, 10);
const dayNo = (date) => Math.round(Date.parse(`${date}T00:00:00Z`) / DAY);
export const dailyNumber = (date) => dayNo(date) - dayNo(EPOCH) + 1;
export const dayBefore = (date) => utcDate((dayNo(date) - 1) * DAY);

// ---- the day's challenge ----
export function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return (h ^ (h >>> 16)) >>> 0; }
const shuffle = (a, r) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Hole indices: one par 3, 4 and 5 for the short daily, a proper par 36 for the long one, always drawn from both nines.
function lineup(len, r) {
  const mix = len === 9 ? { 3: 2, 4: 5, 5: 2 } : { 3: 1, 4: 1, 5: 1 };
  for (;;) {
    const ids = Object.entries(mix).flatMap(([par, n]) => shuffle(HOLES.map((_, i) => i).filter((i) => HOLES[i].par === +par), r).slice(0, n));
    const front = ids.filter((i) => i < 9).length; if (front >= Math.floor(len / 2) && len - front >= Math.floor(len / 2)) return shuffle(ids, r);
  }
}
// A new cup, 2 to 3.25 m from the usual one and on the side away from the green's big ridge, where the ground is fair.
function pinFor(h, r) {
  const b = h.greenBumps.reduce((a, q) => (q[3] > a[3] ? q : a)), a = Math.atan2(h.pin[0] - b[0], h.pin[1] - b[1]) + r.range(-1.4, 1.4), d = r.range(2, 3.25), cm = (v) => Math.round(v * 100) / 100;
  return [cm(h.pin[0] + Math.sin(a) * d), cm(h.pin[1] + Math.cos(a) * d)];
}
// Shaped like makeRound(), so the game plays it as it is. `order` holds each hole's place on the course, `ai` the Course's seed for it.
export function dailyChallenge(date = utcDate(), len = 3) {
  if (!DAILY_LENGTHS.includes(len)) len = 3; const key = `${date}|${len}`, number = dailyNumber(date), order = lineup(len, rng(hash(key)));
  const holes = order.map((i, k) => { const h = HOLES[i], r = rng(hash(`${key}|${k}|air`)); return { ...h, wind: { angle: r.range(-Math.PI, Math.PI), speed: Math.round(h.wind.speed * r.range(0.75, 1.3) * 10) / 10 }, pin: pinFor(h, rng(hash(`${key}|${k}|pin`))) }; });
  return { id: `daily-${key}`, date, number, len, back: false, from: 0, order, holes, par: parOf(holes), ai: order.map((_, k) => hash(`${key}|${k}|ai`)), label: `Daily #${number}` };
}
// Dice for one decision by the Course or Ren. In a Daily they depend only on the day, the hole, the stroke and the decision, never on timing or what was rolled before.
export const luck = (round, ri, stroke, tag) => (round.ai ? rng(hash(`${round.ai[ri]}|${stroke}|${tag}`)) : Math.random);

// ---- progress ---- { streak, last: date, days: { date: { '3g': { diff, strokes, par, holes: [strokes], who } } } }
const isObj = (o) => !!o && typeof o === 'object' && !Array.isArray(o), isDate = (s) => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s);
const isRun = (r) => isObj(r) && Number.isFinite(r.diff) && Array.isArray(r.holes);
export function loadDaily() {
  let s; try { s = JSON.parse(localStorage.getItem(KEY)); } catch { /* storage blocked or rubbish */ }
  if (!isObj(s) || !isDate(s.last) || !(s.streak >= 1)) return { streak: 0, last: null, days: {} };
  const days = {}; for (const [d, runs] of Object.entries(isObj(s.days) ? s.days : {})) if (isDate(d) && isObj(runs)) days[d] = Object.fromEntries(Object.entries(runs).filter(([, r]) => isRun(r)));
  return { streak: Math.floor(s.streak), last: s.last, days };
}
export function saveDaily(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage blocked */ } }
// The streak still stands if today is done, or can still be extended today.
export const streakOn = (s, today) => (s.last === today || s.last === dayBefore(today) ? s.streak : 0);
const slot = (len, mode) => len + mode[0];
export const bestOn = (s, date, len, mode) => s.days[date]?.[slot(len, mode)] || null;

// Add a finished run. Pure: returns the new progress and whether it beat today's best. Golfers want few strokes, the Course wants many.
export function completeDaily(s, { date, len, mode, who, strokes, par, holes }) {
  const diff = strokes - par, k = slot(len, mode), old = bestOn(s, date, len, mode), newBest = !old || (mode === 'course' ? diff > old.diff : diff < old.diff), first = !s.last || (s.last !== date && dayBefore(s.last) !== date); // a run begun before midnight may finish after the new day's: that changes nothing
  const all = { ...s.days, [date]: { ...s.days[date], ...(newBest ? { [k]: { diff, strokes, par, holes, who } } : {}) } }, days = Object.fromEntries(Object.entries(all).sort(([a], [b]) => (a < b ? 1 : -1)).slice(0, KEEP));
  return { state: { streak: first ? (s.last === dayBefore(date) ? s.streak + 1 : 1) : s.streak, last: first ? date : s.last, days }, newBest };
}

// ---- emoji scorecard ----
export const tile = (strokes, par) => { const d = strokes - par; return strokes === 1 ? '🏆' : d <= -2 ? '🦅' : d === -1 ? '🐦' : d === 0 ? '⛳' : d === 1 ? '🟧' : '🟥'; };
// What each hole counts for. A hole Ren walked off is the Course's best result, however few strokes it took, so it goes down as a double.
export const scoresOf = (rec, holes) => rec.map((r, i) => (r.broke ? Math.max(r.strokes, holes[i].par + 2) : r.strokes));
export const roundName = (r) => (r.date ? `Daily #${r.number} (${r.date})${r.len === 9 ? ' 9H' : ''}` : r.shuffled ? `${r.len}-Hole Shuffle` : r.len === 9 ? (r.back ? 'Back 9' : 'Front 9') : `${r.len}-Hole Round`);
export const tiles = (scores, holes) => { const t = scores.map((s, i) => tile(s, holes[i].par)), rows = []; for (let i = 0; i < t.length; i += 9) rows.push(t.slice(i, i + 9).join('')); return rows.join('\n'); };
export function shareText({ round, rec, mode, hero, streak = 0 }) {
  const S = scoresOf(rec, round.holes), sum = S.reduce((a, b) => a + b, 0), par = parOf(round.holes);
  return ['⛳ Fairway Spirits', roundName(round) + (round.date && streak >= 2 ? ` 🔥 ${streak}` : ''), `${mode === 'course' ? 'Course vs Ren' : CAST[hero].short} • ${fmt(sum - par)} (${sum}/${par})`, tiles(S, round.holes), SITE].join('\n');
}

// Share sheet on touch devices, clipboard everywhere else, and whenever sharing falls through. Resolves to 'shared', 'copied' or 'failed'.
const canShare = () => !!navigator.share && matchMedia('(pointer:coarse)').matches;
export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return 'copied'; } catch { /* no clipboard API, or not allowed */ }
  const back = document.activeElement, a = document.createElement('textarea'); let ok = false; a.value = text; a.readOnly = true; a.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px;user-select:text;-webkit-user-select:text'; document.body.append(a);
  a.focus({ preventScroll: true }); a.setSelectionRange(0, text.length); try { ok = document.execCommand('copy'); } catch { /* nothing left to try */ } a.remove(); back?.focus?.({ preventScroll: true }); return ok ? 'copied' : 'failed';
}
export async function share(text) {
  if (canShare()) try { await navigator.share({ title: 'Fairway Spirits', text }); return 'shared'; } catch { /* dismissed or refused: leave a copy instead */ }
  return copyText(text);
}
// Share the game link from the title screen: native share sheet when available, otherwise copy the URL.
export async function shareGame() {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try { await navigator.share({ title: 'Fairway Spirits', text: 'Play as the golfer, or play as the living golf course!', url: SITE }); return 'shared'; } catch { /* dismissed or refused: fall back to copying link */ }
  }
  return copyText(SITE);
}

// ---- screens ----
// A finished round: keep the Daily's score, and hand back what the results card should add.
export function wrapUp(game) {
  const { round, rec, mode, hero } = game, stats = []; let streak = 0;
  if (round.date) {
    const holes = scoresOf(rec, round.holes), { state, newBest } = completeDaily(loadDaily(), { date: round.date, len: round.len, mode, who: mode === 'course' ? 'course' : hero, strokes: holes.reduce((a, b) => a + b, 0), par: round.par, holes });
    saveDaily(state); streak = streakOn(state, round.date); if (newBest) stats.push("Today's best!"); if (streak) stats.push(`🔥 ${streak} day${streak > 1 ? 's' : ''}`);
  }
  return { stats, text: shareText({ round, rec, mode, hero, streak }) };
}
export const NO_BEST = Object.freeze({ golfer: -Infinity, course: Infinity }); // a Daily never touches the all-time bests

// Emoji preview beside the result, and a share button next to "Play again".
export function mountShare(scr, text) {
  const label = canShare() ? 'Share scorecard' : 'Copy scorecard', row = scr.querySelector('.row'), pre = document.createElement('div'), b = document.createElement('button'); let busy = false, timer;
  pre.className = 'emo'; pre.setAttribute('role', 'img'); pre.setAttribute('aria-label', 'Emoji scorecard preview'); pre.textContent = text.split('\n').slice(3, -1).join('\n'); scr.querySelector('.res').append(pre);
  scr.querySelector('.sheet').classList.add('fin'); b.className = 'btn shr'; b.textContent = label; b.setAttribute('aria-live', 'polite'); row.insertBefore(b, row.lastElementChild);
  b.addEventListener('click', async () => { if (busy) return; busy = true; const r = await share(text); busy = false; b.textContent = { shared: 'Shared!', copied: 'Copied!', failed: 'Could not copy' }[r]; b.classList.toggle('ok', r !== 'failed'); clearTimeout(timer); timer = setTimeout(() => { b.textContent = label; b.classList.remove('ok'); }, 1800); });
}

const anyBest = (s, date) => { for (const m of ['golfer', 'course']) for (const n of DAILY_LENGTHS) { const b = bestOn(s, date, n, m); if (b) return b; } return null; };
// The ticket beside the logo. It turns over by itself at midnight UTC.
export function mountDaily(game) {
  const b = document.createElement('button'); b.className = 'tkt'; b.dataset.go = 'daily'; game.ui.scr.querySelector('.logo').append(b);
  const fill = () => {
    const date = utcDate(), c = dailyChallenge(date), s = loadDaily(), n = streakOn(s, date), best = anyBest(s, date), done = !!s.days[date];
    b.innerHTML = `<b class="bang">Daily #${c.number}</b><i>${c.holes.map((h) => h.jp).join(' ')}</i><small>${done ? `✓ ${best ? fmt(best.diff) : 'Done'}` : 'Play today'}${n ? ` 🔥 ${n}` : ''}</small>`; b.classList.toggle('done', done);
    b.setAttribute('aria-label', `Daily Challenge ${c.number}: ${c.holes.map((h) => h.name).join(', ')}. ${done ? `Completed${best ? `, best ${fmt(best.diff)}` : ''}` : 'Not played yet'}. Streak: ${n}`);
    setTimeout(() => b.isConnected && fill(), DAY - (Date.now() % DAY) + 500);
  };
  fill(); b.addEventListener('click', () => openDaily(game));
}
// Today's lineup, score and streak, and which side to play it from.
export function openDaily(game, len = 3) {
  const date = utcDate(), c = dailyChallenge(date, len), s = loadDaily(), n = streakOn(s, date), name = CAST[game.hero].short;
  const runs = [['golfer', 'Golfer'], ['course', 'Course']].map(([m, t]) => [bestOn(s, date, len, m), t]).filter(([r]) => r).map(([r, t]) => `<span>${CAST[r.who]?.short || t} <b>${fmt(r.diff)}</b> <i>${tiles(r.holes.slice(0, len).map(Number), c.holes)}</i></span>`).join('');
  game.ui.screen(`<div class="sheet dly"><h2>Daily #${c.number}<small>${date}</small>${n ? `<em>🔥 ${n}</em>` : ''}</h2><p>Same holes, wind and pins for everyone today, on Rival rules.</p>
    <div class="seg" role="group" aria-label="Holes to play">${DAILY_LENGTHS.map((k) => `<button data-go="len" data-n="${k}" aria-pressed="${k === len}" class="${k === len ? 'on' : ''}">${k} holes</button>`).join('')}</div>
    <ol class="n${len}">${c.holes.map((h) => `<li><b>${h.jp}</b><span>${h.name}</span><small>Par ${h.par}</small></li>`).join('')}</ol>
    <div class="best">${runs ? `✓ Today's best ${runs}` : 'Not played yet today'}</div>
    <div class="row"><button class="btn" data-go="back">Back</button><button class="btn" data-go="course">Play as Course</button><button class="btn pri" data-go="golfer">Play as ${name}</button></div></div>`, 'modal');
  const play = (mode) => { if (utcDate() !== date) return openDaily(game, len); game.free ||= { round: game.round, diff: game.diff }; game.round = c; game.diff = RIVAL; game.begin(mode); }; // past midnight: show the new day first
  game.ui.bind({ back: () => game.toTitle(), len: (b) => { openDaily(game, +b.dataset.n); game.ui.scr.querySelector('.seg .on').focus({ preventScroll: true }); }, course: () => play('course'), golfer: () => play('golfer') });
}
// Back at the title: the round length and difficulty the player had chosen return, and the title hole is rebuilt with its own pin.
export function leaveDaily(game) { if (!game.free) return; Object.assign(game, game.free, { free: null, hi: -1 }); }
