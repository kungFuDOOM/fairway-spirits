// The game plus every trailer, for film.mjs. None of this ships in game.js.
import '../src/main.js';
import { OPENING } from '../src/opening.js';
import { show as villain } from './villain.js';
import { show as duel } from './duel.js';
import { show as pov } from './pov.js';
import { show as fighter } from './fighter.js';
import { show as reborn } from './reborn.js';
import { show as anime } from './anime.js';
import { show as henshin } from './henshin.js';
import { show as stream } from './stream.js';
import css from './trailer.css';
document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
const shows = { opening: OPENING, villain, duel, pov, fighter, reborn, anime, henshin, stream };
window.__studio = {
  shows, length: (n) => shows[n].bars * 4 * shows[n].beat,
  // Load a show and stop on its first frame, on a hand-cranked clock.
  async start(name, pr) { const g = window.__game; g.manual = true; g.pr = pr; g.resize(); window.__audio.unlock(); await shows[name].setup?.(); g.toOpening(false, shows[name]); g.op.root.classList.add('film', name); document.body.classList.toggle('short', innerHeight > innerWidth); await g.op.load(); for (let i = 0; i < 100 && !g.op.on; i++) await new Promise((r) => setTimeout(r, 30)); },
};
