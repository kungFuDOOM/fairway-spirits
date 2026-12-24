// Hand-painted (procedurally) anime skies on a dome.
import * as THREE from 'three';
import { U, GLSL, col, canvasTex } from './gfx.js';
import { rng, TAU } from './util.js';
import { cumulus, ridge, stars, disc, milky, cirrus, streaks, peaks } from './paint.js';
import { SKIES2 } from './skies2.js';

// Holes 4 to 9 (10 to 18 are in skies2.js). W wraps half-way round the dome; the hole plays toward the middle.
const SKIES = {
  ...SKIES2,
  maple(g, r, W, H, hz) {
    cirrus(g, r, W, 90, hz - 470, 12, 'rgba(255,214,190,.26)'); disc(g, W * 0.565, hz - 175, 120, '#fff3c4', '#ffd27a'); streaks(g, r, W, hz - 460, hz - 90, 34, ['#ffe9c0cc', '#ffb98acc', '#d98aa6aa']);
    ridge(g, r, W, hz - 4, 200, '#c98a9c', 5, H); ridge(g, r, W, hz + 18, 160, '#b06a7c', 7, H); ridge(g, r, W, hz + 38, 120, '#b9574f', 9, H); ridge(g, r, W, hz + 56, 84, '#d9713c', 13, H);
    g.strokeStyle = '#5a3350'; g.lineWidth = 4; g.lineCap = 'round'; for (let i = 0; i < 11; i++) { const k = Math.abs(i - 5), x = W * 0.47 + (i - 5) * 30, y = hz - 330 + k * 15; g.beginPath(); g.moveTo(x - 11, y - 6); g.quadraticCurveTo(x - 4, y - 7, x, y); g.quadraticCurveTo(x + 4, y - 7, x + 11, y - 6); g.stroke(); } // geese, heading south
  },
  marsh(g, r, W, H, hz) {
    milky(g, r, W, hz, '150,190,235', 0.9); stars(g, r, W, hz, 420); disc(g, W * 0.57, hz - 380, 84, '#fff7d8', '#ffe9b0'); g.fillStyle = '#efdcae'; for (const [a, b, c] of [[-28, -14, 18], [22, 26, 14], [18, -34, 10]]) { g.beginPath(); g.arc(W * 0.57 + a, hz - 380 + b, c, 0, TAU); g.fill(); }
    streaks(g, r, W, hz - 330, hz - 110, 22, ['#b98fb8aa', '#f0ac9caa', '#6f8fc0aa']); ridge(g, r, W, hz + 4, 170, '#5d7fae', 5, H); ridge(g, r, W, hz + 24, 130, '#446f92', 8, H); ridge(g, r, W, hz + 42, 90, '#33637a', 12, H);
    g.fillStyle = '#2a5464'; for (let x = 0; x < W; x += r.range(16, 40)) { const h = r.range(30, 92); g.beginPath(); g.moveTo(x, hz + 24 - h); g.lineTo(x + 13, hz + 60); g.lineTo(x - 13, hz + 60); g.fill(); } // cedars
    for (let i = 0; i < 16; i++) { g.fillStyle = '#d3e2e055'; g.beginPath(); g.ellipse(r() * W, hz + r.range(-24, 36), r.range(180, 420), r.range(5, 13), 0, 0, TAU); g.fill(); }
  },
  frost(g, r, W, H, hz) {
    cirrus(g, r, W, 60, hz - 420, 9, 'rgba(255,255,255,.2)');
    for (let b = 0; b < 3; b++) { // aurora: folded curtains with a crisp hem and rays that fade upward
      const o = r() * 9, C = ['143,245,216', '150,214,255', '214,172,255'][b]; for (let x = 0; x < W; x += 3) { const a = (x / W) * TAU, y = hz - 545 + b * 74 + 60 * Math.sin(a * 3 + o) + 24 * Math.sin(a * 8 + o * 2) + 7 * Math.sin(a * 23 + o), ray = 0.72 + 0.28 * Math.sin(a * 90 + 5 * Math.sin(a * 13 + o)) * Math.sin(a * 37 + o), h = (150 + 70 * Math.sin(a * 5 + o * 3)) * (0.75 + ray * 0.4), k = Math.max(0, 0.36 + 0.34 * Math.sin(a * 4 + o * 1.7)) * ray; if (k < 0.02) continue; const q = g.createLinearGradient(0, y - h, 0, y + 5); q.addColorStop(0, `rgba(${C},0)`); q.addColorStop(0.7, `rgba(${C},${k * 0.5})`); q.addColorStop(0.95, `rgba(${C},${k})`); q.addColorStop(1, `rgba(${C},0)`); g.fillStyle = q; g.fillRect(x, y - h, 3, h + 5); } }
    peaks(g, r, W, hz + 14, 17, [210, 370], ['#a9c1ea', '#829ed6', '#ffffff'], 0.5); peaks(g, r, W, hz + 40, 24, [110, 220], ['#cfdff6', '#9fb8e4', '#ffffff'], 0.55); ridge(g, r, W, hz + 60, 70, '#e8f1fd', 11, H);
  },
  dune(g, r, W, H, hz) {
    cirrus(g, r, W, 60, hz - 460, 12, 'rgba(255,255,255,.34)'); disc(g, W * 0.6, hz - 520, 92, '#fffdf0', '#fff3b8'); streaks(g, r, W, hz - 420, hz - 170, 14, ['#ffffffcc', '#fdf0d8cc']);
    for (let i = 0; i < 12; i++) { const x = ((i + r() * 0.6) / 12) * W, w = r.range(70, 190), h = r.range(90, 230), y = hz + 20; g.fillStyle = '#d99a78'; g.beginPath(); g.moveTo(x - w, y); g.lineTo(x - w * 0.74, y - h * 0.5); g.lineTo(x - w * 0.62, y - h); g.lineTo(x + w * 0.6, y - h * 0.97); g.lineTo(x + w * 0.72, y - h * 0.46); g.lineTo(x + w, y); g.fill(); g.fillStyle = '#c17f68'; g.beginPath(); g.moveTo(x + w * 0.1, y - h * 0.985); g.lineTo(x + w * 0.6, y - h * 0.97); g.lineTo(x + w * 0.72, y - h * 0.46); g.lineTo(x + w, y); g.lineTo(x + w * 0.25, y); g.lineTo(x + w * 0.02, y - h * 0.5); g.fill(); g.fillStyle = '#f0bd92'; for (const q of [0.3, 0.62]) g.fillRect(x - w * 0.68, y - h * q, w * 0.7, 6); } // mesas
    { const q = g.createLinearGradient(0, hz - 110, 0, hz + 20); q.addColorStop(0, 'rgba(255,236,196,0)'); q.addColorStop(1, 'rgba(255,236,196,.8)'); g.fillStyle = q; g.fillRect(0, hz - 110, W, 130); } // blown dust along the horizon
    ridge(g, r, W, hz + 30, 90, '#eec088', 6, H); ridge(g, r, W, hz + 48, 76, '#f6d29a', 9, H); ridge(g, r, W, hz + 62, 58, '#eebf78', 14, H);
  },
  ember(g, r, W, H, hz) {
    stars(g, r, W, hz, 160, '255,200,170'); peaks(g, r, W, hz + 26, 20, [90, 210], ['#5a2c46', '#3a1a34'], 0);
    const x = W * 0.535, y = hz + 24, h = 390; { const puffs = []; for (let i = 0; i < 46; i++) { const t = i / 46, R = (26 + t * 96) * r.range(0.6, 1.05), a = x + Math.sin(t * 4.4) * 34 + t * t * 210 + r.range(-1, 1) * (16 + t * 74); puffs.push([a, y - h - 6 - t * 350, R, t]); } for (const [c, dx, dy, k] of [['#33172f', 0, 0, 1], ['#4d2338', -0.1, 0.1, 0.84], ['#74323f', -0.2, 0.26, 0.58]]) { g.fillStyle = c; g.beginPath(); for (const [a, b, R] of puffs) { g.moveTo(a + dx * R + R * k, b + dy * R); g.arc(a + dx * R, b + dy * R, R * k, 0, TAU); } g.fill(); } g.fillStyle = '#c8502f'; g.beginPath(); for (const [a, b, R, t] of puffs) if (t < 0.34) { g.moveTo(a + R * 0.45, b + R * 0.42); g.arc(a, b + R * 0.42, R * 0.42 * (1 - t * 2), 0, TAU); } g.fill(); } // ash plume, lit from below
    disc(g, x, y - h + 6, 46, '#fff0a0', '#ff8a2a'); const side = (s) => { for (let i = 0; i <= 18; i++) { const t = i / 18; g.lineTo(x + s * (58 + 520 * Math.pow(t, 1.5)), y - h * (1 - t)); } };
    g.fillStyle = '#4a2238'; g.beginPath(); g.moveTo(x - 58, y - h); side(-1); g.lineTo(x + 578, y); for (let i = 18; i >= 0; i--) { const t = i / 18; g.lineTo(x + 58 + 520 * Math.pow(t, 1.5), y - h * (1 - t)); } g.quadraticCurveTo(x, y - h + 34, x - 58, y - h); g.fill(); g.fillStyle = '#331530'; g.beginPath(); g.moveTo(x + 14, y - h + 16); side(1); g.lineTo(x + 170, y); g.lineTo(x + 60, y - h * 0.5); g.fill();
    for (const [s, w, n, sw] of [[-24, 17, 9, 1.05], [16, 21, 10, 0.4], [44, 12, 7, 1.25], [-2, 9, 5, -0.5]]) { const L = []; let q = x + s; for (let i = 0; i <= n; i++) { L.push([q, y - h + 8 + i * 37, w * (1 - i / (n + 0.6)) * r.range(0.8, 1.15)]); q += s * sw * (0.3 + i * 0.09) + r.range(-11, 11); } // lava runs: broad at the lip, thinning as they fall
      for (const [c, k] of [['#b8331f', 1.75], ['#ff8a2a', 1], ['#fff0a0', 0.4]]) { g.fillStyle = c; g.beginPath(); const M = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], A = L.map(([a, b, z]) => [a - z * k * 0.5, b]), B = L.map(([a, b, z]) => [a + z * k * 0.5, b]).reverse(), P = [...A, ...B]; g.moveTo(...A[0]); for (let i = 1; i < P.length; i++) g.quadraticCurveTo(...P[i - 1], ...M(P[i - 1], P[i])); g.fill(); } }
    streaks(g, r, W, hz - 420, hz - 60, 26, ['#a03c46aa', '#ff9a4a99', '#5a2440cc']); ridge(g, r, W, hz + 44, 84, '#3d1b32', 9, H); ridge(g, r, W, hz + 60, 60, '#2c1328', 14, H);
  },
  crown(g, r, W, H, hz) {
    milky(g, r, W, hz, '255,205,245'); stars(g, r, W, hz, 900); const x = W * 0.6, y = hz - 470, R = 150; disc(g, x, y, R, '#ffe9c8', '#ffc8e8'); g.save(); g.beginPath(); g.arc(x, y, R, 0, TAU); g.clip(); for (const [a, h, c] of [[-70, 30, '#ffd0c0'], [-10, 44, '#ffc0d4'], [62, 34, '#e8aee4'], [112, 40, '#b892e4']]) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y + a, R * 1.1, h * 0.5, -0.12, 0, TAU); g.fill(); } g.restore();
    g.save(); g.translate(x, y); g.rotate(-0.22); g.strokeStyle = '#fff3cf'; g.lineWidth = 13; g.beginPath(); g.ellipse(0, 0, R * 1.85, R * 0.4, 0, -0.32, Math.PI + 0.32); g.stroke(); g.strokeStyle = '#ffb8dc'; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, R * 2.08, R * 0.48, 0, -0.3, Math.PI + 0.3); g.stroke(); g.restore(); // ringed moon
    g.strokeStyle = '#fff6d8'; g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const a = r() * W, b = r.range(60, 380), l = r.range(60, 150); g.lineWidth = 3; g.globalAlpha = 0.75; g.beginPath(); g.moveTo(a, b); g.lineTo(a - l, b + l * 0.42); g.stroke(); } g.globalAlpha = 1;
    for (let k = 0; k < 3; k++) for (let i = 0; i < 14; i++) { const h = r.range(56, 150); cumulus(g, r, ((i + r()) / 14) * W, hz + 8 + k * 26 - r.range(0, 40), h * r.range(2.4, 3.8), h, ['#d8b4ee', '#f2cdee', '#fff4fb'][k], ['#b190e0', '#dcb2e8', '#f8daf0'][k], ['#8f76d0', '#bb98de', '#e2bfea'][k]); }
  },
};
function paint(id, g, W, H) {
  const r = rng(id.length * 91 + 5), hz = H * 0.88; // horizon row
  if (SKIES[id]) SKIES[id](g, r, W, H, hz);
  else if (id === 'sakura') {
    cirrus(g, r, W, 70, hz - 380, 14, 'rgba(255,255,255,.34)');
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
    for (let i = 0; i < 10; i++) { const x = r() * W, w = r.range(30, 110), h = r.range(24, 90); g.fillStyle = '#7f93ad'; g.beginPath(); g.moveTo(x - w * 1.15, H); g.lineTo(x - w, hz + 10); g.lineTo(x - w * 0.6, hz - h * 0.8); g.lineTo(x - w * 0.1, hz - h); g.lineTo(x + w * 0.5, hz - h * 0.7); g.lineTo(x + w, hz + 10); g.lineTo(x + w * 1.15, H); g.fill(); } // sea stacks: painted right down past the waterline, or they hang in the haze from a high tee
  } else {
    milky(g, r, W, hz, '190,110,255', 0.9); for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(255,${200 + r() * 55 | 0},255,${0.3 + r() * 0.7})`; const s = r() < 0.05 ? 3.4 : r.range(1, 2); g.fillRect(r() * W, r() * hz * 0.9, s, s); }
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

// The colour of the sky along a direction. The mirror sea on hole 17 looks itself up here too.
export const SKYFN = `uniform sampler2D uSky;uniform vec3 kA,kB,kC;
      vec3 skyc(vec3 d){ float y=d.y; vec3 k=mix(kC,kB,smoothstep(-.01,.2,y)); k=mix(k,kA,smoothstep(.15,.7,y)); float hz=(.5+.5*dot(normalize(d.xz+1e-4),normalize(uSun.xz)))*smoothstep(.3,.0,y); k=mix(k,min(kC*1.06,vec3(1.)),hz*.4); // warmer toward the sun
      float u=atan(d.x,-d.z)/3.14159+.5,v=(y+.09)/.75; vec4 t=texture2D(uSky,vec2(u,clamp(v,.001,.999))); return mix(k,t.rgb,t.a*(1.-smoothstep(.9,1.,v))); }`;
export function makeSky(id, th) {
  const tex = canvasTex(4096, 1024, (g, w, h) => paint(id, g, w, h)); tex.wrapS = THREE.RepeatWrapping; tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter;
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: { ...U, uSky: { value: tex }, kA: { value: col(th.skyTop) }, kB: { value: col(th.skyMid) }, kC: { value: col(th.skyLow) } },
    vertexShader: `varying vec3 vP; void main(){ vP=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,
    fragmentShader: `${GLSL} ${SKYFN} varying vec3 vP;
      void main(){ vec3 d=normalize(vP); float y=d.y; vec3 k=skyc(d);
      k=mix(k,mix(vec3(dot(k,vec3(.33))),k,.45)*vec3(.5,.56,.68),uRain*.72); if(y<0.)k=mix(k,mix(uFog,uFog*vec3(.55,.6,.72),uRain*.8),smoothstep(0.,-.06,y));
      gl_FragColor=vec4(k+uFlash*vec3(.6,.65,.75),1.); }`,
  });
  tex.premultiplyAlpha = false;
  const s = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), m); s.frustumCulled = false; s.renderOrder = -10; return s;
}
