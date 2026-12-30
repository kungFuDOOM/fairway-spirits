# Fairway Spirits

An original anime golf game about the saying "you're playing against the golf course, not the other player". Pick a golfer, Hana or Daichi, and take on a living Course. Or play the Course, and break Ren, the rival golfer.

Three handcrafted holes: **Sakura Fairway** (par 4), **Cliffside Tempest** (par 3), **Neon Shrine** (par 5).

## Run it

It is a static site. No build is needed to play.

- Open `index.html` directly, or
- serve the folder: `python3 -m http.server 8080`, then visit `http://localhost:8080`
- To play on a phone, serve it and open `http://<your-computer's-ip>:8080` on the same Wi-Fi.
- GitHub Pages: publish this folder as is. All paths are relative.

The shipped files are `index.html`, `style.css`, `game.js` and `fonts/`. Everything else is source and tests. Needs a browser with WebGL 2.

## The opening

The first visit starts with a 37-second anime opening, rendered live by the game engine and cut to its own theme song. The song is synthesised in the browser like every other sound, so there are no video or audio files.

- It is staged like a TV anime opening: characters animate at 12 drawings a second while the camera runs at full rate, with eye cut-ins, auras and lettered sound effects.
- Skip it with the Skip button, Esc, Space or Enter.
- It plays once. After that the game goes straight to the title; **Opening** on the title screen plays it again.
- With "reduce motion" on, it does not play by itself, and a replay has no flashes or camera shake.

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
npm test          # physics tests, then full rounds in headless Chrome
npm run balance   # AI golfer vs idle / random / smart Course
```

`node tests/browser.mjs [desktop|portrait|landscape|layout|picker|target|holeout|opening] [golfer|daichi|course]` runs one part of the browser suite. `VIEW=portrait` keeps one screen and `JOBS=4` caps the number of browsers. Screenshots go to `tests/shots/`.

`tests/browser.mjs` uses `/usr/bin/google-chrome`; set `CHROME` to use another binary.

### Trailers

`npm run film -- <show> [portrait|landscape]` renders a video with sound to `trailers/out/` (not committed). It needs `ffmpeg`. Portrait is 1080x1920 for TikTok, Reels and Shorts, with words kept clear of the app buttons; landscape is 1920x1080.

- `opening`: the in-game opening.
- `villain`: Shibahime's trailer, "You are the golf course".
- `anime`: a 42 second anime opening, hand-drawn in canvas (`ink.js` draws the course spirit, `paint.js` the skies, course and figures).
- `henshin`: a 15 second magical girl transformation in the same drawn style. It ends the way it starts, so it loops.
- `stream`: the course spirit streams a round of Course mode, with a facecam and a chat that eggs her on. Every trick is a real power from the game.
- `live/`: the Twitter explainer, cut from real matches in the published game. From a checkout of that game (`git worktree add ../live origin/main`), run `node <repo>/trailers/live/film.mjs <takes>` (names in `takes.mjs`) and `node <repo>/trailers/live/music.mjs title`. Then, in `trailers/live`: `python3 mix.py`, `node edit.mjs wide` (or `tall`), `bash join.sh wide out.mp4`. The shots and captions are in `cut.js`.
- `reborn`: "Reincarnated as a Golf Course", a 45 second fake anime season trailer.
- `pov`: "POV: you're the golf course", played with the real Course controls.
- `fighter`: a fighting-game select screen where the fighter is the entire golf course.
- `duel`: Hana against Daichi in split screen, "Who are you picking?"

`--still 1.5,8` saves only those seconds as pictures, for checking a change. A show is a shot list plus a score: copy `trailers/villain.js` and add it to `trailers/studio.js`. None of this ships in `game.js`.

| File | Role |
|---|---|
| `src/holes.js`, `terrain.js` | Hole data, height field, surfaces |
| `src/physics.js`, `world.js` | Ball flight and roll, wind, rain, summoned hazards |
| `src/aim.js` | Target spot to aim and power, gauge speed |
| `src/holeout.js` | Which callout a holed ball earns, and how big the celebration is |
| `src/ai.js`, `turn.js` | Golfer planner, Course energy, scoring and composure rules |
| `src/scene.js`, `gfx.js`, `sky.js`, `particles.js` | Cel-shaded three.js rendering |
| `src/character.js`, `portraits.js`, `lines.js` | 3D golfers, SVG portraits, cast list and dialogue |
| `src/opening.js`, `song.js` | The anime opening: shot list, title cards, and the theme song |
| `src/game.js`, `ui.js`, `audio.js` | Turn flow and cameras, HUD and screens, synthesised sound |

Fonts: Bangers and M PLUS Rounded 1c (SIL Open Font License). `m-plus-rounded-1c-kanji-900-subset.woff2` holds only the characters the opening uses; new ones need a new subset. Renderer: three.js (MIT).
