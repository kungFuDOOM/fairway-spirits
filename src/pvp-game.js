// Runs a two-player match on top of the solo game. While a match is on, this object steps in for a handful of Game methods (see TAKEOVER) and hands them back
// when it ends, so solo play never passes through here. One Golfer, one Course; either one device passed around, or two devices and a Room between them.
import { CLUBS, makeBall } from './physics.js';
import { Spirit, castPower } from './ai.js';
import { makeRound } from './course.js';
import { LINES, CAST, pick } from './lines.js';
import { SIGNATURES, swingCharge } from './signatures.js';
import { audio } from './audio.js';
import { fmt } from './ui.js';
import { clamp, easeOut } from './util.js';
import { Match, Inbox, ENERGY, other, newSeed, windFor, setWind, stageWorld, expire, settle, applyCast, outcome, crater, follow, tally, scoreHole, roomFromUrl, inviteUrl, pageUrl, cleanCode, validCode } from './pvp.js';
import { Room, TROUBLE } from './pvp-net.js';
import { DuelUI, holeWords, finalWords } from './pvp-ui.js';

const TAKEOVER = {
  golferTurn: (d) => () => d.turn(),                                   // one stroke: Course first, then the Golfer
  strike: (d, g, solo) => (shot, o) => { d.struck(shot, o); return solo.call(g, shot, o); },
  courseCast: () => async () => {},                                    // no computer Course
  playerCast: (d) => (id) => d.cast(id),
  holeResult: (d) => (i) => d.holeResult(i), finalResult: (d) => () => d.finalResult(), pause: (d) => () => d.pause(),
};

export class Duel {
  constructor(g, o = {}) {
    this.g = g; this.o = o; this.ui = new DuelUI(g.ui); this.ui.onLock = () => this.lock(); this.inbox = new Inbox(); this.step = null; this.cfg = null;
    const title = g.toTitle; g.toTitle = () => { title.call(g); this.ui.entry(() => this.open('local')); if (this.invited) return; this.invited = true; const code = roomFromUrl(location.search); if (code) this.open('online', code); };
    addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.repeat && !g.paused && document.activeElement !== this.ui.lockB) this.lock(); });
    addEventListener('pagehide', () => this.room?.close()); addEventListener('pageshow', (e) => { if (!e.persisted || !this.room?.dead) return; if (g.pvp) this.over('The connection to your opponent dropped.'); else { this.hangUp(); this.menu('online'); } });
  }

  // ================= MENUS =================
  tap() { audio.unlock(); audio.play('tap'); }
  open(tab, code) { const g = this.g; this.cfg = { role: 'golfer', code: '', ...this.cfg, hero: g.hero, len: g.round.len, back: g.round.back }; if (code) { this.cfg.code = code; return this.join(); } this.tap(); this.menu(tab); }
  menu(tab) {
    const c = this.cfg, again = () => { this.tap(); this.menu(tab); };
    this.ui.menu(tab, c, { tab: (v) => { this.tap(); this.menu(v); }, hero: (v) => { c.hero = v; again(); }, role: (v) => { c.role = v; again(); }, len: (v) => { c.len = +v; c.back = c.len === 9 && c.back; again(); }, nine: (v) => { c.back = v === '1'; again(); }, back: () => this.leave(), local: () => this.local(), create: () => this.host(), join: () => { this.tap(); this.join(); } });
  }
  local() { this.terms = { ...this.pickTerms(), local: true }; this.begin(newSeed()); }
  pickTerms() { const { hero, role, len, back } = this.cfg; return { hero, role, len, back, diff: this.g.diff }; }

  // ---- online: meeting ----
  connect(how, code) {
    this.hangUp(); const id = (this.session = {}), live = (f) => (...a) => { if (this.session === id) f(...a); }; this.inbox.clear(); this.link = 'ok';
    this.room = new Room({ state: live((s) => this.netState(s)), message: live((m) => this.inbox.push(m)), link: live((q) => { this.link = q; this.hud(); }), lost: live((why) => this.lost(why)), fail: live((why) => this.failed(why)) }, this.o); this.room[how](code);
  }
  hangUp() { this.session = null; this.room?.close(); this.room = null; this.inbox.clear(); }
  host() { audio.unlock(); audio.play('power'); this.terms = this.pickTerms(); this.lob = { them: false, ready: false, hero: this.terms.role === 'golfer' ? this.terms.hero : null }; this.showHost(); this.connect('host'); } // show first: connecting can fail on the spot, and that message must stay up
  join() { const code = cleanCode(this.cfg.code); if (!validCode(code)) return; this.cfg.code = code; this.lob = { them: false, ready: false, hero: this.cfg.hero }; this.terms = null; this.showGuest(); this.connect('join', code); }
  netState(s) {
    const L = this.lob; if (!L || this.g.pvp) return; L.net = s; if (s === 'waiting') L.code = this.room.code; // only now is the code really ours
    if (s === 'connected') { L.them = true; if (this.room.isHost) { this.room.send('lobby', this.terms); this.hostLoop(); } else this.guestLoop(); audio.play('power'); }
    if (this.room.isHost) this.showHost(); else this.showGuest();
  }
  async hostLoop() {
    const id = this.session; for (;;) { const m = await this.inbox.take('pick', 'ready'); if (id !== this.session || this.g.pvp) return; const L = this.lob; if (m.t === 'ready') L.ready = m.on; else if (this.terms.role === 'course') { L.hero = m.hero; this.terms.hero = m.hero; } this.showHost(); }
  }
  async guestLoop() {
    const id = this.session; for (;;) {
      const m = await this.inbox.take('lobby', 'start'); if (id !== this.session) return; const L = this.lob, role = other(m.role); this.terms = { ...m, role };
      if (m.t === 'start') { const h = await this.inbox.take('hole'); if (id === this.session) this.begin(m.seed, h); return; }
      if (role === 'golfer') this.room.send('pick', { hero: L.hero }); this.showGuest();
    }
  }
  showHost() {
    const L = this.lob, T = this.terms;
    const [kind, text] = L.them ? ['ok', L.ready ? 'Connected! Your opponent is ready.' : 'Connected! Waiting for your opponent to get ready…'] : L.net === 'waiting' ? ['wait', L.left ? 'Your opponent left. The room is still open.' : 'Waiting for opponent…'] : ['wait', L.code ? 'Reconnecting your room…' : 'Opening your room…'];
    this.ui.hostLobby({ code: L.code, kind, text, len: T.len, back: T.back, me: { role: T.role, hero: T.role === 'golfer' ? T.hero : null }, them: L.them && { role: other(T.role), hero: T.role === 'course' ? L.hero : null, ready: L.ready }, can: L.them && L.ready && (T.role === 'golfer' || L.hero) }, { copy: () => this.copy(), start: () => this.launch(), back: () => { this.tap(); this.hangUp(); this.menu('online'); } });
  }
  showGuest() {
    const L = this.lob, T = this.terms, on = L.them && T, [kind, text] = on ? ['ok', L.ready ? 'Connected! Waiting for the host to start…' : 'Connected! Say when you are ready.'] : ['wait', L.them ? 'Connected!' : 'Looking for the room…'];
    this.ui.guestLobby({ code: this.cfg.code, kind, text, len: T?.len, back: T?.back, me: on && { role: T.role, hero: T.role === 'golfer' ? L.hero : null, ready: L.ready }, them: on && { role: other(T.role), hero: T.role === 'course' ? T.hero : null } }, {
      hero: (v) => { this.tap(); L.hero = this.cfg.hero = v; this.room.send('pick', { hero: v }); this.showGuest(); }, ready: () => { this.tap(); L.ready = !L.ready; this.room.send('ready', { on: L.ready }); this.showGuest(); }, back: () => { this.tap(); this.hangUp(); this.cleanUrl(); this.menu('online'); } });
  }
  async copy() {
    const url = inviteUrl(location.href, this.lob.code); this.tap(); let ok = false;
    try { await navigator.clipboard.writeText(url); ok = true; } catch { const t = document.createElement('textarea'); t.value = url; t.style.cssText = 'position:fixed;opacity:0;user-select:text;-webkit-user-select:text'; document.body.append(t); t.select(); try { ok = document.execCommand('copy'); } catch { /* shown as text instead */ } t.remove(); }
    this.ui.copied(ok, url);
  }
  failed(why) {
    const host = this.room?.isHost, code = this.cfg.code; this.session = null; this.room = null; this.inbox.clear(); audio.play('deny'); const back = () => { this.tap(); this.cleanUrl(); this.menu('online'); };
    if (this.g.pvp) return this.over(TROUBLE[why]); this.ui.trouble(TROUBLE[why] || TROUBLE.broker, host ? null : code, { back, retry: () => this.host(), join: () => { this.cfg.code = cleanCode(this.g.ui.scr.querySelector('.pvp-code').value); this.join(); } });
  }
  cleanUrl() { if (roomFromUrl(location.search)) try { history.replaceState(null, '', pageUrl(location.href)); } catch { /* file:// */ } }

  // ---- starting and leaving ----
  launch() { const seed = newSeed(), { role, len, back, hero, diff } = this.terms; this.room.send('start', { seed, role, len, back, hero, diff }); this.begin(seed, this.sendHole(seed, 0)); }
  windOf(seed, i) { return windFor(makeRound(this.terms.len, this.terms.back).holes[i], seed, i); }
  sendHole(seed, i) { const h = { i, seed, ...this.windOf(seed, i) }; this.room.send('hole', h); return h; }
  begin(seed, h) {
    const g = this.g, T = this.terms; audio.wantVoices(T.hero, 'ren'); audio.unlock(); audio.loadVoices(T.hero, 'ren'); audio.play('power'); this.inbox.idle(); this.seed = seed; this.wind = h || { i: 0, ...this.windOf(seed, 0) }; this.cleanUrl();
    if (!g.pvp) { this.kept = { hero: g.hero, round: g.round, diff: g.diff, spirit: g.spirit }; for (const k in TAKEOVER) g[k] = TAKEOVER[k](this, g, g[k]); g.pvp = this; }
    g.hero = g.ui.hero = T.hero; g.round = makeRound(T.len, T.back); g.diff = T.diff; this.world = null; this.m = new Match({ local: !!T.local, role: T.role, pars: g.round.holes.map((x) => x.par) }); this.done = false; g.run('golfer', 0); this.hud();
  }
  release() { const g = this.g; if (!g.pvp) return; for (const k in TAKEOVER) delete g[k]; g.pvp = null; Object.assign(g, this.kept); g.ui.hero = g.hero; this.m = null; this.world = null; this.step = null; this.turnId = null; this.locked = false; this.ui.hud(); }
  leave() { this.tap(); this.hangUp(); this.release(); this.g.playing = false; this.cleanUrl(); this.g.toTitle(); }

  // ================= A STROKE =================
  get online() { return !this.terms?.local; }
  hud(o) { if (o) this.show = o; if (this.g.pvp) this.ui.hud({ ...this.show, live: this.online && this.room ? this.link : null }); }
  running() { return this.g.until(() => true); } // resolves on the next frame that is not paused
  side(mode, spirit = 'smug') {
    const g = this.g, U = g.ui; g.mode = mode; U.mode(mode); if (mode === 'golfer') { g.names(); g.moods('focus', spirit); return; }
    U.q('.foe .bar').classList.add('en'); U.who('foe', CAST[g.hero].short, 'Spirit'); U.who('me', 'Shibahime', 'Spirit'); U.face('foe', g.hero, 'focus', g.form); U.face('me', 'spirit', spirit, g.form);
  }
  handOver(role) { const g = this.g; return new Promise((ok) => { g.letGo(); g.paused = true; g.canResume = false; g.keys = {}; g.ui.fx.replaceChildren(); this.ui.pass(role, { hero: g.hero, form: g.form, hole: g.hi + 1, stroke: g.strokes + 1 }, () => { this.tap(); g.paused = false; g.ui.closeScreen(); this.m.do('ready'); ok(); }); }); }
  async turn() {
    const g = this.g, m = this.m, tk = g.token;
    if (this.world !== g.W) { this.world = g.W; this.clock = stageWorld(g.W); setWind(g.W, this.wind); g.sp = new Spirit({ start: ENERGY.start, regen: 0 }); g.sp.update = () => {}; m.do('tee'); }
    else { expire(g.W); g.sp.energy = Math.min(g.sp.max, g.sp.energy + ENERGY.turn); }
    for (const k in g.sp.cds) g.sp.cds[k] = 0; this.clock.still = false; g.ball.mode = 'rest'; g.trail.set([]); g.me.react(null); g.me.pose.swing = 0;
    if (m.phase === 'pass-course') await this.handOver('course');
    await (m.plays('course') ? this.courseTurn() : this.watchCourse()); if (tk !== g.token) return;
    settle(g.W); this.clock.still = true; m.do('lock');
    if (m.phase === 'pass-golfer') await this.handOver('golfer');
    if (m.plays('golfer')) { this.hud({}); this.side('golfer'); g.HS.noDecal(1); await Object.getPrototypeOf(g).golferTurn.call(g); } else await this.watchGolfer(); if (tk !== g.token) return;
    m.do(g.over == null ? 'rest' : 'holed', g.over === 4 ? g.W.hole.par + 4 : g.strokes);
  }
  // Stand at the ball, facing the flag.
  address() { const g = this.g, b = g.ball, p = g.W.T.pin; g.aim = Math.atan2(p.x - b.x, -(p.z - b.z)); g.view = 0; g.plan = g.path = g.landP = null; g.arc.set([]); g.flow.set([]); g.HS.noDecal(0); g.HS.noDecal(1); g.placeGolfer(g.me, g.aim); }

  // ---- the Course, on this device ----
  async courseTurn() {
    const g = this.g, id = (this.turnId = {}), p = g.W.T.pin; this.side('course'); this.address(); g.phase = 'read'; g.flowSet = g.retSet = false; g.flowDir = null; g.ret = { x: p.x, z: p.z }; g.comp = g.spirit; g.phT = 'Set your traps, then lock in'; g.phV = 1; g.arc.mat.uniforms.uA.value = 0.95; g.me.react('think'); g.rig = g.rigRen(true); this.locked = false; this.prep();
    // the golfer's likely line, the same one their caddie will suggest
    g.think(g.diff === 0 ? g.W : g.calmWorld()).then((q) => {
      if (this.turnId !== id || g.phase !== 'read') return; const putt = q.shot.club === 'putter'; g.plan = q; g.club = q.shot.club; g.aim = q.shot.aim; g.path = q.path; g.landP = putt ? q.end : q.land; g.setArc(q.path); if (!g.retSet) g.ret = putt ? { x: q.end.x, z: q.end.z } : { x: (q.land.x + q.end.x) / 2, z: (q.land.z + q.end.z) / 2 };
      g.me.setClub(g.club); g.placeGolfer(g.me, g.aim); g.me.react(null); g.view = putt ? 0 : 1; g.phase = 'ready'; g.phT = `Likely shot: ${CLUBS[g.club].name}`;
    });
    await g.until(() => this.locked); this.turnId = null; this.locked = false; this.address(); g.ret = null; g.me.react(null); if (this.online) this.room?.send('lock', { stroke: this.m.stroke, casts: this.m.casts });
  }
  prep() { this.hud({ lock: this.online ? 'golfer swings next' : 'pass to golfer', casts: this.m.casts }); }
  lock() { if (!this.turnId || this.locked || !this.g.playing || this.g.paused) return; audio.play('lock'); this.locked = true; }
  cast(id) {
    const g = this.g, W = g.W; if (!this.turnId || this.locked) return; const no = (t) => { audio.play('deny'); g.ui.toast(t); };
    if (g.sp.cds[id] > 0) return no('Once per shot'); if (!g.canCast(id)) return no(g.sp.energy < g.sp.cost(id) ? 'Not enough Spirit' : id === 'warp' && !g.warpOk() ? 'Green Warp needs the ball near the green' : g.blocked(id) || 'Not right now');
    const at = g.ret || g.ball, dir = g.flowDir || { x: 1, z: 0 }, r = castPower(W, id, { target: at, dir, avoid: g.ball }); if (!r.ok) return no(id === 'undertow' ? 'Undertow finds no room there' : 'Nothing can grow there');
    g.sp.spend(id, false); g.stat.casts++; this.m.do('cast'); this.prep(); this.castShow(id, r); const { x, z } = r.x == null ? at : r; if (this.online) this.room?.send('cast', { id, x, z, dx: dir.x, dz: dir.z, energy: g.sp.energy });
  }
  castShow(id, r) { const g = this.g, speak = g.retort(); g.castFx(id, r); if (speak) audio.say(g.hero, 'course'); const say = LINES.spirit[id]; if (say) g.ui.say(g.mode === 'course' ? 'me' : 'foe', pick(say), 1.8); if (g.mode === 'golfer') { g.moods('shock', 'power'); if (speak) g.talk(id); } g.me.react('shiver'); const id2 = (this.shiver = {}); g.wait(0.8).then(() => { if (this.shiver === id2 && g.me.pose.react === 'shiver') g.me.react(null); }); }

  // ---- the Course, on the other device ----
  async watchCourse() {
    const g = this.g; this.side('golfer', 'smug'); this.address(); g.phase = 'watch'; g.rig = g.rigAddress(true); this.hud({ note: 'The Course is setting traps…' });
    for (;;) { const m = await this.inbox.take('cast', 'lock'); await this.running(); if (m.t === 'lock') return; const r = applyCast(g.W, m, g.ball); g.sp.energy = m.energy; this.m.do('cast'); this.castShow(m.id, r); }
  }
  // ---- the Golfer, on the other device ----
  async watchGolfer() {
    const g = this.g, W = g.W, n = CAST[g.hero].short; this.side('golfer', 'calm'); this.address(); g.phase = 'watch'; g.rig = g.rigAddress(true); this.hud({ note: `${n} is lining up the shot…` });
    const s = await this.inbox.take('shot'); await this.running(); this.hud({}); W.mistT = 0; const { shot, grade, end } = s, putt = shot.club === 'putter'; g.ball = makeBall(s.x, W.T.height(s.x, s.z), s.z); g.strokes = s.stroke - 1; g.club = shot.club; g.aim = shot.aim; g.range = shot.range; g.spirit = s.power; g.me.setClub(shot.club); g.placeGolfer(g.me, shot.aim);
    if (grade.spirit) { g.moods('power', 'shock'); g.phase = 'swing'; g.fx.flare(g.t); g.ui.cut({ who: g.hero, mood: 'power', text: SIGNATURES[g.hero].name + '!', sub: pick(LINES[g.hero].spirit), bg: CAST[g.hero].col, d: 1.4 }); audio.play('spirit'); g.lineGoal = 0.8; await g.wait(1.15); g.lineGoal = 0; }
    g.phase = 'swing'; for (let t = 0, l = g.t; t < 0.6; ) { await g.frame(); t += g.t - l; l = g.t; g.me.pose.swing = -easeOut(clamp(t / 0.5)) * clamp(shot.power, 0.25, 1); }
    this.step = follow(W, g.ball, shot, end); await g.strike(shot, grade); g.gain(swingCharge({ ...grade, putt, signature: grade.spirit })); await g.fly(); this.step = null; g.ball.x = end.x; g.ball.z = end.z; crater(W, end); await g.after(null);
  }
  // Every shot passes here on its way out, whoever hits it. The golfer's own device works out the ending and tells the other.
  struck(shot, o) {
    this.m.do('shot'); if (!this.online || this.m.role !== 'golfer') return; const g = this.g, b = g.ball, { perfect, good, spirit, err } = o;
    this.room?.send('shot', { stroke: g.strokes + 1, x: b.x, z: b.z, power: g.spirit, shot, grade: { perfect: !!perfect, good: !!good, spirit: !!spirit, err }, end: outcome(g.W, b, shot) });
  }

  // ================= BETWEEN HOLES =================
  async holeResult(i) {
    const g = this.g, m = this.m, R = g.round, H = R.holes, par = H[i].par, last = i === R.len - 1, tk = g.token; this.hud({});
    if (this.online) { if (m.role === 'golfer') this.room?.send('score', { i, strokes: m.rec[i].strokes }); else { const s = await this.inbox.take('score'); if (tk !== g.token) return; m.rec[i] = scoreHole(s.strokes, par); } }
    g.rec[i] = m.rec[i]; const w = holeWords(m.rec[i], par, g.hero), t = tally(m.rec); g.paused = true; g.canResume = false;
    return new Promise((ok) => {
      const go = async () => {
        this.tap(); if (this.online && !last) { this.ui.busy('next', 'Waiting for opponent…'); this.room?.send('next', { i }); await this.inbox.take('next'); this.wind = this.room.isHost ? this.sendHole(this.seed, i + 1) : await this.inbox.take('hole'); if (tk !== g.token) return; }
        else if (!last) this.wind = this.windOf(this.seed, i + 1);
        m.do('next'); g.paused = false; g.ui.closeScreen(); ok('next');
      };
      this.ui.result({ ...w, form: g.form, stats: [`Golfer ${t.golfer} : ${t.course} Course`, `${m.rec[i].strokes} shots, ${fmt(m.rec[i].strokes - par)}`, last ? `Round par ${R.par}` : `Next: ${H[i + 1].name}, par ${H[i + 1].par}`], card: this.ui.card(R, m.rec, g.hero, i), btns: [['next', last ? 'Final results' : 'Next hole', 1]] }, { next: go });
    });
  }
  finalResult() {
    const g = this.g, w = finalWords(this.m.rec, g.round, g.hero); g.playing = false; g.state = 'final'; this.done = true; audio.play('win'); audio.play('cheer'); g.me.react(w.who === 'spirit' ? 'sad' : 'cheer'); g.rig = g.rigFace();
    const local = this.terms.local; this.ui.result({ ...w, form: g.form, card: this.ui.card(g.round, this.m.rec, g.hero, -1), btns: [['title', 'Title'], ['again', local ? 'Play Again' : 'Rematch', 1]] }, { title: () => this.leave(), again: () => { if (local) { this.m.do('rematch'); return this.begin(newSeed()); } this.tap(); this.ui.busy('again', 'Waiting for opponent…'); this.room?.send('rematch'); this.mine?.(); } });
    if (!local) this.rematch();
  }
  // Both have to want it. Then the host deals a new match.
  async rematch() {
    const id = this.session, me = new Promise((ok) => (this.mine = ok)), them = this.inbox.take('rematch').then(() => { if (id === this.session) this.ui.news(`${this.m?.role === 'golfer' ? 'The Course' : CAST[this.g.hero].short} wants a rematch!`); });
    await Promise.all([me, them]); if (id !== this.session || !this.done) return; this.mine = null; this.m.do('rematch'); if (this.room.isHost) return this.launch();
    const s = await this.inbox.take('start'), h = await this.inbox.take('hole'); if (id !== this.session) return; this.terms = { ...s, role: other(s.role) }; this.begin(s.seed, h);
  }

  // ================= INTERRUPTIONS =================
  scorecard() { const g = this.g; return this.ui.card(g.round, this.m.rec, g.hero, this.m.rec.length < g.round.len ? g.ri : -1); }
  pause() {
    const g = this.g; if (this.online && document.hidden) return; g.letGo(); g.paused = true; g.canResume = true; g.keys = {}; g.nud = 0;
    const show = () => this.ui.pause(this.scorecard(), audio.music, this.online, { resume: () => g.resume(), music: () => { audio.setMusic(!audio.music); show(); }, title: () => this.leave() }); show();
  }
  lost(why) {
    const g = this.g, L = this.lob, host = this.room?.isHost, gone = why === 'left' ? 'Your opponent left' : 'The connection to your opponent dropped';
    if (!g.pvp) { audio.play('deny'); if (!host) { this.hangUp(); return this.ui.trouble('The host closed the room.', this.cfg.code, { back: () => { this.tap(); this.cleanUrl(); this.menu('online'); }, join: () => { this.cfg.code = cleanCode(g.ui.scr.querySelector('.pvp-code').value); this.join(); } }); } Object.assign(L, { them: false, ready: false, left: true, hero: this.terms.role === 'golfer' ? this.terms.hero : null }); this.inbox.clear(); return this.room.reopen(); }
    if (this.done) { this.hangUp(); this.ui.busy('again', 'Rematch'); return this.ui.news(`${gone}.`); } this.over(`${gone}.`);
  }
  over(text) { const g = this.g; if (!g.pvp) return; const card = this.scorecard(); this.hangUp(); g.letGo(); g.cancel(); g.playing = false; g.paused = true; g.canResume = false; this.turnId = null; this.hud({}); g.ui.show(false); audio.play('lose'); this.ui.gone(text, card, { title: () => this.leave() }); }
}
export const installPvp = (g, o) => (g.duel = new Duel(g, o));
