export { N } from '../src/song.js';
// Shibahime's three forms: name, accent, card colours.
export const FORMS = [['sakura', '#a6f57c', ['#12331f', '#1f7a4a', '#7be08a']], ['storm', '#ffd34d', ['#1b2140', '#3f5fa8', '#ffd34d']], ['neon', '#ff8bea', ['#1d0a4a', '#7a1fc0', '#ff4fd8']]];
export const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
