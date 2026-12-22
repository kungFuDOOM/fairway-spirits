# Fairway Spirits

An original anime golf game about the saying "you're playing against the golf course, not the other player". Pick a golfer, Hana or Daichi, and take on a living Course. Or play the Course, and break Ren, the rival golfer.

## The course

Nine handcrafted holes, par 36. Each has its own art, landmarks, hazards, music and mood of the Course, and the round gets harder as it goes.

| Hole | Name | Par | Yards | What to expect |
|---|---|---|---|---|
| 1 | Sakura Fairway | 4 | 352 | Cherry blossom, a gentle stream, a peak on the horizon |
| 2 | Cliffside Tempest | 3 | 164 | One shot over a stormy sea |
| 3 | Neon Shrine | 5 | 499 | Night city, two canals, glowing gates |
| 4 | Maple Ravine | 4 | 354 | Autumn sunset, downhill drive, a deep gorge with a rope bridge before the green |
| 5 | Lantern Marsh | 4 | 357 | Moonlit wetland: a safe road left, or a bold carry to an island fairway |
| 6 | Frostbell Pass | 3 | 182 | Mountain tee high above a frozen lake, aurora overhead, a temple bell behind the pin |
| 7 | Mirage Dunes | 4 | 390 | Desert ruins, a river of sand across the fairway, a raised green |
| 8 | Ember Caldera | 4 | 396 | Volcano, a lava river to carry, lava beside the green |
| 9 | Celestial Crown | 5 | 514 | Sky islands over a sea of clouds, with a small high island as the shortcut |

As the Course, Ren gets steadier hole by hole. As the Golfer, the Course has more energy and a heavier hand on the later holes, and each hole has powers it likes best.

## Run it

It is a static site. No build is needed to play.

- Open `index.html` directly, or
- serve the folder: `python3 -m http.server 8080`, then visit `http://localhost:8080`
- To play on a phone, serve it and open `http://<your-computer's-ip>:8080` on the same Wi-Fi.
- GitHub Pages: publish this folder as is. All paths are relative.

The shipped files are `index.html`, `style.css`, `game.js` and `fonts/`. Everything else is source and tests. Needs a browser with WebGL 2.

## Golfers

Choose on the title screen (tap, click, or Tab and arrow keys). The choice is remembered.

- **Hana Kazemori**: light feet, loud heart. Signature shot: Spirit Drive.
- **Daichi Homura**: a groundskeeper's son with a big swing and good manners. Signature shot: Quake Drive.

They differ in looks, portraits, callouts and dialogue. The physics are identical, and they share one best score.

## Controls

**As the Golfer**

| | Touch / mouse | Keyboard |
|---|---|---|
| Swing | Tap SWING three times: start, power, strike on the pink strip | Space |
| Aim | Drag sideways, or ◀ ▶ | ← → (Shift = fine) |
| Distance | Drag up or down | ↑ ↓ (Shift = fine) |
| Club | Tap a club | 1 to 4 |
| Spin | Drag the dot on the ball | W A S D, Q resets |
| Spirit Drive / Quake Drive (full bar) | Tap SPIRIT DRIVE / QUAKE DRIVE | E |
| Scout and move the target | Scout (or tap the map), then drag or tap the course | V |
| Counter the Course | Tap COUNTER! | Space |

The glowing yellow marker on the power bar is the power that reaches your target. Chips and putts sweep slower than full swings.

**As the Course**

| | Touch / mouse | Keyboard |
|---|---|---|
| Gale, Bunker, Warp, Overgrowth, Tempest | Tap a power | 1 to 5 |
| Move the reticle | Tap the course or the map | |
| Wind / tilt direction | Turn the Flow dial | A D |
| Switch camera | | V |

Push Ren over par, or empty the composure bar, to take a hole. Par is a halve. Casting during the backswing hurts most.

M mutes. Esc or P pauses (restart hole, restart round, music, how to play).

## Develop

```
npm install
npm run build     # src/ -> game.js
npm test          # physics tests, then full 9-hole rounds in headless Chrome
npm run balance   # AI golfer vs idle / random / smart Course
```

`node tests/browser.mjs [desktop|portrait|landscape|holes|card|layout|picker|target|holeout] [golfer|daichi|course]` runs one part of the browser suite. `VIEW=portrait` keeps one screen and `JOBS=4` caps the number of browsers. Screenshots go to `tests/shots/`.

`node tests/gfx.mjs <label> [holes, e.g. 3,8] [desktop|portrait]` takes matched graphics shots of each hole (tee, landmarks, green, turf) as `tests/shots/<label>-*.png`, and prints draw calls and triangles. Run it before and after an art change to compare.

`tests/browser.mjs` uses `/usr/bin/google-chrome`; set `CHROME` to use another binary.

| File | Role |
|---|---|
| `src/holes.js`, `terrain.js` | Hole data, height field, surfaces |
| `src/physics.js`, `world.js` | Ball flight and roll, wind, rain, summoned hazards |
| `src/aim.js` | Target spot to aim and power, gauge speed |
| `src/course.js` | How the round gets harder, which powers each hole favours, ranks |
| `src/holeout.js` | Which callout a holed ball earns, and how big the celebration is |
| `src/ai.js`, `turn.js` | Golfer planner, Course energy, scoring and composure rules |
| `src/scene.js`, `models.js`, `gfx.js`, `sky.js`, `particles.js` | Cel-shaded three.js rendering: hole scenes, trees and landmarks, themes, skies |
| `src/character.js`, `portraits.js`, `lines.js` | 3D golfers, SVG portraits, cast list and dialogue |
| `src/game.js`, `ui.js`, `audio.js` | Turn flow and cameras, HUD and screens, synthesised sound |

Fonts: Bangers and M PLUS Rounded 1c (SIL Open Font License). Renderer: three.js (MIT).
