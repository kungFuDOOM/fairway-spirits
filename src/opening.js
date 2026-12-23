// The anime opening: 25 bars of in-engine shots cut to the beat of song.js.
// A shot is [bar, beat, set, enter]. enter() dresses the set and returns a camera move, called every frame with (u 0..1, t seconds, dt).
import * as THREE from 'three';
import { HOLES } from './holes.js';
import { World } from './world.js';
import { HoleScene } from './scene.js';
import { applyTheme, canvasTex, col, Ribbon, U } from './gfx.js';
import { portrait } from './portraits.js';
import { audio } from './audio.js';
import { BAR, BEAT } from './song.js';
import { clamp, lerp, smooth, easeIn, easeInOut, easeOut } from './util.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), at = (bar, beat = 0) => bar * BAR + beat * BEAT;
const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const INK = '#1d1233', FACE = '"OpKanji","Hiragino Sans","Noto Sans CJK JP",sans-serif';
const MOVES = { 'Gale Shift': '突風', 'Bunker Bloom': '砂漠', 'Tempest': '暴風雨', 'Green Warp': '大傾斜', 'Overgrowth': '樹海' };
export const WHO = {
  hana: { first: 'Hana', last: 'Kazemori', tag: 'Light feet, loud heart', kanji: '風', jp: '風森', mode: 0, bg: ['#ff4f8b', '#ff7fb2', '#ffe14f'], pose: 'shoulder', mood: 'calm' },
  daichi: { first: 'Daichi', last: 'Homura', tag: 'Big swing, good manners', kanji: '焔', jp: '焔大地', mode: 1, bg: ['#ff8a1e', '#ffc83d', '#e23b35'], pose: 'fist', mood: 'focus' },
  spirit: { first: 'Shibahime', last: 'The Course itself', tag: 'You are standing on her', kanji: '魂', jp: '芝姫', mode: 3, bg: ['#12331f', '#1f7a4a', '#7be08a'] },
};

// Full-screen graphic backdrop for the character cards and impact frames. Flat colour, hard edges, halftone.
function backdrop() {
  const m = new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false, uniforms: { uT: { value: 0 }, uAsp: { value: 1 }, uMode: { value: 0 }, uA: { value: col('#fff') }, uB: { value: col('#fff') }, uC: { value: col('#fff') }, uI: { value: col(INK) }, uTex: { value: null }, uTp: { value: new THREE.Vector4(0, 0, 1, 0) } },
    vertexShader: 'varying vec2 q; void main(){ q=position.xy; gl_Position=vec4(position.xy,1.,1.); }',
    fragmentShader: /* glsl */ `uniform float uT,uAsp,uMode;uniform vec3 uA,uB,uC,uI;uniform sampler2D uTex;uniform vec4 uTp;varying vec2 q;
      float h(float n){return fract(sin(n*127.1)*43758.5);}
      float st(float e,float x){float f=fwidth(x)*.75+1e-5;return smoothstep(e-f,e+f,x);}
      void main(){ vec2 p=q*vec2(uAsp,1.); vec3 c; float a,r;
      if(uMode<.5){ float v=(p.y+.3*sin(p.x*1.4-uT*3.)+.1*sin(p.x*3.7+uT*4.)-p.x*.3)*2.6-uT*.8,f=fract(v); c=mix(uA,uB,step(.5,fract(v*.5))); c=mix(c,vec3(1.),st(.1,f)*(1.-st(.16,f))); c=mix(uI,c,st(.03,f)); }
      else if(uMode<1.5){ vec2 o=p-vec2(0.,-1.25); a=atan(o.x,o.y); r=length(o); c=mix(uA,uB,st(.25,abs(fract(a*3.2+uT*.1)-.5))); for(int i=0;i<2;i++){ float R=fract(uT*.9+float(i)*.5)*3.6,z=(abs(fract(a*5.+float(i)*.5)-.5)-.25)*.45,w=.1*(1.3-R*.25); c=mix(c,uI,1.-st(w+.035,abs(r-R-z))); c=mix(c,uC,1.-st(w,abs(r-R-z))); } }
      else if(uMode<2.5){ float d=(p.y+p.x*.42)*5.5,w=floor(d),f=fract(p.x*.16+uT*(.8+1.7*h(w))+h(w+9.)); c=mix(uA,uB,step(.5,h(w*3.1))); c=mix(c,uC,step(f,.34*h(w+4.))*step(.35,h(w+2.))); c=mix(uI,c,st(.05,fract(d))); }
      else if(uMode<3.5){ p.y+=.1; a=atan(p.y,p.x); r=length(p); float k=fract((r+.07*sin(a*9.+uT*5.)+.05*sin(a*16.-uT*7.))*1.5-uT*1.3); c=mix(uA,uB,step(.52,k)); c=mix(c,uC,step(.9,k)); p.y-=.1; }
      else { a=atan(p.y,p.x)*14.; r=length(p*vec2(.72,1.)); float i=floor(a),n=h(i+floor(uT*8.)*31.); c=mix(uA,uI,step((.42+.75*n)+abs(fract(a)-.5)*1.9,r)); }
      if(uMode<3.5){ vec2 g=mat2(.88,-.47,.47,.88)*p*17.; c=mix(c,c*vec3(.72,.62,.82),step(length(fract(g)-.5),.52*smoothstep(.35,-1.1,p.y))); }
      vec2 t=(p-uTp.xy)/uTp.z+.5; if(uTp.w>0.&&min(t.x,t.y)>0.&&max(t.x,t.y)<1.){ vec4 k=texture2D(uTex,t); c=mix(c,mix(uI,vec3(1.),k.r),k.a*uTp.w); }
      gl_FragColor=vec4(c,1.); }`,
  });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); o.frustumCulled = false; o.renderOrder = -20; o.visible = false; return o;
}
// A flame of fighting spirit, drawn in three flat tones like a cel.
function auraMesh() {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 }, uP: { value: 0 }, uA: { value: col('#fff') }, uB: { value: col('#fff') } },
    vertexShader: 'varying vec2 q; void main(){ q=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform float uT,uP;uniform vec3 uA,uB;varying vec2 q;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
      void main(){ float t=floor(uT*12.)/12.; vec2 p=vec2((q.x-.5)*2.,q.y); float x=p.x+(n(vec2(p.x*2.,p.y*3.-t*6.))-.5)*.3*p.y;
      float s=abs(fract(x*3.1+floor(t*4.)*.37)-.5)*2., s2=abs(fract(x*5.3-t*.9)-.5)*2., top=(.98-x*x*1.15)*(.52+.3*s*s+.18*s2)*uP, d=min(top-p.y,(.74*uP-abs(x)+.18*p.y)*.8)/.34; d*=smoothstep(0.,.04,p.y);
      if(d<.02)discard; vec3 c=d<.2?uB:d<.6?uA:mix(uA,vec3(1.),.75); gl_FragColor=vec4(c,d<.2?.95:d<.6?.85:.55); }` });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), m); o.visible = false; o.renderOrder = -5; return o;
}
const glyph = (k) => canvasTex(512, 512, (g) => { g.font = `900 400px ${FACE}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 46; g.strokeStyle = '#000'; g.strokeText(k, 256, 270); g.fillStyle = '#fff'; g.fillText(k, 256, 270); });
const picture = (svg) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(canvasTex(1024, 1075, (g, w, h) => g.drawImage(i, 0, 0, w, h))); i.onerror = no; i.src = 'data:image/svg+xml,' + encodeURIComponent(svg.replace('<svg ', '<svg width="1024" height="1075" ')); });
export const logo = (cls = '') => { let i = 0; const row = (w) => `<span>${[...w].map((c) => `<i style="--i:${i++}">${c}</i>`).join('')}</span>`; return `<div class="op-logo ${cls}" role="img" aria-label="Fairway Spirits"><div class="bang">${row('FAIRWAY')}${row('SPIRITS')}</div>${cls ? '<p class="bang"><em>Play as the golfer</em> <em>or play as the course</em></p>' : ''}</div>`; };
const face = (who, mood, form, cls = '') => `<div class="op-face ${cls} pt ${who} ${who === 'spirit' ? form : ''}">${portrait(who, mood, form)}</div>`;

// The stage. It plays any show: { shots, beat, bars, score }. The game's own is OPENING, at the end of this file; trailers/ has more.
export class Opening {
  constructor(game, done, show = OPENING) {
    this.show = show; this.end_ = show.bars * 4 * show.beat;
    this.G = game; this.done = done; this.t = 0; this.on = false; this.sets = {}; this.live = []; this.cues = []; this.c = { p: V(), l: V(0, 0, -1), f: 45, r: 0 }; this.punch = 0; this.calm = game.soft();
    this.root = el('<div id="op"><i class="op-light"></i><div class="op-stage"></div><i class="op-bar"></i><i class="op-bar b"></i><button class="btn op-skip" data-op="skip">Skip</button></div>'); this.stage = this.root.querySelector('.op-stage'); this.root.style.setProperty('--bt', show.beat + 's'); this.root.querySelector('[data-op=skip]').addEventListener('click', () => this.end());
    this.key = (e) => { if (['Escape', 'Enter', ' '].includes(e.key) && !e.repeat && this.on && this.t > 0.4) { e.preventDefault(); this.end(); } }; addEventListener('keydown', this.key);
  }

  // ---- before the curtain ----
  // The gate gives the browser the tap it wants before it allows sound, and hides the time it takes to build three holes.
  gate() {
    const n = (this.g = el(`<div class="op-gate"><b class="k" aria-hidden="true">開幕</b><div class="sun" aria-hidden="true"></div><div class="bang ti">Fairway <span>Spirits</span></div><button class="btn pri bang" data-op="play">Tap to start</button><button class="lk" data-op="menu">Skip the opening</button></div>`)); this.G.ui.root.append(n);
    n.querySelector('[data-op=play]').addEventListener('click', () => { audio.unlock(); audio.play('power'); n.classList.add('go'); this.play(); }); n.querySelector('[data-op=menu]').addEventListener('click', () => { audio.unlock(); this.end(); }); n.querySelector('[data-op=play]').focus({ preventScroll: true }); this.load();
  }
  load() { return (this.loading ||= this.build().catch((e) => { console.error(e); this.broken = true; })); }
  async build() {
    const G = this.G, S = G.scene, breathe = () => new Promise((r) => setTimeout(r, 40)); if (G.hi !== 0 || !G.HS) G.loadHole(0); this.sets.sakura = { W: G.W, HS: G.HS };
    try { await document.fonts.load(`900 40px OpKanji`, '風焔嵐魂突ゴ'); } catch { /* falls back to a system face */ }
    for (const i of [1, 2]) { await breathe(); if (this.dead) return; const W = new World(HOLES[i]), HS = new HoleScene(W); HS.group.visible = false; S.add(HS.group); this.sets[HOLES[i].id] = { W, HS }; }
    await breathe(); if (this.dead) return; this.bd = backdrop(); S.add(this.bd); this.glyphs = {}; for (const k in WHO) this.glyphs[k] = glyph(WHO[k].kanji);
    this.fire = auraMesh(); S.add(this.fire); this.bolt = new Ribbon(40, { color: '#ffffff', color2: '#8fd0ff', w: 9, order: 6 }); S.add(this.bolt.mesh);
    // Shibahime, mountain-sized, looming out of the sky
    const pics = {}; for (const f of ['sakura', 'storm', 'neon']) pics[f] = await picture(portrait('spirit', 'power', f)); this.pics = pics; if (this.dead) return this.scrap();
    this.giant = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.05).translate(0, 0.525, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTex: { value: pics.sakura }, uTint: { value: col('#fff') }, uMix: { value: 0.3 }, uA: { value: 0 }, uTime: U.uTime }, vertexShader: 'varying vec2 q; void main(){ q=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform sampler2D uTex;uniform vec3 uTint;uniform float uMix,uA,uTime;varying vec2 q; void main(){ vec2 p=q+vec2(sin(q.y*22.+uTime*3.)*.004*(1.2-q.y),0.); vec4 t=texture2D(uTex,p); float a=t.a*uA*smoothstep(.0,.3,q.y); if(a<.01)discard; gl_FragColor=vec4(mix(t.rgb,uTint,uMix*(1.15-q.y*.6)),a); }' })); this.giant.visible = false; this.giant.renderOrder = -5; S.add(this.giant);
    this.shades = []; this.skins = []; for (const k in G.golfers) G.golfers[k].root.traverse((o) => { const u = o.material && o.material.uniforms; if (u && u.uG) this.shades.push(o); if (u && u.uHit) this.skins.push(u.uHit); });
    // compile and upload everything now, so no shot hitches later
    for (const id of ['neon', 'cliff', 'sakura']) { await breathe(); if (this.dead) return this.scrap(); this.use(id); const h = this.H(0, 0); for (const k in G.golfers) this.stand(k, 0, 0, 0); this.giant.visible = this.bolt.mesh.visible = this.fire.visible = true; this.look([0, h + 2, 9], [0, h + 1, -40], 60); G.P.impact(0, h, 0); this.draw(); this.card('hana'); this.draw(); } this.strikeSet();
  }

  async play() {
    this.G.ui.root.append(this.root); await this.load(); if (this.dead) return; if (this.broken) return this.end();
    if (this.g) { const g = this.g; this.g = null; g.classList.add('off'); setTimeout(() => g.remove(), 500); } audio.weather(0, 0); this.song = audio.opening(this.show.score); this.on = true; this.t = 0; this.n = 0; this.shots = this.show.shots.map(([bar, beat, set, f]) => ({ t: (bar * 4 + beat) * this.show.beat, set, f })); this.root.classList.add('on'); this.advance(0);
  }
  end() {
    if (this.dead) return; this.dead = true; this.on = false; removeEventListener('keydown', this.key); audio.endOpening(0.4); this.root.remove(); if (this.g) this.g.remove(); if (this.sets.sakura && this.bd) this.scrap(); this.done();
  }
  // Give back everything the opening built, and leave the first hole exactly as it was found.
  scrap() {
    const G = this.G; if (this.giant) { this.strikeSet(); this.use('sakura'); } G.scene.remove(this.bd, this.fire, this.bolt.mesh, ...(this.giant ? [this.giant] : [])); for (const o of [this.bd, this.fire, this.bolt.mesh, this.giant]) if (o) { o.geometry.dispose(); o.material.dispose(); } for (const k of [this.glyphs, this.pics]) for (const n in k) k[n].dispose();
    for (const id of ['cliff', 'neon']) if (this.sets[id]) this.sets[id].HS.dispose(); const { W, HS } = this.sets.sakura; for (const b of W.bunkers) { b.target = 0; b.grow = 0.001; } W.update(0.05); W.wind = { ...W.baseWind }; W.rain = 0; HS.syncTerrain(); HS.tu.uBurst.value.w = 0; HS.glow.visible = false; HS.glowT = null; applyTheme(HS.th); G.P.theme('sakura'); G.P.p = []; G.trail.set([]); G.lineGoal = G.lineK = 0; G.trauma = 0; G.r.domElement.className = '';
  }

  // ---- stagecraft ----
  use(id) { for (const k in this.sets) this.sets[k].HS.group.visible = k === id; const { W, HS } = this.sets[id], G = this.G; if (G.W !== W || U.uFogN.value !== HS.th.fogNear) { G.W = W; G.HS = HS; applyTheme(HS.th); G.P.theme(id); G.P.p = []; } this.id = id; W.wind = { ...W.baseWind }; W.gust = null; W.rain = W.hole.rainy || 0; }
  strikeSet() { const G = this.G; for (const k in G.golfers) { const g = G.golfers[k]; g.root.visible = false; g.pose.swing = 0; g.react(null); g.reactW = 0; } for (const u of this.skins) u.value = 0; for (const s of this.shades) s.visible = true; this.bd.visible = this.giant.visible = this.bolt.mesh.visible = this.fire.visible = false; this.power = null; this.held = 0; G.trail.set([]); this.tr = []; G.ballMesh.visible = G.ballSh.visible = false; this.ball = null; G.lineGoal = 0; G.lineInk = 0; this.tint(''); this.wind = null; this.rain = null; this.dry = this.nopole = false; this.beat = 1; U.uFlash.value = 0; this.flashT = 0; }
  H(x, z) { const T = this.G.W.T; return Math.max(T.height(x, z), T.level); }
  look(p, l, f = 45, r = 0) { const c = this.c; c.p.set(...p); c.l.set(...l); c.f = f; c.r = r; }
  get tall() { return this.G.tall; }
  cue(t, f) { this.cues.push([this.T0 + t, f]); }
  // Overlay that lives for d seconds of song time, or until the next cut.
  put(h, d) { const n = el(h); this.stage.append(n); this.live.push([Math.min(this.t + d, this.T1) - 0.001, n]); return n; }
  flash(c = '#fff', soft) { if (!this.calm) this.put(`<i class="op-flash" style="background:${c};--o:${soft ? 0.45 : 0.9}"></i>`, 0.4); }
  cap(t, d) { this.put(`<p class="op-cap" style="--d:${d}s">${t}</p>`, d); }
  kana(t, x, y, c) { this.put(`<b class="op-kana" style="left:${x}%;top:${y}%;--c:${c}">${t}</b>`, 0.9); }
  tint(c) { this.G.r.domElement.className = c; }
  shake(k) { if (!this.calm) this.G.trauma = Math.max(this.G.trauma, k); }
  // Golfer anywhere, facing yaw (0 looks down +z).
  stand(n, x, z, yaw, o = {}) { const g = this.G.golfers[n], q = { x: 0, z: 0 }; this.G.W.T.grad(x, z, q); g.setClub(o.club || 'driver'); g.setMood(o.mood || 'calm'); g.react(o.react || null); g.reactW = o.react ? 1 : 0; g.pose.swing = o.swing || 0; g.place(x, this.H(x, z), z, Math.PI / 2 - yaw, V(-q.x, 1, -q.z).normalize()); g.blinkT = 1.6; g.root.visible = true; return g; }
  // Golfer over a ball at (x,z), aiming down -z.
  address(n, x, z, o = {}) { const g = this.stand(n, x, z, 0, o), k = g.ballZ(); g.place(x - k, this.H(x - k, z), z, 0, V(0, 1, 0)); this.spot(x, this.H(x, z), z); return g; }
  spot(x, y, z) { this.ball = { x, y, z }; }
  // Swing timed so that impact falls at t = hit.
  swing(g, t, hit, back = 0.7) { const k = t - hit; g.pose.swing = k < -0.15 ? -easeInOut(clamp((k + 0.15 + back) / (back * 0.75))) : k < 0 ? -(1 - ((k + 0.15) / 0.15) ** 2) : easeOut(clamp(k / 0.45)); }
  strike(x, z, c, k = 1) { const G = this.G, y = this.H(x, z) + 0.06; G.P.impact(x, y, z, c, k); G.P.dust(x, y, z, 1.4); audio.play('hit', 0.8); this.shake(0.55); G.lineK = 1; }
  shockwave(x, z, R, c) { const u = this.G.HS.tu; u.uBurst.value.set(x, z, U.uTime.value, R); u.uBurstC.value.set(c); }
  bloom(x, z) { const y = this.H(x, z); this.G.W.bloom(x, z, 7); this.G.P.sand(x, y, z, 3); this.G.P.sand(x + 2, y, z + 1, 2.2); audio.play('bloom'); }
  lightning(x, z, top = 130) { const p = [], y = this.H(x, z); let a = 0, b = 0; for (let i = 0; i <= 18; i++) { const k = i / 18; p.push(x + a, lerp(top, y, k), z + b); a = (a + (Math.random() - 0.5) * 16) * (1 - k * 0.4); b = (b + (Math.random() - 0.5) * 6) * (1 - k * 0.4); } this.bolt.set(p); this.flashT = this.calm ? 0.1 : 0.34; audio.play('thunder'); }
  // Graphic card: hide the world, keep the golfer, fill the frame with moving colour.
  card(who, o = {}) {
    const w = WHO[who], u = this.bd.material.uniforms, T = this.tall; this.G.HS.group.visible = false; this.bd.visible = true; for (const s of this.shades) s.visible = false; const [a, b, c] = o.bg || w.bg; u.uMode.value = o.mode ?? w.mode; u.uA.value.set(a); u.uB.value.set(b); u.uC.value.set(c); u.uTex.value = this.glyphs[who]; u.uTp.value.set(...(o.kanji === false ? [0, 0, 1, 0] : T ? [0.02, 0.42, 1.1, 0.95] : [(o.right ? 1 : -1) * -(o.kx ?? 0.62), 0.14, 1.75, 0.95]));
  }
  uncard() { this.G.HS.group.visible = true; this.bd.visible = false; for (const s of this.shades) s.visible = true; for (const u of this.skins) u.value = 0; }
  // One or two drawings of pure ink and colour on the moment of contact.
  impact(c, d = 0.11) { // three drawings at most: white with ink, then the golfer cut out of pure colour
    if (this.calm) return; const k = this.t - this.T0; this.card('hana', { mode: 4, bg: ['#fff', '#fff', '#fff'], kanji: false }); this.cue(k + 0.06, () => { this.card('hana', { mode: 4, bg: [c, c, c], kanji: false }); for (const u of this.skins) u.value = 1; }); this.cue(k + d + 0.06, () => this.uncard());
  }
  name(who, right, d) { const w = WHO[who]; this.put(`<div class="op-name ${right ? 'r' : ''} ${who}" style="--c:${w.bg[0]};--d:${d}s"><small>${w.tag}</small><b class="bang">${w.first}</b><b class="bang s">${w.last}</b><i>${w.jp}</i></div>`, d); }
  // One of the Course's powers, called out like a special move.
  callMove(t, right, d = BEAT * 2, k = MOVES[t]) { this.brush(k, right, '#a6f57c', d); this.put(`<div class="op-name mv ${right ? 'r' : ''}" style="--d:${d}s"><small>The Course plays</small><b class="bang">${t}!</b></div>`, d); }
  // Fighting spirit round a golfer: it builds from t0 and bursts at t1.
  aura(g, a, b, t0, t1) { const u = this.fire.material.uniforms; u.uA.value.set(a); u.uB.value.set(b); this.power = { g, t0, t1 }; this.fire.visible = true; }
  // A slash across the screen with somebody's eyes in it.
  eyes(who, d, line, low) { const w = WHO[who]; audio.play('lock'); this.put(`<div class="op-cut ${low ? 'low' : ''}" style="--c:${w.bg[0]};--e:${w.bg[1]};--d:${d}s"><i></i>${portrait(who, 'angry')}</div>`, d); if (line) this.cap(line, d); }
  // Attack name, brushed down the side of the frame.
  brush(k, left, c, d = BEAT * 2) { this.put(`<b class="op-brush ${left ? 'l' : ''}" style="--c:${c};--d:${d}s" aria-hidden="true">${[...k].map((x, i) => `<i style="--i:${i}">${x}</i>`).join('')}</b>`, d); }
  shout(t, k, c, right) { this.put(`<div class="op-name mv ${right ? 'r' : ''}" style="--d:${BEAT * 2}s;color:${c}"><b class="bang">${t}!!</b></div>`, BEAT * 2); this.brush(k, right, c); }
  // Menacing sound effects that hang in the air and shake.
  sfx(k, c, d, spots) { spots.forEach(([x, y, z = 1], i) => this.cue(i * 0.09, () => this.put(`<b class="op-sfx" style="left:${x}%;top:${y}%;--z:${z};--c:${c}" aria-hidden="true">${k}</b>`, d - i * 0.09))); }
  // The old drawing is slashed away to show the new one.
  wipe(c) { if (!this.calm) this.put(`<div class="op-wipe" style="--c:${c}"><i></i><i></i><i></i></div>`, 0.34); }
  // Low-angle hero framing on the tee, golfer to one side and the name on the other.
  portrait3d(who, right, o = {}) {
    const w = WHO[who], y = this.H(0, 0), s = right ? 1 : -1, T = this.tall; this.card(who, { right: !right, kx: 0.16 }); const g = this.stand(who, 0, 0, o.yaw ?? -s * 0.3, { react: w.pose, mood: w.mood }); this.name(who, !right, o.d || BAR); this.beat = 1.6; const k = g.size;
    return (u, t) => { const z = easeOut(clamp(t / 0.28)), d = lerp(9, 3.7, z) - t * 0.28, side = T ? 0 : -s * d * 0.27; this.look([side * 0.55 + s * 0.5 * (1 - z), y + lerp(0.2, 0.62, z), d * (T ? 1.15 : 1)], [side, y + (T ? 0.72 : 1.03) * k, 0], 40, s * (0.07 - t * 0.03)); };
  }

  // ---- clock ----
  // The song leads. Without sound (blocked, or a test stepping frames) the picture keeps its own time.
  update(raw) {
    if (!this.on) return; const was = this.t, s = this.song; let t = was + raw; if (s && audio.ctx.state === 'running' && !this.G.manual) { const a = s.time; t = Math.abs(a - was) > 0.12 ? a : t + (a - t) * 0.12; } this.t = Math.max(was, t); const dt = this.t - was; if (this.t >= this.end_) return this.end(); this.advance(dt);
  }
  advance(dt) {
    const S = this.shots, t = this.t; let hit = null; while (this.n < S.length && S[this.n].t <= t + 1e-6) hit = S[this.n++];
    this.live = this.live.filter(([e, n]) => { if (e > t) return true; n.remove(); return false; });
    if (hit) { this.cues = []; this.strikeSet(); this.use(hit.set || this.id); this.T0 = hit.t; this.T1 = this.n < S.length ? S[this.n].t : this.end_; this.move = hit.f.call(this, this.G) || (() => {}); }
    const due = this.cues.filter((c) => c[0] <= t); this.cues = this.cues.filter((c) => c[0] > t); for (const c of due) c[1](); this.shoot(t - this.T0, dt);
  }
  shoot(k, dt) {
    const G = this.G, W = G.W; G.trauma = Math.max(0, G.trauma - dt * 1.5); W.update(dt); if (this.wind) W.wind = { ...this.wind }; if (this.rain != null) W.rain = this.rain; this.move(clamp(k / (this.T1 - this.T0)), k, dt);
    this.held += dt; if (this.held >= 1 / 12 || k <= dt) { for (const n in G.golfers) if (G.golfers[n].root.visible) G.golfers[n].update(k <= dt ? dt : this.held); this.held = 0; } // characters are drawn on twos, 12 a second; the camera is not
    this.burn(k); if (this.flashT > 0) { this.flashT -= dt; this.bolt.mesh.visible = this.flashT > 0; U.uFlash.value = this.calm ? 0 : Math.max(0, this.flashT) * 0.9; } else { this.bolt.mesh.visible = false; U.uFlash.value = 0; }
    const b = this.ball; G.ballMesh.visible = !!b; if (b && b.fly) { this.tr.push(b.x, b.y, b.z); if (this.tr.length > 270) this.tr.splice(0, 3); G.trail.set(this.tr); } G.P.update(dt, G.cam, W.wind); if (this.dry) G.P.amb.rain.m.visible = false;
  }
  burn(k) {
    const w = this.power, f = this.fire; if (!w) return; const p = w.g.root.position, c = this.c.p, z = w.g.size || 1, on = k < w.t1 ? 0.35 + 0.75 * smooth(w.t0, w.t1, k) : 1.25 * Math.exp(-(k - w.t1) * 2.2), dx = p.x - c.x, dz = p.z - c.z, L = Math.hypot(dx, dz) || 1;
    f.visible = on > 0.12 && !this.bd.visible; f.material.uniforms.uP.value = on; f.material.uniforms.uT.value = this.t; f.position.set(p.x + (dx / L) * 0.7, p.y - 0.15, p.z + (dz / L) * 0.7); f.scale.set(3.3 * z, 3.1 * z, 1); f.rotation.set(0, Math.atan2(-dx, -dz), 0);
  }
  draw() {
    const G = this.G, cam = G.cam, c = this.c, s = G.trauma ** 2, w = this.t * 30, pulse = this.on && !this.calm ? 0.035 * this.beat * Math.exp(-((this.t / this.show.beat) % 1) * 5) * (this.t > this.show.beat * 16 ? 1 : 0) : 0; 
    cam.position.copy(c.p); if (!this.bd.visible) cam.position.y = Math.max(cam.position.y, this.H(c.p.x, c.p.z) + 0.12); const f = Math.tan((c.f * Math.PI) / 360) * (1 - pulse) * (this.tall ? 1.42 : 1); cam.fov = (Math.atan(f) * 360) / Math.PI; cam.up.set(0, 1, 0); cam.lookAt(c.l); cam.rotateZ(c.r + 0.06 * s * Math.sin(w * 1.1)); cam.rotateX(0.02 * s * Math.sin(w * 2.3)); cam.rotateY(0.02 * s * Math.sin(w * 1.7)); cam.clearViewOffset(); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); U.uPx.value = (2 * f) / G.H2;
    const b = this.ball; if (b) { const d = cam.position.distanceTo(b), r = b.r || Math.max(0.06, d * U.uPx.value * 6); G.ballMesh.scale.setScalar(r); G.ballMesh.position.set(b.x, b.y + r * 0.95, b.z); } this.bd.material.uniforms.uT.value = this.t; this.bd.material.uniforms.uAsp.value = G.W2 / G.H2; G.HS.beacon.material.uniforms.uA.value = 0; G.HS.pole.scale.setScalar(1); G.HS.pole.visible = !this.nopole;
    G.HS.update(this.t + 100, cam); G.r.render(G.scene, cam); G.speedLines();
  }
  render() { if (this.on) this.draw(); }
}

export const giant = (o, x, z, size, form, tint, mix) => { const g = o.giant, u = g.material.uniforms; g.visible = true; g.position.set(x, o.H(x, z) - size * 0.2, z); g.scale.setScalar(size); g.rotation.set(0, 0, 0); u.uTex.value = o.pics[form]; u.uTint.value.set(tint); u.uMix.value = mix; u.uA.value = 0; return (a, dy = 0) => { u.uA.value = a; g.position.y = o.H(x, z) - size * 0.2 + dy; g.lookAt(o.c.p.x, g.position.y, o.c.p.z); }; };

const SHOTS = [
  // ---- 0-3: dawn ----
  [0, 0, 'sakura', function () { // through the gate, into her world
    this.root.classList.add('wide'); this.cue(0.35, () => this.cap('They say you never play the other golfer.', 2.6)); this.beat = 0;
    return (u) => { const z = lerp(-44, -84, easeInOut(u * 0.94 + 0.03)); this.look([Math.sin(u * 2.4) * 1.1, this.H(0, z) + lerp(1.1, 2.6, u), z], [0, this.H(0, -120) + lerp(4.5, 9, u), -190], lerp(44, 56, u), 0.02 * Math.sin(u * 5)); };
  }],
  [2, 0, 'sakura', function () { // one ball
    this.address('hana', 0, 0, { mood: 'focus' }); this.ball.r = 0.055; this.ball.z = -0.1; const y = this.H(0, 0); this.cue(0.1, () => this.cap('You play the course.', 1.35));
    return (u) => this.look([lerp(0.95, 0.72, u), y + 0.2, lerp(0.95, 0.62, u)], [-0.12, y + 0.17, -0.05], 34, 0.05);
  }],
  [3, 0, 'sakura', function (G) { // two eyes
    this.card('spirit', { kanji: false }); this.put(`<div class="op-eyes">${portrait('spirit', 'power', 'sakura')}</div>`, BEAT * 2); this.cue(0.18, () => this.cap('And the course is awake.', 0.62)); audio.play('thunder'); this.shake(0.5); G.lineGoal = 0;
  }],
  [3, 2, 'sakura', function (G) { // wind-up
    const g = this.address('hana', 0, 0, { mood: 'angry' }), y = this.H(0, 0); this.wind = { x: 9, z: -4 }; this.aura(g, '#ff7fb2', '#ff2f78', 0, BEAT * 2); G.lineGoal = 0.7; this.cue(BEAT * 1.3, () => audio.play('whoosh'));
    return (u, t) => { this.swing(g, t, BEAT * 2, 0.62); this.look([lerp(1.9, 1.35, u), y + lerp(0.5, 0.3, u), lerp(-1.7, -1.2, u)], [-0.72, y + 1.12, 0], 44, lerp(0.04, 0.16, u)); };
  }],
  // ---- 4-5: impact, title ----
  [4, 0, 'sakura', function (G) {
    const g = this.address('hana', 0, 0, { mood: 'angry' }), y = this.H(0, 0); this.root.classList.remove('wide'); this.impact('#ff4f8b', 0.13); this.strike(0, 0, '#ff4f8b', 1.8); audio.play('spirit'); this.cue(0.2, () => { this.flash(); this.kana('カキーン', 62, 14, '#ffd83d'); }); G.trail.mat.uniforms.uCol2.value.set('#ff4f8b'); G.trail.mat.uniforms.uW.value = 14; G.lineGoal = 0.75; this.ball.fly = 1;
    return (u, t) => { // slow, then gone
      this.swing(g, t * 0.75, 0); const s = Math.max(0, t - 0.13), d = s * 5.5 + easeIn(clamp((s - 0.35) / 1)) * 70; Object.assign(this.ball, { x: -d * 0.02, y: y + 0.05 + d * 0.16, z: -d }); this.look([0.95, y + 0.32, -2.9 - s * 0.35], [lerp(-0.5, -0.25, u), y + 1.05 + smooth(0.4, 1.1, s) * 0.5, 0], 52, -0.1 + u * 0.06); };
  }],
  [5, 0, 'sakura', function (G) {
    this.put(logo(), BAR); this.flash('#fff', 1); this.shake(0.8); audio.play('hit'); G.trail.mat.uniforms.uW.value = 12; G.lineGoal = 0.45; const P = (s) => V(lerp(0, 9, s), this.H(0, -100) + 9 + 70 * s * (1.35 - s), -70 - 170 * s), q = (this.ball = { fly: 1 });
    return (u) => { const s = u * 0.9, a = P(s), k = P(s + 0.12); Object.assign(q, { x: a.x, y: a.y, z: a.z }); this.look([a.x - 1.5, a.y - 1.6, a.z + 11], [k.x, k.y + 3, k.z - 6], 60, lerp(-0.22, 0.12, u)); };
  }],
  // ---- 6-7: the players, and the one they play against ----
  [6, 0, 'sakura', function () { this.flash('#ff4f8b', 1); audio.play('whoosh'); return this.portrait3d('hana', true, { d: BEAT * 2 }); }],
  [6, 2, 'sakura', function () { audio.play('whoosh'); return this.portrait3d('daichi', false, { d: BEAT * 2 }); }],
  [7, 0, 'sakura', function (G) { // two small golfers, one hole that looks back
    const y = this.H(0, 0), T = this.tall, w = T ? 0.7 : 1.2; this.stand('hana', -w, 0, Math.PI - 0.15, { react: 'stand' }); this.stand('daichi', w, 0.1, Math.PI + 0.15, { react: 'stand' }); const show = giant(this, 0, -400, 330, 'sakura', '#2a6a4a', 0.1); this.wind = { x: 10, z: 8 }; audio.play('grow'); this.shake(0.4); this.sfx('ゴゴゴ', '#a6f57c', BAR, T ? [[4, 12, 0.8], [76, 30, 0.8], [6, 44, 0.6]] : [[7, 12], [84, 20, 1.1], [18, 38, 0.6]]); this.cue(0.1, () => this.cap('This is who you are up against.', 1.3));
    return (u, t) => { this.look([0, y + 0.7, lerp(4.2, 7.4, easeOut(u))], [0, y + lerp(1.3, 2.4, u), -4], 50, lerp(0.05, -0.03, u)); show(smooth(0, 0.35, u) * 0.96, lerp(-150, 0, easeOut(clamp(t / 0.9)))); };
  }],
  // ---- 8-9: Sakura Fairway. You swing, she answers. ----
  [8, 0, 'sakura', function (G) {
    const g = this.address('hana', 0, 0, { mood: 'focus' }), y = this.H(0, 0), hit = BEAT; g.pose.swing = -0.6; this.wipe('#ff4f8b'); this.eyes('hana', BEAT * 0.95); this.aura(g, '#ff7fb2', '#ff2f78', 0, hit); this.cue(hit, () => { this.impact('#ff4f8b', 0.08); this.strike(0, 0, '#ff7fb2', 1.6); g.setMood('happy'); this.cue(hit + 0.14, () => this.kana('カキーン', 8, 10, '#ffd83d')); this.ball = null; });
    return (u, t) => { this.swing(g, t, hit, 0.3); this.look([lerp(1.6, 1.9, u), y + 0.4, lerp(-2.2, -2.6, u)], [-0.6, y + 1.05, 0], 48, lerp(0.14, 0.02, u)); };
  }],
  [8, 2, 'sakura', function (G) { // a perfect line, until the wind changes its mind
    const q = (this.ball = { fly: 1, r: 0.3 }), turn = 0.4, P = (s) => { const k = Math.max(0, s - turn); return V(-6 + k * k * 95, this.H(-6, -150) + 20 + 16 * s - 12 * s * s, -90 - 105 * s); }; this.callMove('Gale Shift', true); this.wind = { x: 4, z: 0 }; G.lineGoal = 0.45; G.trail.mat.uniforms.uCol2.value.set('#ff4f8b'); G.trail.mat.uniforms.uW.value = 13;
    this.cue(0.27, () => { audio.play('gale'); this.wind = { x: 26, z: 0 }; this.shake(0.7); const a = P(0.5); G.P.burst(150, () => ({ x: a.x - 14 + Math.random() * 14, y: a.y - 5 + Math.random() * 11, z: a.z - 22 + Math.random() * 24, vx: 30 + Math.random() * 16, vy: Math.random() * 4 - 2, g: 0, drag: 0.1, size: 0.12 + Math.random() * 0.16, life: 0.9, shape: 'petal', color: ['#fff', '#ffc4dc', '#ff9cc6', '#c9f29a'][(Math.random() * 4) | 0], spin: 9 })); });
    return (u) => { const a = P(u); Object.assign(q, { x: a.x, y: a.y, z: a.z }); this.look([-6 + (a.x + 6) * 0.6, a.y + 2.6, a.z + 10], [-6 + (a.x + 6) * 0.9, a.y - 2.6, a.z - 14], 60, lerp(0, -0.3, smooth(0.35, 0.8, u))); };
  }],
  [9, 0, 'sakura', function (G) { // she opens right under it
    const x = 9, z = -236, y = this.H(x, z), land = BEAT * 1.6, q = (this.ball = { fly: 1, r: 0.2 }); G.trail.mat.uniforms.uW.value = 13; this.cue(0.02, () => { this.bloom(x, z); this.shake(0.7); }); this.cue(0.12, () => this.callMove('Bunker Bloom', false, BAR - 0.12)); this.cue(land, () => { G.P.sand(x, this.H(x, z), z, 3.2); G.P.dust(x, this.H(x, z), z, 2); audio.play('sand'); this.sfx('ズドン', '#ffe9a8', BAR - land, [[this.tall ? 62 : 8, 10, 1]]); this.shake(0.6); q.fly = 0; });
    return (u, t, dt) => { G.W.update(dt * 1.6); const k = clamp(t / land), e = 1 - k; Object.assign(q, { x: x - e * 7, y: this.H(x, z) + e * 15, z: z + e * 5 }); this.look([x + 1.9, y + lerp(1.2, 2.6, u), z + lerp(11.5, 9.4, u)], [x - e * 2.5, y + lerp(2.6, -0.7, k), z], 56, lerp(-0.08, 0.1, u)); };
  }],
  // ---- 10-11: Cliffside Tempest ----
  [10, 0, 'cliff', function (G) {
    const g = this.address('daichi', 0, 0, { mood: 'angry', club: 'iron' }), y = this.H(0, 0), hit = BEAT; g.pose.swing = -0.6; this.wipe('#ff8a1e'); this.eyes('daichi', BEAT * 0.95); this.aura(g, '#ffb52e', '#f0431e', 0, hit); this.rain = 0.6; this.wind = { x: 12, z: 6 }; this.flash('#22b8ee', 1); G.lineGoal = 0.4; this.cue(hit, () => { this.impact('#ff8a1e', 0.08); this.strike(0, 0, '#ff8a1e', 2); this.shockwave(0, 0, 8, '#ffc83d'); audio.play('bloom'); this.cue(hit + 0.14, () => this.kana('ドドン', 8, 10, '#ffd83d')); this.ball = null; });
    return (u, t) => { this.swing(g, t, hit, 0.3); this.look([lerp(1.6, 2, u), y + 0.4, lerp(-2.3, -2.8, u)], [-0.65, y + 1.1, 0], 50, lerp(-0.16, -0.04, u)); };
  }],
  [10, 2, 'cliff', function (G) { // over the hungry sea
    this.rain = 1; this.wind = { x: 12, z: 6 }; const q = (this.ball = { fly: 1 }), P = (s) => V(lerp(0, 9, s), 24 + 58 * s * (1 - s) - s * 9, -18 - 132 * s); G.trail.mat.uniforms.uCol2.value.set('#5ff4ff'); G.trail.mat.uniforms.uW.value = 13; G.lineGoal = 0.5; this.cue(0.12, () => this.lightning(38, -170)); this.callMove('Tempest', true); this.cue(0.42, () => { this.lightning(-30, -150); this.shake(0.5); });
    return (u) => { const s = lerp(0.08, 0.72, u), a = P(s); Object.assign(q, { x: a.x, y: a.y, z: a.z }); this.look([a.x - 5, a.y + 1.5, a.z + 9], [a.x + 1.5, a.y - 2, a.z - 12], 62, lerp(0.35, -0.2, u)); };
  }],
  [11, 0, 'cliff', function (G) { // dead on the flag. So she tips the green.
    const p = G.W.T.pin, y = this.H(p.x, p.z), q = (this.ball = { r: 0.13 }), turn = BEAT * 1.5; this.rain = 0.5; G.W.tilt = { x: 0, z: 0 }; this.cue(turn - 0.25, () => { G.W.warp(-1, 0.15, 0.3, 9); audio.play('warp'); this.shake(0.8); this.callMove('Green Warp', false, BAR - turn + 0.25); for (let i = 0; i < 3; i++) G.P.add({ x: p.x, y: y + 0.4, z: p.z, g: 0, size: 0.5 + i, grow: 7, life: 0.8 + i * 0.2, shape: 'ring', color: '#9bffb8', fade: 1 }); });
    return (u, t, dt) => { G.W.update(dt * 1.5); const k = t < turn ? lerp(5, 0.45, easeOut(t / turn)) : 0.45 + ((t - turn) / 0.94) ** 2 * 6, x = p.x - k, z = p.z + 0.2 + (t < turn ? 0 : (k - 0.45) * -0.15); Object.assign(q, { x, y: this.H(x, z), z }); this.look([p.x - 1.2, y + lerp(1.5, 2.3, u), p.z + (this.tall ? 9 : 6.6)], [p.x - 1.5, y + 1.05, p.z], 50, lerp(0.02, -0.12, smooth(0.3, 0.9, u))); };
  }],
  // ---- 12-13: Neon Shrine. She stands up. ----
  [12, 0, 'neon', function (G) { // she stands up behind the shrine
    const T = G.W.T, X = (d) => T.fairCurve.reduce((b, q) => (Math.abs(q[1] - d) < Math.abs(b[1] - d) ? q : b))[0]; let cx = X(150); const show = giant(this, 6, -430, 210, 'neon', '#ff4fd8', 0.1); audio.play('bloom'); G.lineGoal = 0.35; this.beat = 2; this.wipe('#ff4fd8'); this.sfx('ゴゴゴ', '#ff8bea', BAR, this.tall ? [[4, 10, 0.8], [76, 24, 0.8], [6, 48, 0.6]] : [[7, 10], [84, 16, 1.1], [17, 42, 0.6]]);
    return (u, t, dt) => { const d = lerp(150, 262, u * u * 0.35 + u * 0.65); cx += (X(d + 14) - cx) * Math.min(1, dt * 5); const y = this.H(cx, -d) + 3.4; this.look([cx, y, -d], [lerp(cx, 6, 0.6), y + lerp(9, 26, u), -d - 80], 68, Math.sin(u * 6) * 0.05); show(smooth(0, 0.35, u) * 0.96, lerp(-120, 0, easeOut(u))); };
  }],
  [13, 0, 'neon', function () {
    const F = ['sakura', 'storm', 'neon'], B = [['#12331f', '#1f7a4a', '#7be08a'], ['#1b2140', '#3f5fa8', '#ffd34d'], ['#1d0a4a', '#7a1fc0', '#ff4fd8']]; const box = this.put('<div class="op-big"></div>', BAR); this.name('spirit', false, BAR);
    F.forEach((f, i) => this.cue(i * BEAT * 1.25, () => { this.card('spirit', { bg: B[i], right: true, kx: 0.8 }); box.innerHTML = `<div>${portrait('spirit', 'power', f)}</div>`; if (i) this.shake(0.4); audio.play(['grow', 'thunder', 'spirit'][i]); })); this.beat = 0;
  }],
  // ---- 14-17: battle. Now the golfers answer back. ----
  [14, 0, 'neon', function () {
    this.card('spirit', { mode: 4, bg: ['#ffd83d', '#fff', '#fff'], kanji: false }); this.beat = 0; this.shake(0.8); audio.play('power');
    this.put(`<div class="op-vs"><div class="a">${face('daichi', 'angry')}${face('hana', 'angry')}</div><div class="b">${face('spirit', 'power', 'sakura')}</div><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M60 -2L46 34L58 38L42 66L54 70L40 102"/><path d="M60 -2L46 34L58 38L42 66L54 70L40 102"/></svg><b class="bang">VS</b></div>`, BEAT * 2);
  }],
  [14, 2, 'neon', function (G) { // the forest closes in
    const x = -14, z = -206, y = this.H(x, z); this.stand('hana', x, z, 0.3, { react: 'shiver', mood: 'shock' }); for (const [a, b] of [[-7, -3], [7, -4], [0, -9]]) G.W.overgrow(x + a, z + b, 5, { x, z }); audio.play('grow'); this.cue(BEAT * 1.25, () => this.eyes('hana', BEAT * 0.75, 'Not today!')); this.callMove('Overgrowth', true, BEAT * 1.2); G.P.petals(x, y + 2, z - 4, 70, ['#ff8bea', '#5ff4ff', '#fff'], 1.4);
    return (u, t, dt) => { G.W.update(dt * 1.4); this.look([x + lerp(1.6, -0.6, u), y + 0.5, z + lerp(4.2, 6.6, u)], [x, y + lerp(1.3, 2.6, u), z], 58, lerp(-0.12, 0.06, u)); };
  }],
  [15, 0, 'neon', function (G) { // out of the trees
    const x = -14, z = -206, g = this.address('hana', x, z, { mood: 'angry', club: 'iron' }), y = this.H(x, z), hit = 0.3; g.pose.swing = -1; G.lineGoal = 0.6; this.aura(g, '#ff8bea', '#b01cff', 0, hit); this.cue(hit, () => { this.impact('#ff4fd8', 0.09); this.strike(x, z, '#ff4fd8', 2); G.P.petals(x - 0.6, y + 0.4, z + 2.6, 60, ['#ff8bea', '#5ff4ff', '#fff'], 1.6); audio.play('spirit'); this.cue(hit + 0.02, () => this.shout('Spirit Drive', '魂撃', '#ff9cc6', true)); this.ball = null; });
    return (u, t) => { this.swing(g, t, hit, 0.3); this.look([x + 1.5 - u * 0.2, y + 0.35, z - 2.2 - u * 0.4], [x - 0.6, y + 1.05, z], 50, lerp(-0.18, -0.02, u)); };
  }],
  [15, 2, 'neon', function (G) { // threading the gates, camera running backwards
    const T = G.W.T, X = (d) => { const i = T.fairCurve.findIndex((p) => p[1] > d), a = T.fairCurve[Math.max(0, i - 1)], b = T.fairCurve[Math.max(0, i)]; return lerp(a[0], b[0], clamp((d - a[1]) / (b[1] - a[1] || 1))); }, q = (this.ball = { fly: 1, r: 0.15 }); G.trail.mat.uniforms.uCol2.value.set('#ff4fd8'); G.trail.mat.uniforms.uW.value = 15; G.lineGoal = 0.6; audio.play('whoosh'); this.cue(BEAT * 1.25, () => this.eyes('daichi', BEAT * 0.75, 'I do not budge!'));
    return (u) => { const d = lerp(238, 392, u), x = X(d) + Math.sin(u * 9) * 1.4, y = this.H(X(d), -d) + 3.4 + Math.sin(u * 7) * 1; Object.assign(q, { x, y, z: -d }); const e = d + 5; this.look([X(e) + 1.3, this.H(X(e), -e) + 2.9, -e], [x, y + 0.5, -d], 64, lerp(0.25, -0.25, u)); };
  }],
  [16, 0, 'sakura', function (G) { // out of the sand she grew
    const x = 26, z = -212, hit = 0.36; for (const b of G.W.bunkers) b.target = b.grow = 0; const b = G.W.bloom(x, z, 7); b.grow = 0.97; G.W.update(0.05); G.HS.syncTerrain(); const g = this.address('daichi', x, z, { mood: 'angry', club: 'wedge' }), y = this.H(x, z); g.pose.swing = -1; this.aura(g, '#ffb52e', '#f0431e', 0, hit); G.lineGoal = 0.5;
    this.cue(hit, () => { this.impact('#ff8a1e', 0.07); this.strike(x, z, '#ffc83d', 1.6); this.shout('Quake Drive', '震撃', '#ffc83d', true); for (const [a, c] of [[0, 0], [0.5, -0.6], [-0.4, -0.9]]) G.P.sand(x + a, y, z + c, 3.4); this.shake(1); audio.play('sand'); this.ball = { x, y, z, fly: 1, r: 0.09 }; });
    return (u, t) => { this.swing(g, t, hit, 0.3); const s = t - hit; if (s > 0 && this.ball) Object.assign(this.ball, { x: x + s * 4, y: y + s * 13, z: z - s * 15 }); this.look([x + 2.3, y + 0.75, z - 3.1 - u * 0.5], [x - 0.35, y + lerp(1, 1.3, u), z], 52, lerp(0.16, -0.04, u)); };
  }],
  [16, 2, 'sakura', function (G) { // on, and on, into the wind
    const x = 6, z = -190, y = this.H(x, z); this.stand('hana', x - 0.7, z, 1.2, { react: 'fist', mood: 'focus' }); this.stand('daichi', x + 0.7, z + 0.3, 1.35, { react: 'fist', mood: 'angry' }); this.wind = { x: -24, z: 3 }; audio.play('gale'); G.lineGoal = 0.3;
    G.P.burst(130, () => ({ x: x + 6 + Math.random() * 16, y: y + Math.random() * 4.5, z: z + Math.random() * 8 - 4, vx: -26 - Math.random() * 14, vy: Math.random() * 3 - 1.5, g: 0, drag: 0.1, size: 0.09 + Math.random() * 0.1, life: 1.1, shape: 'petal', color: ['#fff', '#ffc4dc', '#ff9cc6', '#c9f29a'][(Math.random() * 4) | 0], spin: 9 }));
    return (u) => this.look([x + lerp(2.6, 1.6, u), y + 0.6, z + (this.tall ? 6 : 4.2)], [x + 0.1, y + 1.15, z], 44, lerp(-0.1, -0.2, u));
  }],
  [17, 0, 'sakura', function (G) { // or take her side
    this.card('spirit', { bg: WHO.spirit.bg, kanji: false }); this.put(`<div class="op-big mid"><div>${portrait('spirit', 'smug', 'sakura')}</div></div>`, BEAT * 2); this.cue(0.08, () => this.cap('Or be the course.', 0.66)); audio.play('power'); this.shake(0.4);
  }],
  [17, 2, 'sakura', function (G) { // and do it to Ren
    const x = 6, z = -190, y = this.H(x, z); this.stand('ren', x, z, 0.1, { react: 'shiver', mood: 'shock' }); for (const b of G.W.bunkers) b.target = b.grow = 0; G.W.update(0.05); [[-6.5, 1], [6.5, 0], [0, -8]].forEach(([a, c], i) => this.cue(0.02 + i * 0.16, () => { this.bloom(x + a, z + c); this.shake(0.6); })); G.lineGoal = 0.4; this.sfx('ギャァッ', '#8fe0ff', BEAT * 2, [[this.tall ? 60 : 66, 10, 0.8]]);
    return (u, t, dt) => { G.W.update(dt * 2); this.look([x + lerp(1, -0.8, u), y + lerp(1.2, 3.1, easeOut(u)), z + lerp(3, this.tall ? 7.5 : 6.4, easeOut(u))], [x, y + lerp(1.2, 0.45, u), z], 54, lerp(-0.12, 0.08, u)); };
  }],
  // ---- 18-19: hush. She watches. ----
  [18, 0, 'sakura', function (G) {
    this.root.classList.add('wide'); this.tint('op-hush'); this.beat = 0; this.nopole = true; const p = G.W.T.pin, y = this.H(p.x, p.z), D = 3.1, L = BAR * 2; this.cue(0.15, () => this.cap('One ball. One cup.', 1.3)); this.cue(1.6, () => this.cap('One very angry lawn.', 1.25)); this.stand('hana', p.x - 1.5, p.z + 5.2, Math.PI - 0.25, { react: 'shiver', mood: 'shock' }); this.stand('daichi', p.x + 0.2, p.z + 5.6, Math.PI, { react: 'fist', mood: 'focus' }); this.cue(0.02, () => audio.play('putt')); const show = giant(this, p.x - 62, p.z + 330, 260, 'sakura', '#31425a', 0.3);
    return (u, t) => { show(0.8 * smooth(0, 0.3, u)); const k = 1 - (1 - clamp(t / (L - 0.05))) ** 2.1, d = D * (1 - k * 0.965); this.ball = { x: p.x + 0.25 * d * (1 - k), y: this.H(p.x, p.z + d) + 0.0, z: p.z + d, r: 0.07 }; const e = easeInOut(u); this.look([p.x + lerp(1.1, 0.62, e), y + lerp(0.36, 0.3, e), p.z - lerp(1.5, 0.72, e)], [p.x - 0.12, y + lerp(0.62, 0.12, e), p.z + lerp(1.6, 0.25, e)], lerp(50, 42, e), 0.05); };
  }],
  // ---- 20-25: everything at once ----
  [20, 0, 'sakura', function (G) {
    this.root.classList.remove('wide'); this.nopole = true; const p = G.W.T.pin, y = this.H(p.x, p.z), w = this.tall ? 0.85 : 1.3, b = this.stand('daichi', p.x + w, p.z + 1.9, Math.PI + 0.2, { react: 'cheer', mood: 'happy' }); this.stand('hana', p.x - w, p.z + 1.7, Math.PI - 0.3, { react: 'cheer', mood: 'happy' }); b.pose.rt = 0.2; this.wipe('#ffd83d'); this.shake(0.7); audio.play('cup', 1); audio.play('cheer', 0.9); G.HS.burst(4, '#ffd83d'); G.P.jackpot(p.x, y + 0.12, p.z, 3, '#ffd83d'); this.cue(BEAT * 2, () => { G.P.jackpot(p.x, y + 0.12, p.z, 1, '#ff7fb2'); G.P.confetti(p.x, y + 1, p.z + 1); }); G.lineK = 1; G.lineGoal = 0.35;
    return (u) => { const q = lerp(-0.35, 0.4, easeOut(u)), R = lerp(2, this.tall ? 3.4 : 2.9, easeOut(u)); this.look([p.x + Math.sin(q) * R, y + lerp(0.25, 0.7, u), p.z - Math.cos(q) * R], [p.x, y + 1.15, p.z + 1], 54, lerp(0.1, -0.05, u)); };
  }],
  ...['hana', 'daichi', 'spirit'].map((who, i) => [21, i, 'sakura', function () { // roll call, and the Course gets the last word
    audio.play('whoosh'); this.shake(0.35); if (who === 'spirit') { this.card(who, { right: true, kx: 0.95 }); this.put(`<div class="op-big"><div>${portrait('spirit', 'smug', 'sakura')}</div></div>`, BEAT * 2); return; }
    const y = this.H(0, 0), s = i % 2 ? 1 : -1; this.card(who, { right: s < 0 }); const g = this.stand(who, 0, 0, s * 0.25, { react: ['callout', 'shoulder'][i], mood: 'happy' }), k = g.size; return (u, t) => this.look([s * 0.5, y + 1.2, 2.5 - t * 0.5], [s * (this.tall ? 0 : 0.35), y + 1.36 * k, 0], 38, -s * 0.12);
  }]),
  [22, 0, 'sakura', function (G) { // two golfers, one mountain-sized opponent
    const y = this.H(0, 0), T = this.tall, w = T ? 0.78 : 1.45; this.stand('hana', -w, 0, Math.PI - 0.2, { react: 'stand' }); this.stand('daichi', w, 0.1, Math.PI + 0.2, { react: 'stand' }); const show = giant(this, 0, -400, 330, 'sakura', '#3a2f7a', 0.14); this.wind = { x: 9, z: 9 }; this.dry = true; this.rain = 0.62; audio.play('gale'); this.cue(BAR * 0.98, () => { this.flash(); this.shake(1); this.put(logo('fin'), BAR * 3); this.lightning(-120, -330, 260); audio.play('spirit'); audio.play('cheer', 0.5); G.P.petals(0, y + 1, -3, 90); });
    return (u, t) => { const e = easeOut(clamp(t / BAR)), s = clamp((t - BAR) / (BAR * 2)); this.look([lerp(1.6, 0, e), y + lerp(1.7, 0.6, e), lerp(2.4, T ? 5.4 : 4.3, e) + s * 0.5], [0, y + lerp(1.4, T ? 1.7 : 1.9, e) + s * 0.08, -4], lerp(50, 46, e), lerp(0.12, 0, e)); show(smooth(0.05, 0.75, t / BAR) * 0.94, lerp(-95, 0, easeOut(clamp(t / (BAR * 1.1)))) + s * 6); };
  }],
];
export const OPENING = { shots: SHOTS, beat: BEAT, bars: 25 };
