// Mid-round continue for solo Golfer and Course. Daily Challenge and two-player never write here.
import { LENGTHS, makeRound } from './course.js';
import { canShuffle, shuffledRound, validOrder } from './shuffle.js';

export const SAVE_KEY = 'fs-round', SAVE_VER = 1;
const MODES = ['golfer', 'course'], HEROES = ['hana', 'daichi'];
const isObj = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
const int = (n, lo, hi) => Number.isInteger(n) && n >= lo && n <= hi;
const recOk = (r, course) => isObj(r) && int(r.strokes, 1, 20) && (!course || [-1, 0, 1].includes(r.win));

export function canSave(game) {
  return !!(game && game.playing && !game.pvp && game.round && !game.round.date && MODES.includes(game.mode));
}

// Where Continue tees off: the hole they were on, or the next one if that hole is already on the card.
export function resumeAt(s) { return s.done ? s.ri + 1 : s.ri; }

// Short description of a saved round, e.g. "Golfer, hole 5/9" or "Course, results".
export function saveSummary(s) {
  const mode = s.mode === 'course' ? 'Course' : 'Golfer', at = resumeAt(s);
  return `${mode}, ${at >= s.round.len ? 'results' : `hole ${at + 1}/${s.round.len}`}`;
}
export function continueLabel(s) { return `Continue: ${saveSummary(s)}`; }

export function snapshot(game) {
  const R = game.round, done = Array.isArray(game.rec) && game.rec.length > game.ri;
  return {
    v: SAVE_VER, mode: game.mode, hero: game.hero, diff: game.diff,
    round: { id: R.id, len: R.len, back: !!R.back, shuffled: !!R.shuffled, order: R.order ? [...R.order] : null },
    ri: game.ri, done, rec: (game.rec || []).map((r) => ({ strokes: r.strokes, broke: !!r.broke, over: !!r.over, win: r.win || 0 })),
    spirit: game.spirit, meterAt: [...(game.meterAt || [])],
    stat: { best: game.stat?.best || 0, perfect: game.stat?.perfect || 0, counters: game.stat?.counters || 0, casts: game.stat?.casts || 0, timed: game.stat?.timed || 0, penal: game.stat?.penal || 0 },
  };
}

export function readSave(get) {
  let s; try { s = get(SAVE_KEY, null); } catch { return null; }
  if (!isObj(s) || s.v !== SAVE_VER || !MODES.includes(s.mode) || !HEROES.includes(s.hero) || !int(s.diff, 0, 2) || !isObj(s.round)) return null;
  const R = s.round, course = s.mode === 'course';
  if (!LENGTHS.includes(R.len) || typeof R.back !== 'boolean' || typeof R.shuffled !== 'boolean') return null;
  if (R.shuffled) { if (!canShuffle(R.len) || R.back || !validOrder(R.order, R.len) || R.id !== `${R.len}s`) return null; }
  else if (R.order != null || R.id !== (R.len === 9 ? (R.back ? '9b' : '9f') : String(R.len)) || (R.back && R.len !== 9)) return null;
  if (!int(s.ri, 0, R.len - 1) || typeof s.done !== 'boolean' || !Array.isArray(s.rec) || s.rec.length > R.len || !s.rec.every((r) => recOk(r, course))) return null;
  if (s.done ? s.rec.length !== s.ri + 1 : s.rec.length !== s.ri) return null;
  if (!s.done && resumeAt(s) >= R.len) return null;
  if (s.done && s.ri === R.len - 1 && s.rec.length !== R.len) return null;
  if (!Number.isFinite(s.spirit) || s.spirit < 0 || s.spirit > 100 || !Array.isArray(s.meterAt) || s.meterAt.some((n) => !Number.isFinite(n) || n < 0 || n > 100)) return null;
  if (!isObj(s.stat) || ['best', 'perfect', 'counters', 'casts', 'timed', 'penal'].some((k) => !Number.isFinite(s.stat[k]) || s.stat[k] < 0)) return null;
  return s;
}

export function writeSave(store, game) {
  if (!canSave(game)) return false;
  try { store.set(SAVE_KEY, snapshot(game)); return true; } catch { return false; }
}
export function clearSave(store) { try { store.set(SAVE_KEY, null); } catch { /* storage blocked */ } }

export function roundFromSave(R) { return R.shuffled ? shuffledRound(R.len, Math.random, R.order) : makeRound(R.len, R.back); }
