// The Course's deeper powers: Mirage Mist, the mire around a Bunker Bloom, and Spirit Undertow. The rules come first, then how they look. DOM-free; the world, physics, both AIs and the HUD share it.
import { clamp, smooth, hyp } from './util.js';

export const DEEP_POWERS = {
  mist:     { id: 'mist',     name: 'Mirage Mist',     key: '6', cost: 20, cd: 12, dur: 14 },
  undertow: { id: 'undertow', name: 'Spirit Undertow', short: 'Undertow', key: '7', cost: 18, cd: 9, dur: 16 },
};
export const DEEP_COLOR = { mist: '#8f9fe8', undertow: '#2aa7b8' };
export const DEEP_KANA = { mist: 'モヤモヤ', undertow: 'ズズーン' };
export const DEEP_RATTLE = { mist: 6, undertow: 7 };

// ---- Bunker Bloom ---- sand in the middle, a sticky apron around it, and never any of it on the green
export const MIRE = 1.6;       // width of the apron
export const BLOOM_GAP = 1.2;  // clear turf between a bloom's outer edge and the green
export const GREEN_GAP = 0.5;  // the same for every other ground power

// ---- Spirit Undertow ----
// The pull is weaker than the friction of any ground it can reach, it fades out at the centre and the rim, and it tires: a ball always comes to rest.
export const WELL = { r: 10, pull: 2.85, air: 0.9, low: 5, hold: 4.5, max: 2 };
export function undertow(b, W, out, airborne) {
  out.x = out.z = 0; const tired = 1 - (b.pulled || 0) / WELL.hold; if (tired <= 0) return false;
  let hit = false; for (const w of W.wells) {
    const dx = w.x - b.x, dz = w.z - b.z, d = hyp(dx, dz), q = d / w.r; if (q >= 1 || q < 1e-3 || w.grow <= 0) continue;
    const a = WELL.pull * w.k * w.grow * smooth(0, 0.18, q) * smooth(1, 0.75, q); out.x += (dx / d) * a; out.z += (dz / d) * a; hit = true;
  }
  if (!hit) return false; const l = hyp(out.x, out.z), k = Math.min(1, WELL.pull / (l || 1)) * Math.min(1, tired * 2) * (airborne ? WELL.air : 1); out.x *= k; out.z *= k; return true;
}
// Where a well hurts most: beside the spot where the ball runs out of speed, on the side with the trouble.
export const wellBeside = (p, dir) => ({ x: p.x + dir.x * WELL.r * 0.5, z: p.z + dir.z * WELL.r * 0.5 });

// ---- Mirage Mist ----
// A golfer in the mist misreads the shot by a bounded amount: never more than this, whatever the dice say.
export const MISREAD = { aimMin: 0.024, aimMax: 0.052, power: 0.08, putt: 0.35 };
export function misread(shot, rnd) {
  const k = shot.club === 'putter' ? MISREAD.putt : 1, side = rnd() < 0.5 ? -1 : 1;
  shot.aim += side * (MISREAD.aimMin + (MISREAD.aimMax - MISREAD.aimMin) * rnd()) * k; shot.power *= 1 + (rnd() * 2 - 1) * MISREAD.power * k; return shot;
}

// Why a power cannot be cast right now, or '' when it can (cost and cooldown are checked elsewhere).
export function castBlock(id, { fly, putting, misted }) {
  if (id === 'mist') return fly ? 'Mist only fools a golfer who is still aiming' : misted ? 'The mist is already thick' : '';
  if (id === 'undertow') return putting ? 'Undertow cannot reach the green' : '';
  return '';
}

// ---- the AI Course ----
// Powers each back-nine hole leans into, on top of its own favourites.
const LEAN = { koi: ['undertow'], raijin: ['mist'], coral: ['undertow'], clock: ['mist'], castle: ['undertow'], glow: ['mist'], bone: ['undertow'], eclipse: ['mist'], root: ['mist', 'undertow'] };
export const leanOf = (hole) => [...hole.favours, ...(LEAN[hole.id] || [])];
// The deep powers the AI Course may consider for this shot. Each at most once a hole; rare on the front nine, and never on the first two holes.
export function foeDeck(hi, when, putting, used, rnd = Math.random) {
  if (hi < 2 || putting) return []; const back = hi >= 9; if (rnd() > (back ? 0.8 : 0.3)) return [];
  return (when === 'aim' ? ['mist', 'undertow'] : back ? ['undertow'] : []).filter((id) => !used.has(id));
}
export const wane = (t, dur) => clamp(t / Math.min(1.2, dur)); // last-second fade for a timed effect

// ---- how they look ----
// Rings draped over the turf (wells, mire, tremors, the armed golfer's circle) plus the mist veil. The renderer hands its toolkit in, so tests and the balance runner never load it.
const RINGS = 10, SEGS = 40, WELLS = WELL.max, BLOOMS = 6, KIND = { well: 0, mire: 1, quake: 2, sig: 3 };
export class SpiritFx {
  constructor({ THREE, U, GLSL, Aura }) {
    this.group = new THREE.Group(); this.q = null; this.flareT = -9; this.owed = 0; const V4 = () => ({ value: new THREE.Vector4() }), ix = [], polar = (this.polar = []);
    for (let i = 0; i <= RINGS; i++) for (let j = 0; j <= SEGS; j++) { const r = i / RINGS, a = (j / SEGS) * Math.PI * 2; polar.push(Math.cos(a) * r, Math.sin(a) * r); if (i < RINGS && j < SEGS) { const k = i * (SEGS + 1) + j, n = k + SEGS + 1; ix.push(k, k + 1, n, k + 1, n + 1, n); } }
    const mat = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6, uniforms: { ...U, uD: V4(), uC: { value: new THREE.Color() }, uC2: { value: new THREE.Color() } },
      vertexShader: `${GLSL} attribute vec2 off; varying vec2 q; varying vec3 vW; void main(){ q=off; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
      fragmentShader: `${GLSL} uniform vec4 uD;uniform vec3 uC,uC2;varying vec2 q;varying vec3 vW; // uD: kind, radius, strength, and age (tremor) or sand radius (mire)
        float band(float d,float w){ float f=fwidth(d)*.75+.0001; return 1.-smoothstep(w-f,w+f,abs(d)); }
        void main(){ float r=length(q),R=uD.y,k=r/R,an=atan(q.y,q.x),a=0.; vec3 c=uC;
          if(uD.x<.5){ float arm=fract(an*.4774648-log(k+.08)*.9+uTime*.55),cut=smoothstep(.0,.06,arm)*(1.-smoothstep(.34,.42,arm)); float pull=fract(k*2.6+uTime*.5); // three arms winding in, over rings that sink to the centre
            float crest=smoothstep(.33,.385,arm)*(1.-smoothstep(.4,.46,arm)),in_=smoothstep(1.,.74,k)*smoothstep(.07,.2,k);
            c=mix(vec3(.035,.02,.13),uC2*.8,smoothstep(.1,.75,k)); a=.8*(1.-smoothstep(.12,1.,k)); // a basin that darkens to a black eye
            c=mix(c,uC,cut*.7*in_); a=max(a,cut*.62*in_); float rg=(1.-smoothstep(.0,.13,abs(pull-.5)))*(1.-k)*in_; c=mix(c,uC,rg*.45); c=mix(c,vec3(.82,1.,1.),crest*in_*.95); a=max(a,crest*in_*.9); // lit crests on the arms
            float eye=band(r-R*.085,.05+.03*sin(uTime*3.)); c=mix(c,vec3(.6,.95,1.),eye); a=max(a,eye*.9); float rim=band(r-R*.965,.08)*step(.35,fract(an*2.546+uTime*.12)); c=mix(c,uC,rim); a=max(a,rim*.8); }
          else if(uD.x<1.5){ float wob=(vn(vW.xz*1.1)-.5)*.5,in_=uD.w-.35,out_=R-.15+wob; float m=smoothstep(in_,in_+.35,r)*(1.-smoothstep(out_-.08,out_+.08,r)); float bub=step(.72,vn(vW.xz*2.3+vec2(uTime*.16,-uTime*.1))); c=mix(uC2,uC,bub*.45); a=m*.72; float rim=band(r-out_,.07)*(.55+.45*sin(an*5.+uTime*1.6)); c=mix(c,vec3(1.,.87,.42),rim); a=max(a,rim*.8); } // dark, slow mud with a gold lip
          else if(uD.x<2.5){ float t=uD.w,e=1.-pow(1.-clamp(t/.9,0.,1.),3.); for(int i=0;i<3;i++){ float w=R*e*(1.-.24*float(i)); a=max(a,band(r-w,.2*(1.-e)+.03)*(1.-clamp(t/.95,0.,1.))); } // tremor rings, then cooling cracks
            float n=an*1.27324+vn(q*1.7)*1.1,cr=band(abs(fract(n)-.5)*r*1.3,.05+.05*(1.-k))*step(.18,r)*(1.-smoothstep(R*.22,R*.36,r)); a=max(a,cr*.85*clamp(t*8.,0.,1.)); c=mix(uC,uC2,clamp(a-.4,0.,1.)); }
          else { float n=an+uTime*.5,petal=R*(.72+.2*pow(abs(cos(n*2.5)),1.3)),hex=R*.86*cos(.5236)/cos(mod(n,1.0472)-.5236),s=mix(petal,hex,uD.w); a=max(band(r-s,.035)*.95,band(r-s*.72,.018)*.6); a=max(a,(1.-smoothstep(0.,s,r))*.16); c=mix(uC,uC2,band(r-s,.02)*.7); }
          a*=uD.z; if(a<.012)discard; gl_FragColor=vec4(wx(c,vW-cameraPosition),a); }` });
    const disc = (kind, c, c2) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(polar.length * 1.5), 3)); g.setAttribute('off', new THREE.BufferAttribute(new Float32Array(polar.length), 2)); g.setIndex(ix); const m = new THREE.Mesh(g, mat()); m.material.uniforms.uD.value.x = KIND[kind]; m.material.uniforms.uC.value.set(c); m.material.uniforms.uC2.value.set(c2); m.frustumCulled = false; m.renderOrder = 2; m.visible = false; this.group.add(m); return m; };
    this.wells = Array.from({ length: WELLS }, () => disc('well', '#35c3c9', '#3a2f9e')); this.mires = Array.from({ length: BLOOMS }, () => disc('mire', '#a8752f', '#5b3a22')); this.tremor = disc('quake', '#ffa62e', '#fff0b8'); this.circle = disc('sig', '#ff8fc0', '#ffffff');
    // The veil: a ring of low banks round the target, and a few drifting across the line. Shared with the hole's own haze shader.
    const A = (this.veil = new Aura()); this.banks = Array.from({ length: 13 }, (_, i) => { const far = i < 8; A.add({ x: 0, y: 0, z: 0, w: far ? 13 : 8.5, h: far ? 3.6 : 2, c: i % 2 ? '#b3b8ff' : '#efecff', a: far ? 0.9 : 0.68, kind: 'mist', near: far ? 7 : 3.5 }); return { a: (i / 8) * Math.PI * 2, far, k: (i - 8) / 5 }; });
    this.group.add((this.mistMesh = A.build())); this.mistMesh.visible = false;
  }
  drape(m, T, x, z, r, z3, w = 0) {
    m.visible = r > 0.05 && z3 > 0.01; if (!m.visible) return; const p = m.geometry.attributes.position, o = m.geometry.attributes.off, D = m.material.uniforms.uD.value, L = this.polar; D.y = r; D.z = z3; D.w = w;
    for (let i = 0, n = L.length / 2; i < n; i++) { const dx = L[i * 2] * r * 1.04, dz = L[i * 2 + 1] * r * 1.04; p.array[i * 3] = x + dx; p.array[i * 3 + 1] = Math.max(T.height(x + dx, z + dz), T.level) + 0.06; p.array[i * 3 + 2] = z + dz; o.array[i * 2] = dx; o.array[i * 2 + 1] = dz; } p.needsUpdate = o.needsUpdate = true;
  }
  quake(x, z, t) { this.q = { x, z, t }; }
  flare(t) { this.flareT = t; }
  lit(t) { return t - this.flareT < 3; }
  // False targets circling the real one, both the size of the real ring.
  decoy(k, p, b, t) { const D = hyp(p.x - b.x, p.z - b.z), a = t * (k ? -0.34 : 0.27) + k * 2.6, R = clamp(D * 0.075, 1.2, 14) * (1 + 0.18 * Math.sin(t * 0.8 + k * 2)); return { x: p.x + Math.cos(a) * R, z: p.z + Math.sin(a) * R, r: clamp(D * 0.022, 0.55, 4) }; }
  update({ t, dt, W, P, ball, at, aim, sig }) {
    const T = W.T, H = (x, z) => Math.max(T.height(x, z), T.level);
    this.wells.forEach((m, i) => { const w = W.wells[i]; w ? this.drape(m, T, w.x, w.z, w.r, w.grow * 0.82) : (m.visible = false); }); this.mires.forEach((m, i) => { const b = W.bunkers[i]; b ? this.drape(m, T, b.x, b.z, b.r * b.grow + MIRE, clamp(b.grow * 1.4 - 0.4), b.r * b.grow) : (m.visible = false); });
    const q = this.q, age = q ? t - q.t : 9; if (age < 4) this.drape(this.tremor, T, q.x, q.z, 9, clamp(4 - age), age); else this.tremor.visible = false;
    if (sig) { const u = this.circle.material.uniforms; u.uC.value.set(sig.col); u.uC2.value.set(sig.pale); this.drape(this.circle, T, ball.x, ball.z, 1.15 + 0.9 * clamp(1 - (t - this.flareT) * 3), 0.9, sig.quake ? 1 : 0); } else this.circle.visible = false;
    // mist
    this.mistMesh.visible = W.fog > 0.01 && !!at; this.mistMesh.material.uniforms.uK.value = W.fog; if (this.mistMesh.visible) { const D = hyp(at.x - ball.x, at.z - ball.z), R = clamp(D * 0.07, 3, 13), s = Math.sin(aim), c = -Math.cos(aim); this.banks.forEach((b, i) => { const a = b.a + t * 0.1, d = 12 + b.k * Math.min(D * 0.45, 46), o = Math.sin(t * 0.22 + i * 2.1) * 5, x = b.far ? at.x + Math.cos(a) * R : ball.x + s * d - c * o, z = b.far ? at.z + Math.sin(a) * R : ball.z + c * d + s * o; this.veil.move(i, x, H(x, z) + (b.far ? 1.3 : 0.7) + Math.sin(t * 0.5 + i) * 0.2, z); }); }
    // wisps sinking into a well, gold motes along a bloom's rim
    this.owed = Math.min(3, this.owed + dt * 14); while (this.owed >= 1) {
      this.owed--; const n = W.wells.length + W.bunkers.length; if (!n) continue; const i = Math.floor(Math.random() * n), a = Math.random() * Math.PI * 2, w = W.wells[i], b = W.bunkers[i - W.wells.length], c = Math.cos(a), s = Math.sin(a);
      if (w) { const r = w.r * (0.5 + Math.random() * 0.45), x = w.x + c * r, z = w.z + s * r; P.add({ x, y: H(x, z) + 0.15 + Math.random() * 0.5, z, vx: -c * 2.2 - s * 1.8, vz: -s * 2.2 + c * 1.8, g: 0.25, drag: 0.4, size: 0.05 + Math.random() * 0.06, color: Math.random() < 0.5 ? '#7ff0e8' : '#8f86ff', life: 1.1, shape: 'glint', fade: 0.6 }); }
      else if (b && b.target) { const r = b.r * b.grow + MIRE * Math.random(), x = b.x + c * r, z = b.z + s * r; P.add({ x, y: H(x, z) + 0.05, z, vy: 0.35, g: 0.25, size: 0.05 + Math.random() * 0.05, color: '#ffd86a', life: 1.2, shape: 'glint', fade: 0.6 }); }
    }
  }
}
