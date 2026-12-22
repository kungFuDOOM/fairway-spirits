// Cel-shading toolkit. Everything works in display (sRGB) space so palettes land exactly as authored.
import * as THREE from 'three';
THREE.ColorManagement.enabled = false;

export const THEMES = {
  sakura: {
    sun: [0.55, 0.7, 0.42], shade: '#8c86c9', rim: '#fff3d6', fog: '#f6d3e2', fogNear: 170, fogFar: 760, skyTop: '#2674de', skyMid: '#86cdfd', skyLow: '#ffd9e6',
    rough: ['#42a258', '#338e50'], fair: ['#94df5a', '#7dd04f'], green: ['#c0f581', '#aceb6e'], fringe: '#62c052', sand: ['#ffefbe', '#f3cb7c'], rock: ['#a89a94', '#8c7d80'], shore: '#d9c79a',
    water: ['#2390dc', '#55caf4', '#f0fcff'], line: '#235238', accent: '#ff7fb2', ink: '#2b1d3a',
  },
  cliff: {
    sun: [0.55, 0.6, 0.35], shade: '#6d7fae', rim: '#ffe7b0', fog: '#b9cbd8', fogNear: 120, fogFar: 620, skyTop: '#2c4470', skyMid: '#7a9cbe', skyLow: '#f3dcae',
    rough: ['#4f9160', '#407e57'], fair: ['#97d569', '#82c55d'], green: ['#bdee87', '#aae076'], fringe: '#6cb35e', sand: ['#fbe6ba', '#e6c891'], rock: ['#8d8596', '#6d6680'], shore: '#8d8596',
    water: ['#17648f', '#2b92b8', '#eefaff'], line: '#24453f', accent: '#ffd34d', ink: '#1d2036',
  },
  neon: {
    sun: [0.5, 0.72, 0.3], shade: '#5a4fb0', rim: '#8ff6ff', fog: '#3a2170', fogNear: 110, fogFar: 640, skyTop: '#0c0830', skyMid: '#33187a', skyLow: '#d23fa4',
    rough: ['#1b5674', '#174768'], fair: ['#33b196', '#2a9d85'], green: ['#5ff0b0', '#4bdc9f'], fringe: '#2f9e92', sand: ['#d8b6ff', '#a884e6'], rock: ['#5a4a96', '#41357a'], shore: '#6a4fb8',
    water: ['#1a1f86', '#3b3fd0', '#5ff4ff'], line: '#0e2747', accent: '#ff4fd8', ink: '#0d0626', neon: 1,
  },
};
export const col = (c) => new THREE.Color(c);

// Uniforms shared by every toon material.
export const U = {
  uTime: { value: 0 }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uShade: { value: col('#888') }, uRim: { value: col('#fff') },
  uFog: { value: col('#fff') }, uFogN: { value: 100 }, uFogF: { value: 600 }, uRain: { value: 0 }, uFlash: { value: 0 }, uWind: { value: new THREE.Vector2() }, uNeon: { value: 0 }, uPx: { value: 0.001 },
};
export function applyTheme(t) {
  U.uSun.value.set(...t.sun).normalize(); U.uShade.value.set(t.shade); U.uRim.value.set(t.rim); U.uFog.value.set(t.fog); U.uFogN.value = t.fogNear; U.uFogF.value = t.fogFar; U.uNeon.value = t.neon ? 1 : 0;
}

export const GLSL = /* glsl */ `
uniform float uTime,uFogN,uFogF,uRain,uFlash,uNeon,uPx; uniform vec3 uSun,uShade,uRim,uFog; uniform vec2 uWind;
float h21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec3 wx(vec3 c,float fogD){ // weather + aerial perspective
  float g=dot(c,vec3(.3,.55,.15)); c=mix(c,mix(vec3(g),c,.72)*vec3(.72,.78,.9),uRain*.75);
  vec3 fc=mix(uFog,uFog*vec3(.55,.6,.72),uRain*.8);
  float f=smoothstep(uFogN*(1.-uRain*.55),uFogF*(1.-uRain*.4),fogD); c=mix(c,fc,f*.92);
  return c+uFlash*vec3(.55,.6,.7);
}`;

// Generic toon material: vertex colours * colour, 2.5 bands, rim, optional sway/emissive/map.
export function toon(o = {}) {
  const d = {};
  if (o.vc) d.VC = 1; if (o.map) d.MAP = 1; if (o.sway) d.SWAY = 1; if (o.dapple) d.DAPPLE = 1; if (o.spec) d.SPEC = 1; if (o.grow) d.GROW = 1;
  return new THREE.ShaderMaterial({
    defines: d, side: o.side ?? THREE.FrontSide, transparent: !!o.transparent, depthWrite: o.depthWrite ?? true,
    uniforms: { ...U, ...(o.shade ? { uShade: { value: col(o.shade) } } : {}), uCol: { value: col(o.color ?? '#fff') }, uEm: { value: o.em ?? 0 }, uMap: { value: o.map ?? null }, uRimK: { value: o.rim ?? 0.35 }, uAlpha: { value: o.alpha ?? 1 }, uHit: { value: 0 } },
    vertexShader: /* glsl */ `${GLSL}
      varying vec3 vN,vW,vC;varying vec2 vUv;varying float vEm;
      #ifdef VC
      attribute vec3 color;
      #endif
      attribute float em;
      void main(){ vUv=uv; vec3 p=position; vec3 n=normal; vC=vec3(1.); vEm=0.;
      #ifdef VC
        vC=color; vEm=em;
      #endif
      mat4 m=modelMatrix;
      #ifdef USE_INSTANCING
        m=modelMatrix*instanceMatrix;
        #ifdef USE_INSTANCING_COLOR
          vC*=instanceColor;
        #endif
      #endif
      vec4 w=m*vec4(p,1.); vN=normalize(mat3(m)*n);
      #ifdef SWAY
        float k=max(0.,position.y-1.)*.012; float ph=dot(w.xz,vec2(.13,.17));
        w.xz+=uWind*k*(.75+.5*sin(uTime*2.1+ph))+vec2(sin(uTime*1.7+ph),cos(uTime*1.3+ph))*k*.8;
      #endif
      vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: /* glsl */ `${GLSL}
      uniform vec3 uCol;uniform float uEm,uRimK,uAlpha,uHit;uniform sampler2D uMap;varying vec3 vN,vW,vC;varying vec2 vUv;varying float vEm;
      void main(){ vec3 N=normalize(vN); if(!gl_FrontFacing)N=-N; vec3 V=normalize(cameraPosition-vW); vec3 b=uCol*vC; float a=uAlpha;
      #ifdef MAP
        vec4 t=texture2D(uMap,vUv); b*=t.rgb; a*=t.a; if(a<.02)discard;
      #endif
      float l=dot(N,uSun)*.5+.5;
      #ifdef DAPPLE
        l+=(vn(vW.xz*2.3+vW.y*1.9)-.5)*.34+(vn(vW.zy*5.1+vW.x*2.)-.5)*.14;
      #endif
      float e=max(uEm,vEm);
      float aa=clamp(fwidth(l)*.8,.002,.03); // steps stay about a pixel wide at any distance
      float s1=smoothstep(.485-aa,.485+aa,l), s2=smoothstep(.815-aa,.815+aa,l), s0=smoothstep(.22-aa,.22+aa,l);
      vec3 c=mix(b*uShade,b,s1); c=mix(c*mix(vec3(.8,.78,.92),vec3(1.),s0),c,s1); c=mix(c,min(b*1.13+.045,vec3(1.)),s2);
      float fr=1.-max(dot(N,V),0.),ra=clamp(fwidth(fr),.004,.05); float rim=smoothstep(.68-ra,.68+ra,fr)*step(.35,l+uNeon*.3); c=mix(c,uRim,rim*uRimK*mix(.55,1.15,s1)); // thin edge light, strongest on the sunny side
      #ifdef SPEC
        vec3 H=normalize(uSun+V); c+=smoothstep(.93,.95,max(dot(N,H),0.))*.55;
      #endif
      c=mix(c,b,clamp(e,0.,1.)); c=mix(c,vec3(1.),uHit);
      vec3 o=wx(c,length(cameraPosition-vW)); o=mix(o,b*(1.+max(0.,e-1.)*.5),clamp(e,0.,1.)*.8);
      gl_FragColor=vec4(o,a); }`,
  });
}

// Inverted-hull ink line, roughly constant in screen space with a world-space cap.
export function ink(o = {}) {
  const d = {}; if (o.sway) d.SWAY = 1;
  return new THREE.ShaderMaterial({
    defines: d, side: THREE.BackSide,
    uniforms: { ...U, uInk: { value: col(o.color ?? '#2b1d3a') }, uW: { value: o.w ?? 2.2 }, uMax: { value: o.max ?? 0.12 } },
    vertexShader: /* glsl */ `${GLSL}
      uniform float uW,uMax;varying vec3 vW;
      void main(){ mat4 m=modelMatrix;
      #ifdef USE_INSTANCING
        m=modelMatrix*instanceMatrix;
      #endif
      vec4 w=m*vec4(position,1.); vec3 n=normalize(mat3(m)*normal);
      #ifdef SWAY
        float k=max(0.,position.y-1.)*.012; float ph=dot(w.xz,vec2(.13,.17));
        w.xz+=uWind*k*(.75+.5*sin(uTime*2.1+ph))+vec2(sin(uTime*1.7+ph),cos(uTime*1.3+ph))*k*.8;
      #endif
      float dist=length(cameraPosition-w.xyz); w.xyz+=n*min(uMax,dist*uPx*uW); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: /* glsl */ `${GLSL} uniform vec3 uInk;varying vec3 vW; void main(){ gl_FragColor=vec4(wx(uInk,length(cameraPosition-vW)),1.); }`,
  });
}

// Mesh + ink child sharing geometry.
export function inked(geo, mat, w = 2.2, max = 0.05, color) {
  const g = new THREE.Mesh(geo, mat), o = new THREE.Mesh(geo, ink({ w, max, color })); g.add(o); g.userData.ink = o; return g;
}

// Merge geometries with per-part colour / emissive. parts: [{g, c, e, m(Matrix4)|p,r,s}]
export function merge(parts) {
  let nv = 0, ni = 0; const L = [];
  for (const q of parts) {
    let g = q.g; const m = q.m || new THREE.Matrix4().compose(new THREE.Vector3(...(q.p || [0, 0, 0])), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(q.r || [0, 0, 0]))), typeof q.s === 'number' ? new THREE.Vector3(q.s, q.s, q.s) : new THREE.Vector3(...(q.s || [1, 1, 1])));
    g = g.clone().applyMatrix4(m); if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]);
    if (m.determinant() < 0) { const ix = g.index; for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i); ix.setX(i, ix.getX(i + 1)); ix.setX(i + 1, a); } }
    L.push([g, col(q.c || '#fff'), q.e || 0, q.c2 ? col(q.c2) : null]); nv += g.attributes.position.count; ni += g.index.count;
  }
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), C = new Float32Array(nv * 3), E = new Float32Array(nv), T = new Float32Array(nv * 2), I = new Uint32Array(ni);
  let v = 0, k = 0;
  for (const [g, c, e, c2] of L) {
    const p = g.attributes.position, n = g.attributes.normal; g.computeBoundingBox(); const b = g.boundingBox;
    P.set(p.array, v * 3); N.set(n.array, v * 3); if (g.attributes.uv) T.set(g.attributes.uv.array, v * 2);
    for (let i = 0; i < p.count; i++) { let cc = c; if (c2) cc = c2.clone().lerp(c, (p.getY(i) - b.min.y) / (b.max.y - b.min.y || 1)); C[(v + i) * 3] = cc.r; C[(v + i) * 3 + 1] = cc.g; C[(v + i) * 3 + 2] = cc.b; E[v + i] = e; }
    for (let i = 0; i < g.index.count; i++) I[k + i] = g.index.array[i] + v;
    v += p.count; k += g.index.count;
  }
  const o = new THREE.BufferGeometry();
  o.setAttribute('position', new THREE.BufferAttribute(P, 3)); o.setAttribute('normal', new THREE.BufferAttribute(N, 3)); o.setAttribute('color', new THREE.BufferAttribute(C, 3)); o.setAttribute('em', new THREE.BufferAttribute(E, 1)); o.setAttribute('uv', new THREE.BufferAttribute(T, 2)); o.setIndex(new THREE.BufferAttribute(I, 1));
  return o;
}
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
}
// Camera-facing ribbon (trails, arcs).
export class Ribbon {
  constructor(max, o = {}) {
    this.max = max; const g = (this.geo = new THREE.BufferGeometry());
    this.pos = new Float32Array(max * 6); this.nxt = new Float32Array(max * 6); this.side = new Float32Array(max * 2); this.u = new Float32Array(max * 2);
    const ix = new Uint16Array((max - 1) * 6);
    for (let i = 0; i < max; i++) { this.side[i * 2] = 1; this.side[i * 2 + 1] = -1; if (i < max - 1) ix.set([i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2], i * 6); }
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('nxt', new THREE.BufferAttribute(this.nxt, 3)); g.setAttribute('side', new THREE.BufferAttribute(this.side, 1)); g.setAttribute('u', new THREE.BufferAttribute(this.u, 1)); g.setIndex(new THREE.BufferAttribute(ix, 1));
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, depthTest: o.depthTest ?? true, side: THREE.DoubleSide, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: { ...U, uCol: { value: col(o.color || '#fff') }, uCol2: { value: col(o.color2 || o.color || '#fff') }, uW: { value: o.w || 4 }, uMin: { value: o.min || 0.02 }, uDash: { value: o.dash || 0 }, uA: { value: o.alpha ?? 1 }, uFade: { value: o.fade ? 1 : 0 }, uEdge: { value: col(o.ink || '#000') }, uEdgeK: { value: o.ink ? 1 : 0 } },
      vertexShader: `${GLSL} attribute vec3 nxt;attribute float side,u;uniform float uW,uMin,uFade;varying float vU,vS;
        void main(){ vU=u;vS=side; vec4 a=viewMatrix*vec4(position,1.),b=viewMatrix*vec4(nxt,1.); vec2 d=b.xy/max(.1,-b.z)-a.xy/max(.1,-a.z); d=length(d)>1e-6?normalize(d):vec2(1,0);
        float w=max(uMin,-a.z*uPx*uW)*(uFade>.5?mix(.15,1.,u):1.); a.xy+=vec2(-d.y,d.x)*side*w; gl_Position=projectionMatrix*a; }`,
      fragmentShader: `${GLSL} uniform vec3 uCol,uCol2,uEdge;uniform float uDash,uA,uFade,uEdgeK;varying float vU,vS;
        void main(){ float a=uA; if(uDash>0.){ float f=fract(vU*uDash-uTime*1.6); a*=smoothstep(0.,.08,f)*(1.-smoothstep(.58,.66,f)); } if(uFade>.5)a*=vU*vU; vec3 c=mix(uCol2,uCol,smoothstep(.35,.6,1.-abs(vS))); c=mix(c,uEdge,uEdgeK*smoothstep(.72,.8,abs(vS))*.85); a*=smoothstep(1.,mix(.8,.93,uEdgeK),abs(vS)); if(a<.01)discard; gl_FragColor=vec4(c,a); }`,
    });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = o.order ?? 5; this.set([]);
  }
  set(p) { // flat xyz array
    const n = Math.min(this.max, p.length / 3); this.mesh.visible = n > 1; if (n < 2) return;
    const off = p.length / 3 - n;
    for (let i = 0; i < n; i++) {
      const a = (i + off) * 3, b = Math.min(i + 1, n - 1) + off, B = b * 3;
      for (let s = 0; s < 2; s++) {
        const k = i * 6 + s * 3; this.pos[k] = p[a]; this.pos[k + 1] = p[a + 1]; this.pos[k + 2] = p[a + 2];
        if (i < n - 1) { this.nxt[k] = p[B]; this.nxt[k + 1] = p[B + 1]; this.nxt[k + 2] = p[B + 2]; } else { this.nxt[k] = 2 * p[a] - p[a - 3]; this.nxt[k + 1] = 2 * p[a + 1] - p[a - 2]; this.nxt[k + 2] = 2 * p[a + 2] - p[a - 1]; }
        this.u[i * 2 + s] = i / (n - 1);
      }
    }
    this.geo.setDrawRange(0, (n - 1) * 6); for (const a of ['position', 'nxt', 'u']) this.geo.attributes[a].needsUpdate = true;
  }
}
