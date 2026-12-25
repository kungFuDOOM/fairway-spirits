// What to shout when the ball drops, and how loudly. DOM-free, so the scoring rules can be tested on their own.
import { yards } from './util.js';

const SHRUG = { 1: ['One for the grass.', 'The flag says sorry.', 'So close to respectable.'], 2: ['It went in. Eventually.', 'Scenic route.'], 3: ['Nobody saw that. Right?', 'The hole is relieved too.'] };
const CHIP_M = 45; // further out than this it is a full shot, not a chip

// hype: 0 cheeky (over par), 1 par, 2 birdie or a chip that saves the day, 3 eagle or chip-in birdie, 4 once in a lifetime.
export function holeCall({ strokes, par, club, metres = 0, course = false }, rnd = Math.random) {
  const d = strokes - par, air = club !== 'putter', chip = air && metres <= CHIP_M, far = `From ${yards(metres)} yards out`, any = (a) => a[Math.floor(rnd() * a.length)];
  const out = (text, hype, c, sub) => ({ text, hype, c, sub: course ? (d < 0 ? 'Ren takes the hole' : d === 0 ? 'Hole halved' : 'The hole is yours') : sub, over: d });
  if (strokes === 1) return out('HOLE IN ONE!', 4, '#ffd83d', 'One swing. That is all it took.');
  if (d <= -4) return out('CONDOR!', 4, '#ffd83d', 'Four under. On one hole.');
  if (d === -3) return out('ALBATROSS!', 4, '#ffd83d', air ? far : 'Three under. On one hole.');
  if (d === -2) return out('EAGLE!', 3, '#ffb020', chip ? 'Chipped it in!' : air ? far : 'Two under par');
  if (air) { // not a putt: the shot is the story, the score is the footnote
    const note = d < 0 ? 'For birdie!' : d === 0 ? 'Saves par!' : d === 1 ? 'Bogey, but with style' : 'Better late than never';
    return out(chip ? 'CHIP-IN!' : 'HOLED OUT!', d < 0 ? 3 : d < 2 ? 2 : 1, d < 0 ? '#ff7fb2' : '#5ff4ff', note);
  }
  if (d === -1) return out('BIRDIE!', 2, '#5ff0b0', 'One under par');
  if (d === 0) return out('PAR!', 1, '#8fe3ff', 'Right on the number');
  return out({ 1: 'BOGEY', 2: 'DOUBLE BOGEY', 3: 'TRIPLE BOGEY' }[d] || `PLUS ${d}`, 0, '#d9c8ff', any(SHRUG[Math.min(3, d)]));
}
// The voice line a holeCall() earns: 'hio', 'eagle' (or better), 'birdie' (or any shot worth a cut-in), or null.
export const holeVoice = (o, strokes) => (strokes === 1 ? 'hio' : o.over <= -2 ? 'eagle' : o.hype > 1 ? 'birdie' : null);
