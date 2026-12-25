import { Game } from './game.js';
import { audio } from './audio.js';
import { installPvp } from './pvp-game.js';
const ui = document.getElementById('ui');
const load = document.createElement('div'); load.id = 'load'; load.className = 'scr'; load.textContent = 'Waking the course...'; ui.append(load);
const boot = () => {
  try { const g = new Game(document.getElementById('gl'), document.getElementById('lines'), ui); window.__game = g; window.__audio = audio; g.ui.sound(audio.muted); installPvp(g); g.start(); load.classList.add('off'); setTimeout(() => load.remove(), 500); }
  catch (e) { load.textContent = 'This game needs WebGL 2. Try a current browser.'; console.error(e); }
};
requestAnimationFrame(() => setTimeout(boot, 30));
