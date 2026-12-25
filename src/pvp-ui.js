// Screens and HUD bits for two players. Builds on the shared UI class without changing it. Text from the network never reaches HTML: codes and names come from fixed lists.
import { portrait } from './portraits.js';
import { CAST, HEROES } from './lines.js';
import { LENGTHS, makeRound } from './course.js';
import { fmt } from './ui.js';
import { tally, cleanCode, validCode, CODE_LEN } from './pvp.js';

const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const seg = (label, go, items, on, cls = '') => `<div class="seg ${cls}" role="group" aria-label="${label}">${items.map(([v, t]) => `<button data-go="${go}" data-v="${v}" class="${v === on ? 'on' : ''}" aria-pressed="${v === on}">${t}</button>`).join('')}</div>`;
const row = (label, body) => `<div class="pvp-row"><b>${label}</b><div>${body}</div></div>`;
const RULE = 'Par or better wins the hole for the Golfer. Over par, the Course takes it.';

export class DuelUI {
  constructor(ui) {
    this.ui = ui;
    this.lockB = el('<button class="pvp-lock bang hide">LOCK IN<small></small></button>'); this.noteB = el('<div class="pvp-note hide" role="status"><i></i><span></span></div>'); this.liveB = el('<div class="pvp-live hide" role="status"><i></i><span></span></div>');
    ui.hud.append(this.lockB, this.noteB, this.liveB); this.lockB.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); this.onLock?.(); }); this.lockB.addEventListener('click', (e) => { if (e.detail === 0) this.onLock?.(); });
  }
  // ---- title ----
  entry(open) {
    const m = this.ui.scr?.querySelector('.modes'); if (!m) return; m.classList.add('pvp-on');
    const b = el('<button class="pvp-entry" data-go="duel" aria-label="Two players: Golfer versus Course"><b class="bang">VS</b><span>2 Players<small>Pass &amp; Play or online</small></span></button>'); b.addEventListener('click', open); m.append(b);
  }
  // ---- sheets ---- one sheet that changes its contents in place; `acts` maps data-go to handlers
  sheet(html, acts, cls = '') {
    this.acts = acts; let s = this.ui.scr; const fresh = !s?.classList.contains('pvp') || s.dataset.cls !== cls;
    if (fresh) { s = this.ui.screen('<div class="sheet pvp-sheet"></div>', `modal pvp ${cls}`); s.dataset.cls = cls; this.listen(s); } s.firstElementChild.innerHTML = html;
    if (fresh) s.querySelector('.btn.pri:not(:disabled), [data-go]')?.focus({ preventScroll: true }); return s;
  }
  listen(s) {
    s.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b && !b.disabled) this.acts[b.dataset.go]?.(b.dataset.v, b); });
    s.addEventListener('keydown', (e) => { if (e.key === 'Escape' && this.acts.back) { e.stopPropagation(); this.acts.back(); } });
  }
  heroes(on) { return `<div class="pvp-heroes" role="group" aria-label="Golfer">${HEROES.map((h) => `<button data-go="hero" data-v="${h}" class="${h === on ? 'on' : ''}" aria-pressed="${h === on}"><span class="pt ${h}">${portrait(h, 'happy')}</span><b class="bang">${CAST[h].short}</b></button>`).join('')}</div>`; }
  holes(c) { return `${seg('Holes', 'len', LENGTHS.map((n) => [n, n]), c.len, 'nums')}${c.len === 9 ? seg('Which nine', 'nine', [[0, 'Front'], [1, 'Back']], +c.back, 'nines') : ''}`; }
  menu(tab, c, acts) {
    const local = `${row('Golfer', this.heroes(c.hero))}${row('Holes', this.holes(c))}<p class="pvp-tip">One device. Player 1 swings, Player 2 is the Course. Hand it over when asked, and no peeking.</p><div class="row"><button class="btn" data-go="back">Back</button><button class="btn pri" data-go="local">Tee off</button></div>`;
    const net = `<div class="pvp-two"><section><h3>Open a room</h3>${row('I am', seg('Your side', 'role', [['golfer', 'Golfer'], ['course', 'Course']], c.role))}${c.role === 'golfer' ? row('Golfer', this.heroes(c.hero)) : ''}${row('Holes', this.holes(c))}<button class="btn pri" data-go="create">Create room</button></section><section><h3>Join a friend</h3>${this.codeBox(c.code)}<div class="row"><button class="btn" data-go="back">Back</button></div></section></div>`;
    const s = this.sheet(`<div class="pvp-top"><h2>Golfer vs. Course</h2>${seg('How to play together', 'tab', [['local', 'Pass &amp; Play'], ['online', 'Online room']], tab)}</div><p>${RULE}</p>${tab === 'local' ? local : net}`, acts); if (tab === 'online') this.wireCode(s, acts, c); return s;
  }
  codeBox(code = '') { return `<div class="pvp-join"><input class="pvp-code" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" placeholder="CODE" aria-label="Room code, ${CODE_LEN} letters or digits" value="${cleanCode(code)}"><button class="btn pri" data-go="join" ${validCode(cleanCode(code)) ? '' : 'disabled'}>Join</button></div>`; }
  wireCode(s, acts, c) {
    const i = s.querySelector('.pvp-code'), b = s.querySelector('[data-go=join]'); if (!i) return;
    i.addEventListener('input', () => { const v = cleanCode(i.value); if (v !== i.value) i.value = v; c.code = v; b.disabled = !validCode(v); });
    i.addEventListener('keydown', (e) => { if (e.key === 'Escape') return; e.stopPropagation(); /* M would mute the game */ if (e.key === 'Enter' && !b.disabled) acts.join(); }); i.addEventListener('contextmenu', (e) => e.stopPropagation());
  }
  seats(me, them) { const seat = (who, s) => `<div class="pvp-seat ${s ? '' : 'empty'}"><span class="pt ${s?.role === 'golfer' ? s.hero || '' : s ? 'spirit sakura' : ''}">${!s ? '?' : s.role === 'course' ? portrait('spirit', 'smug', 'sakura') : s.hero ? portrait(s.hero, 'happy') : ''}</span><div><small>${who}</small><b>${!s ? 'Waiting…' : s.role === 'course' ? 'The Course' : s.hero ? CAST[s.hero].short : 'The Golfer'}</b></div>${s?.ready ? '<i>Ready</i>' : ''}</div>`; return `<div class="pvp-seats">${seat('You', me)}<em class="bang">VS</em>${seat('Opponent', them)}</div>`; }
  status(kind, text) { return `<div class="pvp-state ${kind}" role="status"><i></i><span>${text}</span></div>`; }
  hostLobby(o, acts) {
    return this.sheet(`<h2>Your room</h2><div class="pvp-share"><div class="pvp-big" aria-label="Room code">${o.code || '·····'}</div><button class="btn" data-go="copy" ${o.code ? '' : 'disabled'}>Copy Invite Link</button></div>${this.status(o.kind, o.text)}${this.seats(o.me, o.them)}<p class="pvp-tip">${makeRound(o.len, o.back).label}. ${RULE}</p><div class="row"><button class="btn" data-go="back">Close room</button><button class="btn pri" data-go="start" ${o.can ? '' : 'disabled'}>Start match</button></div>`, acts, 'lobby');
  }
  guestLobby(o, acts) {
    return this.sheet(`<h2>Room ${o.code}</h2>${this.status(o.kind, o.text)}${o.me ? `${this.seats(o.me, o.them)}${o.me.role === 'golfer' ? row('Golfer', this.heroes(o.me.hero)) : ''}<p class="pvp-tip">${makeRound(o.len, o.back).label}. ${RULE}</p>` : ''}<div class="row"><button class="btn" data-go="back">Leave</button>${o.me ? `<button class="btn pri" data-go="ready">${o.me.ready ? 'Not ready' : 'I am ready'}</button>` : ''}</div>`, acts, 'lobby');
  }
  trouble(text, code, acts) { const s = this.sheet(`<h2>No connection</h2>${this.status('bad', text)}${code != null ? this.codeBox(code) : ''}<div class="row"><button class="btn" data-go="back">Back</button>${code == null ? '<button class="btn pri" data-go="retry">Try again</button>' : ''}</div>`, acts, 'lobby'); if (code != null) this.wireCode(s, acts, {}); }
  copied(ok, url) { const b = this.ui.scr?.querySelector('[data-go=copy]'); if (!b) return; b.textContent = ok ? 'Copied!' : 'Copy this link:'; b.classList.toggle('ok', ok); clearTimeout(this.copyT); if (ok) this.copyT = setTimeout(() => { if (b.isConnected) { b.textContent = 'Copy Invite Link'; b.classList.remove('ok'); } }, 2200); else { let i = this.ui.scr.querySelector('.pvp-link'); if (!i) { i = el('<input class="pvp-link" readonly aria-label="Invite link">'); b.after(i); } i.value = url; i.focus(); i.select(); } }

  // ---- during the match ----
  // Full-screen and opaque, so whoever holds the device sees nothing of the board until they say so.
  pass(role, o, ready) {
    const course = role === 'course'; this.sheet(`<div class="pt ${course ? `spirit ${o.form}` : o.hero}">${course ? portrait('spirit', 'smug', o.form) : portrait(o.hero, 'focus')}</div><div class="big bang">${course ? "COURSE'S TURN" : "GOLFER'S TURN"}</div><p>${course ? 'Pass to Course Player' : `Pass to Golfer (${CAST[o.hero].short})`}</p><small>Hole ${o.hole} · Shot ${o.stroke}</small><button class="btn pri" data-go="ready">Ready</button>`, { ready }, `pass to-${role}`);
  }
  hud({ lock = false, casts = false, note = '', live = null } = {}) {
    this.lockB.classList.toggle('hide', !lock); this.lockB.lastChild.textContent = lock || ''; this.lockB.classList.toggle('ready', !!casts);
    this.noteB.classList.toggle('hide', !note); if (note) this.noteB.lastChild.textContent = note; this.liveB.classList.toggle('hide', !live); if (live) { this.liveB.dataset.q = live; this.liveB.lastChild.textContent = live === 'ok' ? 'Live' : 'Weak'; this.liveB.setAttribute('aria-label', live === 'ok' ? 'Connected' : 'Weak connection'); }
  }
  // The shared scorecard in its Course layout (who took each hole), told from both sides at once.
  card(round, rec, hero, cur) {
    const tag = (a, b, c) => `>${a}</span><span class="sm" aria-hidden="true">${b}</span><span class="xs" aria-hidden="true">${c}</span>`, n = CAST[hero].short;
    return this.ui.card(round, rec, 'course', cur).replaceAll(tag('REN', 'REN', 'L'), tag('GOLFER', 'GOLF', 'G')).replaceAll(tag('COURSE', 'WIN', 'W'), tag('COURSE', 'TURF', 'C')).replace(/You (\d+) : (\d+) Ren(<.*?>)\d+ : \d+(<.*?>)\d+:\d+</g, `${n} $2 : $1 Course$3$2 : $1$4$2:$1<`).replace(/>Ren( ?)</g, `>${n}$1<`);
  }
  pause(card, music, online, acts) { this.sheet(`<h2>Paused</h2>${online ? '<p>Your opponent keeps playing until it is your move.</p>' : ''}${card}<div class="row" style="justify-content:flex-start"><button class="btn pri" data-go="resume">Resume</button><button class="btn" data-go="music">Music: ${music ? 'on' : 'off'}</button><button class="btn" data-go="title">Quit to title</button></div>`, acts, 'wide'); this.ui.scr.firstElementChild.classList.add('wide'); }
  result(o, acts) { this.ui.result(o); this.acts = acts; this.ui.scr.classList.add('pvp-res'); this.listen(this.ui.scr); }
  // Swap a button for a waiting line, or put news next to the buttons.
  busy(go, text) { const b = this.ui.scr?.querySelector(`[data-go=${go}]`); if (b) { b.disabled = true; b.textContent = text; } }
  news(text) { const r = this.ui.scr?.querySelector('.stats'); if (!r) return; let n = r.querySelector('.pvp-news'); if (!n) { n = el('<span class="pvp-news" role="status"></span>'); r.append(n); } n.textContent = text; }
  gone(text, card, acts) { this.sheet(`<h2>Match over</h2>${this.status('bad', text)}${card}<div class="row"><button class="btn pri" data-go="title">Back to title</button></div>`, acts, 'wide'); this.ui.scr.firstElementChild.classList.add('wide'); }
}

export function holeWords(rec, par, hero) { const g = rec.win < 0, n = CAST[hero].short, d = rec.strokes - par; return { head: g ? `${n} takes it!` : 'Course takes it!', who: g ? hero : 'spirit', mood: g ? 'happy' : 'power', quote: g ? (d < 0 ? 'Under par, through everything the ground could throw.' : 'Par. Good enough to walk off smiling.') : d > 2 ? 'The grass is still laughing.' : 'One shot too many. The turf collects.' }; }
export function finalWords(rec, round, hero) {
  const t = tally(rec), n = CAST[hero].short, d = rec.reduce((a, r, i) => a + r.strokes - round.holes[i].par, 0), g = t.winner === 'golfer';
  return { head: !t.winner ? 'All square!' : g ? `${n} wins!` : 'The Course wins!', who: t.winner === 'course' ? 'spirit' : hero, mood: !t.winner ? 'calm' : 'power', quote: !t.winner ? 'Nobody bends. Go again?' : g ? 'The golf course blinked first.' : 'You were playing against the golf course. It won.', stats: [`Golfer ${t.golfer} : ${t.course} Course`, round.label, `${n}: ${fmt(d)} against par`] };
}
