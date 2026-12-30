// Real matches, found by rehearsal. Same seed, same match. segs: the seconds that get filmed. cursor: where the player's hand is, and when it taps.
const swing = (id, at, dir = 1) => ({ id, phase: 'swing', at, dir }), STORM = [{ id: 'warp', phase: 'swing', at: 0.35, putt: true, every: 1, dir: 1 }, { id: 'tempest', phase: 'swing', at: 0.3, every: 1, putt: false }, { id: 'gale', phase: 'swing', at: 0.6, every: 1, putt: false, dir: 1 }, { id: 'growth', phase: 'fly', at: 0.5, every: 1, putt: false }, { id: 'bunker', phase: 'fly', at: 0.8, every: 1, putt: false }, { id: 'gale', phase: 'ready', at: 0.6, every: 1, dir: 1 }];
export const TAKES = {
  bunker: { seed: 1, segs: [[4.6, 10], [14, 15.8], [16.8, 19.4]], cfg: { hole: 0, casts: [{ id: 'bunker', phase: 'fly', at: 0.6 }], aims: [9.3], cursor: [[8.4, [0.62, 0.8]], [9.3, 'land', 1], [10.2, [0.6, 0.72]], [14, [0.6, 0.72]], [14.6, 'bunker', 1], [15, 'bunker']] } },
  warp: { seed: 2, segs: [[28.6, 36.6]], cfg: { hole: 5, casts: [{ id: 'warp', phase: 'swing', at: 0.35, putt: true, every: 1, dir: 1 }], cursor: [[28.6, [0.55, 0.7]], [29.17, 'warp', 1], [29.6, 'warp']] } },
  brk: { seed: 5, segs: [[40.8, 46]], cfg: { hole: 8, casts: STORM, cursor: [[40.8, [0.6, 0.7]], [41.47, 'tempest', 1], [41.9, 'tempest']] } },
  growth: { seed: 2, mute: 14, segs: [[12.5, 18.9]], cfg: { hole: 3, casts: [{ id: 'growth', phase: 'fly', at: 0.5 }], cursor: [[12.4, [0.55, 0.7]], [13.1, 'growth', 1], [13.5, 'growth']] } },
  gale: { seed: 8, segs: [[11.2, 13.2], [16.5, 21]], cfg: { hole: 1, casts: [swing('gale', 0.5, -1)], cursor: [[10.9, [0.6, 0.7]], [11.63, 'gale', 1], [12.1, 'gale']] } },
  golf: { seed: 1, segs: [[6.6, 12]], cfg: { mode: 'golfer', hero: 'hana', hole: 2, casts: [], counter: 1 } },
  tempest: { seed: 1, segs: [[10, 13.2]], cfg: { hole: 13, casts: STORM, cursor: [[9.9, [0.6, 0.7]], [10.57, 'tempest', 1], [11, 'tempest']] } },
};
for (const [hole, a] of [[2, 2.3], [4, 2.3], [6, 2.3], [7, 2.3], [9, 1.45], [10, 1.45], [11, 2.3], [13, 2.3], [15, 2.3], [16, 2.3], [17, 2.3]]) TAKES[`fly${hole}`] = { seed: 7, segs: [[a, a + 0.5]], bare: 1, cfg: { hole, casts: [] } };
