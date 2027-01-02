// DOM HUD, callouts, screens, minimap.
import { portrait } from './portraits.js';
import { THEMES } from './gfx.js';
import { POWERS, POWER_IDS } from './world.js';
import { CLUBS, CLUB_IDS } from './physics.js';
import { CELL } from './terrain.js';
import { TICKS } from './aim.js';
import { clamp, yards, smooth } from './util.js';
import { CAST, HEROES } from './lines.js';
import { LENGTHS } from './course.js';
import { SIGNATURES } from './signatures.js';
import { STYLES, clubCarry } from './style.js';
import { continueLabel, saveSummary } from './save.js';

const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const S = (d, x = '') => `<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" ${x}>${d}</svg>`;
export const ICON = {
  gale: S('<path d="M5 17h24a6 6 0 1 0-6-7M5 26h33a6.500 6.500 0 1 1-6 9M5 35h15a5 5 0 1 1-5 6"/>'),
  bunker: S('<path d="M4 34q7-15 20-15t20 15q-6 9-20 9T4 34z" fill="#fff3"/><path d="M24 14V3M13 16L8 7M35 16l5-9M15 32h.1M24 35h.1M32 31h.1"/>'),
  warp: S('<path d="M3 32Q13 14 24 27t21-7"/><path d="M3 41q10-16 21-5t21-6" opacity=".6"/><path d="M28 24V4l11 5-11 5" fill="#fff"/>'),
  growth: S('<path d="M24 45V25"/><path d="M24 26c-13 2-17-8-9-12C13 4 25 1 27 9c9-4 15 7 8 12-1 5-7 6-11 5z" fill="#fff4"/><path d="M24 36l9-6M24 40l-8-5"/>'),
  tempest: S('<path d="M12 25a8 8 0 1 1 3-15 11 11 0 0 1 21 3 7 7 0 0 1 0 12z" fill="#fff3"/><path d="M25 22l-6 10h9l-6 12M10 33l-3 7M38 33l-3 7"/>'),
  mist: S('<path d="M6 13h22M35 13h7M4 22h9M20 22h24M8 31h26M4 40h16M27 40h15"/>'),
  undertow: S('<path d="M24 24c0-4 6-4 6 1 0 7-12 8-13-1C16 12 33 9 37 22c4 14-13 22-25 14"/><path d="M12 36l-7-1M12 36l1 7"/>'),
  driver: S('<path d="M34 4L20 31" stroke="#1d1233"/><path d="M8 32q7-8 14-1l4 5q0 8-10 8T7 39z" fill="#ff4f6d" stroke="#1d1233"/>'),
  iron: S('<path d="M34 4L20 33" stroke="#1d1233"/><path d="M8 36l13-5 3 11-14 2z" fill="#c9d6ea" stroke="#1d1233"/>'),
  wedge: S('<path d="M34 4L21 31" stroke="#1d1233"/><path d="M8 31l14-2 1 14q-11 3-15-12z" fill="#ffd83d" stroke="#1d1233"/>'),
  putter: S('<path d="M30 4L25 36" stroke="#1d1233"/><path d="M8 35h20v8H8z" fill="#22b8ee" stroke="#1d1233"/>'),
  snd: '<svg viewBox="0 0 24 24" fill="none" stroke="#1d1233" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="#ff4f8b"/><path d="M16.500 9q2 3 0 6M19 6.500q4 5.500 0 11"/></svg>',
  mute: '<svg viewBox="0 0 24 24" fill="none" stroke="#1d1233" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="#cfc4dc"/><path d="M16 9l6 6M22 9l-6 6"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="#1d1233"><rect x="5" y="4" width="5" height="16" rx="1.500"/><rect x="14" y="4" width="5" height="16" rx="1.500"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="#1d1233" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3" fill="#ffd83d"/><circle cx="6" cy="12" r="3" fill="#ff4f8b"/><circle cx="18" cy="19" r="3" fill="#3ddc97"/><path d="M8.6 10.7l6.8-4.4M8.6 13.3l6.8 4.4"/></svg>',
};

export class UI {
  constructor(root, on) {
    this.root = root; this.on = on; this.saying = {}; this.hero = HEROES[0];
    this.hud = el(`<div id="hud" class="off">
      <div class="plate card"><div class="num bang"></div><div class="tx"><b></b><span></span></div></div><canvas id="mini" aria-label="Hole map"></canvas>
      <div class="foe card"><div class="pt"></div><div class="wrap"><div class="nm"><span class="n"></span><span class="x"></span></div><div class="bar"><i class="gh"></i><i></i></div></div><div class="say"></div></div>
      <div class="sys"><button data-a="mute" aria-label="Toggle sound"></button><button data-a="pause" aria-label="Pause">${ICON.pause}</button></div>
      <div class="wind"><svg viewBox="-30 -30 60 60"><circle r="26" fill="#fff2" stroke="#fff6" stroke-width="2"/><g class="w"><path d="M0-22L11-2H4.500V19H-4.500V-2H-11Z" fill="#fff" stroke="#1d1233" stroke-width="2.500" stroke-linejoin="round"/></g></svg><b></b> <span>m/s</span></div><div class="lie"></div>
      <div class="me card"><div class="pt"></div><div class="wrap"><div class="nm"><span class="n"></span><span class="x"></span></div><div class="bar en"><b class="pct"></b><i class="gh"></i><i></i></div></div><div class="say"></div></div>
      <div class="gp"><div class="ret" aria-hidden="true"><b></b><small></small><i></i></div><div class="clubs">${CLUB_IDS.map((c) => `<button data-club="${c}">${ICON[c]}<span>${CLUBS[c].name}</span><small>${CLUBS[c].carry ? yards(CLUBS[c].carry) + 'y' : 'green'}</small></button>`).join('')}</div>
        <div class="gauge"><div class="trk"><div class="fill"></div>${TICKS.map((p) => `<i class="tk" style="left:${gx(p)}%"></i>`).join('')}<i class="zone"></i><i class="zone p"></i>${TICKS.map((p) => `<span class="tl" style="left:${gx(p)}%"></span>`).join('')}</div><i class="mk"></i><i class="lk"></i><i class="cur"></i><div class="tg"><b></b><small></small></div></div>
        <button class="nud l" data-n="-1" aria-label="Aim left">◀</button><button class="nud r" data-n="1" aria-label="Aim right">▶</button><button class="view" data-a="view">Scout</button>
        <div class="spin" aria-label="Spin"><span>SPIN</span><i style="left:50%;top:50%"></i></div><button class="sup bang" data-a="spirit"></button><button class="swing bang">SWING<small></small></button></div>
      <div class="cp"><div class="phase"><span></span><div class="tb"><i></i></div></div><div class="powers">${POWER_IDS.map((p) => `<button class="p-${p}" data-p="${p}" aria-label="${POWERS[p].name}"><i class="cdw"></i><span class="c"></span><span class="k">${POWERS[p].key}</span>${ICON[p]}<span>${POWERS[p].short || POWERS[p].name}</span></button>`).join('')}</div>
        <div class="dial"><span>FLOW</span><svg viewBox="-50 -50 100 100"><circle r="41" fill="#ffffff14" stroke="#fff5" stroke-width="2" stroke-dasharray="3 6"/><g class="d"><path d="M0-38L17-9H7V30H-7V-9H-17Z" fill="#ffd83d" stroke="#1d1233" stroke-width="3" stroke-linejoin="round"/></g></svg></div></div>
      <button class="counter bang hide">COUNTER!<i></i></button></div>`);
    this.fx = el('<div id="fx"></div>'); root.append(this.hud, this.fx); this.q = (s) => this.hud.querySelector(s);
    this.e = { num: this.q('.num'), pname: this.q('.plate b'), psub: this.q('.plate span'), wind: this.q('.wind'), wArrow: this.q('.wind .w'), wNum: this.q('.wind b'), lie: this.q('.lie'), gp: this.q('.gp'), cp: this.q('.cp'), swing: this.q('.swing'), cur: this.q('.cur'), lk: this.q('.lk'), fill: this.q('.fill'), zone: this.q('.zone'), zoneP: this.q('.zone.p'), tg: this.q('.tg'), tgB: this.q('.tg b'), tgS: this.q('.tg small'), mk: this.q('.mk'), tl: [...this.hud.querySelectorAll('.tl')], ret: this.q('.ret'), retB: this.q('.ret b'), retS: this.q('.ret small'), counter: this.q('.counter'), sup: this.q('.sup'), view: this.q('.view'), spinDot: this.q('.spin i'), dial: this.q('.dial .d'), phase: this.q('.phase'), phaseT: this.q('.phase span'), phaseB: this.q('.phase .tb i'), mini: this.q('#mini') };
    const press = (n, f) => n.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); f(e); });
    press(this.e.swing, () => on.swing()); press(this.q('.gauge'), () => on.swing()); press(this.e.counter, () => on.counter());
    for (const b of this.hud.querySelectorAll('[data-club]')) press(b, () => on.club(b.dataset.club));
    for (const b of this.hud.querySelectorAll('[data-p]')) press(b, () => on.power(b.dataset.p));
    for (const b of this.hud.querySelectorAll('[data-n]')) { press(b, () => on.nudge(+b.dataset.n)); for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, () => on.nudge(0)); }
    for (const b of this.hud.querySelectorAll('[data-a]')) b.addEventListener('click', () => on[b.dataset.a]());
    // keyboard activation for power/club/swing buttons (pointerdown handles touch + mouse)
    this.hud.addEventListener('click', (e) => { if (e.detail !== 0) return; const b = e.target.closest('button'); if (!b) return; if (b.dataset.club) on.club(b.dataset.club); else if (b.dataset.p) on.power(b.dataset.p); else if (b === this.e.swing) on.swing(); else if (b === this.e.counter) on.counter(); });
    const drag = (n, f) => { let on_ = false; n.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); on_ = true; n.setPointerCapture(e.pointerId); f(e, n.getBoundingClientRect()); }); n.addEventListener('pointermove', (e) => on_ && f(e, n.getBoundingClientRect())); for (const u of ['pointerup', 'pointercancel']) n.addEventListener(u, () => (on_ = false)); };
    drag(this.q('.spin'), (e, r) => { let x = ((e.clientX - r.left) / r.width) * 2 - 1, y = ((e.clientY - r.top) / r.height) * 2 - 1; const l = Math.hypot(x, y); if (l > 0.75) { x *= 0.75 / l; y *= 0.75 / l; } if (l < 0.16) x = y = 0; on.spin(x / 0.75, y / 0.75); });
    drag(this.q('.dial'), (e, r) => on.dial(Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2))));
    drag(this.e.mini, (e, r) => on.mini((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, e.type === 'pointerdown'));
    this.sound(false);
    this._esc = null;
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && this.scr && this._esc) { e.preventDefault(); e.stopImmediatePropagation(); const f = this._esc; this._esc = null; f(); } }, true);
  }
  sound(m) { this.q('[data-a=mute]').innerHTML = m ? ICON.mute : ICON.snd; }
  // Both sides share the bar in the corner: the Spirit Meter's look, and its memory of what it last drew, go when the mode changes.
  mode(m) { this._sm = null; if (m === 'course') { const b = this.q('.me .bar'); b.className = 'bar en'; for (const a of ['role', 'aria-label', 'aria-valuemin', 'aria-valuemax', 'aria-valuenow']) b.removeAttribute(a); } this.modeName = m; this.hud.classList.toggle('course', m === 'course'); this.e.gp.classList.toggle('hide', m !== 'golfer'); this.e.cp.classList.toggle('hide', m !== 'course'); this.q('.foe .bar').classList.toggle('en', m === 'golfer'); }
  busy(b) { if (b !== this._b) { this._b = b; this.hud.classList.toggle('busy', b); } }
  show(on) { this.hud.classList.toggle('off', !on); }
  hole(i, h) { this.e.num.textContent = i + 1; this.e.pname.textContent = h.name; }
  sub(h) { if (h !== this._sub) this.e.psub.innerHTML = this._sub = h; }
  wind(sp, ang, hot, fog) { if (fog !== this._fog) { this._fog = fog; this.e.wind.classList.toggle('fog', !!fog); } this.e.wArrow.setAttribute('transform', `rotate(${(ang * 57.3).toFixed(1)}) scale(${(0.72 + Math.min(0.4, sp / 28)).toFixed(2)})`); const t = fog ? '?.?' : sp.toFixed(1); if (t !== this._w) this.e.wNum.textContent = this._w = t; this.e.wind.classList.toggle('hot', hot); }
  lie(t) { if (t !== this._l) this.e.lie.textContent = this._l = t; }
  who(slot, name, extra) { const n = this.q(`.${slot} .n`), x = this.q(`.${slot} .x`); if (name != null) n.textContent = name; if (extra != null && x.textContent !== extra) x.textContent = extra; }
  face(slot, who, mood, form) { const k = who + mood + form; this._f ||= {}; if (this._f[slot] === k) return; this._f[slot] = k; const p = this.q(`.${slot} .pt`); p.className = `pt ${who} ${who === 'spirit' ? form : ''}`; p.innerHTML = portrait(who, mood, form); void p.offsetWidth; p.classList.add(mood === 'shock' || mood === 'angry' ? 'shk' : 'pop'); }
  bar(slot, v) { const b = this.q(`.${slot} .bar`); for (const i of b.querySelectorAll('i')) i.style.transform = `scaleX(${clamp(v)})`; if (!b.classList.contains('en')) { b.classList.toggle('low', v < 0.3); b.classList.toggle('mid', v >= 0.3 && v < 0.6); } }
  say(slot, t, d = 2.4) { const s = this.q(`.${slot} .say`); s.textContent = t; s.classList.add('on'); clearTimeout(this.saying[slot]); this.saying[slot] = setTimeout(() => s.classList.remove('on'), d * 1000); }
  club(id, cur) { for (const b of this.hud.querySelectorAll('[data-club]')) b.classList.toggle('on', b.dataset.club === id); void cur; }
  // Club buttons show this golfer's own full-swing distances.
  carries(who) { for (const b of this.hud.querySelectorAll('[data-club]')) { const c = CLUBS[b.dataset.club], n = b.querySelector('small'), t = c.carry ? yards(clubCarry(c.carry, who)) + 'y' : 'green'; if (n.textContent !== t) n.textContent = t; } }
  gauge(g) {
    const E = this.e, X = (p) => (gx(p) * 1).toFixed(2) + '%', T = gx(g.target), txt = (n, t) => { if (n._t !== t) n.textContent = n._t = t; };
    // before the swing the bar is lit up to the target; during it, up to the moving marker
    E.fill.style.transform = `scaleX(${1 - gx(g.lock ?? (g.phase ? g.p : g.target)) / 100})`; E.cur.style.left = X(g.p); E.cur.style.display = g.phase ? '' : 'none'; E.lk.style.display = g.lock != null ? '' : 'none'; if (g.lock != null) E.lk.style.left = X(g.lock);
    E.zone.style.left = X(-g.zone); E.zone.style.width = gx(g.zone) - gx(-g.zone) + '%'; E.zoneP.style.left = X(-g.zone * 0.36); E.zoneP.style.width = gx(g.zone * 0.36) - gx(-g.zone * 0.36) + '%';
    E.mk.style.left = X(g.target); E.tg.style.setProperty('--x', X(g.target)); txt(E.tgB, `TARGET: ${g.dist}`); txt(E.tgS, `/ ${g.max} max`);
    E.tl.forEach((n, i) => { txt(n, g.ticks[i] || ''); n.classList.toggle('dim', Math.abs(gx(TICKS[i]) - T) < 5); });
    const t = ['SWING', 'POWER', 'STRIKE'][g.phase], s = ['tap to start', 'tap to lock', 'tap on pink'][g.phase]; if (t !== this._sw) { this._sw = t; E.swing.firstChild.textContent = t; E.swing.lastChild.textContent = s; E.swing.classList.toggle('go', g.phase > 0); }
  }
  // Distance tag pinned to the target on the course itself.
  reticle(at, t, note) { const R = this.e.ret, on = !!at && at.x > -20 && at.x < innerWidth + 20 && at.y > 0 && at.y < innerHeight; R.classList.toggle('hide', !on); if (!on) return; R.style.transform = `translate(${at.x.toFixed(1)}px,${at.y.toFixed(1)}px)`; if (R._t !== t) this.e.retB.textContent = R._t = t; if (R._n !== note) this.e.retS.textContent = R._n = note; }
  scouting(on) { if (on === this._sc) return; this._sc = on; this.e.view.textContent = on ? 'Back' : 'Scout'; this.e.view.classList.toggle('on', on); this.hud.classList.toggle('scouting', on); }
  spin(x, y) { this.e.spinDot.style.left = 50 + x * 34 + '%'; this.e.spinDot.style.top = 50 + y * 34 + '%'; }
  // The golfer's Spirit Meter, and the button that arms the Signature Shot once it is full.
  meter(m) {
    const b = (this.e.sm ||= this.q('.me .bar')), p = Math.floor(m.value), k = `${p}${m.armed}${this.hero}`; if (k === this._sm && b.classList.contains('sm')) return; this._sm = k; this.bar('me', m.value / 100); b.className = `bar en sm ${this.hero}${m.full ? ' full' : ''}${m.armed ? ' armed' : ''}`;
    b.firstChild.textContent = p + '%'; for (const [a, v] of [['role', 'meter'], ['aria-label', 'Spirit Meter'], ['aria-valuemin', 0], ['aria-valuemax', 100], ['aria-valuenow', p]]) b.setAttribute(a, v);
  }
  spirit(ready, on) { const s = this.e.sup, n = CAST[this.hero].drive, t = on ? `${n}: ON` : n; s.classList.toggle('hide', !ready); s.classList.toggle('on', on); s.classList.toggle('quake', this.hero === 'daichi'); if (s.textContent !== t) { s.textContent = t; s.setAttribute('aria-pressed', !!on); } }
  counter(on) { this.e.counter.classList.toggle('hide', !on); }
  powers(sp, st) { for (const b of this.hud.querySelectorAll('[data-p]')) { const id = b.dataset.p, r = sp.cds[id] / POWERS[id].cd, ok = st.ok(id); b.querySelector('.cdw').style.transform = `scaleY(${r.toFixed(3)})`; const c = '◆' + sp.cost(id, st.rush); const n = b.querySelector('.c'); if (n.textContent !== c) n.textContent = c; b.classList.toggle('no', !ok); b.classList.toggle('hot', ok && st.now); } }
  dial(a) { this.e.dial.setAttribute('transform', `rotate(${(a * 57.3).toFixed(1)})`); }
  phase(t, v, now) { if (t !== this._ph) this.e.phaseT.textContent = this._ph = t; this.e.phaseB.style.transform = `scaleX(${clamp(v)})`; this.e.phase.classList.toggle('now', !!now); }

  // ---- fx ----
  put(n, ms) { this.fx.append(n); setTimeout(() => n.remove(), ms); return n; }
  call(t, o = {}) { for (const c of this.fx.querySelectorAll('.call')) c.remove(); const d = o.d || 1.3, n = el(`<div class="call ${t.length > 11 ? 'l' : ''} ${o.low ? 'low' : ''}" style="--c:${o.c || '#fff'};--d:${d}s"></div>`); n.textContent = t; if (o.sub) { const s = document.createElement('small'); s.textContent = o.sub; n.append(s); } this.put(n, d * 1000); }
  kana(t, x, y, c = '#fff') { const n = el(`<div class="kana" style="left:${x}%;top:${y}%;--c:${c}"></div>`); n.textContent = t; this.put(n, 1000); }
  flash(c) { const n = el('<div class="flash"></div>'); if (c) n.style.background = c; this.put(n, 300); }
  cut(o) { const d = o.d || 1.35, n = el(`<div class="cut ${o.right ? 'r' : ''} ${o.low ? 'low' : ''}" style="--bg:${o.bg};--d:${d}s"><div class="who">${portrait(o.who, o.mood || 'power', o.form)}</div><div class="t"></div></div>`); const t = n.querySelector('.t'); t.textContent = o.text; if (o.sub) { const s = document.createElement('small'); s.textContent = o.sub; t.append(s); } this.put(n, d * 1000); }
  // Hole-out banner: manga burst, letters that slam in one by one. `o` is a holeCall().
  hype(o, d) {
    for (const c of this.fx.querySelectorAll('.call,.kana,.toast,.hype,.cut,.pop-in')) c.remove(); const k = o.hype, N = 30, ring = (a, b) => Array.from({ length: N * 2 }, (_, i) => { const t = (i / (N * 2)) * 6.2832, r = i % 2 ? b : a * (0.86 + 0.14 * Math.sin(i * 7.3)); return `${(100 + Math.cos(t) * r * 100).toFixed(1)},${(50 + Math.sin(t) * r * 50).toFixed(1)}`; }).join(' ');
    const n = el(`<div class="hype h${k}" role="status" style="--c:${o.c};--d:${d}s;--n:${Math.max(6, o.text.length)}">${k ? `<svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="ht" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="2.5" cy="2.5" r="1.15" fill="#fff"/></pattern></defs><polygon points="${ring(1, 0.76)}" fill="#1d1233"/><polygon points="${ring(0.93, 0.7)}" fill="var(--c)"/><polygon points="${ring(0.93, 0.7)}" fill="url(#ht)" opacity=".38"/></svg>` : ''}<div class="tt bang"></div><small></small></div>`), t = n.querySelector('.tt');
    n.dataset.t = o.text; t.setAttribute('aria-label', o.text); let i = 0; for (const w of o.text.split(' ')) { const g = document.createElement('span'); g.setAttribute('aria-hidden', 'true'); for (const ch of w) { const s = document.createElement('i'); s.textContent = ch; s.style.setProperty('--i', i++); g.append(s); } t.append(g); }
    n.querySelector('small').textContent = o.sub; return this.put(n, d * 1000);
  }
  // Small portrait cut-in with a line of dialogue, for pars and worse.
  pop(o, d) { const n = el(`<div class="pop-in" style="--bg:${o.bg};--d:${d}s"><div class="who">${portrait(o.who, o.mood)}</div><p></p></div>`); n.querySelector('p').textContent = o.text; return this.put(n, d * 1000); }
  toast(t) { for (const c of this.fx.querySelectorAll('.toast')) c.remove(); const n = el('<div class="toast"></div>'); n.textContent = t; this.put(n, 1500); }
  pts(t, x, y, c = '#fff') { const n = el(`<div class="pts" style="left:${x}px;top:${y}px;color:${c}"></div>`); n.textContent = t; this.put(n, 1200); }
  crack() { let p = ''; for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.28 + Math.random() * 0.3; let x = 50, y = 50, d = `M50 50`; for (let j = 1; j < 6; j++) { x = 50 + Math.cos(a + (Math.random() - 0.5) * 0.35) * j * 14; y = 50 + Math.sin(a + (Math.random() - 0.5) * 0.35) * j * 14; d += `L${x} ${y}`; } p += `<path d="${d}"/>`; } this.put(el(`<svg class="crack" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#fff" stroke-width=".7">${p}</svg>`), 1800); }
  holeIntro(i, h, of) { const n = el(`<div class="holein"><div class="j">${h.jp}</div><span class="par bang">HOLE ${i + 1} OF ${of} · PAR ${h.par} · ${yards(Math.hypot(...h.pin))}Y</span><div class="bang">${h.name}</div><p>${h.intro}</p></div>`); return this.put(n, 3200); }

  // ---- screens ----
  screen(html, cls = '') { this.closeScreen(); this.scr = el(`<div class="scr ${cls}">${html}</div>`); this.root.append(this.scr); const f = this.scr.querySelector('[data-go]'); f && f.focus({ preventScroll: true }); return this.scr; }
  closeScreen() { this._esc = null; if (this.scr) this.scr.remove(); this.scr = null; }
  bind(m) { for (const b of this.scr.querySelectorAll('[data-go]')) b.addEventListener('click', () => m[b.dataset.go] && m[b.dataset.go](b)); }
  title(st) {
    const cLbl = st.save ? continueLabel(st.save) : 'Continue';
    this.screen(`<div class="logo">Fairway<span>Spirits</span><q>You're playing against the golf course, not the other player. So pick a side.</q></div><div class="start"><div class="pick" role="radiogroup" aria-label="Choose your golfer"><div class="ph bang">Choose your golfer</div>${HEROES.map((h) => `<button class="hero" role="radio" data-go="hero" data-h="${h}"><span class="pt ${h}">${portrait(h, 'happy')}</span><span class="tx"><b class="bang">${CAST[h].short}</b><small>${CAST[h].tag}</small><small class="st">${STYLES[h].hint}</small></span><i class="ck" aria-hidden="true">✓</i></button>`).join('')}</div>
      <div class="rnd"><div class="seg len" role="radiogroup" aria-label="Holes to play"><span aria-hidden="true">Holes</span>${LENGTHS.map((n) => `<button role="radio" data-go="len" data-n="${n}" aria-label="${n} holes">${n}</button>`).join('')}</div><div class="slot"><div class="seg nine" role="radiogroup" aria-label="Which nine"><button role="radio" data-go="nine" data-n="0">Front 9</button><button role="radio" data-go="nine" data-n="1">Back 9</button></div><span class="info"></span></div></div>
      <div class="modes">
      <button class="mode g" data-go="golfer"><span class="ar"></span><h2>Play as <br>the Golfer</h2><p></p></button>
      <button class="mode c" data-go="course"><span class="ar">${portrait('spirit', 'smug', 'sakura')}</span><h2>Play as <br>the Course</h2><p></p></button></div>
      <button class="btn cont${st.save ? '' : ' hide'}" data-go="cont" aria-label="${cLbl}"><b aria-hidden="true">▶</b><span>${cLbl}</span></button>
      <div class="tbar"><div class="seg" role="group" aria-label="Difficulty">${['Gentle', 'Rival', 'Kami'].map((d, i) => `<button data-go="diff" data-d="${i}" class="${st.diff === i ? 'on' : ''}">${d}</button>`).join('')}</div><button class="btn shuf${st.shuffle ? ' on' : ''}" data-go="shuf" aria-pressed="${!!st.shuffle}" aria-label="Shuffle holes"><span>Shuffle</span><b aria-hidden="true">⇄</b></button><button class="btn share-btn" data-go="share" aria-label="Share game"><span>Share</span><b aria-hidden="true">${ICON.share}</b></button><button class="btn" data-go="how" aria-label="How to play"><span>How to play</span><b aria-hidden="true">?</b></button><button class="btn" data-go="snd" aria-label="${st.muted ? 'Sound: off' : 'Sound: on'}"><span>${st.muted ? 'Sound: off' : 'Sound: on'}</span><b aria-hidden="true">${st.muted ? ICON.mute : ICON.snd}</b></button></div></div>`, 'title');
    for (const s of ['.pick', '.len', '.nine']) { const G = this.scr.querySelector(s), R = [...G.querySelectorAll('[role=radio]')]; G.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key], i = R.indexOf(document.activeElement); if (!d || i < 0) return; e.preventDefault(); const n = R[(i + d + R.length) % R.length]; n.focus(); n.click(); }); }
    this.pick(this.hero); this.scr.querySelector('.mode.g').focus({ preventScroll: true });
  }
  shareNote(msg) {
    if (!this.scr) return;
    for (const old of this.scr.querySelectorAll('.copied')) old.remove();
    const n = el('<div class="copied" role="status" aria-live="polite"></div>');
    n.textContent = msg; this.scr.append(n); setTimeout(() => n.remove(), 2000);
  }
  confirmNew(save, onStart, onKeep) {
    this.screen(`<div class="sheet confirm"><h2>Start a new round?</h2><p>Your saved round (<b>${saveSummary(save)}</b>) will be lost.</p><div class="row"><button class="btn" data-go="keep">Keep saved</button><button class="btn pri" data-go="start">Start new</button></div></div>`, 'modal');
    this._esc = onKeep;
    this.bind({ keep: onKeep, start: onStart });
    this.scr.querySelector('[data-go=keep]')?.focus({ preventScroll: true });
  }
  // Show the chosen round on the title screen: its length, which nine or which holes, and the best scores for exactly that round.
  round(r, best = {}) {
    const q = (s) => this.scr.querySelector(s), mark = (s, on) => { for (const b of this.scr.querySelectorAll(s)) { const y = on(+b.dataset.n); b.classList.toggle('on', y); b.setAttribute('aria-checked', y); b.tabIndex = y ? 0 : -1; } };
    mark('.len button', (n) => n === r.len); mark('.nine button', (n) => !!n === r.back); q('.nine').classList.toggle('hide', r.len !== 9); q('.rnd .info').classList.toggle('hide', r.len === 9); q('.rnd .info').textContent = `${r.shuffled ? 'Shuffled' : r.len === 18 ? 'Full course' : `1 to ${r.len}`} · par ${r.par}`;
    const sh = q('.shuf'); if (sh) { const on = !!r.shuffled; sh.classList.toggle('hide', r.len !== 3 && r.len !== 6); sh.classList.toggle('on', on); sh.setAttribute('aria-pressed', on); }
    q('.mode.g p').textContent = `${r.label}. One very alive course.${best.golfer != null ? ` Best ${fmt(best.golfer)}` : ''}`; q('.mode.c p').textContent = `Bend wind, sand and green. Break Ren.${best.course != null ? ` Best ${best.course}/${r.len}` : ''}`;
  }
  // Mark the chosen golfer on the title screen and everywhere the HUD names them.
  pick(h) {
    this.hero = h; this.carries(h); if (!this.scr || !this.scr.querySelector('.pick')) return;
    for (const b of this.scr.querySelectorAll('.hero')) { const on = b.dataset.h === h; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; }
    this.scr.querySelector('.mode.g .ar').innerHTML = portrait(h, 'happy');
  }
  how(tab, back, close, brief = false, onEsc = back) {
    if (brief) {
      const g = `<p>${CAST[this.hero].short} takes on the living Course. Beat par while the turf fights back.</p><ul><li><b>Three taps to swing:</b> tap <b>SWING</b>, lock <b>power</b> on the yellow marker, then strike on the <b>pink strip</b>.</li><li><b>Drag to aim:</b> drag sideways to aim, and up or down to change distance.</li><li><b>Scout:</b> tap <b>Scout</b> to drag or tap your target spot directly on the course.</li></ul>`;
      const c = `<p>You are Shibahime, the living Course. Push Ren <b>over par</b> or empty his <b>composure</b>.</p><ul><li><b>Tap to target:</b> tap the course or map for your reticle; turn <b>Flow</b> for wind or green tilt.</li><li><b>Cast powers:</b> spend Spirit on Gale, Bunker, Warp, Overgrowth and more.</li><li><b>Time your strike:</b> cast during <b>STRIKE NOW!</b> for extra impact; cast early and Ren may re-plan.</li></ul>`;
      this.screen(`<div class="sheet brief"><h2>How to play</h2>${tab === 'golfer' ? g : c}<div class="row"><button class="btn" data-go="full">Full guide</button><button class="btn pri" data-go="ok">${close || 'Tee off'}</button></div></div>`, 'modal');
      this._esc = onEsc || back;
      this.bind({ full: () => this.how(tab, back, close, false, onEsc), ok: back });
      this.scr.querySelector('[data-go=ok]')?.focus({ preventScroll: true });
      return;
    }
    const g = `<p>${CAST[this.hero].bio} The Course is awake, it has energy to spend, and it does not want you to score.</p><h3>Swing in three taps</h3><ul><li><b>SWING</b> starts the gauge. Tap again to lock <b>power</b>, then a third time as the marker falls back onto the <b>pink strip</b>. Early hooks left, late slices right.</li><li>The glowing yellow marker on the gauge is the power that reaches your <b>target</b>. Lock power right on it. It starts at your caddie's pick.</li><li>Chips and putts sweep slower, so take your time. The dotted arc ignores wind on Rival and Kami, so read the wind arrow.</li><li>Rough, sand and rain shrink the strike zone.</li></ul><h3>Pick your spot</h3><ul><li>Open <b>Scout</b>, then drag or tap the course to move your target: left, right, shorter or longer. It stays put when you go back to swing.</li><li>Without Scout, drag sideways (or ◀ ▶) to aim, and up or down to change the distance.</li></ul><h3>Shape it</h3><ul><li>Drag the red dot on the ball for spin: low bites, high runs, sides curve.</li><li>On the green, drifting streaks show which way it falls. Red streaks are steep.</li></ul><h3>Fight back</h3><ul><li>When the Course strikes mid-flight, hit <b>COUNTER!</b> in time to blunt it.</li><li>Clean strikes, fairways, greens and birdies charge your <b>Spirit Meter</b>. At 100% you can arm <b>${SIGNATURES[this.hero].name}</b>: ${SIGNATURES[this.hero].blurb} It also widens the strike zone, and the arc shows its true path, wind and all.</li><li>Arming is free and you can change your mind. The swing spends the whole meter.</li><li><b>Mirage Mist</b> hides the wind and conjures false targets until you start your swing.</li></ul><h3>Keys</h3><div class="keys"><kbd>Space</kbd><span>Swing / Counter</span><kbd>← →</kbd><span>Aim (Shift for fine)</span><kbd>↑ ↓</kbd><span>Target distance</span><kbd>1 - 4</kbd><span>Clubs</span><kbd>W A S D</kbd><span>Spin (Q resets)</span><kbd>E</kbd><span>${SIGNATURES[this.hero].name}</span><kbd>V</kbd><span>Scout and move the target</span><kbd>M / Esc</kbd><span>Mute / Pause</span></div>`;
    const c = `<p>You are Shibahime, the turf itself. Ren Aokaze is here to beat par. Take each hole by pushing Ren <b>over par</b> or emptying the <b>composure</b> bar. Par is a halve.</p><h3>Your powers cost Spirit</h3><ul><li><b>Gale Shift</b>: throw the wind along your Flow arrow.</li><li><b>Bunker Bloom</b>: raise sand at your reticle, ringed with sticky mire. Cast on the same bunker to expand it. Never on the green.</li><li><b>Green Warp</b>: tilt the green along your Flow arrow. Works when the ball is near or on the green.</li><li><b>Overgrowth</b>: sprout trees and deep rough at your reticle.</li><li><b>Tempest</b>: rain kills roll and drains composure.</li><li><b>Mirage Mist</b>: Ren misreads the next shot. Cast it before the swing.</li><li><b>Spirit Undertow</b>: a well at your reticle that drags low and rolling balls toward its centre. Best beside water or sand, never on the green.</li></ul><h3>Timing is everything</h3><ul><li>While Ren lines up you see the intended arc. Cast early and Ren may <b>re-plan</b>.</li><li>Cast during the backswing (<b>STRIKE NOW!</b>) for a shakier swing and extra composure damage.</li><li>You can still cast while the ball flies, but sand, trees and undertow cost 40% more, and mist is too late.</li></ul><h3>Controls</h3><p>Tap the course or the map to move your reticle. Turn the Flow dial to choose direction. Leave both alone and they pick a nasty spot for you.</p><div class="keys" style="margin-top:8px"><kbd>1 - ${POWER_IDS.length}</kbd><span>Powers</span><kbd>A D</kbd><span>Turn Flow</span><kbd>Click</kbd><span>Move reticle</span><kbd>V</kbd><span>Switch camera</span><kbd>M / Esc</kbd><span>Mute / Pause</span></div>`;
    this.screen(`<div class="sheet"><h2>How to play</h2><div class="seg"><button data-go="tg" class="${tab === 'golfer' ? 'on' : ''}">As the Golfer</button><button data-go="tc" class="${tab === 'course' ? 'on' : ''}">As the Course</button></div><div style="margin-top:14px">${tab === 'golfer' ? g : c}</div><div class="row"><button class="btn pri" data-go="ok">${close || 'Got it'}</button></div></div>`, 'modal');
    this._esc = onEsc || back;
    this.bind({ tg: () => this.how('golfer', back, close, false, onEsc), tc: () => this.how('course', back, close, false, onEsc), ok: back });
    this.scr.querySelector('[data-go=ok]')?.focus({ preventScroll: true });
  }
  // The scorecard. Up to nine holes it is a list on narrow screens and a classic card with a column per hole elsewhere (.std).
  // Eighteen holes are always columns (.full): two nines with OUT and IN and a grand total, stacked, or side by side on landscape phones.
  card(round, rec, mode, cur) {
    const golf = mode === 'golfer', H = round.holes, full = round.len === 18, CH = 'columnheader', me = golf ? CAST[this.hero].short : 'Ren';
    const row = (cls, a) => `<div class="r ${cls}" role="row">${a.map(([k, t, role = 'cell']) => `<div class="${k}" role="${role}">${t}</div>`).join('')}</div>`, soft = (n) => n.replace(/Thunder(?=drum)|Dragon(?=bone)|World(?=root)|Clock(?=work)/, '$&&shy;');
    const holes = (a, b) => H.slice(a, b).map((h, k) => {
      const i = a + k, r = rec[i], d = r ? r.strokes - h.par : 0; let tag = '<span class="no">·</span>';
      if (r) { const [c, long, short, tiny = short] = golf ? [d < 0 ? 'w' : d > 0 ? 'l' : 'h', name(r.strokes, h.par), fmt(d)] : r.win > 0 ? ['w', ...(r.broke ? ['BROKEN', 'BROKE', 'KO'] : ['COURSE', 'WIN', 'W'])] : r.win < 0 ? ['l', 'REN', 'REN', 'L'] : ['h', 'HALVED', 'HALF', 'H']; tag = `<span class="tag ${c}"><span class="lg">${long}</span><span class="sm" aria-hidden="true">${short}</span><span class="xs" aria-hidden="true">${tiny}</span></span>`; }
      return row(`hole ${i === cur ? 'cur' : ''}`, [['n', round.from + i + 1, 'rowheader'], ['nm', `<b>${soft(h.name)}</b><i aria-hidden="true">${h.jp}</i>`], ['p', h.par], ['s', r ? r.strokes + (r.over ? '+' : '') : '·'], ['t', tag]]);
    }).join('');
    const head = row('hd', [['n', 'Hole', CH], ['nm', '', CH], ['p', 'Par', CH], ['s', me, CH], ['t', 'Result', CH]]);
    const sum = (label, a, b, cls = '') => {
      let par = 0, tp = 0, ts = 0, n = 0, w = 0, l = 0; for (let i = a; i < b; i++) { const r = rec[i]; par += H[i].par; if (r) { tp += H[i].par; ts += r.strokes; n++; w += r.win > 0; l += r.win < 0; } }
      const k = (t) => (cls === 'grand' ? `<span class="k">${t} </span>` : ''), end = golf ? (n ? fmt(ts - tp) : '·') : `<span class="lg">You ${w} : ${l} Ren</span><span class="sm" aria-hidden="true">${w} : ${l}</span><span class="xs" aria-hidden="true">${w}:${l}</span>`;
      return row(`tot ${cls}`, [['n', label, 'rowheader'], ['nm', ''], ['p', k('Par') + par], ['s', k(me) + (n ? ts : '·')], ['t', end]]);
    };
    const body = full ? [['OUT', 0, 9], ['IN', 9, 18]].map(([t, a, b]) => `<div class="half" role="rowgroup">${head}${holes(a, b)}${sum(t, a, b)}</div>`).join('') + sum('Total', 0, 18, 'grand') : head + holes(0, round.len) + sum('Total', 0, round.len);
    return `<div class="sc ${full ? 'full' : 'std'}" role="table" aria-label="Scorecard" style="--h:${round.len}">${body}</div>`;
  }
  result(o) { this.screen(`<div class="sheet wide"><div class="res"><div class="pt ${o.who} ${o.who === 'spirit' ? o.form : ''}">${portrait(o.who, o.mood, o.form)}</div><div><div class="big">${o.head}</div><p>${o.quote}</p></div></div>${o.card}<div class="stats">${(o.stats || []).map((s) => `<span>${s}</span>`).join('')}</div><div class="row">${o.btns.map(([k, t, p]) => `<button class="btn ${p ? 'pri' : ''}" data-go="${k}">${t}</button>`).join('')}</div></div>`, 'modal'); }
  pause(st) { this.screen(`<div class="sheet wide">${st.hero ? `<div class="pz"><div class="pt ${st.hero}">${portrait(st.hero, 'calm')}</div><h2>Paused</h2><p>Playing as <b>${CAST[st.hero].name}</b></p></div>` : '<h2>Paused</h2>'}${st.card}<div class="row" style="justify-content:flex-start"><button class="btn pri" data-go="resume">Resume</button><button class="btn" data-go="how">How to play</button><div class="seg snds" role="group" aria-label="Sound">${[['music', 'Music'], ['sfx', 'SFX'], ['voice', 'Voices']].map(([k, t]) => `<button data-go="${k}" class="${st[k] === false ? '' : 'on'}" aria-pressed="${st[k] !== false}">${t}</button>`).join('')}</div><button class="btn fx-btn${st.calm ? ' on' : ''}" data-go="motion" aria-pressed="${!!st.calm}">Reduce FX</button>${st.daily ? '' : '<button class="btn" data-go="hole">Restart hole</button><button class="btn" data-go="restart">Restart round</button>'}<button class="btn" data-go="title">Quit to title</button></div></div>`, 'modal'); }

  toggle(b, on) { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }

  // ---- minimap ----
  mapBase(W) {
    const T = W.T, th = THEMES[W.hole.id], c = this.e.mini, k = 1; c.width = T.nx * k; c.height = T.nz * k; const g = c.getContext('2d'), im = g.createImageData(T.nx, T.nz), P = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), R = P(th.rough[0]), F = P(th.fair[0]), G = P(th.green[0]), S_ = P(th.sand[0]), Wt = P(th.water[1]);
    for (let i = 0; i < T.nx * T.nz; i++) { let q = R, s = 1; const ob = Math.min(T.fair[i], T.green[i]) > W.hole.ob; if (T.h[i] < T.level) q = Wt; else if (T.sand[i] < 0) q = S_; else if (T.green[i] < 0) q = G; else if (T.fair[i] < 0) q = F; else s = 0.9 + smooth(0, 1, (T.h[i] - T.h[Math.max(0, i - 1)]) * 1.5 + 0.5) * 0.2; if (ob) s *= 0.62; im.data.set([q[0] * s, q[1] * s, q[2] * s, 255], i * 4); }
    g.putImageData(im, 0, 0); g.fillStyle = th.map; for (const t of W.trees) { g.beginPath(); g.arc((t.x - T.x0) / CELL, (t.z - T.z0) / CELL, 1.5, 0, 7); g.fill(); }
    // keep the map tall but bounded
    this.base = document.createElement('canvas'); this.base.width = c.width; this.base.height = c.height; this.base.getContext('2d').drawImage(c, 0, 0);
  }
  map(W, o) {
    const T = W.T, c = this.e.mini, g = c.getContext('2d'), X = (x) => (x - T.x0) / CELL, Z = (z) => (z - T.z0) / CELL; if (!this.base) return; g.drawImage(this.base, 0, 0);
    for (const b of W.bunkers) { g.fillStyle = '#ffd978'; g.strokeStyle = '#1d1233'; g.lineWidth = 1; g.beginPath(); g.arc(X(b.x), Z(b.z), Math.max(2.5, (b.r * b.grow) / CELL), 0, 7); g.fill(); g.stroke(); }
    for (const b of W.wells) { g.strokeStyle = '#5ff4ff'; g.lineWidth = 2; for (const k of [1, 0.5]) { g.beginPath(); g.arc(X(b.x), Z(b.z), (b.r / CELL) * k, 0, 7); g.stroke(); } g.lineWidth = 1; }
    for (const b of W.patches) { g.fillStyle = '#ff6fb0'; g.strokeStyle = '#1d1233'; g.beginPath(); g.arc(X(b.x), Z(b.z), Math.max(2.5, (b.r * b.grow) / CELL), 0, 7); g.fill(); g.stroke(); }
    const L = (p, col, w, d) => { if (!p || p.length < 6) return; g.strokeStyle = col; g.lineWidth = w; g.setLineDash(d || []); g.beginPath(); for (let i = 0; i < p.length; i += 9) g.lineTo(X(p[i]), Z(p[i + 2])); g.stroke(); g.setLineDash([]); }; L(o.path, '#fff', 2.4, [5, 4]);
    const dot = (p, r, f) => { g.fillStyle = f; g.strokeStyle = '#1d1233'; g.lineWidth = 2; g.beginPath(); g.arc(X(p.x), Z(p.z), r, 0, 7); g.fill(); g.stroke(); };
    g.strokeStyle = '#1d1233'; g.lineWidth = 2; g.fillStyle = '#ff3d64'; const px = X(T.pin.x), pz = Z(T.pin.z); g.beginPath(); g.moveTo(px, pz); g.lineTo(px, pz - 15); g.lineTo(px + 11, pz - 10.5); g.lineTo(px, pz - 6); g.fill(); g.stroke();
    if (o.land) dot(o.land, 3.6, '#ffd83d'); if (o.ret) { g.strokeStyle = '#fff'; g.lineWidth = 2.6; g.beginPath(); g.arc(X(o.ret.x), Z(o.ret.z), 7, 0, 7); g.moveTo(X(o.ret.x) - 11, Z(o.ret.z)); g.lineTo(X(o.ret.x) + 11, Z(o.ret.z)); g.moveTo(X(o.ret.x), Z(o.ret.z) - 11); g.lineTo(X(o.ret.x), Z(o.ret.z) + 11); g.stroke(); } dot(o.ball, 4, '#fff');
  }
}
export const gx = (p) => clamp((p + 0.14) / 1.28) * 100;
export const fmt = (d) => (d === 0 ? 'E' : d > 0 ? '+' + d : '' + d);
export const name = (s, par) => (s === 1 ? 'HOLE IN ONE' : { '-3': 'ALBATROSS', '-2': 'EAGLE', '-1': 'BIRDIE', 0: 'PAR', 1: 'BOGEY', 2: 'DOUBLE' }[s - par] || (s < par ? 'CONDOR' : '+' + (s - par)));
