// Dressing for the back nine: what stands, turns, falls and floats on holes 10 to 18. Each entry gets the HoleScene and its rock scatterer.
import * as THREE from 'three';
import { U, GLSL, col, toon, inked, merge } from './gfx.js';
import { torii, lantern, bridge, treeGeo, cloudPuff } from './models.js';
import { fallsWall, dragonKoi, drumStand, thunderGod, lightningRod, boltGeo, pampas, palace, clam, jelly, fish, whale, gear, clockTower, clockHand, pipeBridge, airship, gasLamp, castleKeep, samurai, warBanner, brazier, spiritStag, sporeLamp, ribs, vertebra, dragonSkull, skullLamp, brokenRing, monolith, moonLamp, worldTree, springRock, rootArch, sunLamp } from './models2.js';


const { sin, cos } = Math;
// A sheet of falling water, w wide and h tall, its foot at the origin, leaning back a little at the lip.
function falls(s, x, d, y, w, h, c1, c2, rot = 0) {
  const g = new THREE.PlaneGeometry(w, h, 10, 14).translate(0, h / 2, 0), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const t = p.getY(i) / h, u = p.getX(i) / w; p.setZ(i, -Math.pow(t, 3) * h * 0.1 + (0.25 - u * u) * w * 0.22); p.setX(i, p.getX(i) * (1.12 - t * 0.2)); }
  const m = s.add(new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, uniforms: { ...U, a: { value: col(c1) }, b: { value: col(c2) }, uH: { value: h }, uL: { value: w } },
    vertexShader: `${GLSL} varying vec2 q;varying vec3 vW; void main(){ q=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `${GLSL} uniform vec3 a,b;uniform float uH,uL;varying vec2 q;varying vec3 vW; void main(){ float x=q.x*uL,y=q.y*uH; float n=vn(vec2(x*1.5,y*.16+uTime*2.1)),n2=vn(vec2(x*3.4+7.,y*.3+uTime*3.1)); vec3 c=mix(a,b,smoothstep(.42,.5,n)); c=mix(c,vec3(1.),smoothstep(.6,.66,n2*.6+n*.45)*.9); float ed=min(q.x,1.-q.x)*uL+(n2-.5)*.8; c=mix(vec3(1.),c,smoothstep(.2,.5,ed)); c=mix(c,vec3(1.),smoothstep(.16,.02,q.y+(n2-.5)*.09)*.9); c=mix(c,vec3(1.),smoothstep(.95,.98,q.y)*.7); if(ed<.02)discard; gl_FragColor=vec4(wx(c,vW-cameraPosition),.97); }` })));
  m.position.set(x, y, -d); m.rotation.y = rot; m.renderOrder = 2; return m;
}
// Something that floats: bobs, and gets out of the way if the camera flies through it.
const hover = (s, geo, x, y, d, k, o = {}) => { const m = s.add(inked(geo, toon({ vc: 1, rim: 0.4 }), o.w ?? 1.8, 0.1, s.th.ink)); m.scale.setScalar(k); m.position.set(x, y, -d); m.rotation.y = o.rot || 0; const f = o.f || 0; s.anim.push((t) => { if (o.fly) o.fly(m, t); else m.position.y = y + sin(t * (o.speed || 0.5) + f) * (o.bob ?? 0.8); m.visible = !s.camP || m.position.distanceTo(s.camP) > (o.near || 6) * k; }); return m; };
// Lamp posts down both sides of the fairway, wherever there is dry ground.
const lined = (s, geo, d0, d1, step, gap, k = 1) => { const T = s.T, L = []; let i = 0; for (let d = d0; d <= d1; d += step, i++) { const p = s.road(d), q = i % 2 ? 1 : -1, x = p[0] + q * (p[2] + gap); if (T.bilinear(T.water, x, -d) > 2 && T.bilinear(T.sand, x, -d) > 1.5) L.push([x, -d, k]); } if (L.length) s.props(geo, L); };

export const BACK9 = {
  koi(s, rocks) {
    const T = s.T; s.prop(fallsWall(), 28, -404); falls(s, 28, 398.6, T.level - 0.2, 12.5, 24.5, '#5fd8c4', '#d8fff2'); s.prop(dragonKoi(), 30, -399.5, 0, 0.92, 0, 2); s.prop(torii(false), 28, -407, 0, 1.55, 23 - s.gy(28, -407)); /* on the lip */ s.prop(torii(false), 0, -66, 0, 1.25);
    s.scatter(cloudPuff(3), [[19, -391], [25, -389.5], [32, -389], [38, -391.5], [14, -394]], () => T.level - 0.1, [0.5, 0.8], { bob: 0.18, speed: 1.1 });
    const [bx] = s.road(261), b = s.add(inked(bridge(13), toon({ vc: 1 }), 2, 0.07, s.th.ink)); b.position.set(bx, T.level + 0.75, -261); s.cast(bridge(13), bx, -261, 0, 1, 1.4); s.lamps([[-6.5, 3], [6.5, 3], [15, 326], [46, 334], [bx - 5, 250], [bx + 5, 272]], lantern(false));
    s.lilies(34, -70, 84, 110, 400); rocks(90, s.shore(-0.5, 5), 1.9);
  },
  raijin(s, rocks) {
    s.prop(thunderGod(), -22, -532, 0, 1.75, -2, 2); const D = drumStand(); s.prop(D, -7.5, 4, 0.5, 0.85); s.prop(D, 7.5, 4, -0.5, 0.85); s.prop(D, -44, -486, 0.55, 1.5); s.prop(D, 2, -492, -0.5, 1.5); lined(s, lightningRod(), 60, 430, 34, 6, 1.1);
    const r = s.r, T = s.T, P = []; for (let i = 0; i < 6000 && P.length < 330; i++) { const x = r.range(T.x0 + 4, T.x0 + T.nx * 1.5 - 5), z = r.range(T.z0 + 4, T.z0 + T.nz * 1.5 - 5), f = T.bilinear(T.fair, x, z); if (f > 4 && f < 40 && T.bilinear(T.green, x, z) > 5 && T.bilinear(T.water, x, z) > 1.5 && T.bilinear(T.sand, x, z) > 2 && !(Math.abs(x) < 8 && z > -30 && z < 14)) P.push([x, z]); } s.scatter(pampas(), P, (x, z) => s.gy(x, z) - 0.05, [0.8, 1.5]);
    const mat = new THREE.MeshBasicMaterial({ color: '#eaf4ff', side: THREE.DoubleSide, transparent: true, fog: false }); [[-150, 640, 150], [70, 660, 170], [-58, 690, 160], [170, 600, 140], [-210, 560, 150], [26, 700, 180]].forEach(([x, d, h], i) => { const m = s.add(new THREE.Mesh(boltGeo(h, i * 1.7 + 1), mat.clone())); m.position.set(x, 4, -d); m.renderOrder = -5; s.anim.push((t) => { const c = (t * 0.31 + i * 0.37) % 1, k = c < 0.05 ? 1 : c < 0.075 ? 0.1 : c < 0.12 ? 0.8 : 0; m.visible = k > 0; m.material.opacity = k; }); }); // far-off strikes
    rocks(46, s.shore(-0.3, 3), 1.6);
  },
  coral(s, rocks) {
    const T = s.T, r = s.r; s.prop(palace(), 4, -210, 0, 1.3, -0.4, 2); const C = clam(); s.prop(C, 39, -150, -0.7, 1.15); s.prop(C, -48, -52, 0.8, 1.6); s.prop(C, 12, 5, -0.8, 0.8);
    const J = jelly(); [[-30, 13, 78, 1.5], [18, 17, 98, 1.1], [-18, 21, 124, 1.9], [46, 14, 116, 1.4], [-46, 16, 150, 1.7], [38, 22, 188, 1.8], [-30, 25, 196, 2.2], [-9, 15, 60, 0.9], [60, 24, 70, 1.8], [-62, 22, 96, 2]].forEach(([x, y, d, k], i) => hover(s, J, x, y, d, k, { near: 5, fly: (m, t) => { const p = sin(t * 1.5 + i * 1.9), k2 = k * (1 + p * 0.09); m.scale.set(k2, k * (1 - p * 0.12), k2); m.position.set(x + sin(t * 0.17 + i) * 2.4, y + sin(t * 1.5 + i * 1.9 - 0.8) * 0.5 + sin(t * 0.22 + i) * 1.6, -d); m.rotation.y = t * 0.1 + i; } }));
    hover(s, whale(), 0, 54, 150, 2.1, { near: 12, fly: (m, t) => { const a = t * 0.045 + 2.2; m.position.set(sin(a) * 92, 52 + sin(t * 0.3) * 2.4, -170 - cos(a) * 66); m.rotation.set(sin(t * 0.6) * 0.05, Math.atan2(cos(a) * 92, -sin(a) * 66), -0.12, 'YXZ'); } });
    const F = fish(); for (const [cx, cy, d, R, n, sp, o] of [[-14, 6, 92, 15, 34, 0.32, 0], [40, 13, 168, 12, 26, -0.4, 2], [-40, 17, 182, 14, 26, 0.36, 4]]) { const m = new THREE.InstancedMesh(F, toon({ vc: 1, rim: 0.3 }), n), M = new THREE.Matrix4(); for (let i = 0; i < n; i++) { const a = -r() * 2.6, q = R + r.range(-2.6, 2.6), z = r.range(0.7, 1.25); M.compose(new THREE.Vector3(cos(a) * q, r.range(-2.2, 2.2), sin(a) * q), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, sp > 0 ? -a + Math.PI : -a, 0)), new THREE.Vector3(z, z, z)); m.setMatrixAt(i, M); } m.frustumCulled = false; m.position.set(cx, cy, -d); s.add(m); s.anim.push((t) => { m.rotation.y = t * sp + o; m.position.y = cy + sin(t * 0.5 + o); }); } // shoals, turning together
    s.lamps([[-5.5, 2.5], [5.5, 2.5], [-9, 168], [20, 172]], lantern(false, ['#8fa4dc', '#ffe9f8']), 1.05); rocks(60, s.shore(-0.2, 5), 1.7);
  },
  clock(s, rocks) {
    const T = s.T, K = 1.3, tw = s.prop(clockTower(), -34, -414, 0, K, -0.5, 2); for (const [l, w, sp] of [[3.3, 0.3, 0.22], [2.3, 0.42, 0.0183]]) { const h = inked(clockHand(l, w), toon({ vc: 1, rim: 0 }), 1.4, 0.05, s.th.ink); h.position.set(0, 24.5, 5.75 + (l > 3 ? 0.14 : 0)); tw.add(h); s.anim.push((t) => { const q = t * sp + (l > 3 ? 1.1 : 5.2), k = Math.floor(q * 8) / 8; h.rotation.z = -(k + Math.min(1, (q * 8 - k * 8) * 5) / 8); }); } // the hands jump, second by second
    const pal = [['#f0b860', '#a86a38'], ['#86dcc0', '#3a8274'], ['#e08a5c', '#94503a']]; [[-58, 236, 12, 16, 1, 0.3], [-78.5, 232, 10, 13, -1, 0.3], [62, 152, 10, 14, 1, -0.5], [48, 338, 13, 17, 1, -0.4], [70, 342, 10.5, 14, -1, -0.4], [-84, 402, 19, 22, -1, 0.35], [16, 416, 16, 20, 1, -0.3], [-60, 120, 9, 13, -1, 0.5]].forEach(([x, d, R, n, dir, ry], i) => { const g = s.prop(gear(R, n, 1.8, pal[i % 3]), x, -d, ry, 1, R * 0.28, 2); g.rotation.order = 'YXZ'; s.anim.push((t) => { g.rotation.z = (dir * t * 2.2) / R; }); });
    const A = airship(); hover(s, A, 0, 60, 300, 1.9, { near: 11, fly: (m, t) => { const a = t * 0.05 + 0.5; m.position.set(sin(a) * 120, 62 + sin(t * 0.4) * 1.5, -360 + cos(a) * 50); m.rotation.y = Math.atan2(sin(a) * 50, cos(a) * 120); } }); hover(s, A, -46, 36, 250, 1.1, { near: 11, rot: 0.5, bob: 1.1, f: 2 }); hover(s, A, 72, 46, 290, 1.4, { near: 11, rot: -0.4, bob: 1.3, f: 4 });
    const [bx] = s.road(262), P = pipeBridge(14), b = s.add(inked(P, toon({ vc: 1, rim: 0.4 }), 2, 0.07, s.th.ink)); b.position.set(bx, T.level + 1.9, -262); s.cast(P, bx, -262, 0, 1, 2); s.lamps([[-5.5, 3], [5.5, 3], [-48, 340], [-20, 350], [-46, 366], [-22, 366]], gasLamp(), 1.15); lined(s, gasLamp(), 84, 322, 26, 3.4, 1.25); rocks(50, s.shore(-0.2, 3), 1.6);
  },
  castle(s, rocks) {
    const T = s.T; s.prop(castleKeep(), 4, -432, 0, 1.2, -1, 2); const S = samurai(); for (const [x, a] of [[-14, 0.22], [22, -0.22]]) s.prop(S, x, -383, a, 1.05, 6.8 - s.gy(x, -383)); /* plinths rise out of the moat */ const b = s.add(inked(bridge(13), toon({ vc: 1 }), 2, 0.07, s.th.ink)); b.position.set(3.5, T.level + 0.85, -331); s.cast(bridge(13), 3.5, -331, 0, 1, 1.5);
    s.prop(torii(false, 1, ['#c8283c', '#14163a', 0]), s.road(76)[0], -76, 0, 1.35); lined(s, warBanner(), 88, 316, 19, 3.6, 1); const B = brazier(); s.lamps([[-6, 3], [6, 3], [-3, 322], [10, 322], [-12, 348], [19, 344], [-2, 384], [12, 385]], B, 1.1); lined(s, B, 97, 316, 38, 3, 1.1); rocks(60, s.shore(-0.3, 2.6), 1.5);
  },
  glow(s, rocks) {
    const T = s.T; s.prop(spiritStag(), -6, -226, 0, 2.15, -0.4, 2); const G = treeGeo('glowcap', true), H = treeGeo('glowcap2', true); for (const [x, d, k, a] of [[36, 212, 3.6, 0], [-50, 214, 4.3, 1.2], [66, 150, 4.6, 2], [-72, 128, 4.8, 3], [48, 74, 3.2, 4], [-46, 66, 3, 5], [70, 236, 5.4, 1]]) s.prop(G, x, -d, a, k); for (const [x, d, k] of [[24, 218, 2.2], [-34, 222, 2.6], [54, 186, 2.4], [-62, 176, 2.8], [42, 108, 2]]) s.prop(H, x, -d, x, k);
    s.lamps([[-5.5, 2.5], [5.5, 2.5], [-23, 172], [6, 166], [7, 184], [-22, 196], [-50, 138], [-50, 152], [-29, 132]], sporeLamp(), 1.25); s.lilies(34, -60, 60, 84, 200); rocks(60, s.shore(-0.3, 4), 1.8);
  },
  bone(s, rocks) {
    s.prop(dragonSkull(), 22, -420, -0.04, 1.45, -0.6, 2); const R = ribs(); [[104, 1.45], [132, 1.62], [160, 1.72], [188, 1.7], [216, 1.55], [242, 1.35]].forEach(([d, k], i) => { const p = s.road(d), q = s.road(d + 8); s.prop(R, p[0], -d, Math.atan2(-(q[0] - p[0]), 8) * 0.6 + (i % 2 ? 0.04 : -0.04), k, -0.5); });
    const V = vertebra(), L = []; for (const [x, d, k] of [[-26, 268, 1.7], [-33, 284, 1.9], [-38, 302, 2.1], [-40, 322, 2.2], [-37, 342, 2.3], [-30, 360, 2.4], [-20, 377, 2.4], [-7, 392, 2.5], [6, 404, 2.5]]) if (s.T.bilinear(s.T.water, x, -d) > 1.5) L.push([x, -d, k]); s.props(V, L); // the neck, curling round to the skull
    s.lamps([[-5.5, 3], [5.5, 3], [5, 356], [33, 356], [8, 390], [34, 388]], skullLamp(), 1.25); lined(s, skullLamp(), 290, 344, 18, 3, 1.25); rocks(80, s.shore(-0.3, 5), 1.7);
  },
  eclipse(s, rocks) {
    const T = s.T, up = (x, d) => Math.max(s.gy(x, -d), T.level); const g = s.add(inked(brokenRing(), toon({ vc: 1, rim: 0.4 }), 2, 0.12, s.th.ink)); g.scale.setScalar(1.75); g.position.set(-2, 37, -424); s.anim.push((t) => { g.rotation.z = t * 0.035; g.position.y = 37 + sin(t * 0.3) * 1.2; });
    const M = [monolith(13), monolith(20)]; [[-26, 396, 0, 1.2], [18, 398, 0, 1.2], [-44, 330, 1, 1.5], [40, 340, 1, 1.7], [-36, 252, 0, 1.3], [44, 226, 1, 1.4], [-44, 160, 1, 1.6], [50, 92, 0, 1.6], [-30, 66, 0, 1.2], [26, 70, 0, 1], [-92, 290, 1, 2.6], [96, 390, 1, 2.8], [-70, 470, 1, 3], [66, 480, 1, 3.2], [110, 200, 1, 2.4], [-110, 120, 1, 2.4]].forEach(([x, d, i, k], n) => { const y = up(x, d), wet = T.height(x, -d) < T.level; const m = s.add(inked(M[i], toon({ vc: 1, rim: 0.4 }), 2, 0.1, s.th.ink)); m.scale.setScalar(k); m.position.set(x, y, -d); m.rotation.y = -x * 0.006; if (wet && n % 2 === 0) s.anim.push((t) => { m.position.y = y + 2.4 + sin(t * 0.4 + n) * 0.7; }); else if (!wet) s.cast(M[i], x, -d, 0, k); });
    s.lamps([[-5, 2], [5, 2], [-6, 128], [18, 128], [-2, 210], [26, 214], [-16, 296], [-2, 304], [-18, 380], [9, 366], [-15, 358]], moonLamp(), 1.3); rocks(56, s.shore(0.4, 3), 1.6);
  },
  root(s, rocks) {
    const T = s.T; s.prop(worldTree(), 0, -578, 0, 1, s.gy(0, -558) + 1.6 - s.gy(0, -578), 2.2); const A = rootArch(); [[92, 1.25], [186, 1.45], [306, 1.35], [404, 1.35]].forEach(([d, k], i) => s.prop(A, s.road(d)[0], -d, i % 2 ? 3.2 : 0.06, k, -0.4));
    const w = '#8ff4dc', l = '#fffbe0'; const K = springRock(); for (const q of [-1, 1]) { const y = s.gy(q * 35, -556) - 0.6; s.prop(K, q * 35, -559, -q * 0.2, 1, y - s.gy(q * 35, -559)); falls(s, q * 35, 555.6, y, 4.6, 13.4, w, l, -q * 0.2); } const G = merge([{ g: new THREE.SphereGeometry(0.55, 12, 9), c: '#fff8d0', c2: '#ffd05e', e: 1 }]), r = s.r; for (let i = 0; i < 14; i++) { const p = s.road(60 + i * 30), x = p[0] + (i % 2 ? 1 : -1) * r.range(8, 24); hover(s, G, x, s.gy(x, -p[1]) + r.range(7, 17), p[1], r.range(0.7, 1.3), { bob: 1.3, speed: 0.6, f: i * 1.7, near: 8 }); } // loose lights
    lined(s, sunLamp(), 104, 440, 24, 3.4, 1.3); s.lamps([[-5.5, 3], [5.5, 3], [-14, 486], [14, 482], [-13, 514], [14, 514], [-8, 534], [8, 534]], sunLamp(), 1.4); s.lilies(30, -80, 84, 190, 470); rocks(60, s.shore(-0.3, 3.5), 1.6);
  },
};
