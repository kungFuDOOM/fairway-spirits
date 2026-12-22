// Hand-painted (procedurally) anime skies on a dome.
import * as THREE from 'three';
import { U, GLSL, col, canvasTex } from './gfx.js';
import { rng, TAU } from './util.js';

function cumulus(g, r, x, y, w, h, lit, mid, shade) {
  const puffs = []; const n = 16 + Math.floor(w / 26);
  for (let i = 0; i < n; i++) { const t = r() * 2 - 1, top = Math.sqrt(Math.max(0, 1 - t * t)); puffs.push([x + t * w * 0.5, y - r() * h * top * 0.82, (0.13 + 0.15 * r()) * h * (0.55 + top * 0.8)]); }
  const layer = (c, dx, dy, k) => { g.fillStyle = c; g.beginPath(); for (const p of puffs) { g.moveTo(p[0] + dx * p[2] + p[2] * k, p[1] + dy * p[2]); g.arc(p[0] + dx * p[2], p[1] + dy * p[2], p[2] * k, 0, TAU); } g.fill(); };
  g.save(); g.beginPath(); g.rect(x - w, y - h * 2.2, w * 2, h * 2.2 + h * 0.08); g.clip();
  layer(shade, 0, 0, 1); layer(mid, -0.12, -0.16, 0.86); layer(lit, -0.24, -0.32, 0.64); g.restore();
}
const ridge = (g, r, W, y, amp, c, f, base) => {
  g.fillStyle = c; g.beginPath(); g.moveTo(0, base); const o = [r() * 9, r() * 9, r() * 9];
  for (let x = 0; x <= W; x += 6) { const a = (x / W) * TAU; g.lineTo(x, y - amp * (0.5 + 0.3 * Math.sin(a * f + o[0]) + 0.22 * Math.sin(a * f * 2 + o[1]) + 0.1 * Math.sin(a * f * 5 + o[2]) + 0.03 * Math.sin(a * f * 17))); }
  g.lineTo(W, base); g.fill();
};

function paint(id, g, W, H) {
  const r = rng(id.length * 91 + 5), hz = H * 0.88; // horizon row
  if (id === 'sakura') {
    for (let i = 0; i < 13; i++) { const x = ((i + 0.15 + r() * 0.5) / 13) * W, h = r.range(70, 210); cumulus(g, r, x, hz - r.range(20, 120), h * r.range(1.7, 2.7), h, '#ffffff', '#f6e6fb', '#c7c6f0'); }
    // Fuji-style peak, centred down-course (u=.5)
    const fx = W * 0.545, fy = hz + 20, fh = 300, fw = 520;
    const side = (s) => { for (let i = 0; i <= 20; i++) { const t = i / 20; g.lineTo(fx + s * (34 + fw * Math.pow(t, 1.55)), fy - fh * (1 - t)); } };
    g.fillStyle = '#7f92d8'; g.beginPath(); g.moveTo(fx - 34, fy - fh); side(-1); g.lineTo(fx + 34 + fw, fy); for (let i = 20; i >= 0; i--) { const t = i / 20; g.lineTo(fx + 34 + fw * Math.pow(t, 1.55), fy - fh * (1 - t)); } g.fill();
    g.fillStyle = '#6b7bc8'; g.beginPath(); g.moveTo(fx + 6, fy - fh); for (let i = 0; i <= 20; i++) { const t = i / 20; g.lineTo(fx + 34 + fw * Math.pow(t, 1.55), fy - fh * (1 - t)); } g.lineTo(fx + 120, fy); g.lineTo(fx + 46, fy - fh * 0.55); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(fx - 34, fy - fh); const e = [-0.34, -0.2, -0.27, -0.13, -0.24, -0.1, -0.2, -0.16, -0.3]; g.lineTo(fx + 34, fy - fh); g.lineTo(fx + 34 + fw * Math.pow(0.34, 1.55), fy - fh * 0.66); for (let i = 0; i < e.length; i++) { const t = 1 - (i + 0.5) / e.length; g.lineTo(fx - 125 + 250 * t, fy - fh * (1 + e[i] * 1.05)); } g.lineTo(fx - 34 - fw * Math.pow(0.32, 1.55), fy - fh * 0.68); g.fill();
    g.fillStyle = '#d5dcfa'; g.beginPath(); g.moveTo(fx + 8, fy - fh); g.lineTo(fx + 34, fy - fh); g.lineTo(fx + 34 + fw * Math.pow(0.34, 1.55), fy - fh * 0.66); g.lineTo(fx + 90, fy - fh * 0.8); g.lineTo(fx + 40, fy - fh * 0.78); g.fill();
    ridge(g, r, W, hz + 6, 95, '#a7b6ea', 7, H); ridge(g, r, W, hz + 26, 80, '#86b7c8', 9, H); ridge(g, r, W, hz + 52, 74, '#6db88f', 12, H);
    // pagoda
    const px = W * 0.41, py = hz + 6; g.fillStyle = '#c4527a'; for (let i = 0; i < 5; i++) { const w = 74 - i * 10, y = py - i * 26; g.fillRect(px - w * 0.27, y - 20, w * 0.54, 22); g.beginPath(); g.moveTo(px - w * 0.62, y - 14); g.quadraticCurveTo(px - w * 0.3, y - 20, px - w * 0.2, y - 32); g.lineTo(px + w * 0.2, y - 32); g.quadraticCurveTo(px + w * 0.3, y - 20, px + w * 0.62, y - 14); g.fill(); } g.fillRect(px - 2, py - 160, 4, 40);
  } else if (id === 'cliff') {
    for (let k = 0; k < 3; k++) for (let i = 0; i < 15; i++) { const x = ((i + r()) / 15) * W, h = r.range(90, 190); cumulus(g, r, x, hz - 470 + k * 165 + r.range(-30, 30), h * r.range(2.2, 3.6), h, ['#8b9dbb', '#a9b8cc', '#f2dfc0'][k], ['#6b7da0', '#8c9fbb', '#cdbfb8'][k], ['#4a5a7e', '#6d80a2', '#98a0b4'][k]); }
    g.fillStyle = 'rgba(255,238,190,.55)'; for (let i = 0; i < 9; i++) { const x = W * (0.42 + i * 0.021), w = r.range(8, 26); g.beginPath(); g.moveTo(x, hz - 250); g.lineTo(x + w, hz - 250); g.lineTo(x + w * 2 - 60, hz + 8); g.lineTo(x - 80, hz + 8); g.globalAlpha = 0.3; g.fill(); g.globalAlpha = 1; }
    for (let i = 0; i < 10; i++) { const x = r() * W, w = r.range(30, 110), h = r.range(24, 90); g.fillStyle = '#7f93ad'; g.beginPath(); g.moveTo(x - w, hz + 10); g.lineTo(x - w * 0.6, hz - h * 0.8); g.lineTo(x - w * 0.1, hz - h); g.lineTo(x + w * 0.5, hz - h * 0.7); g.lineTo(x + w, hz + 10); g.fill(); }
  } else {
    for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(255,${200 + r() * 55 | 0},255,${0.3 + r() * 0.7})`; const s = r() < 0.05 ? 3.4 : r.range(1, 2); g.fillRect(r() * W, r() * hz * 0.9, s, s); }
    const mx = W * 0.6, my = hz - 430, R = 135; const gr = g.createRadialGradient(mx, my, R * 0.9, mx, my, R * 2.2); gr.addColorStop(0, 'rgba(255,170,240,.55)'); gr.addColorStop(1, 'rgba(255,120,240,0)'); g.fillStyle = gr; g.fillRect(mx - 400, my - 400, 800, 800);
    g.fillStyle = '#fff1fb'; g.beginPath(); g.arc(mx, my, R, 0, TAU); g.fill(); g.fillStyle = '#f5c6ee'; for (const [a, b, c] of [[-50, -30, 34], [40, 50, 26], [30, -60, 18], [-20, 70, 20], [80, -8, 14]]) { g.beginPath(); g.arc(mx + a, my + b, c, 0, TAU); g.fill(); }
    for (let i = 0; i < 9; i++) { const h = r.range(40, 90); cumulus(g, r, ((i + r()) / 9) * W, hz - r.range(90, 260), h * 4, h, '#8a49c9', '#6433ab', '#43218a'); }
    for (let l = 0; l < 3; l++) for (let x = -20; x < W;) {
      const w = r.range(34, 92), h = r.range(50, 230 - l * 40), y = hz + 50; g.fillStyle = ['#3d1f86', '#2a1568', '#190c48'][l]; g.fillRect(x, y - h, w, h); if (r() < 0.3) g.fillRect(x + w / 2 - 2, y - h - 40, 4, 40);
      for (let wy = y - h + 8; wy < y - 8; wy += 11) for (let wx = x + 5; wx < x + w - 6; wx += 9) if (r() < 0.33) { g.fillStyle = r.pick(['#ffd76b', '#5ff4ff', '#ff7fe0', '#ffd76b']); g.globalAlpha = 0.35 + l * 0.3; g.fillRect(wx, wy, 4, 5); g.globalAlpha = 1; }
      if (r() < 0.2) { g.fillStyle = r.pick(['#ff4fd8', '#39f0ff', '#ffe14f']); g.fillRect(x + 6, y - h + 10, 9, Math.min(h - 20, 70)); } x += w + r.range(-4, 14);
    }
    const tx = W * 0.44, ty = hz + 30; g.strokeStyle = '#ff5fc8'; g.lineWidth = 9; g.shadowColor = '#ff2fc0'; g.shadowBlur = 26; g.beginPath(); g.moveTo(tx - 70, ty); g.lineTo(tx - 60, ty - 190); g.moveTo(tx + 70, ty); g.lineTo(tx + 60, ty - 190); g.moveTo(tx - 86, ty - 140); g.lineTo(tx + 86, ty - 140); g.moveTo(tx - 112, ty - 200); g.quadraticCurveTo(tx, ty - 182, tx + 112, ty - 200); g.stroke(); g.shadowBlur = 0;
  }
}

export function makeSky(id, th) {
  const tex = canvasTex(4096, 1024, (g, w, h) => paint(id, g, w, h)); tex.wrapS = THREE.RepeatWrapping; tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter;
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: { ...U, uTex: { value: tex }, a: { value: col(th.skyTop) }, b: { value: col(th.skyMid) }, c: { value: col(th.skyLow) }, uDrift: { value: 0 } },
    vertexShader: `varying vec3 vP; void main(){ vP=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,
    fragmentShader: `${GLSL} uniform sampler2D uTex;uniform vec3 a,b,c;uniform float uDrift;varying vec3 vP;
      void main(){ vec3 d=normalize(vP); float y=d.y; vec3 k=mix(c,b,smoothstep(-.01,.2,y)); k=mix(k,a,smoothstep(.15,.7,y)); float hz=(.5+.5*dot(normalize(d.xz+1e-4),normalize(uSun.xz)))*smoothstep(.3,.0,y); k=mix(k,min(c*1.06,vec3(1.)),hz*.4); // warmer toward the sun
      float u=atan(d.x,-d.z)/3.14159+.5; float v=(y+.09)/.75; 
      vec4 t=texture2D(uTex,vec2(u+uTime*uDrift*step(.24,v),clamp(v,.001,.999))); t.a*=1.-smoothstep(.9,1.,v); k=mix(k,t.rgb,t.a);
      k=mix(k,mix(vec3(dot(k,vec3(.33))),k,.45)*vec3(.5,.56,.68),uRain*.72); if(y<0.)k=mix(k,mix(uFog,uFog*vec3(.55,.6,.72),uRain*.8),smoothstep(0.,-.06,y));
      gl_FragColor=vec4(k+uFlash*vec3(.6,.65,.75),1.); }`,
  });
  tex.premultiplyAlpha = false;
  const s = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), m); s.frustumCulled = false; s.renderOrder = -10; return s;
}
