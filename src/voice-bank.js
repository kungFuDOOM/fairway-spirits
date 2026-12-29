// Rotating clip groups for ordinary golfer reactions, and the rules that keep them from chattering.
export const WHO = ['hana', 'daichi', 'ren'];
export const ORDINARY = new Set(['hazard', 'course', 'great']);
export const CHANCE = 0.42; // ordinary reactions speak less than half the time they are cued
export const BREATHE = 4.2; // extra quiet after any line before another ordinary reaction
export const ONCE = new Set(['ren-hazard']); // "Tch, clever course." Funny once a round, grating after that
export const CORE_VOICE = ['hana-birdie', 'hana-eagle', 'hana-hio', 'hana-hazard', 'daichi-birdie', 'daichi-eagle', 'daichi-hio', 'daichi-hazard', 'ren-birdie', 'ren-hazard'];
const range = (who, stem, a, b) => Array.from({ length: b - a + 1 }, (_, i) => `${who}-${stem}-${a + i}`);
export const GROUP = Object.fromEntries(WHO.map((who) => [who, {
  hazard: [`${who}-hazard`, ...range(who, 'hazard', 2, 5)],
  course: [...range(who, 'course', 1, 4), ...(who === 'ren' ? ['ren-hazard'] : [])],
  great: range(who, 'great', 1, 3),
}]));
// Until the new files arrive, keep a voice: original hazard for casts, birdie for a great drive only while no great-shot clip is loaded.
export const FALLBACK = {
  hana: { hazard: 'hana-hazard', course: 'hana-hazard', great: 'hana-birdie' },
  daichi: { hazard: 'daichi-hazard', course: 'daichi-hazard', great: 'daichi-birdie' },
  ren: { hazard: 'ren-hazard', course: 'ren-hazard', great: 'ren-birdie' },
};
export function extraClips() {
  const out = {}, core = new Set(CORE_VOICE);
  for (const who of WHO) for (const k of [...GROUP[who].hazard, ...GROUP[who].course, ...GROUP[who].great]) if (!core.has(k)) out[k] = `./audio/${k}.mp3`;
  return out;
}
// Session rotation: a line does not return until the rest of its group have played, and never twice running when there is a choice.
export class Rotation {
  constructor(rnd = Math.random) { this.rnd = rnd; this.played = {}; this.last = {}; }
  next(id, keys) {
    if (!keys.length) return null; if (keys.length === 1) { this.last[id] = keys[0]; (this.played[id] ||= new Set()).add(keys[0]); return keys[0]; }
    const last = this.last[id], played = (this.played[id] ||= new Set()); let pool = keys.filter((k) => !played.has(k));
    if (!pool.length) { played.clear(); pool = keys.filter((k) => k !== last); if (!pool.length) pool = keys.slice(); }
    const key = pool[Math.floor(this.rnd() * pool.length)]; played.add(key); this.last[id] = key; return key;
  }
}
