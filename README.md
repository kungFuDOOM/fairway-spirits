# Fairway Spirits

An original anime golf game about the saying "you're playing against the golf course, not the other player". Pick a golfer, Hana or Daichi, and take on a living Course. Or play the Course, and break Ren, the rival golfer.

## The course

Eighteen handcrafted holes, par 72 (36 out, 36 in). Each has its own art, landmarks, hazards, music and mood of the Course, and the round gets harder as it goes.

**Front nine**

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

**Back nine**

| Hole | Name | Par | Yards | What to expect |
|---|---|---|---|---|
| 10 | Dragon Koi Falls | 4 | 371 | Jade karst valley, a river to carry, a carp turning dragon as it climbs the waterfall |
| 11 | Thunderdrum Plain | 5 | 519 | Golden grassland under a storm, lightning rods down the fairway, a creek guarding a raised green, Raijin and his drums behind it |
| 12 | Sunken Palace | 3 | 173 | Tee shot across a deep trench on the sea floor, jellyfish, a whale, the Dragon King's palace |
| 13 | Clockwork Canyon | 4 | 387 | Giant turning gears, square-cut canals, airships, a clock tower at the pin |
| 14 | Blood Moon Castle | 4 | 396 | Night drive past war banners to a green ringed by a moat, guarded by two stone samurai |
| 15 | Glowcap Hollow | 3 | 193 | High tee into a glowing mushroom forest, ponds right, a spirit stag watching |
| 16 | Dragonbone Waste | 4 | 410 | Drive through a dragon's ribcage, over an acid river, to a green under its skull |
| 17 | Eclipse Mirror | 4 | 407 | Islands on black water that mirrors a total eclipse, with a small island as the shortcut |
| 18 | Worldroot Throne | 5 | 547 | Root arches, two rivers, a cliff-top green at the foot of the World Tree |

## Pick your round

Choose **3, 6, 9 or 18 holes** on the title screen before you tee off, in either mode. The choice is remembered.

| Round | Holes | Par |
|---|---|---|
| 3 | 1 to 3 | 12 |
| 6 | 1 to 6 | 23 |
| 9 | Front 9 (1 to 9) or Back 9 (10 to 18) | 36 |
| 18 | The full course | 72 |

Every round keeps its own best score in each mode, the front and back nine included, and ranks scale with its length. Eighteen holes get a full scorecard with OUT, IN and Total. On phones its results are shortened: W, L and H for holes the Course won, lost or halved, and KO for a broken composure bar.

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

They differ in looks, portraits, callouts and dialogue, and they share best scores. Hana's swing is a little more forgiving. Daichi hits a little farther. Putts play the same for both.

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

M mutes. Esc or P pauses (restart hole, restart round, how to play) and has switches for music, sound effects and voices.

## Develop

```
npm install
npm run build     # src/ -> game.js
npm test          # physics tests, then full rounds of every length in headless Chrome
npm run balance   # AI golfer vs idle / random / smart Course
```

`node tests/browser.mjs [desktop|portrait|landscape|holes|card|layout|picker|lengths|target|holeout|audio] [golfer|daichi|course]` runs one part of the browser suite. `VIEW=portrait` keeps one screen and `JOBS=4` caps the number of browsers. Screenshots go to `tests/shots/`.

`node tests/gfx.mjs <label> [holes, e.g. 3,8, or all] [desktop|portrait|landscape]` takes matched graphics shots of each hole (tee, scout view, landmarks, green, turf) as `tests/shots/<label>-*.png`, and prints draw calls and triangles. `ONLY=tee,scout` keeps just those shots. Run it before and after an art change to compare.

`tests/browser.mjs` uses `/usr/bin/google-chrome`; set `CHROME` to use another binary.

| File | Role |
|---|---|
| `src/holes.js`, `terrain.js` | Hole data, height field, surfaces |
| `src/physics.js`, `world.js` | Ball flight and roll, wind, rain, summoned hazards |
| `src/aim.js` | Target spot to aim and power, gauge speed |
| `src/style.js` | Hana's forgiving swing and Daichi's extra distance |
| `src/course.js` | Round lengths, best scores, how the course gets harder, which powers each hole favours, ranks |
| `src/holeout.js` | Which callout a holed ball earns, and how big the celebration is |
| `src/ai.js`, `turn.js` | Golfer planner, Course energy, scoring and composure rules |
| `src/scene.js`, `models.js`, `gfx.js`, `sky.js`, `particles.js` | Cel-shaded three.js rendering: hole scenes, trees and landmarks, themes, skies |
| `src/aura.js` | Glows, low mist, light shafts and the rainbow, all in one instanced draw call per hole |
| `src/props2.js`, `models2.js`, `skies2.js`, `shapes.js`, `paint.js` | The back nine's landmarks and skies, and the shape and paint helpers they share |
| `src/character.js`, `portraits.js`, `lines.js` | 3D golfers, SVG portraits, cast list and dialogue |
| `src/game.js`, `ui.js` | Turn flow and cameras, HUD and screens |
| `src/audio.js`, `sfx.js`, `voice.js` | Sound engine and score, effects and each hole's ambience, golfer voice lines. Clips live in `audio/`; every one has a synthesised stand-in |

Fonts: Bangers and M PLUS Rounded 1c (SIL Open Font License). Renderer: three.js (MIT).
