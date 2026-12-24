// CPU burst particles + GPU ambient volumes (petals, rain, wind streaks).
import * as THREE from 'three';
import { U, GLSL, col } from './gfx.js';
import { TAU } from './util.js';
const MAX = 900;
const SHAPES = { dot: 0, petal: 1, star: 2, ring: 3, puff: 4, shard: 5, glint: 6, hero: 7 };
export class Particles {
  constructor(scene) {
    const g = (this.g = new THREE.InstancedBufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.a = new Float32Array(MAX * 4); this.b = new Float32Array(MAX * 4); this.c = new Float32Array(MAX * 4);
    for (const [n, k] of [['pa', 'a'], ['pb', 'b'], ['pc', 'c']]) g.setAttribute(n, new THREE.InstancedBufferAttribute(this[k], 4).setUsage(THREE.DynamicDrawUsage));
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...U },
      vertexShader: `${GLSL} attribute vec4 pa,pb,pc;varying vec2 q;varying vec4 vc;varying float vs; void main(){ q=position.xy;vc=pc;vs=pb.y; float c=cos(pb.x),s=sin(pb.x); vec4 v=viewMatrix*vec4(pa.xyz,1.); vec2 o=vec2(c*q.x-s*q.y,s*q.x+c*q.y)*pa.w; if(vs>.5&&vs<1.5)o*=vec2(1.,.35+.65*abs(cos(pb.x*1.7))); v.xy+=o; gl_Position=projectionMatrix*v; }`,
      fragmentShader: `varying vec2 q;varying vec4 vc;varying float vs; void main(){ float r=length(q),a=1.; vec3 c=vc.rgb;
        if(vs<.5){ a=step(r,1.); c=mix(c,c*.7,step(.72,r)); } else if(vs<1.5){ float w=.55*(1.-q.y*q.y)*(q.y>0.?1.:1.1); a=step(abs(q.x),w)*step(.12,length(q-vec2(0.,1.))); c=mix(c,vec3(1.),smoothstep(.2,-.8,q.y)*.4); }
        else if(vs<2.5){ float n=atan(q.y,q.x); a=step(r,.35+.65*pow(abs(cos(n*2.)),6.)); } else if(vs<3.5){ a=smoothstep(.09,.05,abs(r-.88)); } else if(vs<4.5){ a=step(r,1.); c=mix(c,c*.82,step(.25,q.x*.5-q.y*.6)); } else if(vs<5.5){ a=step(abs(q.x),.28*(1.-abs(q.y))); }
        else if(vs<6.5){ float s=.085/(abs(q.x)*abs(q.y)*26.+.085)*(1.-r); a=max(step(.36,s),(1.-smoothstep(.1,1.,r))*.3); c=mix(c,vec3(1.),step(.52,s)); } // four-point glint with a soft glow
        else { float m=abs(mod(atan(q.x,q.y)+.62832,1.256637)-.62832),R=.2939/(.2939*cos(m)+.5955*sin(m)),w=fwidth(r)+.01; a=1.-smoothstep(R-w,R,r); c=mix(c,min(c*1.15+.22,vec3(1.)),step(q.x*.7,q.y-.02)); c=mix(vec3(.114,.07,.2),c,1.-smoothstep(R*.74-w,R*.74,r)); } // inked five-point star, lit from one side
        a*=vc.a; if(a<.02)discard; gl_FragColor=vec4(c,a); }` }));
    this.m.frustumCulled = false; this.m.renderOrder = 8; scene.add(this.m); this.p = []; this.k = new THREE.Color();
    this.amb = {};
    this.ambient(scene, 'petal', 420, `vec3 box=vec3(46.,20.,46.); vec3 v=vec3(uOff.x,uTime*uFall,uOff.y); vec3 p=mod(sd.xyz*box+v*(.8+sd.w*.4)+vec3(sin(uTime*1.3+sd.w*40.)*.9,0.,cos(uTime+sd.w*60.)*.9)-cc,box)-box*.5; float an=uTime*(1.+sd.w*2.)+sd.x*30.; float round_=step(1.5,uKind); vec2 o=position.xy*mix(.07,.13,sd.w)*(uKind<.5?1.:uKind<1.5?1.35:uKind<2.5?2.7:uKind<3.5?1.15:uKind<4.5?.52:uKind<5.5?1.:.95*(.6+sd.w)); if(round_<.5)o=vec2(cos(an)*o.x-sin(an)*o.y,sin(an)*o.x+cos(an)*o.y)*vec2(1.,.35+.65*abs(sin(an*.8))); vec4 e=viewMatrix*vec4(p+cc,1.); e.xy+=o; al=smoothstep(2.4,4.5,-e.z)*(1.-smoothstep(17.,23.,length(p))); if(uKind>1.5&&uKind<3.5)al*=.25+.75*smoothstep(-.3,.6,sin(uTime*1.7+sd.w*50.)); if(uKind>4.5&&uKind<5.5)al*=.6+.4*sin(uTime*9.+sd.w*70.);`,
      `float r=length(q); c=mix(uC,uC2,step(.0,q.x+q.y*.3));
        if(uKind<.5){ float w=.42*(1.-q.y*q.y)*(1.15+.35*q.y); if(abs(q.x)>w||length(q-vec2(0.,.95))<.2)discard; c=mix(c,vec3(1.),step(abs(q.x),.05)*.35); }
        else if(uKind<1.5){ float n=atan(q.x,q.y),R=.34+.62*pow(abs(cos(n*2.5)),1.4); if(cos(n)<-.86)R=max(R*.4,step(abs(q.x),.06)*.95); if(r>R)discard; c=mix(c,c*.72,step(abs(q.x),.05)); }
        else if(uKind<2.5){ a=max(step(r,.2),(1.-smoothstep(.0,1.,r))*.42); c=mix(uC2,mix(uC,vec3(1.),.6),step(r,.2)); }
        else if(uKind<3.5){ float s=.085/(abs(q.x)*abs(q.y)*26.+.085)*(1.-r); a=max(step(.36,s),(1.-smoothstep(.1,1.,r))*.25); c=mix(sd2>.5?uC:uC2,vec3(1.),step(.55,s)); }
        else if(uKind<4.5){ a=1.-smoothstep(.75,1.,r); c=mix(uC,uC2,step(.1,q.x-q.y)); }
        else if(uKind>5.5){ float rg=smoothstep(.16,.06,abs(r-.8)); a=max(max(rg*.85,(1.-smoothstep(.13,.2,length(q-vec2(-.32,.36))))),step(r,.8)*.13); c=mix(uC2,uC,step(0.,q.y-q.x)); }
        else { a=max(step(r,.3),(1.-smoothstep(.0,1.,r))*.5); c=mix(uC2,mix(uC,vec3(1.,.95,.7),.5),step(r,.3)); } if(a<.02)discard;`);
    this.ambient(scene, 'rain', 1100, `vec3 box=vec3(34.,22.,34.); vec3 v=vec3(uOff.x*.8,-uTime*30.,uOff.y*.8); vec3 p=mod(sd.xyz*box+v-cc,box)-box*.5; vec3 d=normalize(vec3(uWind.x*.8,-30.,uWind.y*.8)); vec4 e=viewMatrix*vec4(p+cc+d*position.y*.75,1.); e.x+=position.x*.012; al=smoothstep(2.,5.,-e.z)*step(sd.w,uRain);`, `c=uC; a=.5;`);
    this.ambient(scene, 'wind', 46, `vec3 box=vec3(60.,18.,60.); float sp=length(uWind); vec3 d=vec3(uWind.x,0.,uWind.y)/max(sp,.01); vec3 v=vec3(uOff.x,0.,uOff.y)*1.8; vec3 p=mod(sd.xyz*box+v*(.8+.5*sd.w)-cc,box)-box*.5; float t=position.y*.5+.5; vec3 u=vec3(-d.z,0.,d.x); float L=clamp(sp*.55,1.,8.); vec3 w=p+cc+d*position.y*L; w.y+=sin(t*5.+uTime*2.+sd.x*9.)*.35+position.x*.035; w+=u*sin(t*4.+sd.y*20.)*.3; vec4 e=viewMatrix*vec4(w,1.); al=smoothstep(3.,8.,-e.z)*sin(t*3.1416)*smoothstep(3.5,10.,sp)*(1.-smoothstep(20.,29.,length(p)))*(.35+.65*sd.w);`, `c=uC; a=.8;`, 14);
  }
  ambient(scene, name, n, vs, fs, seg = 1) {
    const base = new THREE.PlaneGeometry(2, 2, 1, seg), g = new THREE.InstancedBufferGeometry(); g.index = base.index; g.setAttribute('position', base.attributes.position); const s = new Float32Array(n * 4); for (let i = 0; i < s.length; i++) s[i] = Math.random(); g.setAttribute('sd', new THREE.InstancedBufferAttribute(s, 4)); g.instanceCount = n;
    const u = { ...U, cc: { value: new THREE.Vector3() }, uOff: { value: new THREE.Vector2() }, uC: { value: col('#fff') }, uC2: { value: col('#fff') }, uFall: { value: -1.1 }, uKind: { value: 0 } };
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: u, vertexShader: `${GLSL} attribute vec4 sd;uniform vec3 cc;uniform vec2 uOff;uniform float uFall,uKind;varying vec2 q;varying float al,sd2; void main(){ q=position.xy;sd2=fract(sd.w*7.); ${vs} gl_Position=projectionMatrix*e; }`, fragmentShader: `uniform vec3 uC,uC2;uniform float uKind;varying vec2 q;varying float al,sd2; void main(){ if(al<.02)discard; vec3 c=uC; float a=1.; ${fs} gl_FragColor=vec4(c,a*al); }` })); m.frustumCulled = false; m.renderOrder = 7; scene.add(m); this.amb[name] = { m, u, n };
  }
  theme(amb, drift = 0) { const p = this.amb.petal; p.u.uC.value.set(amb[0]); p.u.uC2.value.set(amb[1]); p.m.geometry.instanceCount = amb[2]; p.u.uFall.value = amb[3]; p.u.uKind.value = drift; }
  add(o) { if (this.p.length >= MAX) this.p.shift(); this.p.push(Object.assign({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, g: -9, drag: 0.5, size: 0.1, grow: 0, rot: Math.random() * TAU, spin: 0, life: 1, t: 0, color: '#fff', shape: 'dot', fade: 0.4 }, o)); }
  burst(n, f) { for (let i = 0; i < n; i++) this.add(f(i, i / n)); }
  sand(x, y, z, k = 1) { this.burst(Math.round(34 * k), () => { const a = Math.random() * TAU, s = Math.random() * 3.2 * k; return { x, y: y + 0.1, z, vx: Math.cos(a) * s, vz: Math.sin(a) * s, vy: 2.5 + Math.random() * 5.5 * k, size: 0.05 + Math.random() * 0.13, color: Math.random() < 0.5 ? '#ffe9b0' : '#e2bd77', life: 0.7 + Math.random() * 0.6, shape: 'dot' }; }); this.burst(8, () => { const a = Math.random() * TAU; return { x, y: y + 0.3, z, vx: Math.cos(a) * 1.8, vz: Math.sin(a) * 1.8, vy: 0.9, g: 0, drag: 2, size: 0.35, grow: 1.4, color: '#fff2cf', life: 0.8, shape: 'puff', fade: 1 }; }); }
  splash(x, y, z, c = ['#fff', '#bff0ff', '#6fd3f7']) { this.burst(46, () => { const a = Math.random() * TAU, s = 0.6 + Math.random() * 2.6; return { x, y, z, vx: Math.cos(a) * s, vz: Math.sin(a) * s, vy: 4 + Math.random() * 7, size: 0.06 + Math.random() * 0.15, color: c[(Math.random() * 3) | 0], life: 1.2, shape: 'dot' }; }); for (let i = 0; i < 3; i++) this.add({ x, y: y + 0.2, z, g: 0, size: 0.3, grow: 3 + i * 1.6, color: c[0], life: 0.7 + i * 0.2, shape: 'ring', fade: 1 }); }
  dust(x, y, z, k = 1, c = ['#ffffff', '#c9f29a', '#8fdc5e']) { this.burst(Math.round(12 * k), () => { const a = Math.random() * TAU, s = Math.random() * 2.4 * k; return { x, y: y + 0.05, z, vx: Math.cos(a) * s, vz: Math.sin(a) * s, vy: 1 + Math.random() * 3 * k, size: 0.05 + Math.random() * 0.09, color: c[(Math.random() * c.length) | 0], life: 0.6, shape: Math.random() < 0.5 ? 'shard' : 'dot', spin: 8 }; }); }
  impact(x, y, z, c = '#fff', k = 1) { this.add({ x, y, z, g: 0, size: 0.2, grow: 5 * k, color: c, life: 0.32, shape: 'ring', fade: 1 }); this.add({ x, y, z, g: 0, size: 0.5 * k, grow: 1.5, color: '#fff', life: 0.14, shape: 'star', fade: 0.5, spin: 3 }); this.burst(Math.round(18 * k), () => { const a = Math.random() * TAU, e = Math.random() * 1.4, s = 4 + Math.random() * 7 * k; return { x, y, z, vx: Math.cos(a) * Math.cos(e) * s, vy: Math.sin(e) * s, vz: Math.sin(a) * Math.cos(e) * s, g: -4, drag: 2.4, size: 0.05 + Math.random() * 0.08, color: Math.random() < 0.5 ? c : '#fff', life: 0.5, shape: 'star' }; }); }
  petals(x, y, z, n = 40, c = ['#ffc4dc', '#ff9cc6', '#fff'], m = 1) { this.burst(n, () => { const a = Math.random() * TAU, s = 1 + Math.random() * 4; return { x, y: y + Math.random() * 2, z, vx: Math.cos(a) * s, vz: Math.sin(a) * s, vy: 2 + Math.random() * 5, g: -3, drag: 1.2, size: (0.1 + Math.random() * 0.1) * m, color: c[(Math.random() * c.length) | 0], life: 2 + Math.random(), shape: 'petal', spin: 4 * (Math.random() - 0.5) }; }); }
  confetti(x, y, z) { this.petals(x, y, z, 70, ['#ffe14f', '#ff7fb2', '#5cc6ee', '#fff', '#8fdc5e']); for (let i = 0; i < 14; i++) { const a = Math.random() * TAU; this.add({ x, y, z, vx: Math.cos(a) * 3, vz: Math.sin(a) * 3, vy: 6 + Math.random() * 4, g: -7, size: 0.22, color: '#ffe14f', life: 1.4, shape: 'star', spin: 6 }); } }
  // Hole-out eruption: inked stars and glints fountain out of the cup, petals follow. k is holeCall().hype.
  jackpot(x, y, z, k, c) {
    const up = 0.75 + k * 0.13, pal = [c, '#ffd83d', '#ffffff', '#ff7fb2', '#5ff4ff'], R = Math.random;
    this.burst(8 + k * 9, (i, u) => { const a = u * TAU * 2.4, s = 0.7 + R() * 1.5; return { x, y, z, vx: Math.cos(a) * s, vz: Math.sin(a) * s, vy: (3.4 + R() * 3) * up, g: -7.5, drag: 0.5, size: 0.075 + R() * 0.075 + k * 0.008, color: pal[i % (k ? 5 : 2)], life: 1 + R() * 0.6, shape: 'hero', spin: (R() - 0.5) * 8, fade: 0.18 }; });
    this.burst(6 + k * 8, () => { const a = R() * TAU, s = 0.4 + R() * 2.6; return { x, y: y + 0.1, z, vx: Math.cos(a) * s, vz: Math.sin(a) * s, vy: (2 + R() * 4.4) * up, g: -3.2, drag: 1.5, size: 0.1 + R() * 0.13, color: R() < 0.5 ? c : '#fff3b0', life: 0.7 + R() * 0.7, shape: 'glint', fade: 0.5 }; });
    if (k) this.petals(x, y, z, 10 + k * 12, ['#ffc4dc', '#ff9cc6', '#fff', c], 0.6);
  }
  update(dt, cam, wind) {
    for (const k in this.amb) { const a = this.amb[k]; a.u.cc.value.copy(cam.position); a.u.uOff.value.x += wind.x * dt * (k === 'rain' ? 1.2 : 0.8); a.u.uOff.value.y += wind.z * dt * (k === 'rain' ? 1.2 : 0.8); }
    this.amb.rain.m.visible = U.uRain.value > 0.02;
    let n = 0; const P = this.p;
    for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.t += dt; if (p.t >= p.life) { P[i] = P[P.length - 1]; P.pop(); } }
    for (const p of P) {
      const d = Math.exp(-p.drag * dt); p.vx *= d; p.vz *= d; p.vy = p.vy * d + p.g * dt; p.x += (p.vx + (p.shape === 'petal' ? wind.x * 0.3 : 0)) * dt; p.y += p.vy * dt; p.z += (p.vz + (p.shape === 'petal' ? wind.z * 0.3 : 0)) * dt; p.size += p.grow * dt; p.rot += p.spin * dt;
      const c = this.k.set(p.color), k = n * 4, l = (p.life - p.t) / p.life; this.a[k] = p.x; this.a[k + 1] = p.y; this.a[k + 2] = p.z; this.a[k + 3] = p.size; this.b[k] = p.rot; this.b[k + 1] = SHAPES[p.shape]; this.c[k] = c.r; this.c[k + 1] = c.g; this.c[k + 2] = c.b; this.c[k + 3] = Math.min(1, l / p.fade); n++;
    }
    this.g.instanceCount = n; for (const a of ['pa', 'pb', 'pc']) this.g.attributes[a].needsUpdate = true;
  }
}
