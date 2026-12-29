// Builds the visible hole: terrain, water, trees, props, decals.
import * as THREE from 'three';
import { THEMES, U, GLSL, applyTheme, toon, ink, inked, merge, col, canvasTex, Ribbon } from './gfx.js';
import { makeSky, SKYFN } from './sky.js';
import { CELL } from './terrain.js';
import { treeGeo, rockGeo, cyl, torii, lantern, bridge, lighthouse, shrine, pagoda, ropeBridge, lotus, floatLantern, toad, bellTower, snowman, sandArch, sandFox, column, oniGate, vent, skyIsle, starGate, cloudPuff } from './models.js';
import { BACK9 } from './props2.js';
import { Aura } from './aura.js';
import { rng, smooth, lerp, hyp, fbm, TAU, clamp, backOut } from './util.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- terrain material ----------
function terrainMat(T, th, shadowTex) {
  const N = T.nx * T.nz, d = new Uint16Array(N * 4), hf = THREE.DataUtils.toHalfFloat;
  for (let i = 0; i < N; i++) { d[i * 4] = hf(clamp(T.fair[i], -90, 200)); d[i * 4 + 1] = hf(clamp(T.green[i], -90, 200)); d[i * 4 + 2] = hf(clamp(T.sand[i], -90, 200)); d[i * 4 + 3] = hf(clamp(T.water[i], -90, 200)); }
  const tex = new THREE.DataTexture(d, T.nx, T.nz, THREE.RGBAFormat, THREE.HalfFloatType); tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true;
  const c = (k) => ({ value: col(k) }), v4 = (n) => ({ value: Array.from({ length: n }, () => new THREE.Vector4(0, 0, 0, 0)) });
  return new THREE.ShaderMaterial({
    defines: { ...(th.neon ? { NEON: 1 } : {}), ...(th.lava ? { LAVA: 1 } : {}), ...(th.bank ? { BANK: 1 } : {}), ...(th.caustic ? { CAUSTIC: 1 } : {}), ...(th.mirror ? { MIRROR: 1 } : {}) },
    uniforms: {
      ...U, uSdf: { value: tex }, uShad: { value: shadowTex }, uOrg: { value: new THREE.Vector4(T.x0, T.z0, (T.nx - 1) * CELL, (T.nz - 1) * CELL) }, uRes: { value: new THREE.Vector2(T.nx, T.nz) },
      cR1: c(th.rough[0]), cR2: c(th.rough[1]), cF1: c(th.fair[0]), cF2: c(th.fair[1]), cG1: c(th.green[0]), cG2: c(th.green[1]), cFr: c(th.fringe), cS1: c(th.sand[0]), cS2: c(th.sand[1]), cK1: c(th.rock[0]), cK2: c(th.rock[1]), cSh: c(th.shore), cL: c(th.line), cA: c(th.accent), cBk: c(th.bank || '#000'), cLp: { value: th.lamp ? col(th.lamp[0]).multiplyScalar(th.lamp[1]) : col('#000') }, uClouds: { value: th.caustic || T.hole.id === 'glow' ? 0 : th.ice ? 0.45 : 1 },
      uBk: v4(8), uPt: v4(6), uDc: v4(4), uDcC: { value: Array.from({ length: 4 }, () => new THREE.Vector4(1, 1, 1, 0)) }, uOb: { value: T.hole.ob }, uLevel: { value: T.level }, uGrid: { value: 0 }, uNb: { value: 0 }, uNp: { value: 0 }, uBurst: { value: new THREE.Vector4(0, 0, -9, 0) }, uBurstC: { value: col('#fff') }, uPin: { value: new THREE.Vector2(T.pin.x, T.pin.z) },
    },
    vertexShader: `${GLSL} attribute float rise; varying vec3 vW,vN; varying float vR; void main(){ vW=position; vN=normal; vR=rise; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
    fragmentShader: /* glsl */ `${GLSL}
      uniform sampler2D uSdf,uShad;uniform vec4 uOrg;uniform vec2 uRes,uPin;uniform vec3 cR1,cR2,cF1,cF2,cG1,cG2,cFr,cS1,cS2,cK1,cK2,cSh,cL,cA,cBk,cLp;uniform float uClouds;uniform vec4 uBk[8],uPt[6],uDc[4],uDcC[4];uniform float uOb,uLevel,uGrid,uNb,uNp;uniform vec4 uBurst;uniform vec3 uBurstC;varying vec3 vW,vN;varying float vR;
      float edge(float s,float w){ float f=fwidth(s)*.75+.0001; return 1.-smoothstep(w-f,w+f,abs(s)); }
      float fill(float s){ float f=fwidth(s)*.75+.0001; return 1.-smoothstep(-f,f,s); }
      float cut(float s,float m){ float f=fwidth(s)*.75+.001; return smoothstep(m-f,m+f,s); }
      vec4 soft(vec2 uv){ // smooth (B-spline) read of the 1.5 m grid, so painted edges curve instead of kinking
        vec2 q=uv*uRes-.5,i=floor(q),f=q-i,g=1.-f; vec2 a=g*g*g/6.,d=f*f*f/6.,b=(4.-6.*f*f+3.*f*f*f)/6.,c=1.-a-b-d; vec2 s0=a+b,s1=c+d,o0=(i-.5+b/s0)/uRes,o1=(i+1.5+d/s1)/uRes;
        return mix(mix(texture2D(uSdf,o1),texture2D(uSdf,vec2(o0.x,o1.y)),s0.x),mix(texture2D(uSdf,vec2(o1.x,o0.y)),texture2D(uSdf,o0),s0.x),s0.y); }
      vec3 cliff(vec3 q,vec3 N,float dist){ // hewn slabs: offset blocks, dark joints, a lit ledge along each top
        float h=abs(N.x)>abs(N.z)?q.z:q.x; h+=(vn(q.xz*.16)-.5)*5.+(vn(vec2(h,q.y)*.55)-.5)*.9; float tall=floor(h/9.+vn(q.xz*.09)*1.5); float y=q.y+(vn(vec2(h*.3,q.y*.35))-.5)*2.2+h21(vec2(tall,5.))*4.; float row=floor(y/4.1),fy=fract(y/4.1); float x=h/4.6+h21(vec2(row,3.))*3.+y*.05,id=floor(x),fx=fract(x); float t=h21(vec2(id,row));
        float far=1.-smoothstep(45.,150.,dist); vec3 c=mix(cK2,cK1,t<.34?.18:t<.7?.62:1.); float jy=min(fy,1.-fy)*4.1,jx=min(fx,1.-fx)*4.6; float w=.05+.05*h21(vec2(id+7.,row));
        c=mix(c,min(c*1.18+.03,vec3(1.)),(1.-cut(1.-fy,.1))*cut(1.-fy,.027)*far); c=mix(c,cL,max((1.-cut(jy,w*1.2))*step(.3,h21(vec2(id,row+4.))),(1.-cut(jx,w))*step(.55,h21(vec2(id,row+9.))))*.6*far); return c; }
      void main(){ vec2 p=vW.xz; vec2 uv=((p-uOrg.xy)/uOrg.zw*(uRes-1.)+.5)/uRes; vec3 N=normalize(vN); vec3 ray=vW-cameraPosition; float dist=length(ray);
      #ifdef MIRROR
        if(vW.y<uLevel-1.25)discard; // nothing under the mirror but the other sky
      #endif
      if(vW.y<uLevel-1.25){ gl_FragColor=vec4(wx(cSh*.55*mix(vec3(1.),uShade,.4),ray),1.); return; } // the bed, all but hidden under water
      vec4 s=dist<140.?soft(uv):texture2D(uSdf,uv); float nearK=1.-smoothstep(25.,70.,dist);
      float n1=vn(p*.07),n2=vn(p*.5+7.);
      // rough: painterly tone patches + tufts
      vec3 c=mix(cR1,cR2,smoothstep(.48,.52,n1+(n2-.5)*.25)); c=mix(c,cR1*1.12,smoothstep(.78,.8,vn(p*.21+3.))*.6);
      if(nearK>0.){ vec2 q=p*1.15; vec2 i=floor(q),f=fract(q)-.5; float r=h21(i); f+=(vec2(r,h21(i+4.))-.5)*.5; float bl=smoothstep(.055,.02,abs(abs(f.x)-(f.y+.16)*.42))*step(-.16,f.y)*step(f.y,.18*r+.06); c=mix(c,mix(cL,cR1*1.3,step(.45,r)),bl*.55*nearK); }
      // sculpted relief: exaggerate slope for a cel read
      float relief=dot(normalize(vec3(N.x*2.2,N.y,N.z*2.2)),uSun)*.5+.5;
      float g=s.g,fw=s.r;
      // overgrowth patches
      float pt=1e3; for(int i=0;i<6;i++){ if(float(i)>=uNp)break; vec4 b=uPt[i]; if(b.w>.01)pt=min(pt,length(p-b.xy)-b.z*b.w+(n2-.5)*2.2); }
      // fairway stripes
      float sq=(p.y+p.x*.45)/15.,sw=fwidth(sq)*1.5+.0004,st=clamp((abs(fract(sq+.25)-.5)-.25)/sw+.5,0.,1.); vec3 fc=mix(cF1,cF2,st); if(nearK>0.)fc*=1.+(vn(p*2.7)-.5)*.05*nearK; fc*=1.+(st*2.-1.)*dot(ray.xz/dist,vec2(.41,.912))*.035; // mown nap: stripes trade light and dark as you turn
      if(dist<24.&&fw<.5){ vec2 q=vec2(p.x*.91-p.y*.41,p.x*.41+p.y*.91)*vec2(5.6,2.1); q.y+=h21(vec2(floor(q.x),2.)); float r=h21(floor(q)); vec2 f=fract(q)-.5; f.x+=(fract(r*31.)-.5)*.5; fc=mix(fc,mix(cF2*.88,min(cF1*1.1,vec3(1.)),step(.5,fract(r*7.))),step(.8,r)*smoothstep(.17,.09,abs(f.x))*smoothstep(.4,.26,abs(f.y))*.3*(1.-smoothstep(9.,24.,dist))); } // clipped blades, only underfoot
      float ff=fill(fw); c=mix(c,mix(cR1,cF2,.42),fill(fw-1.5)); c=mix(c,fc,ff); c=mix(c,cL,edge(fw,.09)*.75*(1.-smoothstep(90.,260.,dist)));
      if(pt<50.){ vec3 jc=mix(cR2*.74,cR1*.8,step(.5,vn(p*1.6))); c=mix(c,jc,fill(pt)); c=mix(c,cL*.7,edge(pt,.12)); }
      // fringe + green
      c=mix(c,cFr,fill(g-1.7)); vec2 ck=floor((p+vec2(p.y,-p.x)*.35)/2.6); vec3 gc=mix(cG1,cG2,mod(ck.x+ck.y,2.)); c=mix(c,gc,fill(g)); c=mix(c,cL,edge(g,.06)*.6); c=mix(c,min(cG1*1.1+.04,vec3(1.)),edge(g+.42,.17)*.7); // a bright cut collar
      // sand (static + summoned)
      float sd=s.b, wob=uNb>.5?(vn(p*.9)-.5)*1.1:0.; float bg=0.; for(int i=0;i<8;i++){ if(float(i)>=uNb)break; vec4 b=uBk[i]; if(b.w>.01){ float q=length(p-b.xy)-b.z*b.w+wob*b.w*.5; if(q<sd){sd=q;bg=b.w;} } }
      float sf=0.; if(sd<3.){ sf=fill(sd); vec3 sc=mix(cS1,cS2,smoothstep(.55,.6,sin((p.x*.8+p.y*1.4+sin(p.x*.9)*.8)*2.6)*.5+.5)*.55*smoothstep(0.,-1.6,sd)*(1.-smoothstep(40.,120.,dist)));
      float lip=dot(N.xz,uSun.xz); sc=mix(sc,cS2*uShade*1.15,fill(sd+.55)<.5&&lip>.0?1.:0.); c=mix(c,mix(cR1,cFr,.62),edge(sd-.38,.26)*.85); c=mix(c,sc,sf); c=mix(c,cL,edge(sd,.1)*.85); } // turf lip, then sand
      // shore + rock
      float wet=smoothstep(uLevel+.42,uLevel+.3,vW.y); c=mix(c,cSh,wet*(1.-sf)); c=mix(c,cL,edge(vW.y-uLevel-.36,.05)*.5*(1.-sf)*(1.-smoothstep(60.,140.,dist)));
      float rk=0.,slope=N.y+(n2-.5)*.13+(n1-.5)*.05+.4*max(ff,fill(g-1.7)); if(slope<.8){ rk=1.-cut(slope,.735); c=mix(c,cL,edge(slope-.735,.006)*.4*(1.-smoothstep(50.,130.,dist))); if(rk>0.)c=mix(c,cliff(vW,N,dist),rk); }
      c=mix(c,cSh*.6,smoothstep(uLevel,uLevel-1.2,vW.y));
      // out-of-bounds paint
      float ob=min(fw,g)-uOb; c=mix(c,vec3(1.),edge(ob,.16)*step(.35,fract((p.x+p.y)*.16))*.85); c=mix(c,c*.86,step(0.,ob));
      // light
      float l=dot(N,uSun)*.5+.5; float lv=mix(l,relief,.65)+(n2-.5)*.05; float lit=cut(lv,.565),hi=cut(lv,.93)*(1.-sf)*(1.-fill(fw))*(1.-fill(g)); c=mix(c,min(c*1.09+.015,vec3(1.)),hi*.8);
      vec3 tl=texture2D(uShad,(p-uOrg.xy)/uOrg.zw).rgb; float ts=tl.r; float se=ts+(vn(p*2.2)-.5)*.14,sf2=clamp(fwidth(se)*.8,.02,.2); float sh=smoothstep(.5-sf2,.5+sf2,se);
      for(int i=0;i<6;i++){ if(float(i)>=uNp)break; vec4 b=uPt[i]; if(b.w>.01){ vec2 o=p-b.xy+uSun.xz/uSun.y*4.5; sh=max(sh,fill(length(o)-b.z*.72*b.w+(n2-.5)*2.)); } }
      c=mix(c*mix(vec3(1.),uShade,.7),c,lit); c=mix(c,c*mix(vec3(1.),uShade,.7),sh*mix(.55,1.,lit));
      { float up=clamp(vR,0.,1.),dn=clamp(-vR,0.,1.),k=1.-.75*fill(g); c=mix(c,c*mix(vec3(1.),uShade,.62),dn*.5*k); c=mix(c,min(c*1.12+uRim*.035,vec3(1.)),up*.7*k*lit); } // hollows gather shade, crowns catch the sun
      c*=mix(vec3(1.),uShade*.72,tl.b*.62); // things sit in the ground, not on it
      c*=1.-uClouds*.13*smoothstep(.5,.72,vn(p*.011+vec2(uTime*.018,uTime*.011))+(vn(p*.05)-.5)*.16)*(1.-uRain); // cloud shadows, crossing slowly
      { vec3 rn=ray/dist; float gz=pow(1.-max(dot(N,-rn),0.),4.)*max(dot(normalize(rn.xz+1e-4),normalize(uLite.xz)),0.); c+=uLiteC*gz*.2*lit*(1.-sh)*max(max(ff,fill(g)),.45); } // low light skating over the grass
      c+=(c*1.5+.1)*cLp*tl.g*(1.-.4*rk)*(1.-.62*fill(g)); /* kept off the greens, so the cut still reads */ // lamplight, baked beside the shadows
      #ifdef LAVA
        { float wd=s.a; c+=vec3(.95,.3,.06)*exp(-max(wd,0.)*.55)*.5*step(wd,14.); } // the banks glow
      #endif
      #ifdef BANK
        { float wd=max(s.a,0.); c+=cBk*(exp(-wd*.5)*.34+(1.-smoothstep(.0,.5,abs(wd-1.1)))*.1)*step(wd,14.); } // light coming up out of the water
      #endif
      #ifdef CAUSTIC
        if(dist<150.){ vec2 q=p*.27+vec2(sin(p.y*.21+uTime*.5),cos(p.x*.19-uTime*.43))*.22,ci=floor(q),cf=q-ci; float d1=9.,d2=9.; for(int n=0;n<9;n++){ vec2 o=vec2(float(n%3)-1.,float(n/3)-1.),h=fract(sin(vec2(dot(ci+o,vec2(127.1,311.7)),dot(ci+o,vec2(269.5,183.3))))*43758.5453); float e=length(o+.5+.38*sin(uTime*.6+h*6.283)-cf); if(e<d1){ d2=d1; d1=e; } else if(e<d2) d2=e; }
          float ce=d2-d1,cw=fwidth(q.x)+fwidth(q.y),net=(1.-smoothstep(.035,.1+cw,ce))*.8+(1.-smoothstep(0.,.42,ce))*.28; c=mix(c,min(c*1.25+vec3(.08,.14,.13),vec3(1.)),min(net,1.)*(1.-smoothstep(45.,150.,dist))*lit*(1.-sh*.8)*(g<0.?.45:.8)); } // sunlight, folded by the surface far above
      #endif
      #ifdef NEON
        c=mix(c,vec3(1.,.42,.88),edge(fw,.1)*.9); c+=vec3(.9,.2,.75)*exp(-abs(fw)*1.5)*.32*step(fw,30.); c=mix(c,vec3(.55,1.,.95),edge(g,.1)); c+=vec3(.2,.9,.9)*exp(-abs(g)*1.1)*.3;
        vec2 gr=abs(fract(p/12.)-.5); float gl=1.-smoothstep(0.,fwidth(p.x/12.)*1.4+.004,min(gr.x,gr.y)); c+=vec3(.1,.55,.75)*gl*.32*step(1.,min(fw,g))*(1.-rk);
        c+=vec3(1.,.5,.95)*edge(sd,.12)*.7*step(sd,20.);
      #endif
      // rain sheen
      float pd=smoothstep(.6,.64,vn(p*.33+20.))*uRain*step(.9,N.y)*(1.-sf); c=mix(c,mix(uFog,vec3(1.),.3),pd*.22);
      vec3 o=wx(c,ray);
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

function waterMat(T, th, sdf, sea, shadowTex, sky) {
  const c = (k) => ({ value: col(k) });
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: !!sea && !th.mirror, defines: { ...(th.clouds ? { CLOUDS: 1 } : {}), ...(th.lava ? { LAVA: 1 } : {}), ...(th.ice ? { ICE: 1 } : {}), ...(th.mirror ? { MIRROR: 1 } : {}) },
    uniforms: { ...U, ...(th.mirror ? { uSky: sky.uSky, kA: sky.kA, kB: sky.kB, kC: sky.kC } : {}), uSdf: { value: sdf }, uShad: { value: shadowTex }, uOrg: { value: new THREE.Vector4(T.x0, T.z0, (T.nx - 1) * CELL, (T.nz - 1) * CELL) }, uRes: { value: new THREE.Vector2(T.nx, T.nz) }, a: c(th.water[0]), b: c(th.water[1]), f: c(th.water[2]), uSea: { value: sea ? 1 : 0 }, uRp: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, -9, 0)) } },
    vertexShader: `${GLSL} uniform float uSea; varying vec3 vW; varying float vH; void main(){ vec4 w=modelMatrix*vec4(position,1.); vH=0.; if(uSea>.5){ vH=sin(w.x*.09+uTime*1.1)*.35+sin(w.z*.13-uTime*1.4+w.x*.05)*.3; w.y+=vH*(1.+uRain); } vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `${GLSL} ${th.mirror ? SKYFN : ''} uniform sampler2D uSdf,uShad;uniform vec4 uOrg;uniform vec2 uRes;uniform vec3 a,b,f;uniform float uSea;uniform vec4 uRp[4];varying vec3 vW;varying float vH;
      vec2 cell(vec2 p){ vec2 i=floor(p),q=fract(p); float m=9.,m2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 o=vec2(x,y); float h=h21(i+o); vec2 r=o+.5+.42*sin(uTime*.7+6.28*vec2(h,h21(i+o+9.)))-q; float d=dot(r,r); if(d<m){m2=m;m=d;}else if(d<m2)m2=d; } return vec2(sqrt(m),sqrt(m2)); }
      void main(){ vec2 p=vW.xz; vec2 q=(p-uOrg.xy)/uOrg.zw; float w=-40.; vec2 cq=clamp(q,0.,1.); w=texture2D(uSdf,(cq*(uRes-1.)+.5)/uRes).a; float outk=length((q-cq)*uOrg.zw); w-=outk;
      vec3 ray=vW-cameraPosition; float dist=length(ray); float px=dist*uPx; float sc=uSea>.5?.16:.42; vec3 c;
      #ifdef LAVA
        // cooling plates adrift on the melt: bright seams, a hot halo round each, dark skin in the middle
        vec2 fl=p*.3+vec2(uTime*.035,uTime*.05)+(vn(p*.5+uTime*.08)-.5)*.5; vec2 d=cell(fl); float m=d.y-d.x+(vn(p*1.7)-.5)*.12; float e=clamp(px*.5,.012,.1);
        c=mix(f,b,smoothstep(.05-e,.05+e,m)); c=mix(c,a,smoothstep(.17-e,.17+e,m)); vec3 crust=mix(a*.34,vec3(.16,.07,.13),.55); float cool=smoothstep(.36,.62,vn(p*.09-uTime*.03)+vn(p*.4)*.18); c=mix(c,crust,smoothstep(.3-e,.3+e,m)*cool*(1.-smoothstep(90.,260.,dist)*.5)); c=mix(c,crust*1.5,smoothstep(.3-e,.3+e,m)*(1.-smoothstep(.36-e,.36+e,m))*cool*.7);
        c*=1.+.07*sin(uTime*1.7+p.x*.2+p.y*.13); float s=-w+(vn(p*.8+uTime*.15)-.5)*.9; float se=clamp(px*.7,.03,.5); c=mix(c,b,1.-smoothstep(1.5-se,1.5+se,s)); c=mix(c,f,1.-smoothstep(.75-se,.75+se,s+sin(uTime*1.1+p.x*.15)*.2));
      #else
      float e=clamp(px*sc*.9,.012,.09),ln=0.; vec2 d=vec2(1.);
      #ifndef CLOUDS // cloud banks stay soft, no ripples
        if(dist<240.){ vec2 wq=p*sc; wq+=(vec2(vn(wq*1.5+uTime*.13),vn(wq*1.5+19.-uTime*.11))-.5)*1.1+(vec2(vn(wq*4.3-uTime*.2),vn(wq*4.3+7.))-.5)*.22; /* bend the cells, or their edges read as cracked tile */ d=cell(wq+vec2(uTime*.06,uTime*.09)); float brk=smoothstep(.34,.6,vn(p*sc*.55+uTime*.09)); ln=(1.-smoothstep(.055*brk+.004-e,.055*brk+.004+e,d.y-d.x))*step(.02,brk); } // the web of light opens and closes
      #endif
      float k=vn(p*.06+uTime*.05)+vn(p*.021-uTime*.02)*.6,ke=clamp(px*.05,.01,.1); c=mix(a*.93,a,smoothstep(.55-ke,.55+ke,k)); c=mix(c,b,.45*smoothstep(.84-ke,.84+ke,k)); c=mix(c,b*1.12,(1.-smoothstep(.2,.24,d.x))*.35*(1.-smoothstep(60.,180.,dist))); c=mix(c,f,ln*(.6-.3*uNeon)*(1.-smoothstep(70.,240.,dist)));
      c=mix(c,b*1.15,smoothstep(.3,.5,vH)*.5);
      #ifdef MIRROR
        { vec3 rd=normalize(vec3(ray.x,max(-ray.y,.0)+.004,ray.z)); float wv=1.-smoothstep(20.,260.,dist)*.75; rd.x+=(vn(p*vec2(.5,.16)+uTime*.22)-.5)*.035*wv; rd.y+=(vn(p*vec2(.22,.7)-uTime*.3)-.5)*.05*wv; rd.y=max(rd.y,.002); vec3 mk=skyc(normalize(rd)); mk*=mix(1.,.5,smoothstep(.12,.55,-ray.y/dist)); /* looking down into it, dark water gives less back */ c=mix(mk*vec3(.86,.88,.96)+vec3(.006,.008,.02),c,.1+.2*ln); } // the other sky
      #endif
      float s=-w+(vn(p*.8+uTime*.3)-.5)*1.1,se=clamp(px*.7,.04,.5); vec3 sl=min(b*1.12+.04,vec3(1.)); c=mix(c,sl,(1.-smoothstep(7.-se*3.,7.+se*3.,s))*.3); c=mix(c,sl,(1.-smoothstep(4.4-se*2.,4.4+se*2.,s))*.38); // shallows, in two flat steps
      #ifndef CLOUDS
        float ts=texture2D(uShad,(p-uOrg.xy)/uOrg.zw).r; c=mix(c,c*mix(vec3(1.),uShade,.75),smoothstep(.42,.58,ts+(vn(p*1.3+uTime*.5)-.5)*.3)*(1.-uSea)); // shade from bridges and trees, wobbling
      #endif
      float gl=step(.9,vn(vec2(p.x*.5+uTime*.22,p.y*2.3-uTime*.1)))*step(.55,vn(p*.11-uTime*.07)); c=mix(c,f,gl*.7*smoothstep(10.,26.,dist)*(1.-smoothstep(130.,320.,dist))); // flat sun glints
      // shore foam: breathing bands
      float br=s-1.+sin(uTime*1.3+p.x*.1)*.25,lace=vn(p*1.15+vec2(uTime*.16,-uTime*.11))*.62+vn(p*2.9-uTime*.13)*.38,fo=max(1.-smoothstep(-.78-se,-.78+se,br),smoothstep(-.05-se*.25,.05+se*.25,lace-mix(.34,.76,clamp((br+.8)/2.6,0.,1.)))*(1.-smoothstep(1.5,2.1,br))); float bw=.13+.1*vn(p*.45); float bd=1.-smoothstep(bw-se*.5,bw+se*.5,abs(s-3.2-sin(uTime*.9+p.y*.1)*.6)); c=mix(c,f,clamp(fo+bd*.7*step(.3,vn(p*.35+9.)),0.,1.)*mix(.92,.6,uNeon));
      #ifdef ICE
        if(s<5.){ float ie=s+(vn(p*.55)-.5)*2.6; float ic=1.-smoothstep(3.1-se,3.1+se,ie); vec2 q=cell(p*.33); float ck=1.-smoothstep(.02,.02+e*1.6,q.y-q.x); vec3 ih=mix(vec3(.93,.975,1.),vec3(.76,.89,.99),smoothstep(.5-ke,.5+ke,vn(p*.3+4.))); ih=mix(ih,a,ck*.42); c=mix(c,a*.62,(1.-smoothstep(3.42-se,3.42+se,ie))*.8); c=mix(c,ih,ic); } // shelf ice along the bank
      #endif
      if(uSea>.5){ float s3=1.-smoothstep(.2,.34,abs(s-6.5-sin(uTime*.7)*1.2)); c=mix(c,f,s3*.45); }
      #endif
      #ifndef LAVA
        { vec3 rv=ray/dist; float gz=1.-max(-rv.y,0.); gz*=gz;gz*=gz;
          #if !defined(MIRROR) && !defined(CLOUDS)
            c=mix(c,uFogS,gz*.34*(1.-uRain*.6)); // toward the horizon, water is mostly sky
          #endif
          #ifndef CLOUDS
          float ha=dot(normalize(rv.xz+1e-5),normalize(uLite.xz)),el=-rv.y-uLite.y; float lane=exp(-(1.-ha)*150.)*exp(-el*el*16.); float ch=vn(vec2(p.x*.7+p.y*.12+uTime*.35,p.y*.24-p.x*.05-uTime*.5))*.65+vn(p*vec2(1.7,.8)-uTime*.7)*.35; // a road of light, broken by the chop
          #ifdef MIRROR
            lane*=.5; // the corona is already in the water
          #endif
          c+=uLiteC*(lane*.3+smoothstep(.62-lane*.3,.7-lane*.26,ch)*smoothstep(.03,.3,lane)*.85)*(1.-uRain*.75);
          #endif
        }
      #endif
      for(int i=0;i<4;i++){ float t=uTime-uRp[i].z; if(t<0.||t>3.)continue; float r=length(p-uRp[i].xy); for(int j=0;j<3;j++){ float R=t*3.4-float(j)*1.1; if(R>0.)c=mix(c,f,(1.-smoothstep(.08,.16,abs(r-R)))*(1.-t/3.)); } }
      if(uRain>.01&&dist<60.){ vec2 rq=p*1.1,ri=floor(rq); float h0=h21(ri),ph=uTime*1.3+h0*7.,rt=fract(ph),h1=h21(ri+floor(ph)*3.17); vec2 o=vec2(.32+.36*h1,.32+.36*fract(h1*57.)); c=mix(c,f,(1.-smoothstep(.02,.055+px*.6,abs(length(fract(rq)-o)-rt*.3)))*step(.5,h0*.4+h1*.6)*uRain*(1.-rt)*(1.-smoothstep(18.,55.,dist))); } // rings where the drops land, never the same place twice
      gl_FragColor=vec4(wx(c,ray),uSea>.5?1.:.93); }`,
  });
}

const geoCache = {};
const tg = (k, hi) => (geoCache[k + hi] ||= treeGeo(k, hi));

const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = V(0, 1, 0), S3 = V(1, 1, 1), P3 = V(0, 0, 0);
const setInst = (m, i, x, y, z, rot, sx, sy = sx) => { M4.compose(P3.set(x, y, z), Q.setFromAxisAngle(UP, rot), S3.set(sx, sy, sx)); m.setMatrixAt(i, M4); };

// ---------- hole scene ----------
export class HoleScene {
  constructor(W) {
    this.W = W; const T = (this.T = W.T), H = W.hole, th = (this.th = THEMES[H.id]); applyTheme(th);
    this.group = new THREE.Group(); this.r = rng(H.seed * 13); this.anim = []; this.aura = new Aura(); this.lights = []; this.feet = []; this.placed = []; U.uMist.value.x = T.level;
    this.sky = makeSky(H.id, th); this.group.add(this.sky);
    this.buildTerrain(); this.buildWater(); this.buildOuter(); this.buildTrees(); this.buildTufts(); this.buildProps(); this.buildPin(); this.buildLights(); this.shadowTex.needsUpdate = true;
  }
  add(o) { this.group.add(o); return o; }
  gy(x, z) { return this.T.height(x, z); }

  buildTerrain() {
    const T = this.T, th = this.th, sun = U.uSun.value;
    // red: baked tree and prop shadows (crisped in-shader). green: pools of lamplight, added by buildLights
    const pxm = 3, w = Math.round((T.nx - 1) * CELL * pxm), h = Math.round((T.nz - 1) * CELL * pxm);
    const tex = canvasTex(w, h, (g) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.fillStyle = '#f00'; const L = 0.8; for (const t of this.W.trees) { const ox = -sun.x / sun.y * t.cy * L, oz = -sun.z / sun.y * t.cy * L; const X = (t.x - T.x0) * pxm, Z = (t.z - T.z0) * pxm; for (let i = 0; i < 5; i++) { const a = i * 1.26 + t.rot; g.beginPath(); g.arc(X + (ox + Math.cos(a) * t.R * 0.45) * pxm, Z + (oz + Math.sin(a) * t.R * 0.45) * pxm, t.R * 0.52 * pxm, 0, TAU); g.fill(); } g.lineWidth = t.tr * 2 * pxm; g.strokeStyle = '#f00'; g.beginPath(); g.moveTo(X, Z); g.lineTo(X + ox * pxm, Z + oz * pxm); g.stroke(); } });
    tex.flipY = false; tex.needsUpdate = true; this.shadowTex = tex; this.shadowG = tex.image.getContext('2d'); this.pxm = pxm;
    const g = (this.tgeo = new THREE.BufferGeometry()), N = T.nx * T.nz, P = new Float32Array(N * 3), I = new Uint32Array((T.nx - 1) * (T.nz - 1) * 6);
    for (let j = 0; j < T.nz; j++) for (let i = 0; i < T.nx; i++) { const k = j * T.nx + i; P[k * 3] = T.x0 + i * CELL; P[k * 3 + 1] = T.h[k]; P[k * 3 + 2] = T.z0 + j * CELL; }
    let q = 0; for (let j = 0; j < T.nz - 1; j++) for (let i = 0; i < T.nx - 1; i++) { const a = j * T.nx + i, b = a + 1, c = a + T.nx, e = c + 1; I[q++] = a; I[q++] = c; I[q++] = b; I[q++] = b; I[q++] = c; I[q++] = e; }
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setIndex(new THREE.BufferAttribute(I, 1));
    this.normals([0, 0, T.nx - 1, T.nz - 1]); g.setAttribute('rise', new THREE.BufferAttribute(this.rise(), 1));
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
  // How far each point stands above (+) or below (-) the ground around it, about -1 to 1. Read once: it only tints the light.
  rise() {
    const { h, nx, nz } = this.T, out = new Float32Array(nx * nz), at = (i, j) => h[clamp(j, 0, nz - 1) * nx + clamp(i, 0, nx - 1)]; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { let s = 0; for (const [r, w] of [[4, 0.1], [9, 0.15]]) s += w * (at(i - r, j) + at(i + r, j) + at(i, j - r) + at(i, j + r)); out[j * nx + i] = clamp((h[j * nx + i] - s) / 1.7, -1, 1); } return out;
  }
  syncTerrain() {
    const rc = this.W.dirty; if (!rc) return; this.W.dirty = null; const T = this.T, P = this.tgeo.attributes.position;
    for (let j = rc[1]; j <= rc[3]; j++) for (let i = rc[0]; i <= rc[2]; i++) { const k = j * T.nx + i; P.array[k * 3 + 1] = T.h[k]; }
    P.needsUpdate = true; this.normals(rc);
  }
  buildWater() {
    const T = this.T, sea = !!this.W.hole.land, w = sea ? 1500 : (T.nx - 1) * CELL, h = sea ? 1500 : (T.nz - 1) * CELL;
    const g = new THREE.PlaneGeometry(w, h, sea ? 110 : 1, sea ? 110 : 1); g.rotateX(-Math.PI / 2);
    this.wmat = waterMat(T, this.th, this.tu.uSdf.value, sea, this.shadowTex, this.sky.material.uniforms); const m = this.add(new THREE.Mesh(g, this.wmat)); m.position.set(T.x0 + ((T.nx - 1) * CELL) / 2, T.level, T.z0 + ((T.nz - 1) * CELL) / 2); m.renderOrder = 1; this.rp = 0;
  }
  ripple(x, z) { this.wmat.uniforms.uRp.value[this.rp++ % 4].set(x, z, U.uTime.value, 0); }
  buildOuter() { // rolling hills beyond the playfield so the edge never shows
    if (this.W.hole.land) return; const T = this.T, th = this.th, C = 16, R = 420, cx = T.x0 + (T.nx * CELL) / 2, cz = T.z0 + (T.nz * CELL) / 2, hx = (T.nx * CELL) / 2, hz = (T.nz * CELL) / 2;
    const nx = Math.ceil((hx + R) * 2 / C), nz = Math.ceil((hz + R) * 2 / C), g = new THREE.PlaneGeometry(nx * C, nz * C, nx, nz); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
    const at = (x, z) => { const qx = clamp(x, cx - hx + 3, cx + hx - 5), qz = clamp(z, cz - hz + 3, cz + hz - 5), o = hyp(x - qx, z - qz); let h = T.height(qx, qz); if (h < T.level + 1) h = T.level + 1.2; return [o, h + smooth(0, 130, o) * (20 + 24 * fbm(x * 0.012, z * 0.012)) - 0.4]; };
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) + cx, z = p.getZ(i) + cz, [o, h] = at(x, z); p.setXYZ(i, x, o < 0.01 ? T.height(x, z) - 9 : h, z); }
    g.computeVertexNormals(); const m = this.add(new THREE.Mesh(g, toon({ color: th.rough[1], patch: 1, rim: 0 }))); m.frustumCulled = false;
    const kinds = th.outer, r = this.r;
    for (const k of kinds) { const n = 260, im = new THREE.InstancedMesh(tg(k, false), toon({ vc: 1, dapple: 1, rim: 0.1 }), n); for (let i = 0; i < n; i++) { let x, z; do { x = cx + (r() * 2 - 1) * (hx + 170); z = cz + (r() * 2 - 1) * (hz + 170); } while (Math.abs(x - cx) < hx + 2 && Math.abs(z - cz) < hz + 2); setInst(im, i, x, at(x, z)[1] - 0.5, z, r() * 6, r.range(1.2, 2.1)); } im.frustumCulled = false; this.add(im); }
  }
  buildTrees() {
    const by = {}; for (const t of this.W.trees) { const k = t.kind + '|' + Math.floor(-t.z / 85); (by[k] ||= []).push(t); }
    this.lods = [];
    const mk = (kind, hi, list) => { const m = new THREE.InstancedMesh(tg(kind, hi), (this['tm' + kind] ||= toon({ vc: 1, sway: 1, dapple: 1 })), list.length); list.forEach((t, i) => setInst(m, i, t.x, t.y, t.z, t.rot, t.s)); m.computeBoundingSphere(); return m; };
    this.treeInk = ink({ sway: 1, w: 1.7, max: 0.09, color: this.th.ink });
    for (const k in by) { const list = by[k], kind = k.split('|')[0], hi = mk(kind, true, list), lo = mk(kind, false, list), o = new THREE.InstancedMesh(tg(kind, true), this.treeInk, list.length); o.instanceMatrix = hi.instanceMatrix; o.computeBoundingSphere(); this.add(hi); this.add(lo); this.add(o); this.lods.push({ hi, lo, o, c: hi.boundingSphere.center }); }
    // dynamic overgrowth pool
    const dk = this.W.hole.grow; this.dynT = new THREE.InstancedMesh(tg(dk, true), toon({ vc: 1, sway: 1, dapple: 1 }), 24); this.dynO = new THREE.InstancedMesh(tg(dk, true), this.treeInk, 24); this.dynO.instanceMatrix = this.dynT.instanceMatrix; this.dynT.frustumCulled = this.dynO.frustumCulled = false; this.dynT.count = this.dynO.count = 0; this.add(this.dynT); this.add(this.dynO);
  }
  buildTufts() {
    const T = this.T, r = this.r, g = new THREE.BufferGeometry(), P = [], N = [];
    for (let i = 0; i < 5; i++) { const a = i * 1.257, x = Math.cos(a) * 0.12, z = Math.sin(a) * 0.12, dx = -Math.sin(a) * 0.045, dz = Math.cos(a) * 0.045, h = 0.34 + (i % 3) * 0.12; P.push(x - dx, 0, z - dz, x + dx, 0, z + dz, x * 2.6, h, z * 2.6); for (let j = 0; j < 3; j++) N.push(0.1, 0.95, 0.1); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(30), 2));
    const list = []; for (let i = 0; i < 26000 && list.length < 5200; i++) { const x = r.range(T.x0 + 2, T.x0 + T.nx * CELL - 3), z = r.range(T.z0 + 2, T.z0 + T.nz * CELL - 3), f = T.bilinear(T.fair, x, z), gg = T.bilinear(T.green, x, z); if (f < 0.6 || gg < 2.4 || f > 46 || T.bilinear(T.sand, x, z) < 0.6 || T.bilinear(T.water, x, z) < 1.8) continue; list.push([x, z]); }
    const m = new THREE.InstancedMesh(g, toon({ side: THREE.DoubleSide, rim: 0, tuft: 1 }), list.length), c1 = col(this.th.rough[0]), c2 = col(this.th.fair[1]); const c = new THREE.Color(), fl = this.th.fl;
    list.forEach(([x, z], i) => { setInst(m, i, x, T.height(x, z) - 0.03, z, r() * 6, r.range(0.8, 1.7)); if (r() < 0.07) r.pick(fl); else c.copy(c1).lerp(c2, r() * 0.7); m.setColorAt(i, c); }); m.frustumCulled = false; this.tufts = this.add(m); this.buildFlowers(list, fl);
  }
  buildFlowers(list, fl) { // five-petal blooms in loose drifts, a few steps off the fairway
    const id = this.W.hole.id, r = rng(this.W.hole.seed * 29 + 3), T = this.T, P = [{ g: new THREE.CircleGeometry(0.05, 6).rotateX(-Math.PI / 2), p: [0, 0.4, 0], c: '#ffe27a' }], em = this.th.neon || this.th.lava || id === 'glow' ? 0.7 : 0; for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; P.push({ g: new THREE.CircleGeometry(0.1, 6).rotateX(-Math.PI / 2 + 0.35), p: [Math.sin(a) * 0.115, 0.385, Math.cos(a) * 0.115], r: [0, a, 0], s: [0.85, 1, 1.15], c: '#ffffff', e: em }); }
    const L = [], n = ['dune', 'bone'].includes(id) || this.th.lava || this.th.ice ? 110 : 320; for (let i = 0; i < 400 && L.length < n; i++) { const [x, z] = r.pick(list); if (T.bilinear(T.fair, x, z) > 26) continue; const k = 3 + Math.floor(r() * 6), c = r.pick(fl); for (let j = 0; j < k; j++) { const X = x + (r() - 0.5) * 3.4, Z = z + (r() - 0.5) * 3.4; if (T.bilinear(T.fair, X, Z) > 0.8 && T.bilinear(T.green, X, Z) > 2.4 && T.bilinear(T.sand, X, Z) > 0.8 && T.bilinear(T.water, X, Z) > 1.8) L.push([X, Z, c]); } }
    if (!L.length) return; const m = new THREE.InstancedMesh(merge(P), toon({ vc: 1, side: THREE.DoubleSide, rim: 0, tuft: 1 }), L.length), c = new THREE.Color(); L.forEach(([x, z, k], i) => { setInst(m, i, x, T.height(x, z) - 0.02, z, r() * 6, r.range(1, 1.7)); m.setColorAt(i, c.set(k)); }); m.frustumCulled = false; this.add(m);
  }
  // Paint a prop's silhouette into the baked shadow map, thrown along the sun onto level ground at its feet.
  cast(geo, x, z, rot = 0, s = 1, dy = 0) {
    const T = this.T, g = this.shadowG, k = this.pxm, u = U.uSun.value, c = Math.cos(rot) * s, n = Math.sin(rot) * s, P = geo.attributes.position, I = geo.index.array, X = new Float32Array(P.count * 2);
    for (let i = 0; i < P.count; i++) { const px = P.getX(i), pz = P.getZ(i), h = Math.max(0, P.getY(i) * s + dy) * 0.8; X[i * 2] = (x + px * c + pz * n - (u.x / u.y) * h - T.x0) * k; X[i * 2 + 1] = (z - px * n + pz * c - (u.z / u.y) * h - T.z0) * k; }
    geo.boundingBox || geo.computeBoundingBox(); const bb = geo.boundingBox; this.feet.push([x, z, Math.min(9, Math.max(bb.max.x, bb.max.z) * s * 1.25)]);
    g.fillStyle = '#f00'; g.beginPath(); for (let i = 0; i < I.length; i += 3) { const a = I[i] * 2, b = I[i + 1] * 2, d = I[i + 2] * 2, w = (X[b] - X[a]) * (X[d + 1] - X[a + 1]) - (X[d] - X[a]) * (X[b + 1] - X[a + 1]); if (Math.abs(w) < 0.02) continue; const [e, f] = w > 0 ? [b, d] : [d, b]; g.moveTo(X[a], X[a + 1]); g.lineTo(X[e], X[e + 1]); g.lineTo(X[f], X[f + 1]); } g.fill();
  }
  // Every glowing prop lights the turf at its feet and wears a halo. The light sits at the middle of whatever is bright on the model.
  glowAt(geo) { if (geo.userData.glow !== undefined) return geo.userData.glow; const e = geo.attributes.em, p = geo.attributes.position; let n = 0, x = 0, y = 0, z = 0; for (let i = 0; i < e.count; i++) if (e.getX(i) > 0.6) { n++; x += p.getX(i); y += p.getY(i); z += p.getZ(i); } return (geo.userData.glow = n ? [x / n, y / n, z / n] : null); }
  light(x, y, z, r, o = {}) { this.lights.push([x, z, r * 1.9, o.pool ?? 1]); if (this.th.lamp) this.aura.add({ x, y, z, w: r, c: o.c || this.th.lamp[0], a: (o.a ?? 0.75) * (0.35 + 0.65 * this.th.lamp[1]), wob: o.wob ?? 0.08, near: o.near ?? 1.6 }); }
  halo(x, y, d, w, c, a = 0.6, o = {}) { return this.aura.add({ x, y, z: -d, w, c, a, ...o }); }
  haze(x, y, d, w, h, c, a = 0.4, o = {}) { return this.aura.add({ x, y, z: -d, w, h, c, a, kind: 'mist', near: w * 0.8, ...o }); }
  shaft(x, y, d, w, h, c, a = 0.25, lean = 0, o = {}) { return this.aura.add({ x, y, z: -d, w, h, c, a, lean, kind: 'shaft', near: 9, ...o }); }
  buildLights() {
    const T = this.T, g = this.shadowG, k = this.pxm; g.save(); g.globalCompositeOperation = 'lighter';
    for (const [x, z, r, a] of this.lights) { const X = (x - T.x0) * k, Z = (z - T.z0) * k, R = r * k, q = g.createRadialGradient(X, Z, 0, X, Z, R); for (const [t, v] of [[0, 0.62], [0.3, 0.4], [0.65, 0.12], [1, 0]]) q.addColorStop(t, `rgba(0,255,0,${v * a})`); g.fillStyle = q; g.fillRect(X - R, Z - R, R * 2, R * 2); }
    // blue: soft contact shade under every trunk and prop
    const dab = canvasTex(64, 64, (d) => { const q = d.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(0,0,255,1)'); q.addColorStop(0.4, 'rgba(0,0,255,.62)'); q.addColorStop(1, 'rgba(0,0,255,0)'); d.fillStyle = q; d.fillRect(0, 0, 64, 64); }), spot = (x, z, r, a) => { g.globalAlpha = a; g.drawImage(dab.image, (x - r - T.x0) * k, (z - r - T.z0) * k, r * 2 * k, r * 2 * k); };
    for (const t of this.W.trees) spot(t.x, t.z, t.R * 1.05, 0.62); for (const [x, z, r] of this.feet) spot(x, z, r, 0.8); g.restore();
    const m = this.aura.build(); if (m) this.add(m);
  }
  props(geo, list, w = 2.2) { // many of one thing in two draw calls: [[x, z, scale], ...]
    const m = new THREE.InstancedMesh(geo, toon({ vc: 1, rim: 0.4 }), list.length), o = new THREE.InstancedMesh(geo, ink({ w, max: 0.09, color: this.th.ink }), list.length); list.forEach(([x, z, s = 1], i) => { setInst(m, i, x, this.gy(x, z), z, 0, s); this.cast(geo, x, z, 0, s); this.placed.push([x, z]); const q = this.glowAt(geo); if (q) this.light(x + q[0] * s, this.gy(x, z) + q[1] * s, z + q[2] * s, 1.15 + q[1] * s * 0.55); }); o.instanceMatrix = m.instanceMatrix; m.computeBoundingSphere(); o.boundingSphere = m.boundingSphere; this.add(m); this.add(o);
  }
  prop(geo, x, z, rot = 0, s = 1, dy = 0, w = 2.2, o = {}) { this.placed.push([x, z]); const m = inked(geo, toon({ vc: 1, rim: 0.4, ...o }), w, 0.09, this.th.ink); m.position.set(x, this.gy(x, z) + dy, z); m.rotation.y = rot; m.scale.setScalar(s); this.cast(geo, x, z, rot, s, dy); return this.add(m); }
  // A true reflection for the mirror sea: the same mesh drawn upside down under the surface, rippling, fading with depth.
  reflect(m, geo) {
    const mk = (land) => new THREE.ShaderMaterial({ transparent: true, side: THREE.BackSide, defines: land ? { LAND: 1 } : {}, uniforms: { ...U, uLevel: { value: this.T.level }, k1: { value: col(this.th.rock[0]) }, k2: { value: col(this.th.rough[0]) } },
      vertexShader: `${GLSL} uniform float uLevel;varying vec3 vW,vN,vC;varying float vE,vD;
        #ifdef LAND
          uniform vec3 k1,k2;
        #else
          attribute vec3 color;attribute float em;
        #endif
        void main(){ vec4 w=modelMatrix*vec4(position,1.); vN=normalize(mat3(modelMatrix)*normal); vD=w.y-uLevel;
        #ifdef LAND
          vC=mix(k1,k2,smoothstep(.7,.85,normal.y));vE=0.;
        #else
          vC=color;vE=em;
        #endif
          w.y=uLevel-vD; w.x+=(sin(w.y*1.1+uTime*1.5)*.16+sin(w.y*.43-uTime*.9+w.z*.1)*.26)*smoothstep(0.,6.,vD); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `${GLSL} varying vec3 vW,vN,vC;varying float vE,vD; void main(){ if(vD<.02)discard; float l=dot(normalize(vN),uSun)*.5+.5; vec3 c=mix(vC*uShade,vC,smoothstep(.47,.53,l)); c=mix(c,vC,vE)*vec3(.74,.76,.88); float a=.74*(1.-smoothstep(6.,58.,vD)*.72); a*=.86+.14*step(.4,vn(vec2(vW.x*.25,vW.y*2.2+uTime*1.4))); gl_FragColor=vec4(wx(c,vW-cameraPosition),a*(1.-uRain*.55)); }` });
    const r = new THREE.Mesh(geo, m === this.terrainMesh ? mk(true) : (this.rmat ||= mk(false))); r.frustumCulled = false; r.renderOrder = 1.5; m.add(r); return r;
  }
  buildProps() {
    const id = this.W.hole.id, T = this.T, r = this.r, neon = !!this.th.neon;
    // tee markers
    for (const s of [-1, 1]) this.prop(merge([{ g: new THREE.SphereGeometry(0.16, 12, 8), p: [0, 0.14, 0], c: this.th.tee, e: neon }]), s * 2.6, -1.2);
    const rocks = (n, pred, big = 1.1) => { const g = merge([{ g: rockGeo(id.length), c: this.th.rock[0], c2: this.th.rock[1] }]), L = []; for (let i = 0; i < 4000 && L.length < n; i++) { const x = r.range(T.x0 + 5, T.x0 + T.nx * CELL - 5), z = r.range(T.z0 + 5, T.z0 + T.nz * CELL - 5); if (pred(x, z)) L.push([x, z]); } if (!L.length) return; const m = new THREE.InstancedMesh(g, toon({ vc: 1, rim: 0.42 }), L.length), o = new THREE.InstancedMesh(g, ink({ w: 2, max: 0.08, color: this.th.ink }), L.length); L.forEach(([x, z], i) => { const a = r() * 6, k = r.range(0.35, id === 'cliff' ? 2.6 : big); setInst(m, i, x, Math.max(T.height(x, z), T.level - 0.2), z, a, k); this.cast(g, x, z, a, k); }); o.instanceMatrix = m.instanceMatrix; m.frustumCulled = o.frustumCulled = false; this.add(m); this.add(o); };
    if (id === 'sakura') {
      this.prop(torii(false), 0, -72, 0, 1.25); this.prop(torii(false), -9, -352, 0, 1.1);
      const bz = -T.fairCurve.reduce((b, p) => (Math.abs(p[1] - 270) < Math.abs(b[1] - 270) ? p : b))[1]; const b = this.add(inked(bridge(13), toon({ vc: 1 }), 2, 0.07, this.th.ink)); b.position.set(-1, T.level + 0.7, bz + 1);
      this.cast(bridge(13), -1, bz + 1, 0, 1, 1.4); this.lamps([[-7, 3], [7, 3], [-22, 312], [8, 334], [-24, 332]], lantern(false));
      this.prop(shrine(false), -44, -352, 0.5, 0.9);
      rocks(40, (x, z) => { const w = T.bilinear(T.water, x, z); return w > -0.6 && w < 1.6; });
      this.lilies(26); this.koi();
    } else if (id === 'cliff') {
      const lh = this.prop(lighthouse(), 66, -207, 0.4, 1.0, 0, 2.2, { far: 0.7 }); this.beam(lh); this.halo(66, this.gy(66, -207) + 16.2, 207, 9, '#fff0b4', 0.7); this.prop(torii(false), 58, -96, 0.5, 0.8); this.prop(torii(false), 2, 24, 0, 1.0); this.lamps([[-6, -6], [6, -6], [22, 162], [-4, 170]], lantern(false));
      rocks(70, (x, z) => { const w = T.bilinear(T.water, x, z); return w > 0.4 && w < 3 && !(Math.abs(x) < 16 && z < 30 && z > -40); });
      this.gulls();
    } else if (id === 'neon') {
      const tg_ = torii(true); for (const d of [66, 128, 190, 305, 352, 398]) { const p = T.fairCurve.reduce((b, q) => (Math.abs(q[1] - d) < Math.abs(b[1] - d) ? q : b)); const k = d < 100 ? 1.5 : 2.6; this.prop(tg_, p[0], -d, 0, k); for (const q of [-1, 1]) this.lights.push([p[0] + q * 2.9 * k, -d, 4.5 * k, 0.55]); this.halo(p[0], this.gy(p[0], -d) + 5.2 * k, d, 6.5 * k, '#ff4fd0', 0.2, { near: 6 * k }); }
      this.prop(shrine(true), 9, -496, 0, 1.5, 0, 2.2, { far: 0.65 }); this.halo(9, this.gy(9, -496) + 7, 494, 20, '#ff5fe0', 0.3); const L = lantern(true), Q = []; for (let i = 0; i < 26; i++) { const p = T.fairCurve[Math.floor((i / 26) * T.fairCurve.length)], s = i % 2 ? 1 : -1, x = p[0] + s * (p[2] + 4.5); if (T.bilinear(T.water, x, -p[1]) > 2 && T.bilinear(T.sand, x, -p[1]) > 2) Q.push([x, -p[1], 1.3]); } for (const s of [-1, 1]) Q.push([s * 7, -3], [8 + s * 18, -468, 1.4]); this.props(L, Q);
      rocks(30, (x, z) => { const w = T.bilinear(T.water, x, z); return w > -0.4 && w < 1.5; }); this.holo();
    } else if (BACK9[id]) BACK9[id](this, rocks); else this[id](rocks);
  }
  // ---- landmarks for holes 4 to 9 ----
  road(d) { return this.T.fairCurve.reduce((b, p) => (Math.abs(p[1] - d) < Math.abs(b[1] - d) ? p : b)); } // centre of the fairway, d metres out
  shore(a, b) { const T = this.T; return (x, z) => { const w = T.bilinear(T.water, x, z); return w > a && w < b; }; }
  lamps(at, geo, s = 1) { this.props(geo, at.map(([x, d]) => [x, -d, s])); }
  scatter(geo, list, y, size, o = {}) { // instanced, optionally bobbing
    if (!list.length) return; const m = new THREE.InstancedMesh(geo, toon({ vc: 1, rim: 0.4 }), list.length), k = new THREE.InstancedMesh(geo, ink({ w: o.w ?? 1.8, max: 0.07, color: this.th.ink }), list.length); list.forEach(([x, z], i) => { const a = this.r() * 6, q = this.r.range(...size); setInst(m, i, x, y(x, z), z, a, q); if (!o.bob && !this.W.hole.land) this.cast(geo, x, z, a, q); }); k.instanceMatrix = m.instanceMatrix; m.frustumCulled = k.frustumCulled = false; m.renderOrder = k.renderOrder = 2; this.add(m); this.add(k);
    if (o.bob) this.anim.push((t) => { m.position.y = k.position.y = Math.sin(t * o.speed) * o.bob; });
  }
  wet(n, depth, gap, ok = () => true) { const T = this.T, r = this.r, L = []; for (let i = 0; i < 9000 && L.length < n; i++) { const x = r.range(T.x0 + 5, T.x0 + T.nx * CELL - 5), z = r.range(T.z0 + 5, T.z0 + T.nz * CELL - 5); if (T.bilinear(T.water, x, z) < -depth && ok(x, z) && L.every((q) => hyp(q[0] - x, q[1] - z) > gap)) L.push([x, z]); } return L; }
  maple(rocks) {
    const [ax, ad] = this.road(228), [bx, bd] = this.road(274), a = this.gy(ax, -ad), b = this.gy(bx, -bd), L = hyp(bx - ax, bd - ad, b - a), g = this.add(inked(ropeBridge(L, L * 0.07), toon({ vc: 1, rim: 0.4 }), 2, 0.07, this.th.ink)); // hung bank to bank
    g.position.set((ax + bx) / 2, (a + b) / 2 + 0.35, -(ad + bd) / 2); g.rotation.order = 'YXZ'; g.rotation.y = -Math.atan2(bx - ax, bd - ad); g.rotation.x = Math.atan2(b - a, hyp(bx - ax, bd - ad));
    this.prop(pagoda(), 52, -356, -0.35, 1.25, 0, 2.2, { far: 0.65 }); for (const [x, d, w] of [[-34, 262, 26], [2, 252, 22], [34, 246, 24], [66, 238, 28]]) this.haze(x, this.T.level + 3, d, w, 6, '#ffdcae', 0.34); this.prop(torii(false), 0, -64, 0, 1.25); this.lamps([[-7, 3], [7, 3], [21, 330], [52, 326], [-10, 214], [6, 212]], lantern(false)); rocks(80, this.shore(-0.4, 7), 1.9);
  }
  marsh(rocks) {
    const T = this.T, pond = (x, z) => x > -14 && z > -300 && z < -95; this.prop(toad(), 40, -346, -0.45, 1.3, 0, 2.2, { far: 0.7 }); for (const [x, d, w] of [[22, 130, 22], [44, 180, 24], [6, 214, 18], [52, 236, 22], [34, 270, 22], [-68, 130, 20]]) this.haze(x, T.level + 1.8, d, w, 3.6, '#b4d4dc', 0.34);
    this.scatter(lotus(), this.wet(11, 5, 15, pond), () => T.level - 0.02, [0.9, 1.7]); const FL = this.wet(30, 2.2, 7); for (const [x, z] of FL) this.halo(x, T.level + 0.6, -z, 2.6, '#ffb04a', 0.6, { wob: 0.15 }); this.scatter(floatLantern(), FL, () => T.level + 0.02, [0.8, 1.25], { bob: 0.05, speed: 1.4 }); this.lilies(60, -86, 70, 95, 366);
    const L = lantern(false, ['#6f7f86', '#ffd45e']), Q = []; for (let i = 0; i < 16; i++) { const p = T.fairCurve[Math.floor((i / 16) * T.fairCurve.length)], x = p[0] - p[2] - 3.4; if (T.bilinear(T.water, x, -p[1]) > 2 && T.bilinear(T.sand, x, -p[1]) > 1.5) Q.push([x, -p[1], 1.35]); } this.props(L, Q); this.lamps([[-6, 3], [6, 3], [2, 338], [31, 330]], L, 1.2);
    this.prop(torii(false, 1, ['#c8483f', '#22303a', 0]), 29, -240, 0.12, 1.05); rocks(46, this.shore(-0.3, 1.5));
  }
  frost(rocks) {
    const T = this.T; this.prop(bellTower(), -2, -200, 0, 1.35, 0, 2.2, { far: 0.7 }); this.prop(snowman(), 7.5, 4, -0.7, 0.95); this.prop(torii(false), -30, -108, 0.5, 1.1); this.lamps([[-6.5, 2], [-20, 160], [9, 178]], lantern(false, ['#9fb0d0', '#ffe08a']), 1.1);
    const floe = merge([{ g: cyl(1.5, 1.35, 0.26, 7), c: '#ffffff', c2: '#b9defa' }]); this.scatter(floe, this.wet(34, 1.6, 4.2), () => T.level + 0.03, [0.5, 1.35], { bob: 0.03, speed: 1 }); this.scatter(treeGeo('icicle', true), this.wet(5, 5, 13), () => T.level - 0.6, [0.6, 1]); rocks(40, this.shore(0.2, 3), 1.6);
  }
  dune(rocks) {
    const [ax, ad] = this.road(118); this.prop(sandArch(), ax, -ad, 0, 1.25); this.prop(sandFox(), 22, -384, -0.55, 1.5, 0, 2.2, { far: 0.75 }); const C = [column(3), column(5), column(2)]; [[-24, 300], [9, 300], [-27, 316], [6, 318], [-36, 372], [-30, 382], [-7, 4], [7, 4]].forEach(([x, d], i) => this.prop(C[i > 5 ? 2 : i % 3], x, -d, i, i > 5 ? 0.62 : 0.95));
    const r = this.r, T = this.T, P = []; for (let i = 0; i < 400 && P.length < 9; i++) { const a = r() * TAU, x = 61 + Math.cos(a) * r.range(12, 24), z = -181 + Math.sin(a) * r.range(12, 24); if (T.bilinear(T.water, x, z) > 2 && P.every((q) => hyp(q[0] - x, q[1] - z) > 5)) P.push([x, z]); } this.scatter(treeGeo('palm', true), P, (x, z) => this.gy(x, z), [0.8, 1.2]); rocks(50, (x, z) => T.bilinear(T.fair, x, z) > 6 && T.bilinear(T.green, x, z) > 8 && T.bilinear(T.water, x, z) > 2, 2.1);
  }
  ember(rocks) {
    const T = this.T, [ax, ad] = this.road(96); this.prop(oniGate(), ax, -ad, 0, 1.35); this.prop(oniGate(), -12, -392, 0, 1.5); this.lamps([[-7, 3], [7, 3], [-27, 350], [2, 376]], lantern(false, ['#5a4660', '#ff9a3c']), 1.15);
    const L = [], r = this.r; for (let i = 0; i < 3000 && L.length < 16; i++) { const x = r.range(-96, 98), z = -r.range(30, 420), f = Math.min(T.bilinear(T.fair, x, z), T.bilinear(T.green, x, z)); if (f > 14 && f < 60 && T.bilinear(T.water, x, z) > 6) L.push([x, z]); } for (const [x, z] of L) { this.halo(x, this.gy(x, z) + 1.8, -z, 4.4, '#ff7a2a', 0.6, { wob: 0.25 }); this.lights.push([x, z, 6, 0.8]); this.haze(x, this.gy(x, z) + 6, -z, 4, 6, '#4a2436', 0.4); } this.scatter(vent(), L, (x, z) => this.gy(x, z) - 0.2, [0.9, 2.2]);
    for (const [x, d] of [[ax, ad], [-12, 392]]) this.halo(x, this.gy(x, -d) + 7.5, d - 1, 8, '#ff9a34', 0.3, { near: 8 });
    this.scatter(treeGeo('obsidian', true), this.wet(9, 2.6, 16), () => T.level - 1.2, [0.55, 0.95]); rocks(90, this.shore(-0.3, 4), 1.9);
  }
  crown(rocks) {
    const T = this.T, gold = torii(false, 1, ['#ffd45e', '#8f7fe0', 0.25]), L = lantern(false, ['#cdbdf0', '#fff3b0']); this.prop(starGate(), 2, -497, 0, 1.7, 0, 2.2, { far: 0.55, metal: 1 }); this.halo(2, this.gy(2, -497) + 13.6, 498, 22, '#ffe6b0', 0.42); for (const d of [146, 234, 314, 397]) { const p = this.road(d); this.prop(gold, p[0], -d, 0, 2.1); } this.prop(gold, -37, -394, 0, 1.3); this.prop(gold, 0, 22, 0, 1);
    this.lamps([[-7, 3], [7, 3], [-14, 478], [18, 482], [-12, 462], [16, 458]], L, 1.2);
    [[-52, 250, 30, 1.7], [58, 120, 34, 1.5], [70, 330, 46, 2.3], [-66, 340, 40, 1.9], [-50, 60, 26, 1.1], [44, 440, 48, 1.4], [-58, 452, 50, 2.2], [98, 232, 52, 2.6], [-104, 190, 56, 2.7]].forEach(([x, d, y, s], i) => { const m = this.add(inked(this['isle' + (i % 3)] ||= skyIsle(i % 3, i % 3 !== 1), toon({ vc: 1, rim: 0.4 }), 1.8, 0.12, this.th.ink)); m.scale.setScalar(s); m.position.set(x, y, -d); m.rotation.y = i; this.anim.push((t) => { m.position.y = y + Math.sin(t * 0.35 + i * 1.3) * 1.2; m.visible = !this.camP || m.position.distanceTo(this.camP) > 9 * s; }); });
    const r = this.r, P = []; for (let i = 0; i < 4000 && P.length < 58; i++) { const x = r.range(-112, 112), z = -r.range(-30, 530), w = -T.bilinear(T.water, x, z); if (w > 5 && w < 34 && P.every((q) => hyp(q[0] - x, q[1] - z) > 15)) P.push([x, z]); } for (let i = 0; i < 2; i++) this.scatter(cloudPuff(i * 5), P.filter((_, k) => k % 2 === i), () => T.level + 0.5, [1.3, 3], { bob: 0.35, speed: 0.5 + i * 0.2 }); rocks(40, this.shore(0.5, 3), 1.5);
  }
  lilies(n, x0 = 34, x1 = 84, d0 = 140, d1 = 215) { const T = this.T, r = this.r, g = merge([{ g: new THREE.CircleGeometry(0.7, 14, 0.3, 5.7), r: [-Math.PI / 2, 0, 0], c: '#5fc46a' }]), L = []; for (let i = 0; i < 9000 && L.length < n; i++) { const x = r.range(x0, x1), z = -r.range(d0, d1); if (T.bilinear(T.water, x, z) < -2.5) L.push([x, z]); } const m = new THREE.InstancedMesh(g, toon({ vc: 1, side: THREE.DoubleSide }), L.length); L.forEach(([x, z], i) => setInst(m, i, x, T.level + 0.06, z, r() * 6, r.range(0.7, 1.6))); m.frustumCulled = false; m.renderOrder = 2; this.add(m); }
  koi() { const g = merge([{ g: new THREE.SphereGeometry(0.4, 10, 6), s: [0.45, 0.25, 1.4], c: '#ff7a3c' }, { g: new THREE.SphereGeometry(0.2, 8, 6), p: [0, 0.05, 0.25], s: [0.7, 0.4, 1], c: '#fff' }, { g: new THREE.ConeGeometry(0.22, 0.5, 5), p: [0, 0, -0.7], r: [1.57, 0, 0], s: [1, 1, 0.3], c: '#ffb07a' }]); for (let i = 0; i < 6; i++) { const m = this.add(new THREE.Mesh(g, toon({ vc: 1 }))); m.renderOrder = 2; const R = 4 + i * 1.7, o = i * 1.3; this.anim.push((t) => { const a = t * 0.25 * (i % 2 ? 1 : -1) + o; m.position.set(58 + Math.cos(a) * R, this.T.level + 0.02, -180 + Math.sin(a) * R * 1.2); m.rotation.y = -a + (i % 2 ? 0 : Math.PI) + Math.sin(t * 4 + i) * 0.15; }); } }
  beam(lh) { const g = new THREE.ConeGeometry(7, 70, 20, 1, true); g.translate(0, -35, 0); g.rotateZ(Math.PI / 2); const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying float x; void main(){ x=abs(position.x)/70.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying float x; void main(){ float a=.17*(1.-x)*(1.-x)+.03*step(x,.55)*(1.-x); gl_FragColor=vec4(vec3(1.,.95,.69)*a,1.); }' })); m.position.y = 16.2; m.renderOrder = 4; lh.add(m); this.anim.push((t) => { m.rotation.y = t * 0.6; }); }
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
    this.beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 60, 10, 1, true).translate(0, 30, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...U, uC: { value: col(this.th.accent) }, uA: { value: 1 } }, vertexShader: `varying float y;varying vec3 n,v; void main(){ y=position.y/60.; n=normalize(normalMatrix*normal); v=normalize((modelViewMatrix*vec4(position,1.)).xyz); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `uniform vec3 uC;uniform float uA,uTime;varying float y;varying vec3 n,v; void main(){ float k=abs(dot(normalize(n).xz,normalize(v.xz))); gl_FragColor=vec4(mix(uC,vec3(1.),smoothstep(.86,.95,k)*.55),(1.-y)*smoothstep(.15,.9,k)*(.4+.1*sin(uTime*3.+y*30.))*uA); }` })); this.beacon.renderOrder = 6; g.add(this.beacon);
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
    this.tu.uNb.value = W.bunkers.length; this.tu.uNp.value = W.patches.length;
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
