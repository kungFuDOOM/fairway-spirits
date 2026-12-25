// Light and air without post-processing: lamp halos, drifting mist, sun shafts and one rainbow, all camera-facing quads in a single draw call.
import * as THREE from 'three';
import { U, GLSL, col } from './gfx.js';

const KIND = { halo: 0, mist: 1, shaft: 2, bow: 3 };
export class Aura {
  constructor() { this.list = []; }
  // o: { x, y, z, w, h, c, a (strength), kind, lean (shafts), wob (flicker), near (fades out closer than this) }. Returns a handle for move().
  add(o) { this.list.push({ kind: 'halo', a: 1, lean: 0, wob: 0, near: 3, ...o, h: o.h ?? o.w }); return this.list.length - 1; }
  build() {
    const L = this.list, n = L.length; if (!n) return null; const g = new THREE.InstancedBufferGeometry(), P = (this.P = new Float32Array(n * 4)), S = new Float32Array(n * 4), C = new Float32Array(n * 4), at = (a) => new THREE.InstancedBufferAttribute(a, 4);
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    L.forEach((o, i) => { const c = col(o.c), k = i * 4; P.set([o.x, o.y, o.z, o.near], k); S.set([o.w, o.h, KIND[o.kind], o.lean], k); C.set([c.r * o.a, c.g * o.a, c.b * o.a, o.kind === 'mist' ? o.a : o.wob], k); });
    g.setAttribute('ap', (this.ap = at(P))); g.setAttribute('as', at(S)); g.setAttribute('ac', at(C)); g.instanceCount = n;
    // Premultiplied blending: mist covers what is behind it, light only adds.
    const m = (this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { ...U, uK: { value: 1 } },
      vertexShader: `${GLSL} uniform float uK;attribute vec4 ap,as,ac;varying vec2 q;varying vec4 vC;varying float vK,vS;
        void main(){ q=position.xy;vK=as.z;vS=fract(dot(ap.xyz,vec3(.137,.311,.217)));vC=ac; vec4 e=viewMatrix*vec4(ap.xyz,1.); float d=-e.z;
          if(vK>1.5&&vK<2.5){ vec3 r=normalize(vec3(cameraPosition.z-ap.z,0.,ap.x-cameraPosition.x)+1e-5); e=viewMatrix*vec4(ap.xyz+r*(q.x*as.x*(1.1-.35*q.y)+q.y*as.w)+vec3(0.,q.y*as.y,0.),1.); } // shafts stand upright
          else { e.xy+=q*as.xy; e.z+=min(as.x*.55,d*.3); } // step toward the camera, so the ground does not slice it
          float f=uK*smoothstep(ap.w,ap.w*2.2,d)*(1.-.75*smoothstep(uFogN,uFogF*1.15,d)); if(vK<.5)f*=1.-ac.w*(.5+.5*sin(uTime*(7.+vS*5.)+vS*40.)*sin(uTime*3.1+vS*17.)); if(vK>1.5)f*=1.-uRain*.85; vC*=f; if(vK<.5||vK>1.5)vC.a=0.;
          gl_Position=f<.004?vec4(2.,2.,2.,1.):projectionMatrix*e; }`,
      fragmentShader: `${GLSL} varying vec2 q;varying vec4 vC;varying float vK,vS;
        void main(){ float r=length(q),k; vec4 c=vC;
          if(vK<.5){ k=max(0.,1.-r); k=k*k*(.55+.45*k); }
          else if(vK<1.5){ k=max(0.,1.-r*r); k*=k; float n=vn(q*vec2(2.2,1.6)+vec2(uTime*.07+vS*31.,vS*17.)); k*=smoothstep(.12,.85,n*.75+vn(q*4.6-vec2(uTime*.05,vS*9.))*.35); c.rgb=mix(c.rgb,c.a*uFog*vec3(.55,.6,.72),uRain*.6); }
          else if(vK<2.5){ float x=1.-q.x*q.x; k=x*x*smoothstep(-1.,-.2,q.y)*smoothstep(1.,.5,q.y)*(.7+.3*sin(uTime*.5+vS*30.)); }
          else { float b=(r-.74)/.16; k=step(0.,b)*step(b,1.)*smoothstep(-.12,.3,q.y); c.rgb*=clamp(vec3(1.4-abs(b-.95)*3.2,1.3-abs(b-.55)*3.2,1.3-abs(b-.12)*3.4),0.,1.); k*=smoothstep(0.,.2,b)*smoothstep(1.,.8,b); }
          gl_FragColor=c*k; }` })));
    m.frustumCulled = false; m.renderOrder = 6; return m;
  }
  move(i, x, y, z) { const k = i * 4, P = this.P; P[k] = x; P[k + 1] = y; P[k + 2] = z; this.ap.needsUpdate = true; }
}
