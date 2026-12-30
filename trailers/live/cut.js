// The edit: which seconds of which take, how fast, how close, and the words on top. Times are seconds.
export const FPS = 30;
const holes = [[2, 'Neon Shrine'], [4, 'Lantern Marsh'], [6, 'Mirage Dunes'], [7, 'Ember Caldera'], [9, 'Dragon Koi Falls'], [10, 'Thunderdrum Plain'], [11, 'Sunken Palace'], [13, 'Blood Moon Castle'], [15, 'Dragonbone Waste'], [16, 'Eclipse Mirror'], [17, 'Worldroot Throne']];
const A = { fly9: 1.45, fly10: 1.45 };
// [take, in, out, speed, zoom from, zoom to, focus x, focus y, id]
export const CLIPS = [
  ['growth', 12.94, 14.2, 1, 1.1, 1.1, 0.5, 0.45, 'hook'], ['growth', 14.2, 16.5, 2.5, 1.1, 1.1, 0.5, 0.45], ['growth', 16.5, 18.6, 1.1, 1.1, 1.1, 0.5, 0.45, 'swallow'],
  ['bunker', 4.63, 5.67, 0.5, 1.15, 1.3, 0.2, 0.75, 'ren'], ['bunker', 6.5, 8.6, 1, 1.05, 1.4, 0.5, 0.42, 'ring'],
  ['bunker', 8.7, 9.9, 1, 1.3, 1.3, 0.5, 0.6, 'tap'], ['bunker', 14.05, 15.75, 1.05, 1, 1, 0.5, 0.6, 'grow'], ['bunker', 17.2, 19.35, 1, 1, 1.5, 0.5, 0, 'comp'],
  ['gale', 11.3, 12.7, 1.1, 1, 1.05, 0.5, 0.6, 'gale'], ['gale', 17.0, 18.75, 1.6, 1, 1.05, 0.5, 0.6], ['gale', 19.7, 20.8, 1, 1, 1.06, 0.5, 0.5, 'splash'],
  ['warp', 28.95, 30.3, 1.25, 1, 1, 0.5, 0.7, 'warp'], ['warp', 31, 35.1, 2.7, 1.05, 1.1, 0.55, 0.5], ['warp', 35.1, 36.3, 1.3, 1.1, 1.13, 0.5, 0.4, 'miss'],
  ['tempest', 10.05, 12.9, 1.15, 1, 1.12, 0.5, 0.75, 'tempest'],
  ['brk', 41.1, 45.4, 1, 1, 1.04, 0.5, 0.5, 'brk'],
  ...holes.map(([h], i) => { const a = A[`fly${h}`] || 2.3; return [`fly${h}`, a + 0.03, a + 0.45, 1.1, 1, 1.05, 0.5, 0.45, i ? '' : 'holes']; }),
  ['golf', 7.1, 8.95, 1.2, 1, 1, 0.5, 0.7, 'golf'], ['golf', 9.9, 11.3, 1, 1, 1.06, 0.5, 0.5, 'counter'],
];
export const END = 4.6;
let t = 0; export const TL = CLIPS.map(([take, a, z, v, z0, z1, x, y, id]) => { const n = Math.round(((z - a) / v) * FPS), c = { take, a, v, z0, z1, x, y, id, n, t, d: n / FPS }; t += c.d; return c; });
export const CUT = t, LEN = t + END, at = (id) => TL.find((c) => c.id === id).t, to = (id) => { const c = TL.find((k) => k.id === id); return c.t + c.d; };
// [from, to, words, class]
export const WORDS = [
  [0, at('swallow') + 0.15, 'This golf game lets you play as<br><em class="xl">the golf course</em>', 'big'],
  [at('ren'), to('ren'), 'This is <em>Ren</em>. He just wants<br>to finish the hole.'],
  [at('ring'), to('ring'), 'The white ring is where<br>his ball will land.'],
  [at('tap'), to('tap'), 'So pick that spot...'],
  [at('grow'), to('grow'), 'and grow a <em>bunker</em> there.'],
  [at('comp') + 0.35, to('comp'), 'Bad shots drain his <em>composure</em>.', 'under'],
  [at('gale'), at('splash'), 'Blow his ball into the sea.', 'pow', 'Gale Shift', '#22b8ee'],
  [at('warp'), at('miss'), 'Tilt the green mid-putt.', 'pow', 'Green Warp', '#2fbf71'],
  [at('tempest'), at('tempest') + 1.8, 'Cast mid-swing for extra damage.', 'pow', 'Tempest', '#7a4dff'],
  [at('brk'), at('brk') + 1.55, 'Break him and<br><em>you win the hole</em>.'],
  [at('holes'), at('golf'), '<em class="xl">18 holes.</em><br>You can be every one.', 'big'],
  [at('golf'), at('counter'), 'Or play the golfer...'],
  [at('counter'), CUT, 'and <em>fight the course</em>.'],
  ...holes.map(([, n], i) => { const c = TL[TL.findIndex((k) => k.id === 'holes') + i]; return [c.t, c.t + c.d, n, 'name']; }),
];
