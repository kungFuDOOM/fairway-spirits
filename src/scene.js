// Builds the visible hole: terrain, water, trees, props, decals.
import * as THREE from 'three';
import { THEMES, U, GLSL, applyTheme, toon, ink, inked, merge, col, canvasTex, Ribbon } from './gfx.js';
import { makeSky } from './sky.js';
import { CELL } from './terrain.js';
import { rng, smooth, lerp, hyp, fbm, noise, TAU, clamp, backOut } from './util.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const cyl = (a, b, h, n = 8) => new THREE.CylinderGeometry(a, b, h, n);
const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);

// ---------- terrain material ----------
function terrainMat(T, th, shadowTex) {
  const N = T.nx * T.nz, d = new Uint16Array(N * 4), hf = THREE.DataUtils.toHalfFloat;
  for (let i = 0; i < N; i++) { d[i * 4] = hf(clamp(T.fair[i], -90, 200)); d[i * 4 + 1] = hf(clamp(T.green[i], -90, 200)); d[i * 4 + 2] = hf(clamp(T.sand[i], -90, 200)); d[i * 4 + 3] = hf(clamp(T.water[i], -90, 200)); }
  const tex = new THREE.DataTexture(d, T.nx, T.nz, THREE.RGBAFormat, THREE.HalfFloatType); tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true;
  const c = (k) => ({ value: col(k) }), v4 = (n) => ({ value: Array.from({ length: n }, () => new THREE.Vector4(0, 0, 0, 0)) });
  return new THREE.ShaderMaterial({
    defines: th.neon ? { NEON: 1 } : {},
    uniforms: {
      ...U, uSdf: { value: tex }, uShad: { value: shadowTex }, uOrg: { value: new THREE.Vector4(T.x0, T.z0, (T.nx - 1) * CELL, (T.nz - 1) * CELL) }, uRes: { value: new THREE.Vector2(T.nx, T.nz) },
      cR1: c(th.rough[0]), cR2: c(th.rough[1]), cF1: c(th.fair[0]), cF2: c(th.fair[1]), cG1: c(th.green[0]), cG2: c(th.green[1]), cFr: c(th.fringe), cS1: c(th.sand[0]), cS2: c(th.sand[1]), cK1: c(th.rock[0]), cK2: c(th.rock[1]), cSh: c(th.shore), cL: c(th.line), cA: c(th.accent),
      uBk: v4(8), uPt: v4(6), uDc: v4(4), uDcC: { value: Array.from({ length: 4 }, () => new THREE.Vector4(1, 1, 1, 0)) }, uOb: { value: T.hole.ob }, uLevel: { value: T.level }, uGrid: { value: 0 }, uBurst: { value: new THREE.Vector4(0, 0, -9, 0) }, uBurstC: { value: col('#fff') }, uPin: { value: new THREE.Vector2(T.pin.x, T.pin.z) },
    },
    vertexShader: `${GLSL} varying vec3 vW,vN; void main(){ vW=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
    fragmentShader: /* glsl */ `${GLSL}
      uniform sampler2D uSdf,uShad;uniform vec4 uOrg;uniform vec2 uRes,uPin;uniform vec3 cR1,cR2,cF1,cF2,cG1,cG2,cFr,cS1,cS2,cK1,cK2,cSh,cL,cA;uniform vec4 uBk[8],uPt[6],uDc[4],uDcC[4];uniform float uOb,uLevel,uGrid;uniform vec4 uBurst;uniform vec3 uBurstC;varying vec3 vW,vN;
      float edge(float s,float w){ float f=fwidth(s)*.75+.0001; return 1.-smoothstep(w-f,w+f,abs(s)); }
      float fill(float s){ float f=fwidth(s)*.75+.0001; return 1.-smoothstep(-f,f,s); }
      void main(){ vec2 p=vW.xz; vec2 uv=((p-uOrg.xy)/uOrg.zw*(uRes-1.)+.5)/uRes; vec4 s=texture2D(uSdf,uv); vec3 N=normalize(vN); float dist=length(cameraPosition-vW);
      float nearK=1.-smoothstep(25.,70.,dist);
      float n1=vn(p*.07),n2=vn(p*.5+7.);
      // rough: painterly tone patches + tufts
      vec3 c=mix(cR1,cR2,smoothstep(.48,.52,n1+(n2-.5)*.25)); c=mix(c,cR1*1.12,smoothstep(.78,.8,vn(p*.21+3.))*.6);
      { vec2 q=p*1.15; vec2 i=floor(q),f=fract(q)-.5; float r=h21(i); f+=(vec2(r,h21(i+4.))-.5)*.5; float bl=smoothstep(.055,.02,abs(abs(f.x)-(f.y+.16)*.42))*step(-.16,f.y)*step(f.y,.18*r+.06); c=mix(c,mix(cL,cR1*1.3,step(.45,r)),bl*.55*nearK); }
      // sculpted relief: exaggerate slope for a cel read
      float relief=dot(normalize(vec3(N.x*2.2,N.y,N.z*2.2)),uSun)*.5+.5;
      float g=s.g,fw=s.r;
      // overgrowth patches
      float pt=1e3; for(int i=0;i<6;i++){ vec4 b=uPt[i]; if(b.w>.01)pt=min(pt,length(p-b.xy)-b.z*b.w+(n2-.5)*2.2); }
      // fairway stripes
      float st=step(.5,fract((p.y+p.x*.45)/15.)); vec3 fc=mix(cF1,cF2,st); fc*=1.+(vn(p*2.7)-.5)*.05*nearK;
      float ff=fill(fw); c=mix(c,mix(cR1,cF2,.42),fill(fw-1.5)); c=mix(c,fc,ff); c=mix(c,cL,edge(fw,.09)*.75*(1.-smoothstep(90.,260.,dist)));
      vec3 jc=mix(cR2*.74,cR1*.8,step(.5,vn(p*1.6))); c=mix(c,jc,fill(pt)); c=mix(c,cL*.7,edge(pt,.12)*step(pt,50.));
      // fringe + green
      c=mix(c,cFr,fill(g-1.7)); vec2 ck=floor((p+vec2(p.y,-p.x)*.35)/2.6); vec3 gc=mix(cG1,cG2,mod(ck.x+ck.y,2.)); c=mix(c,gc,fill(g)); c=mix(c,cL,edge(g,.06)*.6); c=mix(c,vec3(1.),edge(g-.12,.035)*.45);
      // sand (static + summoned)
      float sd=s.b, wob=(vn(p*.9)-.5)*1.1; float bg=0.; for(int i=0;i<8;i++){ vec4 b=uBk[i]; if(b.w>.01){ float q=length(p-b.xy)-b.z*b.w+wob*b.w*.5; if(q<sd){sd=q;bg=b.w;} } }
      float sf=fill(sd); vec3 sc=mix(cS1,cS2,smoothstep(.55,.6,sin((p.x*.8+p.y*1.4+sin(p.x*.9)*.8)*2.6)*.5+.5)*.55*smoothstep(0.,-1.6,sd)*(1.-smoothstep(40.,120.,dist)));
      float lip=dot(N.xz,uSun.xz); sc=mix(sc,cS2*uShade*1.15,fill(sd+.55)<.5&&lip>.0?1.:0.); c=mix(c,sc,sf); c=mix(c,cL,edge(sd,.11)*.85*step(sd,20.));
      // shore + rock
      float wet=smoothstep(uLevel+.42,uLevel+.3,vW.y); c=mix(c,cSh,wet*(1.-sf)); c=mix(c,cL,edge(vW.y-uLevel-.36,.05)*.5*(1.-sf)*(1.-smoothstep(60.,140.,dist)));
      float rk=smoothstep(.76,.72,N.y+(n2-.5)*.16); vec3 kc=mix(cK1,cK2,smoothstep(.45,.55,fract(vW.y*.27+vn(p*.3)*1.1))); kc=mix(kc,cL,edge(fract(vW.y*.27+vn(p*.3)*1.1)-.5,.035)*.6); c=mix(c,kc,rk);
      c=mix(c,cSh*.6,smoothstep(uLevel,uLevel-1.2,vW.y));
      // out-of-bounds paint
      float ob=min(fw,g)-uOb; c=mix(c,vec3(1.),edge(ob,.16)*step(.35,fract((p.x+p.y)*.16))*.85); c=mix(c,c*.86,step(0.,ob));
      // light
      float l=dot(N,uSun)*.5+.5; float lit=smoothstep(.55,.58,mix(l,relief,.65)+(n2-.5)*.05);
      float ts=texture2D(uShad,(p-uOrg.xy)/uOrg.zw).r; float sh=smoothstep(.44,.56,ts+(vn(p*2.2)-.5)*.16);
      for(int i=0;i<6;i++){ vec4 b=uPt[i]; if(b.w>.01){ vec2 o=p-b.xy+uSun.xz/uSun.y*4.5; sh=max(sh,fill(length(o)-b.z*.72*b.w+(n2-.5)*2.)); } }
      c=mix(c*mix(vec3(1.),uShade,.62),c,lit); c=mix(c,c*mix(vec3(1.),uShade,.7),sh*mix(.55,1.,lit));
      #ifdef NEON
        c=mix(c,vec3(1.,.42,.88),edge(fw,.1)*.9); c+=vec3(.9,.2,.75)*exp(-abs(fw)*1.5)*.32*step(fw,30.); c=mix(c,vec3(.55,1.,.95),edge(g,.1)); c+=vec3(.2,.9,.9)*exp(-abs(g)*1.1)*.3;
        vec2 gr=abs(fract(p/12.)-.5); float gl=1.-smoothstep(0.,fwidth(p.x/12.)*1.4+.004,min(gr.x,gr.y)); c+=vec3(.1,.55,.75)*gl*.32*step(1.,min(fw,g))*(1.-rk);
        c+=vec3(1.,.5,.95)*edge(sd,.12)*.7*step(sd,20.);
      #endif
      // rain sheen
      float pd=smoothstep(.6,.64,vn(p*.33+20.))*uRain*step(.9,N.y)*(1.-sf); c=mix(c,mix(uFog,vec3(1.),.3),pd*.22);
      vec3 o=wx(c,dist);
      // green slope flow (putting aid)
      if(uGrid>.01&&g<.5){ vec2 q=p/1.1; vec2 id=floor(q),f=fract(q)-.5; float sl=length(N.xz); vec2 dr=sl>1e-4?N.xz/sl:vec2(0,1); float al=dot(f,dr),ac=dot(f,vec2(-dr.y,dr.x)); float ph=fract(uTime*(.25+sl*14.)+h21(id)); float a=(1.-smoothstep(.035,.06,abs(ac)))*smoothstep(.2,.0,abs(al-(ph-.5)*.6))*smoothstep(.004,.012,sl)*sin(ph*3.14159); vec3 hc=mix(vec3(.55,1.,1.),vec3(1.,.35,.25),smoothstep(.015,.06,sl)); o=mix(o,hc,a*uGrid*.95); }
      // target decals
      for(int i=0;i<4;i++){ vec4 d=uDc[i],k=uDcC[i]; if(k.w<.01)continue; vec2 q=p-d.xy; float r=length(q),R=d.z; if(r>R*1.7)continue; float an=atan(q.y,q.x);
        float ring=edge(r-R,max(.1,R*.045)),ds=step(.3,fract(an*1.27324*1.+uTime*.35)); float in_=edge(r-R*.55,max(.05,R*.022)); float pul=fract(uTime*.8); float pr=edge(r-R*pul,max(.05,R*.03))*(1.-pul);
        float cr=(step(abs(q.x),R*.03)+step(abs(q.y),R*.03))*step(R*.8,r)*step(r,R*1.35); float a=d.w<.5?max(max(ring*ds,in_*.7),pr*.8):max(ring,max(cr,in_*ds)); a=max(a,step(r,R)*.13); o=mix(o,k.rgb,clamp(a,0.,1.)*k.w); }
      // hole-out shockwave: inked rings that race out from the cup and thin to nothing (they hug the green, so nothing z-fights)
      if(uBurst.w>0.){ vec2 q=p-uBurst.xy; float r=length(q),t=uTime-uBurst.z; if(t<1.5&&r<uBurst.w*1.2){ float an=atan(q.y,q.x)*1.27324; float pop=clamp(t/.26,0.,1.);
        if(pop<1.){ float sp=abs(fract(an*1.5)-.5)*2.; o=mix(o,vec3(1.),fill(r-uBurst.w*.42*(1.-pop*pop)*mix(.35,1.,sp*sp))); }
        for(int j=0;j<3;j++){ float u=(t-float(j)*.15)/.85; if(u<=0.||u>=1.)continue; float e=1.-(1.-u)*(1.-u)*(1.-u),R=uBurst.w*e*(1.-.17*float(j)); if(j==0)R*=1.+.09*(abs(fract(an*2.)-.5)*4.-1.)*(1.-u);
          float w=uBurst.w*(j==1?.026:.052)*(1.-u),d=abs(r-R); o=mix(o,cL*.55,fill(d-w-.03)); o=mix(o,j==1?vec3(1.):uBurstC,fill(d-w)); o=mix(o,vec3(1.),fill(d-w*.36)); } } }
      gl_FragColor=vec4(o,1.); }`,
  });
}

function waterMat(T, th, sdf, sea) {
  const c = (k) => ({ value: col(k) });
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: !!sea,
    uniforms: { ...U, uSdf: { value: sdf }, uOrg: { value: new THREE.Vector4(T.x0, T.z0, (T.nx - 1) * CELL, (T.nz - 1) * CELL) }, uRes: { value: new THREE.Vector2(T.nx, T.nz) }, a: c(th.water[0]), b: c(th.water[1]), f: c(th.water[2]), uSea: { value: sea ? 1 : 0 }, uRp: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, -9, 0)) } },
    vertexShader: `${GLSL} uniform float uSea; varying vec3 vW; varying float vH; void main(){ vec4 w=modelMatrix*vec4(position,1.); vH=0.; if(uSea>.5){ vH=sin(w.x*.09+uTime*1.1)*.35+sin(w.z*.13-uTime*1.4+w.x*.05)*.3; w.y+=vH*(1.+uRain); } vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `${GLSL} uniform sampler2D uSdf;uniform vec4 uOrg;uniform vec2 uRes;uniform vec3 a,b,f;uniform float uSea;uniform vec4 uRp[4];varying vec3 vW;varying float vH;
      vec2 cell(vec2 p){ vec2 i=floor(p),q=fract(p); float m=9.,m2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 o=vec2(x,y); float h=h21(i+o); vec2 r=o+.5+.42*sin(uTime*.7+6.28*vec2(h,h21(i+o+9.)))-q; float d=dot(r,r); if(d<m){m2=m;m=d;}else if(d<m2)m2=d; } return vec2(sqrt(m),sqrt(m2)); }
      void main(){ vec2 p=vW.xz; vec2 q=(p-uOrg.xy)/uOrg.zw; float w=-40.; vec2 cq=clamp(q,0.,1.); w=texture2D(uSdf,(cq*(uRes-1.)+.5)/uRes).a; float outk=length((q-cq)*uOrg.zw); w-=outk;
      float dist=length(cameraPosition-vW); float sc=uSea>.5?.16:.42; vec2 d=cell(p*sc+uWind*uTime*.03*0.+vec2(uTime*.06,uTime*.09)); float ln=1.-smoothstep(.05,.09,d.y-d.x);
      float k=smoothstep(.45,.5,vn(p*.06+uTime*.05)); vec3 c=mix(a,b,k*.55); c=mix(c,b*1.12,(1.-smoothstep(.2,.24,d.x))*.5*(1.-smoothstep(80.,220.,dist))); c=mix(c,f,ln*(.55-.3*uNeon)*(1.-smoothstep(90.,300.,dist)));
      c=mix(c,b*1.15,smoothstep(.3,.5,vH)*.5); c=mix(c,min(b*1.12+.04,vec3(1.)),smoothstep(7.,1.5,-w)*.42); // shallows
      float gl=step(.9,vn(vec2(p.x*.5+uTime*.22,p.y*2.3-uTime*.1)))*step(.55,vn(p*.11-uTime*.07)); c=mix(c,f,gl*.6*smoothstep(10.,26.,dist)*(1.-smoothstep(130.,320.,dist))); // flat sun glints
      // shore foam: breathing bands
      float s=-w+(vn(p*.8+uTime*.3)-.5)*1.1; float fo=1.-smoothstep(1.,1.15,s-1.+sin(uTime*1.3+p.x*.1)*.25); float bd=1.-smoothstep(.12,.2,abs(s-3.2-sin(uTime*.9+p.y*.1)*.6)); c=mix(c,f,clamp(fo+bd*.7,0.,1.)*mix(.92,.6,uNeon));
      if(uSea>.5){ float s3=1.-smoothstep(.2,.34,abs(s-6.5-sin(uTime*.7)*1.2)); c=mix(c,f,s3*.45); }
      for(int i=0;i<4;i++){ float t=uTime-uRp[i].z; if(t<0.||t>3.)continue; float r=length(p-uRp[i].xy); for(int j=0;j<3;j++){ float R=t*3.4-float(j)*1.1; if(R>0.)c=mix(c,f,(1.-smoothstep(.08,.16,abs(r-R)))*(1.-t/3.)); } }
      vec2 rq=p*1.4; vec2 ri=floor(rq); float rt=fract(uTime*1.3+h21(ri)); c=mix(c,f,(1.-smoothstep(.03,.07,abs(length(fract(rq)-.5)-rt*.45)))*uRain*(1.-rt)*(1.-smoothstep(30.,90.,dist)));
      gl_FragColor=vec4(wx(c,dist),uSea>.5?1.:.93); }`,
  });
}

// ---------- vegetation ----------
function blob(r, detail, seed, amp = 0.16) {
  const g = new THREE.IcosahedronGeometry(r, detail), p = g.attributes.position, n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) / r, y = p.getY(i) / r, z = p.getZ(i) / r; const k = 1 + amp * (noise(x * 2.6 + seed, y * 2.6 + z * 1.9) + 0.5 * noise(z * 5 + seed, x * 5 + y * 4)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * (y < -0.2 ? 0.72 : 1), p.getZ(i) * k); n.setXYZ(i, x, y, z); }
  return g;
}
function limb(pts, r0, r1, n = 7) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), g = new THREE.TubeGeometry(c, 8, 1, n, false), p = g.attributes.position;
  for (let i = 0; i <= 8; i++) { const q = c.getPointAt(i / 8), R = lerp(r0, r1, i / 8); for (let j = 0; j <= n; j++) { const k = i * (n + 1) + j; p.setXYZ(k, q.x + (p.getX(k) - q.x) * R, q.y + (p.getY(k) - q.y) * R, q.z + (p.getZ(k) - q.z) * R); } }
  return g;
}
function treeGeo(kind, hi) {
  const D = hi ? 3 : 1, P = [];
  if (kind === 'sakura' || kind === 'neon') {
    const N = kind === 'neon', bark = N ? '#2c1b66' : '#6b4550', bark2 = N ? '#5a3fc0' : '#8c5f62';
    const c = N ? [['#ff62d6', '#9b2fd0'], ['#ff8be6', '#b23be0'], ['#c95cff', '#6a2bc4']] : [['#ffb9d6', '#f07fb0'], ['#ffd0e3', '#f594bf'], ['#ff9fc8', '#e36fa6']];
    P.push({ g: limb([[0, -0.4, 0], [0.18, 1.3, 0.05], [-0.12, 2.7, 0], [0.1, 4.4, 0.1]], 0.42, 0.2), c: bark2, c2: bark });
    if (hi) { P.push({ g: limb([[0, 2.2, 0], [1.1, 3.2, 0.3], [2, 4.4, 0.5]], 0.19, 0.08, 5), c: bark2 }); P.push({ g: limb([[-0.05, 2.5, 0], [-1, 3.5, -0.5], [-1.9, 4.6, -0.7]], 0.17, 0.08, 5), c: bark2 }); }
    const B = [[0, 5.9, 0, 2.05, 0], [1.95, 5.0, 0.6, 1.5, 1], [-1.85, 5.2, -0.6, 1.55, 2], [0.3, 4.9, 1.75, 1.4, 1], [-0.4, 5.1, -1.8, 1.45, 0]];
    for (const [x, y, z, r, k] of hi ? B : B.slice(0, 3)) P.push({ g: blob(r, D, x * 3 + y), p: [x, y, z], c: c[k][0], c2: c[k][1], e: N ? 0.42 : 0 });
  } else if (kind === 'pine') {
    P.push({ g: limb([[0, -0.4, 0], [0.05, 2, 0], [0, 7, 0]], 0.32, 0.1), c: '#7a5444', c2: '#5c3c38' });
    for (let i = 0; i < 4; i++) { const g = new THREE.ConeGeometry(2.4 - i * 0.48, 2.9 - i * 0.2, hi ? 14 : 7, hi ? 2 : 1), p = g.attributes.position; if (hi) for (let j = 0; j < p.count; j++) { const a = Math.atan2(p.getZ(j), p.getX(j)), k = 1 + 0.13 * Math.sin(a * 7 + i * 2); if (p.getY(j) < 1.2) p.setXYZ(j, p.getX(j) * k, p.getY(j) - 0.12 * Math.sin(a * 7 + i), p.getZ(j) * k); } P.push({ g, p: [0, 2.9 + i * 1.65, 0], r: [0, i, 0], c: '#4fa873', c2: '#256b5c' }); }
  } else if (kind === 'pine2') { // wind-swept matsu
    P.push({ g: limb([[0, -0.4, 0], [0.5, 1.6, 0.1], [-0.2, 3.2, 0], [0.7, 5, 0]], 0.36, 0.14), c: '#8a6150', c2: '#5f4240' }); if (hi) P.push({ g: limb([[0, 2.9, 0], [-1, 3.6, 0.3], [-1.9, 4, 0.4]], 0.16, 0.08, 5), c: '#7a5444' });
    for (const [x, y, z, r] of [[0.9, 5.4, 0, 1.75], [-1.7, 4.3, 0.4, 1.3], [1.9, 4.3, -0.7, 1.15], [0.1, 4.7, 1.3, 1.1]]) P.push({ g: blob(r, D, x + y), p: [x, y, z], s: [1.15, 0.46, 1.05], c: '#5fae72', c2: '#2c7362' });
  } else if (kind === 'neon2') { // crystal cypress
    P.push({ g: limb([[0, -0.4, 0], [0, 3, 0], [0, 7, 0]], 0.3, 0.1), c: '#3a2690' });
    for (let i = 0; i < 4; i++) P.push({ g: new THREE.ConeGeometry(2.1 - i * 0.42, 2.8, 6), p: [0, 4 + i * 1.6, 0], r: [0, i * 0.5, 0], c: '#45e6e0', c2: '#2a55c8', e: 0.35 });
  } else {
    for (let i = 0; i < 5; i++) { const a = i * 1.256, x = Math.cos(a) * 0.55, z = Math.sin(a) * 0.55, h = 8 + (i % 3); P.push({ g: limb([[x, -0.3, z], [x * 1.2, h * 0.5, z * 1.2], [x * 2.4, h, z * 2.4]], 0.12, 0.07, 5), c: '#7dffb0', c2: '#22a07c', e: 0.45 }); P.push({ g: blob(0.85, hi ? 2 : 1, i), p: [x * 2.3, h - 0.6, z * 2.3], s: [1, 1.5, 1], c: '#5dffc0', c2: '#1a9c8c', e: 0.3 }); }
  }
  return merge(P);
}
const geoCache = {};
const tg = (k, hi) => (geoCache[k + hi] ||= treeGeo(k, hi));

const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = V(0, 1, 0), S3 = V(1, 1, 1), P3 = V(0, 0, 0);
const setInst = (m, i, x, y, z, rot, sx, sy = sx) => { M4.compose(P3.set(x, y, z), Q.setFromAxisAngle(UP, rot), S3.set(sx, sy, sx)); m.setMatrixAt(i, M4); };

// ---------- props ----------
function torii(neon, s = 1) {
  const c = neon ? '#ff4fd8' : '#e8483f', k = neon ? '#3df6ff' : '#3a2438', e = neon ? 1 : 0;
  return merge([
    { g: cyl(0.3, 0.36, 7, 12), p: [-3.4, 3.5, 0], r: [0, 0, -0.045], c, e }, { g: cyl(0.3, 0.36, 7, 12), p: [3.4, 3.5, 0], r: [0, 0, 0.045], c, e },
    { g: cyl(0.46, 0.5, 0.8, 12), p: [-3.56, 0.3, 0], c: k, e }, { g: cyl(0.46, 0.5, 0.8, 12), p: [3.56, 0.3, 0], c: k, e },
    { g: box(8, 0.42, 0.4), p: [0, 5.5, 0], c, e }, { g: box(9.2, 0.45, 0.6), p: [0, 7, 0], c, e }, { g: box(4.8, 0.34, 0.8), p: [-2.45, 7.5, 0], r: [0, 0, -0.07], c: k, e: e * 0.8 }, { g: box(4.8, 0.34, 0.8), p: [2.45, 7.5, 0], r: [0, 0, 0.07], c: k, e: e * 0.8 }, { g: box(0.7, 1.1, 0.3), p: [0, 6.25, 0], c: k, e },
  ].map((q) => ({ ...q, p: q.p.map((v) => v * s), s: s })));
}
function lantern(neon) {
  const st = neon ? '#4a3aa0' : '#b9b3bd', em = neon ? '#5ff4ff' : '#ffe08a';
  return merge([{ g: cyl(0.4, 0.5, 0.3, 6), p: [0, 0.15, 0], c: st }, { g: cyl(0.16, 0.2, 1.1, 8), p: [0, 0.8, 0], c: st }, { g: cyl(0.42, 0.3, 0.2, 6), p: [0, 1.4, 0], c: st }, { g: cyl(0.26, 0.26, 0.45, 6), p: [0, 1.7, 0], c: em, e: 1 }, { g: cyl(0.06, 0.62, 0.4, 6), p: [0, 2.1, 0], c: st }, { g: new THREE.SphereGeometry(0.1, 8, 6), p: [0, 2.35, 0], c: st }]);
}
function bridge(L = 13) {
  const P = [], n = 14; for (let i = 0; i < n; i++) { const t = i / (n - 1) - 0.5, y = 1.5 * Math.cos(t * Math.PI); P.push({ g: box(3, 0.22, L / n + 0.1), p: [0, y, t * L], r: [Math.sin(t * Math.PI) * 0.36, 0, 0], c: '#c98a5c' }); for (const s of [-1, 1]) { P.push({ g: box(0.16, 0.16, L / n + 0.14), p: [s * 1.5, y + 1, t * L], r: [Math.sin(t * Math.PI) * 0.36, 0, 0], c: '#e8483f' }); if (i % 3 === 0) P.push({ g: box(0.2, 1.3, 0.2), p: [s * 1.5, y + 0.5, t * L], c: '#e8483f' }); } } return merge(P);
}
function lighthouse() {
  const P = []; for (let i = 0; i < 5; i++) P.push({ g: cyl(2.2 - i * 0.25, 2.45 - i * 0.25, 3, 18), p: [0, 1.5 + i * 3, 0], c: i % 2 ? '#ff5a50' : '#fff7ea' });
  P.push({ g: cyl(1.9, 1.9, 0.35, 18), p: [0, 15.1, 0], c: '#3a3f5c' }, { g: cyl(0.95, 0.95, 1.9, 12), p: [0, 16.2, 0], c: '#fff3a8', e: 1 }, { g: new THREE.ConeGeometry(1.5, 1.5, 18), p: [0, 17.9, 0], c: '#ff5a50' }, { g: box(4, 2.6, 3.4), p: [3.2, 1.3, 0.6], c: '#fff7ea' }, { g: new THREE.ConeGeometry(3.4, 1.6, 4), p: [3.2, 3.3, 0.6], r: [0, 0.785, 0], c: '#3f6fb0' }); return merge(P);
}
function shrine(neon) {
  const w = neon ? '#3b2a8c' : '#fff1de', rd = neon ? '#ff4fd8' : '#e8483f', rf = neon ? '#22166a' : '#4b5a86', e = neon ? 1 : 0, P = [];
  P.push({ g: box(15, 1, 10), p: [0, 0.4, 0], c: neon ? '#2c1f74' : '#b9b3bd' });
  for (let i = 0; i < 2; i++) { const y = 1 + i * 5.4, k = 1 - i * 0.3; P.push({ g: box(10 * k, 4, 6 * k), p: [0, y + 2, 0], c: w }); for (let j = -2; j <= 2; j++) P.push({ g: cyl(0.2, 0.2, 4, 8), p: [j * 2.6 * k, y + 2, 3.5 * k], c: rd, e }); if (neon) for (let j = -1; j <= 1; j++) P.push({ g: box(1.6 * k, 2, 0.1), p: [j * 3 * k, y + 2, 3.05 * k], c: '#ffe14f', e: 1 }); else for (let j = -1; j <= 1; j++) P.push({ g: box(1.6 * k, 2.2, 0.1), p: [j * 3 * k, y + 1.8, 3.05 * k], c: '#8a5a48' });
    const rg = new THREE.CylinderGeometry(3.2, 9.4 * k, 2.2, 4, 3), p = rg.attributes.position; for (let q = 0; q < p.count; q++) { const yy = p.getY(q), t = (1.1 - yy) / 2.2; p.setY(q, yy + t * t * 0.7 * (Math.abs(p.getX(q)) > 0.1 && Math.abs(p.getZ(q)) > 0.1 ? 1 : 0)); } rg.computeVertexNormals(); P.push({ g: rg, p: [0, y + 4.9, 0], r: [0, 0.785, 0], s: [1, 1, 0.8], c: rf }); if (neon) P.push({ g: box(12.6 * k, 0.16, 0.16), p: [0, y + 4, 5.2 * k], c: '#3df6ff', e: 1 }); }
  P.push({ g: box(6.4, 0.5, 0.7), p: [0, 12.6, 0], c: rd, e }); return merge(P);
}
function rockGeo(s) { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + 0.3 * noise(p.getX(i) * 2 + s, p.getY(i) * 2 + p.getZ(i) * 3); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.7, p.getZ(i) * k); } g.computeVertexNormals(); return g; }

// ---------- hole scene ----------
export class HoleScene {
  constructor(W) {
    this.W = W; const T = (this.T = W.T), H = W.hole, th = (this.th = THEMES[H.id]); applyTheme(th);
    this.group = new THREE.Group(); this.r = rng(H.seed * 13); this.anim = [];
    this.group.add(makeSky(H.id, th));
    this.buildTerrain(); this.buildWater(); this.buildOuter(); this.buildTrees(); this.buildTufts(); this.buildProps(); this.buildPin();
  }
  add(o) { this.group.add(o); return o; }
  gy(x, z) { return this.T.height(x, z); }

  buildTerrain() {
    const T = this.T, th = this.th, sun = U.uSun.value;
    // baked tree shadows (crisped in-shader)
    const pxm = 3, w = Math.round((T.nx - 1) * CELL * pxm), h = Math.round((T.nz - 1) * CELL * pxm);
    const tex = canvasTex(w, h, (g) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; const L = 0.8; for (const t of this.W.trees) { const ox = -sun.x / sun.y * t.cy * L, oz = -sun.z / sun.y * t.cy * L; const X = (t.x - T.x0) * pxm, Z = (t.z - T.z0) * pxm; for (let i = 0; i < 5; i++) { const a = i * 1.26 + t.rot; g.beginPath(); g.arc(X + (ox + Math.cos(a) * t.R * 0.45) * pxm, Z + (oz + Math.sin(a) * t.R * 0.45) * pxm, t.R * 0.52 * pxm, 0, TAU); g.fill(); } g.lineWidth = t.tr * 2 * pxm; g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(X, Z); g.lineTo(X + ox * pxm, Z + oz * pxm); g.stroke(); } });
    tex.flipY = false; tex.needsUpdate = true;
    const g = (this.tgeo = new THREE.BufferGeometry()), N = T.nx * T.nz, P = new Float32Array(N * 3), I = new Uint32Array((T.nx - 1) * (T.nz - 1) * 6);
    for (let j = 0; j < T.nz; j++) for (let i = 0; i < T.nx; i++) { const k = j * T.nx + i; P[k * 3] = T.x0 + i * CELL; P[k * 3 + 1] = T.h[k]; P[k * 3 + 2] = T.z0 + j * CELL; }
    let q = 0; for (let j = 0; j < T.nz - 1; j++) for (let i = 0; i < T.nx - 1; i++) { const a = j * T.nx + i, b = a + 1, c = a + T.nx, e = c + 1; I[q++] = a; I[q++] = c; I[q++] = b; I[q++] = b; I[q++] = c; I[q++] = e; }
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setIndex(new THREE.BufferAttribute(I, 1));
    this.normals([0, 0, T.nx - 1, T.nz - 1]);
    this.tmat = terrainMat(T, th, tex); const m = this.add(new THREE.Mesh(g, this.tmat)); m.frustumCulled = false; this.tu = this.tmat.uniforms; this.terrainMesh = m;
  }
  normals(rc) {
    const T = this.T, h = T.h, n = this.tgeo.attributes.normal.array, nx = T.nx, nz = T.nz;
    for (let j = Math.max(0, rc[1] - 1); j <= Math.min(nz - 1, rc[3] + 1); j++) for (let i = Math.max(0, rc[0] - 1); i <= Math.min(nx - 1, rc[2] + 1); i++) {
      const k = j * nx + i, x = (h[j * nx + Math.max(0, i - 1)] - h[j * nx + Math.min(nx - 1, i + 1)]) / (2 * CELL), z = (h[Math.max(0, j - 1) * nx + i] - h[Math.min(nz - 1, j + 1) * nx + i]) / (2 * CELL), l = 1 / Math.hypot(x, 1, z);
      n[k * 3] = x * l; n[k * 3 + 1] = l; n[k * 3 + 2] = z * l;
    }
    this.tgeo.attributes.normal.needsUpdate = true;
  }
  syncTerrain() {
    const rc = this.W.dirty; if (!rc) return; this.W.dirty = null; const T = this.T, P = this.tgeo.attributes.position;
    for (let j = rc[1]; j <= rc[3]; j++) for (let i = rc[0]; i <= rc[2]; i++) { const k = j * T.nx + i; P.array[k * 3 + 1] = T.h[k]; }
    P.needsUpdate = true; this.normals(rc);
  }
  buildWater() {
    const T = this.T, sea = this.W.hole.id === 'cliff', w = sea ? 1500 : (T.nx - 1) * CELL, h = sea ? 1500 : (T.nz - 1) * CELL;
    const g = new THREE.PlaneGeometry(w, h, sea ? 110 : 1, sea ? 110 : 1); g.rotateX(-Math.PI / 2);
    this.wmat = waterMat(T, this.th, this.tu.uSdf.value, sea); const m = this.add(new THREE.Mesh(g, this.wmat)); m.position.set(T.x0 + ((T.nx - 1) * CELL) / 2, T.level, T.z0 + ((T.nz - 1) * CELL) / 2); m.renderOrder = 1; this.rp = 0;
  }
  ripple(x, z) { this.wmat.uniforms.uRp.value[this.rp++ % 4].set(x, z, U.uTime.value, 0); }
  buildOuter() { // rolling hills beyond the playfield so the edge never shows
    if (this.W.hole.id === 'cliff') return; const T = this.T, th = this.th, C = 16, R = 420, cx = T.x0 + (T.nx * CELL) / 2, cz = T.z0 + (T.nz * CELL) / 2, hx = (T.nx * CELL) / 2, hz = (T.nz * CELL) / 2;
    const nx = Math.ceil((hx + R) * 2 / C), nz = Math.ceil((hz + R) * 2 / C), g = new THREE.PlaneGeometry(nx * C, nz * C, nx, nz); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
    const at = (x, z) => { const qx = clamp(x, cx - hx + 3, cx + hx - 5), qz = clamp(z, cz - hz + 3, cz + hz - 5), o = hyp(x - qx, z - qz); let h = T.height(qx, qz); if (h < T.level + 1) h = T.level + 1.2; return [o, h + smooth(0, 130, o) * (20 + 24 * fbm(x * 0.012, z * 0.012)) - 0.4]; };
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) + cx, z = p.getZ(i) + cz, [o, h] = at(x, z); p.setXYZ(i, x, o < 0.01 ? T.height(x, z) - 9 : h, z); }
    g.computeVertexNormals(); const m = this.add(new THREE.Mesh(g, toon({ color: th.rough[1], dapple: 1, rim: 0 }))); m.frustumCulled = false;
    const kinds = th.neon ? ['neon', 'neon2'] : ['sakura', 'pine'], r = this.r;
    for (const k of kinds) { const n = 260, im = new THREE.InstancedMesh(tg(k, false), toon({ vc: 1, dapple: 1, rim: 0.1 }), n); for (let i = 0; i < n; i++) { let x, z; do { x = cx + (r() * 2 - 1) * (hx + 170); z = cz + (r() * 2 - 1) * (hz + 170); } while (Math.abs(x - cx) < hx + 2 && Math.abs(z - cz) < hz + 2); setInst(im, i, x, at(x, z)[1] - 0.5, z, r() * 6, r.range(1.2, 2.1)); } im.frustumCulled = false; this.add(im); }
  }
  buildTrees() {
    const by = {}; for (const t of this.W.trees) { const k = t.kind + '|' + Math.floor(-t.z / 85); (by[k] ||= []).push(t); }
    this.lods = [];
    const mk = (kind, hi, list) => { const m = new THREE.InstancedMesh(tg(kind, hi), (this['tm' + kind] ||= toon({ vc: 1, sway: 1, dapple: 1 })), list.length); list.forEach((t, i) => setInst(m, i, t.x, t.y, t.z, t.rot, t.s)); m.computeBoundingSphere(); return m; };
    this.treeInk = ink({ sway: 1, w: 1.7, max: 0.09, color: this.th.ink });
    for (const k in by) { const list = by[k], kind = k.split('|')[0], hi = mk(kind, true, list), lo = mk(kind, false, list), o = new THREE.InstancedMesh(tg(kind, true), this.treeInk, list.length); o.instanceMatrix = hi.instanceMatrix; o.computeBoundingSphere(); this.add(hi); this.add(lo); this.add(o); this.lods.push({ hi, lo, o, c: hi.boundingSphere.center }); }
    // dynamic overgrowth pool
    const dk = (this.dk = this.W.hole.id === 'neon' ? 'neon' : 'sakura'); this.dynT = new THREE.InstancedMesh(tg(dk, true), toon({ vc: 1, sway: 1, dapple: 1 }), 24); this.dynO = new THREE.InstancedMesh(tg(dk, true), this.treeInk, 24); this.dynO.instanceMatrix = this.dynT.instanceMatrix; this.dynT.frustumCulled = this.dynO.frustumCulled = false; this.dynT.count = this.dynO.count = 0; this.add(this.dynT); this.add(this.dynO);
  }
  buildTufts() {
    const T = this.T, r = this.r, neon = this.th.neon, g = new THREE.BufferGeometry(), P = [], N = [];
    for (let i = 0; i < 5; i++) { const a = i * 1.257, x = Math.cos(a) * 0.12, z = Math.sin(a) * 0.12, dx = -Math.sin(a) * 0.045, dz = Math.cos(a) * 0.045, h = 0.34 + (i % 3) * 0.12; P.push(x - dx, 0, z - dz, x + dx, 0, z + dz, x * 2.6, h, z * 2.6); for (let j = 0; j < 3; j++) N.push(0.1, 0.95, 0.1); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(30), 2));
    const list = []; for (let i = 0; i < 26000 && list.length < 5200; i++) { const x = r.range(T.x0 + 2, T.x0 + T.nx * CELL - 3), z = r.range(T.z0 + 2, T.z0 + T.nz * CELL - 3), f = T.bilinear(T.fair, x, z), gg = T.bilinear(T.green, x, z); if (f < 0.6 || gg < 2.4 || f > 46 || T.bilinear(T.sand, x, z) < 0.6 || T.bilinear(T.water, x, z) < 1.8) continue; list.push([x, z]); }
    const m = new THREE.InstancedMesh(g, toon({ side: THREE.DoubleSide, rim: 0 }), list.length), c1 = col(this.th.rough[0]), c2 = col(this.th.fair[1]); const c = new THREE.Color(), fl = neon ? ['#ff6fe0', '#5ff4ff'] : this.W.hole.id === 'cliff' ? ['#ffffff', '#ffe27a'] : ['#ffffff', '#ff9cc6', '#ffe27a'];
    list.forEach(([x, z], i) => { setInst(m, i, x, T.height(x, z) - 0.03, z, r() * 6, r.range(0.8, 1.7)); m.setColorAt(i, r() < 0.07 ? c.set(r.pick(fl)) : c.copy(c1).lerp(c2, r() * 0.7)); }); m.frustumCulled = false; this.tufts = this.add(m);
  }
  prop(geo, x, z, rot = 0, s = 1, dy = 0, w = 2.2) { const m = inked(geo, toon({ vc: 1, rim: 0.4 }), w, 0.09, this.th.ink); m.position.set(x, this.gy(x, z) + dy, z); m.rotation.y = rot; m.scale.setScalar(s); return this.add(m); }
  buildProps() {
    const id = this.W.hole.id, T = this.T, r = this.r, neon = !!this.th.neon;
    // tee markers
    for (const s of [-1, 1]) this.prop(merge([{ g: new THREE.SphereGeometry(0.16, 12, 8), p: [0, 0.14, 0], c: neon ? '#3df6ff' : '#ff5a6e', e: neon }]), s * 2.6, -1.2);
    const rocks = (n, pred) => { const g = merge([{ g: rockGeo(id.length), c: this.th.rock[0], c2: this.th.rock[1] }]), L = []; for (let i = 0; i < 4000 && L.length < n; i++) { const x = r.range(T.x0 + 5, T.x0 + T.nx * CELL - 5), z = r.range(T.z0 + 5, T.z0 + T.nz * CELL - 5); if (pred(x, z)) L.push([x, z]); } if (!L.length) return; const m = new THREE.InstancedMesh(g, toon({ vc: 1, rim: 0.42 }), L.length), o = new THREE.InstancedMesh(g, ink({ w: 2, max: 0.08, color: this.th.ink }), L.length); L.forEach(([x, z], i) => setInst(m, i, x, Math.max(T.height(x, z), T.level - 0.2), z, r() * 6, r.range(0.35, id === 'cliff' ? 2.6 : 1.1))); o.instanceMatrix = m.instanceMatrix; m.frustumCulled = o.frustumCulled = false; this.add(m); this.add(o); };
    if (id === 'sakura') {
      this.prop(torii(false), 0, -72, 0, 1.25); this.prop(torii(false), -9, -352, 0, 1.1);
      const bz = -T.fairCurve.reduce((b, p) => (Math.abs(p[1] - 270) < Math.abs(b[1] - 270) ? p : b))[1]; const b = this.add(inked(bridge(13), toon({ vc: 1 }), 2, 0.07, this.th.ink)); b.position.set(-1, T.level + 0.7, bz + 1);
      for (const [x, d] of [[-7, 3], [7, 3], [-22, 312], [8, 334], [-24, 332]]) this.prop(lantern(false), x, -d);
      this.prop(shrine(false), -44, -352, 0.5, 0.9);
      rocks(40, (x, z) => { const w = T.bilinear(T.water, x, z); return w > -0.6 && w < 1.6; });
      this.lilies(26); this.koi();
    } else if (id === 'cliff') {
      const lh = this.prop(lighthouse(), 66, -207, 0.4, 1.0); this.beam(lh); this.prop(torii(false), 58, -96, 0.5, 0.8); this.prop(torii(false), 2, 24, 0, 1.0); for (const [x, d] of [[-6, -6], [6, -6], [22, 162], [-4, 170]]) this.prop(lantern(false), x, -d);
      rocks(70, (x, z) => { const w = T.bilinear(T.water, x, z); return w > 0.4 && w < 3 && !(Math.abs(x) < 16 && z < 30 && z > -40); });
      this.gulls();
    } else {
      const tg_ = torii(true); for (const d of [66, 128, 190, 305, 352, 398]) { const p = T.fairCurve.reduce((b, q) => (Math.abs(q[1] - d) < Math.abs(b[1] - d) ? q : b)); this.prop(tg_, p[0], -d, 0, d < 100 ? 1.5 : 2.6); }
      this.prop(shrine(true), 9, -496, 0, 1.5); const L = lantern(true); for (let i = 0; i < 26; i++) { const p = T.fairCurve[Math.floor((i / 26) * T.fairCurve.length)], s = i % 2 ? 1 : -1, x = p[0] + s * (p[2] + 4.5); if (T.bilinear(T.water, x, -p[1]) > 2 && T.bilinear(T.sand, x, -p[1]) > 2) this.prop(L, x, -p[1], 0, 1.3); } for (const s of [-1, 1]) { this.prop(L, s * 7, -3); this.prop(L, 8 + s * 18, -468, 0, 1.4); }
      rocks(30, (x, z) => { const w = T.bilinear(T.water, x, z); return w > -0.4 && w < 1.5; }); this.holo();
    }
  }
  lilies(n) { const T = this.T, r = this.r, g = merge([{ g: new THREE.CircleGeometry(0.7, 14, 0.3, 5.7), r: [-Math.PI / 2, 0, 0], c: '#5fc46a' }]), L = []; for (let i = 0; i < 9000 && L.length < n; i++) { const x = r.range(34, 84), z = -r.range(140, 215); if (T.bilinear(T.water, x, z) < -2.5) L.push([x, z]); } const m = new THREE.InstancedMesh(g, toon({ vc: 1, side: THREE.DoubleSide }), L.length); L.forEach(([x, z], i) => setInst(m, i, x, T.level + 0.06, z, r() * 6, r.range(0.7, 1.6))); m.frustumCulled = false; m.renderOrder = 2; this.add(m); }
  koi() { const g = merge([{ g: new THREE.SphereGeometry(0.4, 10, 6), s: [0.45, 0.25, 1.4], c: '#ff7a3c' }, { g: new THREE.SphereGeometry(0.2, 8, 6), p: [0, 0.05, 0.25], s: [0.7, 0.4, 1], c: '#fff' }, { g: new THREE.ConeGeometry(0.22, 0.5, 5), p: [0, 0, -0.7], r: [1.57, 0, 0], s: [1, 1, 0.3], c: '#ffb07a' }]); for (let i = 0; i < 6; i++) { const m = this.add(new THREE.Mesh(g, toon({ vc: 1 }))); m.renderOrder = 2; const R = 4 + i * 1.7, o = i * 1.3; this.anim.push((t) => { const a = t * 0.25 * (i % 2 ? 1 : -1) + o; m.position.set(58 + Math.cos(a) * R, this.T.level + 0.02, -180 + Math.sin(a) * R * 1.2); m.rotation.y = -a + (i % 2 ? 0 : Math.PI) + Math.sin(t * 4 + i) * 0.15; }); } }
  beam(lh) { const g = new THREE.ConeGeometry(7, 70, 20, 1, true); g.translate(0, -35, 0); g.rotateZ(Math.PI / 2); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: '#fff3b0', transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); m.position.y = 16.2; m.renderOrder = 4; lh.add(m); this.anim.push((t) => { m.rotation.y = t * 0.6; }); }
  gulls() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.25, 0, 0, -0.25, 1.1, 0.25, 0, 0, 0, 0.25, -1.1, 0.25, 0, 0, 0, -0.25], 3)); for (let i = 0; i < 9; i++) { const m = this.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: '#fff', side: THREE.DoubleSide }))), R = 22 + i * 7, o = i * 2.1; m.scale.setScalar(1.3); this.anim.push((t) => { const a = t * 0.18 + o; m.position.set(30 + Math.cos(a) * R, 30 + (i % 4) * 4 + Math.sin(t + i) * 2, -85 + Math.sin(a) * R); m.rotation.y = -a; m.scale.y = 1.3 * Math.sin(t * 5 + i * 2); m.visible = !this.camP || m.position.distanceTo(this.camP) > 30; }); } }
  holo() { // floating glyph signs
    const words = ['神', '電', '風', '狐', '夢', '雷']; words.forEach((w, i) => { const tx = canvasTex(128, 128, (g) => { g.font = '900 96px "Hiragino Sans","Noto Sans CJK JP","Noto Serif CJK JP",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#fff'; g.shadowBlur = 10; g.fillStyle = '#fff'; g.fillText(w, 64, 68); g.strokeStyle = '#fff'; g.lineWidth = 4; g.strokeRect(6, 6, 116, 116); }); const m = this.add(new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshBasicMaterial({ map: tx, color: i % 2 ? '#5ff4ff' : '#ff6fe0', transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }))); const d = 90 + i * 72, s = i % 2 ? 1 : -1, x = s * 40 + (i > 3 ? 14 : 0); m.position.set(x, this.gy(x, -d) + 15, -d); const y = m.position.y; this.anim.push((t) => { m.position.y = y + Math.sin(t * 0.8 + i) * 0.8; m.rotation.y = -s * 0.35 + Math.sin(t * 0.4 + i) * 0.2; m.material.opacity = 0.65 + 0.2 * Math.sin(t * 9 + i * 5) * Math.sin(t * 1.7); }); });
  }
  buildPin() {
    const T = this.T, p = T.pin, g = (this.pin = new THREE.Group()), neon = this.th.neon;
    this.cup = new THREE.Mesh(new THREE.CircleGeometry(0.2, 24), new THREE.MeshBasicMaterial({ color: '#160d1f' })); this.cup.rotation.x = -Math.PI / 2; this.cup.position.y = 0.025; const rim = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.235, 28), new THREE.MeshBasicMaterial({ color: '#fff' })); rim.rotation.x = -Math.PI / 2; rim.position.y = 0.027; g.add(this.cup, rim);
    const pole = (this.pole = new THREE.Group()); pole.add(inked(cyl(0.035, 0.035, 3.6, 8).translate(0, 1.8, 0), toon({ color: neon ? '#5ff4ff' : '#fff', em: neon ? 1 : 0 }), 1.6, 0.05, this.th.ink));
    const fg = new THREE.PlaneGeometry(1.7, 1.05, 12, 4); fg.translate(0.85, 0, 0); this.fm = toon({ side: THREE.DoubleSide, map: canvasTex(256, 160, (c) => { c.fillStyle = neon ? '#ff4fd8' : '#ff4a5f'; c.fillRect(0, 0, 256, 160); c.strokeStyle = '#2b1d3a'; c.lineWidth = 8; c.strokeRect(4, 4, 248, 152); c.fillStyle = '#fff'; c.font = '900 110px "Hiragino Sans","Noto Sans CJK JP","Noto Serif CJK JP",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(this.W.hole.jp, 128, 86); }), rim: 0, em: neon ? 0.7 : 0 });
    this.fm.vertexShader = this.fm.vertexShader.replace('vec4 w=m*vec4(p,1.);', 'float fk=p.x*.42; p.z+=sin(uTime*7.-p.x*4.)*.16*fk; p.y-=fk*.12*(1.+sin(uTime*3.)*.3); vec4 w=m*vec4(p,1.);'); this.flag = new THREE.Mesh(fg, this.fm); this.flag.position.y = 3.05; pole.add(this.flag); g.add(pole); g.position.set(p.x, this.gy(p.x, p.z), p.z); this.add(g);
    this.beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 60, 10, 1, true).translate(0, 30, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...U, uC: { value: col(this.th.accent) }, uA: { value: 1 } }, vertexShader: `varying float y; void main(){ y=position.y/60.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `uniform vec3 uC;uniform float uA,uTime;varying float y; void main(){ gl_FragColor=vec4(uC,(1.-y)*(.34+.1*sin(uTime*3.+y*30.))*uA); }` })); this.beacon.renderOrder = 6; g.add(this.beacon);
    // light that spills up out of the cup on a hole-out: two flat steps, no blur
    this.glow = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.17, 2.1, 24, 1, true).translate(0, 1.05, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uC: { value: col('#fff') }, uK: { value: 0 }, uTime: U.uTime }, vertexShader: `varying vec2 q; void main(){ q=vec2(uv.x,position.y/2.1); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `uniform vec3 uC;uniform float uK,uTime;varying vec2 q; void main(){ float ray=step(.42,fract(q.x*9.+uTime*.35)),h=uK*(.62+.38*ray); float a=(step(q.y,h)*.2+step(q.y,h*.55)*.24)*min(1.,uK*2.); if(a<.01)discard; gl_FragColor=vec4(mix(uC,vec3(1.),step(q.y,h*.55)*.6),a); }` })); this.glow.renderOrder = 6; this.glow.visible = false; this.glow.frustumCulled = false; g.add(this.glow);
  }
  decal(i, x, z, r, color, a, style = 0) { this.tu.uDc.value[i].set(x, z, r, style); const c = (this._c ||= new THREE.Color()).set(color); this.tu.uDcC.value[i].set(c.r, c.g, c.b, a); }
  // Hole-out: shockwave on the green plus a shaft of light. k is holeCall().hype.
  burst(k, color) { const p = this.T.pin; this.tu.uBurst.value.set(p.x, p.z, U.uTime.value, 1.9 + k * 0.75); this.tu.uBurstC.value.set(color); this.glow.material.uniforms.uC.value.set(color); this.glowT = k > 1 ? U.uTime.value : null; this.glowD = 1 + k * 0.3; }
  noDecal(i) { this.tu.uDcC.value[i].w = 0; }

  update(t, cam) {
    const W = this.W; U.uTime.value = t; U.uRain.value = W.rain; U.uWind.value.set(W.wind.x, W.wind.z);
    this.syncTerrain();
    for (let i = 0; i < 8; i++) { const b = W.bunkers[i]; b ? this.tu.uBk.value[i].set(b.x, b.z, b.r, b.grow) : this.tu.uBk.value[i].set(0, 0, 0, 0); }
    for (let i = 0; i < 6; i++) { const b = W.patches[i]; b ? this.tu.uPt.value[i].set(b.x, b.z, b.r, b.grow) : this.tu.uPt.value[i].set(0, 0, 0, 0); }
    const D = W.dynTrees; this.dynT.count = this.dynO.count = Math.min(24, D.length);
    for (let i = 0; i < this.dynT.count; i++) { const q = D[i], k = Math.max(0.01, q.grow < 1 ? backOut(q.grow) : 1); setInst(this.dynT, i, q.x, q.y, q.z, q.rot, q.s * k, q.s * k * (1 + 0.25 * Math.sin(q.grow * Math.PI))); }
    if (D.length) this.dynT.instanceMatrix.needsUpdate = true;
    for (const l of this.lods) { const near = l.c.distanceTo(cam.position) < 125; l.hi.visible = l.o.visible = near; l.lo.visible = !near; }
    const p = this.T.pin; this.pin.position.y = this.gy(p.x, p.z); this.flag.rotation.y = Math.atan2(-W.wind.z, W.wind.x);
    if (this.glowT != null) { const u = (t - this.glowT) / this.glowD; this.glow.visible = u < 1; this.glow.material.uniforms.uK.value = Math.min(1, u * 7) * (1 - smooth(0.55, 1, u)); if (u >= 1) this.glowT = null; }
    this.camP = cam.position; for (const a of this.anim) a(t);
  }
  dispose() { this.group.traverse((o) => { if (o.geometry && !Object.values(geoCache).includes(o.geometry)) o.geometry.dispose(); const m = o.material; if (m) { for (const k in m.uniforms || {}) { const v = m.uniforms[k].value; if (v && v.isTexture) v.dispose(); } if (m.map) m.map.dispose(); m.dispose(); } if (o.isInstancedMesh) o.dispose(); }); this.group.removeFromParent(); }
}
export { Ribbon };
