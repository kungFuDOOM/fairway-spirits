// Procedural cel-shaded golfer with an IK swing.
// Local frame: +X = target direction, +Z = facing the ball, Y up. Ball sits at (0,0,~0.8).
import * as THREE from 'three';
import { toon, ink, inked, merge, canvasTex, U } from './gfx.js';
import { lerp, clamp, smooth, damp, easeInOut } from './util.js';

const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const LOOKS = {
  hana: { skin: '#ffd9c2', hair: '#ff8a4c', hair2: '#e0592f', top: '#ffffff', trim: '#ff5f92', bottom: '#3b5bd6', sock: '#ffffff', shoe: '#ff5f92', eye: '#1fa878', cap: '#ff5f92', fem: 1 },
  ren: { skin: '#fdd3b8', hair: '#33406f', hair2: '#1d2547', top: '#24c0c4', trim: '#ffffff', bottom: '#2b2f4a', sock: '#2b2f4a', shoe: '#ffffff', eye: '#d8862a', cap: '#ffffff', fem: 0 },
  daichi: { skin: '#efb58c', skinSh: '#f0b3a0', hair: '#7a4a35', hair2: '#432630', top: '#e23b35', yoke: '#3b3257', trim: '#ffc83d', bottom: '#f4e8cf', sock: '#f4e8cf', shoe: '#3b3257', belt: '#3b3257', eye: '#2f7fe0', cap: '#ffffff', fem: 0, big: 1, tall: 1.06 },
};

function drawFace(g, look, mood, blink) {
  g.clearRect(0, 0, 256, 256); g.lineCap = 'round'; g.lineJoin = 'round';
  const ink_ = '#3a2230', M = { calm: [1, 0, 'smile'], focus: [0.72, 0.5, 'flat'], happy: [0, -0.4, 'open'], shock: [1.25, -0.8, 'o'], angry: [0.7, 1, 'grit'], sad: [0.75, -1, 'frown'] }[mood] || [1, 0, 'smile'];
  for (const s of [-1, 1]) {
    const x = 128 + s * 46, y = 128, op = blink ? 0.06 : M[0];
    if (op === 0 || blink) { g.strokeStyle = ink_; g.lineWidth = 8; g.beginPath(); g.arc(x, y + 10, 20, Math.PI * 1.12, Math.PI * 1.88); g.stroke(); }
    else {
      const h = 33 * op; g.save(); g.beginPath(); g.ellipse(x, y, 22, h, 0, 0, 7); g.fillStyle = '#fff'; g.fill(); g.clip();
      g.fillStyle = look.eye; g.beginPath(); g.ellipse(x + s * -2, y + 3, 17, 27 * Math.min(1, op), 0, 0, 7); g.fill(); g.fillStyle = 'rgba(20,10,40,.55)'; g.fillRect(x - 26, y - 36, 52, 22); g.fillStyle = '#1a1024'; g.beginPath(); g.ellipse(x + s * -2, y + 3, 8, 13 * Math.min(1, op), 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 8, y - 9, 7, 0, 7); g.arc(x + 7, y + 13, 3.6, 0, 7); g.fill(); g.restore();
      g.strokeStyle = ink_; g.lineWidth = 9; g.beginPath(); g.ellipse(x, y, 23, h, 0, Math.PI * 1.06, Math.PI * 1.94); g.stroke(); g.lineWidth = 7; g.beginPath(); g.moveTo(x + s * 21, y - h * 0.35); g.lineTo(x + s * 31, y - h * 0.6); if (!look.big) g.stroke();
    }
    g.strokeStyle = look.hair2; g.lineWidth = look.big ? 12 : 7; const by = y - 48; g.beginPath(); g.moveTo(x - s * 18, by + M[1] * 13); g.quadraticCurveTo(x, by - 5, x + s * 22, by - M[1] * 9); g.stroke();
    g.fillStyle = 'rgba(255,110,120,.35)'; g.beginPath(); g.ellipse(x + s * 13, y + 45, 15, 8, 0, 0, 7); g.fill();
  }
  if (look.big) { g.save(); g.translate(182, 178); g.rotate(-0.35); g.fillStyle = '#fff3d0'; g.strokeStyle = ink_; g.lineWidth = 3; g.beginPath(); g.rect(-17, -7, 34, 14); g.fill(); g.stroke(); g.restore(); }
  g.strokeStyle = '#d58a7c'; g.lineWidth = 5; g.beginPath(); g.moveTo(125, 162); g.lineTo(122, 170); g.lineTo(129, 171); g.stroke();
  g.strokeStyle = ink_; g.lineWidth = 5; const my = 194; g.beginPath();
  if (M[2] === 'smile') { g.arc(128, my - 12, 16, 0.5, 2.64); g.stroke(); } else if (M[2] === 'flat') { g.moveTo(116, my); g.lineTo(141, my - 2); g.stroke(); } else if (M[2] === 'open') { g.moveTo(108, my - 10); g.quadraticCurveTo(128, my - 4, 148, my - 10); g.quadraticCurveTo(142, my + 18, 128, my + 18); g.quadraticCurveTo(114, my + 18, 108, my - 10); g.fillStyle = '#c23a4c'; g.fill(); g.stroke(); } else if (M[2] === 'o') { g.ellipse(128, my, 10, 14, 0, 0, 7); g.fillStyle = '#a03044'; g.fill(); g.stroke(); } else if (M[2] === 'grit') { g.rect(110, my - 8, 36, 14); g.fillStyle = '#fff'; g.fill(); g.stroke(); g.beginPath(); g.moveTo(110, my - 1); g.lineTo(146, my - 1); g.stroke(); } else { g.arc(128, my + 14, 15, 3.6, 5.8); g.stroke(); }
  if (mood === 'sad' || mood === 'shock') { g.fillStyle = '#7fd4ff'; g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(206, 66); g.quadraticCurveTo(222, 92, 206, 98); g.quadraticCurveTo(190, 92, 206, 66); g.fill(); g.stroke(); }
}

const X = v(1), Y = v(0, 1), T1 = v(), T2 = v(), T3 = v(), TX = v(), M1 = new THREE.Matrix4(), Q0 = new THREE.Quaternion();
// Good and bad shot reactions. Callers still say 'cheer' or 'sad'; each golfer rotates through these so the same pose is not used twice in a row.
export const GOOD_REACTS = ['cheer', 'hop', 'nod'], BAD_REACTS = ['sad', 'wilt', 'turn'];
const FLAVOR = { hana: { hop: 1.12, nod: 0.08, slump: 1.06 }, daichi: { hop: 0.72, nod: 0.12, slump: 1.12 }, ren: { hop: 0.82, nod: 0.1, slump: 0.88 } };
export function pickReact(who, kind, last, rnd = Math.random) {
  const list = kind === 'cheer' ? GOOD_REACTS : kind === 'sad' ? BAD_REACTS : null; if (!list) return kind;
  const opts = last && list.includes(last) ? list.filter((x) => x !== last) : list; return opts[Math.min(opts.length - 1, Math.floor(rnd() * opts.length))];
}
// Pose offsets from the chest. Club stays in the right hand; the left hand may leave the grip, as the original cheer and slump already did.
export function reactShape(who, name, heat, rt, R) {
  const F = FLAVOR[who] || FLAVOR.ren, h = clamp(heat ?? 0.7, 0.25, 1), hop = (amp, freq = 7) => R * Math.max(0, Math.sin(rt * freq)) * amp * h;
  if (name === 'cheer') return { jump: hop(0.16 * F.hop), slump: 0, lean: -0.08 * (0.55 + 0.45 * h), headY: 0.5, headX: -0.1, lh: [0.26, 0.38 + 0.14 * h, 0.14], bob: 0.05 * h, rh: [-0.34, -0.1, 0.25], rcd: [-0.4, 1, 0.1], feet: 1 };
  if (name === 'hop') return { jump: hop(0.1 * F.hop, 8), slump: 0, lean: -0.04, headY: 0.28, headX: -0.06, lh: [0.34, 0.16 + 0.05 * h, 0.18], bob: 0.025, rh: [-0.3, -0.28, 0.2], rcd: [-0.22, -1, 0.22], feet: 1 };
  if (name === 'nod') return { jump: hop(who === 'hana' ? 0.03 : 0.01, 6), slump: 0, lean: -0.02, headY: who === 'ren' ? 0.12 : 0.16, headX: 0.04 + Math.sin(rt * 8) * (F.nod + 0.08), lh: who === 'ren' ? [0.08, 0.16, 0.32] : who === 'daichi' ? [0.14, -0.14, 0.24] : [0.16, -0.1, 0.24], bob: 0, rh: [-0.28, -0.32, 0.18], rcd: [-0.18, -1, 0.18], feet: 0 };
  if (name === 'sad') return { jump: 0, slump: R * h * F.slump, lean: 0, headY: 0.25, headX: 0.05 + 0.6 * h, lh: [0.16, -0.5, 0.2], bob: 0, rh: [-0.18, -0.5, 0.2], rcd: [-0.25, -1, 0.15], feet: 0 };
  if (name === 'wilt') return { jump: 0, slump: R * 0.72 * h * F.slump, lean: -0.02, headY: 0.18, headX: 0.08 + 0.46 * h, lh: [0.34, -0.3, 0.2], bob: 0, rh: [-0.22, -0.52, 0.16], rcd: [-0.12, -1, 0.12], feet: 0 };
  if (name === 'turn') return { jump: 0, slump: R * 0.5 * h * F.slump, lean: -0.04, headY: who === 'hana' ? -0.42 : 0.62, headX: 0.08 + 0.2 * h, lh: [0.18, -0.4, 0.18], bob: 0, rh: [-0.28, -0.42, 0.12], rcd: [-0.3, -1, 0.08], feet: 0 };
  if (name === 'think') return { jump: 0, slump: 0, lean: 0, headY: 0.25, headX: 0.05, lh: [0.05, 0.12, 0.25], bob: 0, rh: [-0.22, -0.36, 0.16], rcd: [-0.25, -1, 0.15], feet: 0 };
  if (name === 'shiver') return { jump: 0, slump: 0, lean: 0, headY: 0.25, headX: 0.05, lh: [-0.13, -0.05, 0.2], bob: 0, rh: [0.13, -0.12, 0.21], rcd: [0.2, -1, 0.1], feet: 0 };
  if (name === 'point') return { jump: 0, slump: 0, lean: 0, headY: 0.25, headX: 0.05, lh: [0.62, 0.12, 0.2], bob: 0, rh: [-0.24, -0.42, 0.12], rcd: [-0.25, -1, 0.15], feet: 0 };
  return { jump: 0, slump: 0, lean: 0, headY: 0.25, headX: 0.05, lh: [0.25, -0.42, 0.12], bob: 0, rh: [-0.24, -0.42, 0.12], rcd: [-0.25, -1, 0.15], feet: 0 };
}
// Local frame of a club: +Y up the shaft to the butt, +X out of the face toward the target, +Z out to the toe.
const cube = (x, y, z) => new THREE.BoxGeometry(x, y, z), rod = (a, b, h) => new THREE.CylinderGeometry(a, b, h, 8);
const blade = (thick, heel, toe, len) => { const g = cube(thick, 1, len), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const t = p.getZ(i) / len + 0.5; p.setY(i, p.getY(i) > 0 ? lerp(heel, toe, t) : t * 0.012); } g.computeVertexNormals(); return g; };
const iron = (loft, heel, toe, len, c) => [{ g: blade(0.02, heel, toe, len), p: [0, -0.012, len * 0.42], r: [0, 0, loft], c }, { g: blade(0.012, heel * 0.42, toe * 0.4, len * 0.86), p: [-0.012, -0.01, len * 0.42], r: [0, 0, loft], c: '#8d96b4' }, { g: rod(0.0125, 0.014, 0.07), p: [0, 0.03, 0], c }];
const HEADS = {
  driver: () => { const g = new THREE.SphereGeometry(1, 20, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, Math.min(p.getX(i), 0.42)); g.computeVertexNormals(); return [{ g, s: [0.088, 0.046, 0.088], p: [-0.024, 0.022, 0.05], c: '#ff4f6d', c2: '#a81f48' }, { g: cube(0.008, 0.052, 0.112), p: [0.0135, 0.02, 0.05], c: '#eef2fb' }, { g: rod(0.0125, 0.016, 0.07), p: [0, 0.05, 0.004], c: '#2b2440' }, { g: cube(0.05, 0.006, 0.012), p: [-0.03, 0.067, 0.05], c: '#ffffff' }]; },
  iron: () => iron(0.32, 0.04, 0.088, 0.112, '#e6edf8'), wedge: () => iron(0.72, 0.05, 0.102, 0.116, '#ffe08a'),
  putter: () => [{ g: cube(0.026, 0.036, 0.15), p: [0.002, 0.004, 0.045], c: '#9ff0ff' }, { g: cube(0.05, 0.016, 0.1), p: [-0.034, -0.005, 0.045], c: '#58b4d8' }, { g: cube(0.05, 0.004, 0.012), p: [-0.034, 0.005, 0.045], c: '#ffffff' }, { g: rod(0.0115, 0.0125, 0.06), p: [0, 0.035, 0.012], c: '#e6edf8' }],
};
// Four fingers rolled over the grip and a thumb laid down it. Same frame as the club.
function fist(B) {
  const P = [{ g: new THREE.SphereGeometry(1, 12, 9), s: [0.041, 0.05, 0.039], p: [-0.004, 0, -0.008] }]; for (let i = 0; i < 4; i++) P.push({ g: new THREE.SphereGeometry(1, 8, 6), s: [0.031 - Math.abs(i - 1.2) * 0.002, 0.0135, 0.021], p: [0.004, 0.034 - i * 0.0225, 0.026] });
  P.push({ g: new THREE.SphereGeometry(1, 8, 6), s: [0.014, 0.031, 0.015], r: [0.12, 0, 0.1], p: [0.031, -0.022, -0.002] }); return merge(P).scale(B, B, B);
}
export class Golfer {
  constructor(name) {
    const L = (this.L = LOOKS[name]); this.who = name; this.root = new THREE.Group(); this.body = new THREE.Group(); this.root.add(this.body);
    const mt = (c, o = {}) => toon({ color: c, rim: 0.55, shade: c === L.skin ? L.skinSh || '#f6bcb8' : '#9c93d2', ...o }), I = (g, m, w = 2.15) => inked(g, m, w, 0.034, '#2b1a33');
    this.parts = {}; const P = this.parts, fem = L.fem, big = L.big, B = big ? 1.15 : 1; this.size = L.tall || 1; this.root.scale.setScalar(this.size); // B: limb and torso bulk
    // torso (built about chest origin at y=0 → waist -0.42)
    const prof = fem ? [[0.0, -0.4], [0.1, -0.4], [0.114, -0.3], [0.135, -0.16], [0.17, -0.02], [0.158, 0.1], [0.075, 0.18], [0.0, 0.19]] : big ? [[0, -0.36], [0.108, -0.36], [0.134, -0.27], [0.167, -0.14], [0.195, 0.0], [0.185, 0.11], [0.08, 0.19], [0, 0.2]] : [[0, -0.4], [0.115, -0.4], [0.136, -0.3], [0.165, -0.15], [0.195, 0.0], [0.185, 0.11], [0.08, 0.19], [0, 0.2]];
    const tg = new THREE.LatheGeometry(prof.map((p) => new THREE.Vector2(p[0], p[1])), 20); tg.scale(1.18 * B, 1, 0.78 * B); P.chest = new THREE.Group(); P.chest.add(I(tg, mt(L.top)));
    const trim = I(new THREE.TorusGeometry(big ? 0.104 : 0.082, big ? 0.028 : 0.024, 8, 18).rotateX(Math.PI / 2).translate(0, big ? 0.182 : 0.17, 0), mt(L.trim), 1.2); P.chest.add(trim);
    const stripe = I(new THREE.LatheGeometry([[fem ? 0.129 : 0.156, -0.2], [fem ? 0.153 : 0.179, -0.1]].map((p) => new THREE.Vector2(...p)), 20).scale(1.2, 1, 0.81), mt(L.trim), 0); stripe.children[0].visible = false; if (!big) P.chest.add(stripe);
    if (big) P.chest.add(I(new THREE.LatheGeometry([[0.199, -0.01], [0.201, 0.03], [0.191, 0.113], [0.084, 0.196]].map((p) => new THREE.Vector2(...p)), 20).scale(1.18 * B, 1, 0.78 * B), mt(L.yoke), 1)); // raglan yoke
    this.body.add(P.chest);
    P.hips = new THREE.Group(); this.body.add(P.hips);
    if (fem) { const sk = new THREE.CylinderGeometry(0.152, 0.325, 0.34, 28, 3, true), p = sk.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), k = 1 + 0.07 * Math.sin(a * 11) * (0.17 - p.getY(i)) * 3; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k * 0.92); } sk.computeVertexNormals(); sk.translate(0, -0.06, 0); P.hips.add(I(sk, mt(L.bottom, { side: THREE.DoubleSide }))); P.hips.add(I(new THREE.CylinderGeometry(0.153, 0.157, 0.05, 20).translate(0, 0.1, 0), mt('#ffffff'), 1)); }
    else { P.hips.add(I(new THREE.SphereGeometry(0.18, 18, 12).scale(1.02 * B, 0.85, 0.85 * B), mt(L.bottom))); P.hips.add(I(new THREE.CylinderGeometry(0.172, 0.176, 0.05, 20).scale(B, 1, 0.82 * B).translate(0, 0.09, 0), mt(L.belt || '#ffffff'), 1)); }
    // head
    const H = (P.head = new THREE.Group()); H.scale.setScalar(1.2); this.body.add(H);
    const hg = new THREE.SphereGeometry(0.168, 28, 22), hp = hg.attributes.position; for (let i = 0; i < hp.count; i++) { const y = hp.getY(i) / 0.168; if (y < 0) { const k = 1 + y * 0.38 * (0.4 + -y * 0.6); hp.setX(i, hp.getX(i) * k); hp.setZ(i, hp.getZ(i) * (1 + y * 0.18)); hp.setY(i, hp.getY(i) * 1.12); } } hg.computeVertexNormals(); H.add(I(hg, mt(L.skin)));
    this.fc = document.createElement('canvas'); this.fc.width = this.fc.height = 256; this.ft = new THREE.CanvasTexture(this.fc);
    const fg = new THREE.SphereGeometry(0.171, 24, 18, Math.PI / 2 - 0.88, 1.76, 0.88, 1.5), fp = fg.attributes.position; for (let i = 0; i < fp.count; i++) { const y = fp.getY(i) / 0.171; if (y < 0) { const k = 1 + y * 0.38 * (0.4 + -y * 0.6); fp.setX(i, fp.getX(i) * k); fp.setZ(i, fp.getZ(i) * (1 + y * 0.18)); fp.setY(i, fp.getY(i) * 1.12); } }
    const fm = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ map: this.ft, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); fm.renderOrder = 2; H.add(fm);
    for (const s of [-1, 1]) H.add(I(new THREE.SphereGeometry(0.034, 10, 8).scale(0.6, 1, 0.9).translate(s * 0.165, -0.03, 0), mt(L.skin), 1));
    // hair: shell + spikes
    const spike = (px, py, pz, dx, dy, dz, l, r) => { const g = new THREE.ConeGeometry(r, l, 7, 3); const q = g.attributes.position; for (let i = 0; i < q.count; i++) { const t = (q.getY(i) + l / 2) / l; q.setZ(i, q.getZ(i) * 0.55 + t * t * l * 0.18); } g.translate(0, l / 2, 0); g.computeVertexNormals(); return { g, m: new THREE.Matrix4().compose(v(px, py, pz), new THREE.Quaternion().setFromUnitVectors(Y, v(dx, dy, dz).normalize()), v(1, 1, 1)), c: L.hair2, c2: L.hair }; };
    const hs = [{ g: new THREE.SphereGeometry(0.187, 22, 14, 0, 6.3, 0, 1.75).rotateX(-0.42).translate(0, 0.012, -0.012), c: L.hair }];
    const bang = (x, l, tilt) => spike(x, 0.105, 0.148 - x * x * 4, tilt, -1, 0.1, l * 0.62, 0.042);
    if (fem) hs.push(bang(-0.1, 0.17, -0.25), bang(-0.05, 0.14, 0.15), bang(0.01, 0.12, 0.2), bang(0.06, 0.15, 0.1), bang(0.11, 0.18, 0.25), spike(-0.165, 0.05, 0.06, -0.12, -1, 0.05, 0.3, 0.045), spike(0.165, 0.05, 0.06, 0.12, -1, 0.05, 0.3, 0.045));
    else if (big) { // undercut sides + swept-up quiff
      hs[0].g.dispose(); hs[0] = { g: new THREE.SphereGeometry(0.187, 22, 14, 0, 6.3, 0, 1.3).rotateX(-0.3).translate(0, 0.014, -0.01), c: L.hair }; hs.push({ g: new THREE.SphereGeometry(0.18, 22, 14, 0, 6.3, 0, 1.7).rotateX(-0.85).translate(0, 0.008, -0.012), c: L.hair2 });
      for (const [a, b, c, d, e, f, l, r] of [[-0.09, 0.11, 0.1, -0.5, 1, 0.55, 0.17, 0.07], [-0.03, 0.125, 0.115, -0.1, 1, 0.6, 0.22, 0.078], [0.04, 0.125, 0.115, 0.3, 1, 0.55, 0.21, 0.078], [0.1, 0.105, 0.095, 0.7, 1, 0.45, 0.16, 0.07], [-0.1, 0.12, 0.02, -0.7, 1, 0, 0.17, 0.075], [0, 0.15, 0.03, 0.1, 1, 0.1, 0.21, 0.085], [0.1, 0.12, 0.02, 0.75, 1, 0, 0.17, 0.075], [-0.07, 0.13, -0.07, -0.5, 1, -0.5, 0.17, 0.08], [0.07, 0.13, -0.07, 0.5, 1, -0.5, 0.17, 0.08], [0, 0.1, -0.13, 0, 0.8, -1, 0.16, 0.08]]) hs.push(spike(a, b, c, d, e, f, l, r));
      hs.push(spike(0.045, 0.11, 0.165, 0.5, -1, 0.12, 0.1, 0.03)); // one lock over the band
    } else { hs.push(bang(-0.11, 0.17, -0.3), bang(-0.05, 0.19, 0.3), bang(0.02, 0.15, 0.35), bang(0.08, 0.17, -0.1), bang(0.13, 0.15, 0.3)); for (const [a, b, c, d, e, f, l] of [[-0.06, 0.16, 0.0, -0.4, 1, -0.2, 0.13], [0.06, 0.16, 0.0, 0.5, 1, -0.1, 0.14], [-0.13, 0.09, -0.1, -1, 0.5, -0.5, 0.15], [0.13, 0.09, -0.1, 1, 0.5, -0.5, 0.15], [0, 0.12, -0.14, 0, 0.7, -1, 0.17], [-0.17, -0.02, 0.03, -0.4, -1, 0.1, 0.12], [0.17, -0.02, 0.03, 0.4, -1, 0.1, 0.12], [0, 0.16, -0.05, 0.1, 1, -0.5, 0.17], [-0.1, 0.13, -0.05, -0.7, 0.9, -0.3, 0.17], [0.1, 0.13, -0.05, 0.75, 0.8, -0.3, 0.18], [-0.15, 0.03, -0.07, -1, 0.1, -0.6, 0.16], [0.15, 0.03, -0.07, 1, 0.1, -0.6, 0.16], [0, 0.05, -0.17, 0.1, 0.2, -1, 0.18], [-0.08, -0.05, -0.16, -0.3, -0.5, -1, 0.15], [0.08, -0.05, -0.16, 0.3, -0.5, -1, 0.15]]) hs.push(spike(a, b, c, d, e, f, l * 0.85, 0.075)); }
    H.add(I(merge(hs), mt('#fff', { vc: 1, rim: 0.55, hair: 1 })));
    if (big) { // headband, its knot and two tails that ride the wind
      H.add(I(new THREE.CylinderGeometry(0.187, 0.193, 0.044, 26, 1, true).rotateX(-0.2).translate(0, 0.07, -0.006), mt(L.cap, { side: THREE.DoubleSide }), 1.2)); H.add(I(new THREE.SphereGeometry(0.018, 12, 8).scale(1, 1, 0.4).translate(0, 0.106, 0.184), mt(L.top), 0.8));
      this.band = new THREE.Group(); this.band.position.set(0, 0.035, -0.195); H.add(this.band); this.band.add(I(new THREE.SphereGeometry(0.03, 10, 8), mt(L.cap), 1)); this.bandSeg = [];
      for (const s of [-1, 1]) { let par = this.band; for (let i = 0; i < 4; i++) { const q = new THREE.Group(); q.position.set(i ? 0 : s * 0.018, i ? -0.07 : 0, 0); q.add(I(new THREE.BoxGeometry(0.036 + i * 0.004, 0.078, 0.01).translate(0, -0.038, 0), mt(L.cap), 1)); q.userData = { s, i }; par.add(q); this.bandSeg.push(q); par = q; } }
    }
    // visor
    else { H.add(I(new THREE.CylinderGeometry(0.183, 0.192, 0.045, 24, 1, true).rotateX(-0.2).translate(0, 0.092, -0.008), mt(L.cap, { side: THREE.DoubleSide }), 1.2)); const br = new THREE.CylinderGeometry(0.2, 0.2, 0.014, 20, 1, false, -1.05, 2.1); br.scale(1, 1, 1.22).rotateX(-0.12).translate(0, 0.106, 0.04); H.add(I(br, mt(L.cap, { side: THREE.DoubleSide }), 1.2)); }
    if (fem) { this.tail = new THREE.Group(); this.tail.position.set(0, 0.09, -0.18); H.add(this.tail); this.tailSeg = []; let par = this.tail; for (let i = 0; i < 5; i++) { const s = new THREE.Group(); s.position.y = i ? -0.115 : 0; const r = [0.06, 0.078, 0.072, 0.054, 0.034][i], g = new THREE.SphereGeometry(r, 12, 9).scale(0.95, 1.25, 0.9).translate(0, -0.06, 0); if (i === 4) { g.dispose(); const c = new THREE.ConeGeometry(0.042, 0.17, 8).rotateX(Math.PI).translate(0, -0.08, 0); s.add(I(c, mt(L.hair2), 1.5)); } else s.add(I(g, mt(i > 2 ? L.hair2 : L.hair), 1.5)); par.add(s); this.tailSeg.push(s); par = s; } this.tail.add(I(new THREE.TorusGeometry(0.035, 0.02, 8, 12), mt(L.trim), 1)); }
    P.neck = this.seg(0.05 * B * B, 0.05 * B * B, mt(L.skin));
    // limbs
    P.ua = [0, 1].map(() => this.seg(0.052 * B, 0.043 * B, mt(L.skin))); P.sl = [0, 1].map(() => this.seg(0.076 * B, 0.07 * B, mt(L.yoke || L.top))); P.fa = [0, 1].map(() => this.seg(0.043 * B, 0.034 * B, mt(L.skin))); if (big) P.wb = [0, 1].map(() => this.seg(0.049, 0.049, mt(L.trim)));
    P.hand = [0, 1].map((i) => { const h = I(fist(B), mt(i ? '#ffffff' : L.skin), 1.5); this.body.add(h); return h; });
    P.th = [0, 1].map(() => this.seg(fem ? 0.082 : 0.09 * B, 0.062 * B, mt(fem ? L.skin : L.bottom))); P.sh = [0, 1].map(() => this.seg(0.062 * B, 0.042 * B * B, mt(L.sock))); P.kn = [0, 1].map(() => { const m = I(new THREE.SphereGeometry(0.0655 * B, 12, 10), mt(fem ? L.skin : L.bottom), 1.2); this.body.add(m); return m; });
    P.foot = [0, 1].map(() => { const g = new THREE.SphereGeometry(0.075, 14, 10).scale(0.85 * B, 0.72, 1.7).translate(0, 0.045, 0.05), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < 0) p.setY(i, 0); g.computeVertexNormals(); const f = I(g, mt(L.shoe)); this.body.add(f); return f; });
    // club
    const C = (P.club = new THREE.Group()); this.body.add(C); this.shaft = I(new THREE.CylinderGeometry(0.009, 0.007, 1, 6).translate(0, -0.5, 0), mt('#e8eef8'), 1); C.add(this.shaft); C.add(I(new THREE.CylinderGeometry(0.017, 0.013, 0.27, 8).translate(0, -0.105, 0), mt('#2b2440'), 1)); // the butt ends just above the top hand, clear of the forearm
    this.heads = Object.fromEntries(Object.entries(HEADS).map(([k, f]) => [k, I(merge(f()), mt('#ffffff', { vc: 1, spec: 1, metal: k === 'driver' ? 0 : 1 }), 1.7)])); for (const k in this.heads) C.add(this.heads[k]);
    this.clubLen = 0.95; this.setClub('driver');
    // stencil planar shadow
    this.shU = { uG: { value: v(0, 0, 0) }, uN: { value: v(0, 1, 0) } }; this.shadow = [];
    this.root.updateMatrixWorld(true); const sm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc, stencilZPass: THREE.ReplaceStencilOp, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, uniforms: { ...U, ...this.shU, uC: { value: new THREE.Color('#2a2358') } }, vertexShader: `uniform vec3 uSun,uG,uN; void main(){ vec4 w=modelMatrix*vec4(position,1.); float d=dot(w.xyz-uG,uN)/max(.12,dot(uSun,uN)); w.xyz-=uSun*d; w.y+=.02; gl_Position=projectionMatrix*viewMatrix*w; }`, fragmentShader: `uniform vec3 uC; void main(){ gl_FragColor=vec4(uC,.4); }` });
    const src = []; this.root.traverse((o) => { if (o.isMesh && o.userData.ink) src.push(o); }); for (const o of src) { const s = new THREE.Mesh(o.geometry, sm); s.frustumCulled = false; s.renderOrder = 1; o.add(s); }
    this.mood = ''; this.setMood('calm'); this.pose = { swing: 0, putt: 0, react: null, rt: 0, var: null, heat: 0.7 }; this.t = Math.random() * 9; this.sw = 0; this.blinkT = 2; this.reactW = 0; this.idle = 1; this.lastGood = this.lastBad = this.lastVar = null; this.lastHeat = 0.7; this.update(0.016);
  }
  seg(r0, r1, mat) { const g = new THREE.CapsuleGeometry(1, 1, 5, 12); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), top = y > 0, R = top ? r1 : r0, cy = top ? 0.5 : -0.5; p.setXYZ(i, p.getX(i) * R, cy + (y - cy) * 0.0001 + (top ? 0.5 : 0) * 0, p.getZ(i) * R); } /* caps handled by overlap */ g.dispose(); const c = new THREE.CylinderGeometry(r1, r0, 1, 12, 1, true); /* open: end discs would ink a dotted seam round every joint */ const m = inked(c, mat, 1.95, 0.031, '#2b1a33'); m.userData.caps = [r0, r1].map((r) => { const s = inked(new THREE.SphereGeometry(r, 12, 9), mat, 1.95, 0.031, '#2b1a33'); this.body.add(s); return s; }); this.body.add(m); return m; }
  link(m, a, b) { m.position.copy(a).add(b).multiplyScalar(0.5); T1.copy(b).sub(a); const l = T1.length() || 1e-4; m.quaternion.setFromUnitVectors(Y, T1.divideScalar(l)); m.scale.set(1, l, 1); m.userData.caps[0].position.copy(a); m.userData.caps[1].position.copy(b); }
  ik(a, c, l1, l2, hint, out) { T1.copy(c).sub(a); let d = T1.length(); const mx = (l1 + l2) * 0.999; if (d > mx) { c.copy(a).addScaledVector(T1, mx / d); d = mx; T1.copy(c).sub(a); } T1.divideScalar(d || 1); const x = clamp((l1 * l1 - l2 * l2 + d * d) / (2 * d), -l1, l1), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)); T2.copy(hint).addScaledVector(T1, -hint.dot(T1)).normalize(); return out.copy(a).addScaledVector(T1, x).addScaledVector(T2, h); }
  setClub(id) { this.club = id; for (const k in this.heads) this.heads[k].visible = k === id; this.clubLen = { driver: 1.08, iron: 0.95, wedge: 0.88, putter: 0.84 }[id]; const L = this.clubLen; this.shaft.scale.y = L; for (const k in this.heads) this.heads[k].position.y = -L; }
  setMood(m) { if (m === this.mood) return; this.mood = m; drawFace(this.fc.getContext('2d'), this.L, m, false); this.ft.needsUpdate = true; }
  place(x, y, z, aim, normal) { this.root.position.set(x, y, z); this.root.rotation.y = Math.PI / 2 - aim; this.shU.uG.value.set(x, y, z); this.shU.uN.value.copy(normal || Y); }
  react(name, opt = {}) {
    this.pose.react = name; this.pose.rt = 0;
    if (name === 'cheer' || name === 'sad') { const last = name === 'cheer' ? this.lastGood : this.lastBad; this.pose.var = pickReact(this.who, name, last, opt.rnd); this.pose.heat = opt.heat ?? 1; if (name === 'cheer') this.lastGood = this.pose.var; else this.lastBad = this.pose.var; }
    else { this.pose.var = name; this.pose.heat = 1; }
  }

  update(dt) {
    this.t += dt; const t = this.t, P = this.parts, p = this.pose, putt = this.club === 'putter'; p.rt += dt;
    if ((this.blinkT -= dt) < 0) { const on = this.blinkT > -0.12; drawFace(this.fc.getContext('2d'), this.L, this.mood, on); this.ft.needsUpdate = true; if (!on) this.blinkT = 2 + Math.random() * 3; }
    this.reactW = damp(this.reactW, p.react ? 1 : 0, 7, dt); const R = this.reactW, rn = p.react || this.lastR; this.lastR = rn;
    const rv = p.react ? (p.var || p.react) : (this.lastVar || rn), heat = p.react ? (p.heat ?? 0.7) : this.lastHeat; if (p.react) { this.lastVar = rv; this.lastHeat = heat; }
    // s: 0 address, -1 top, 0 impact, +1 finish
    const s = p.swing, bk = Math.max(0, -s), th = Math.max(0, s), breathe = Math.sin(t * 2) * 0.008, wag = p.idle !== false && s === 0 ? Math.sin(t * 1.4) * 0.5 : 0;
    const spine = putt ? 0.5 : 0.36 - th * 0.36, twist = putt ? s * 0.12 : s < 0 ? -bk * 1.45 : th * 1.6, hipT = putt ? 0 : s < 0 ? -bk * 0.6 : th * 1.45, sway = putt ? 0 : s < 0 ? -bk * 0.05 : th * 0.13;
    const rp = reactShape(this.who, rv, heat, p.rt, R), jump = rp.jump, slump = rp.slump, shiver = rn === 'shiver' ? R * Math.sin(t * 50) * 0.008 : 0;
    const rs = lerp(1, 0, R); // swing pose weight
    const hip = v(sway * rs + shiver, 0.9 - (putt ? 0.03 : 0.045) * rs - bk * 0.02 - slump * 0.07 + jump + breathe * 0.5, (-0.09 - (putt ? 0.05 : 0)) * rs * (1 - th));
    const lean = lerp(spine, slump * 0.42 + rp.lean, R);
    P.hips.position.copy(hip); P.hips.rotation.set(0.12 * rs, hipT * rs, 0);
    const chest = v(hip.x * 0.6 - (putt ? 0 : bk * 0.02) * rs, hip.y + 0.44 * Math.cos(lean) + breathe, hip.z + 0.44 * Math.sin(lean));
    P.chest.position.copy(chest); P.chest.rotation.set(0, 0, 0); P.chest.rotateX(lean * 0.95); P.chest.rotateY(twist * rs);
    if (th > 0) P.chest.rotateZ(th * 0.1 * rs);
    const cq = P.chest.quaternion;
    // head keeps eyes on ball until well after impact
    const neck = v(0, 0.17, 0).applyQuaternion(cq).add(chest), headP = v(0, 0.255, lerp(0.05, 0.02, R)).applyAxisAngle(X, lean * 0.7).add(v(0, 0.17, 0).applyQuaternion(cq)).add(chest); P.head.position.copy(headP); this.link(P.neck, neck, headP.clone().lerp(neck, 0.3));
    const look = smooth(0.35, 0.9, th); P.head.rotation.set(0, 0, 0, 'YXZ'); P.head.rotation.y = lerp(lerp(bk * -0.12, 1.45, look) + wag * 0.25 * (putt ? 1.2 : 1), rp.headY, R); P.head.rotation.x = lerp(lerp(0.52, -0.08, look), rp.headX, R);
    // swing plane
    const C = v(0, chest.y + 0.08, chest.z), ballZ = this.reach(), e1 = v(0, 0.05 - C.y, ballZ - C.z).normalize(), Rh = putt ? 0.58 : 0.6;
    const a = putt ? s * 0.4 : s < 0 ? -easeInOut(bk) * 2.45 : th * 2.7, cock = putt ? 0 : s < 0 ? -smooth(0.1, 1, bk) * 1.55 : smooth(0.12, 1, th) * 1.75;
    const up = putt ? 0 : (s < 0 ? bk : th) * 0.16; // steepen at the ends
    const E = v(0, e1.y, e1.z * (1 - up * 1.6)).normalize();
    const dir = (ang) => v(Math.sin(ang), 0, 0).addScaledVector(E, Math.cos(ang));
    const hands = C.clone().addScaledVector(dir(a), Rh * (1 - 0.12 * (s < 0 ? bk : th))), cd = dir(a + cock); hands.z += 0.05 * bk; hands.y -= 0.03 * bk;
    if (s === 0 || Math.abs(s) < 0.02) { hands.x += wag * 0.004; }
    // at address fix club length by aiming head at ball
    const toBall = v((putt ? -0.17 : -0.082) + wag * 0.02 * (putt ? 0.3 : 1), 0.02, ballZ - 0.05).sub(hands), near = 1 - smooth(0, 0.28, Math.abs(s)); cd.lerp(toBall.normalize(), near * (putt ? 0.4 : 1)).normalize();
    // reaction targets
    const rh = v(rp.rh[0], chest.y + rp.rh[1], rp.rh[2]), lh = v(rp.lh[0], chest.y + rp.lh[1] + Math.sin(p.rt * 14) * rp.bob, rp.lh[2]), rcd = v(rp.rcd[0], rp.rcd[1], rp.rcd[2]).normalize();
    const hR = hands.clone().addScaledVector(cd, 0.05).lerp(rh, R), hL = hands.clone().addScaledVector(cd, -0.045).lerp(lh, R);
    for (let i = 0; i < 2; i++) { // 0 right(-x) 1 left(+x)
      const sd = i ? 1 : -1, sw = this.L.fem ? 0.175 : this.L.big ? 0.238 : 0.205, sho = v(sd * sw, 0.07, 0).applyQuaternion(cq).add(chest), h = i ? hL : hR, hint = v(sd * 0.55, -0.8, -0.35 - R * 0.3).applyAxisAngle(Y, twist * rs * 0.6), el = this.ik(sho, h, 0.31, 0.31, hint, T3).clone();
      this.link(P.ua[i], sho, el); this.link(P.sl[i], sho, sho.clone().lerp(el, 0.55)); this.link(P.fa[i], el, h); P.hand[i].position.copy(h); if (P.wb) this.link(P.wb[i], h.clone().lerp(el, 0.16), h.clone().lerp(el, 0.34));
      const hj = v(sd * 0.09, -0.04, 0).applyAxisAngle(Y, hipT * rs * 0.8).add(hip), wide = this.club === 'driver' ? 0.23 : putt ? 0.15 : 0.19; const f = v(sd * lerp(wide, 0.13, R), 0.07 + jump * rp.feet, 0); let heel = 0, fy = sd * 0.25;
      if (!i && !putt) { heel = smooth(0.25, 1, th) * rs; f.y += heel * 0.12; f.x += heel * 0.05; f.z += heel * 0.03; fy = lerp(-0.25, 1.3, heel); }
      const kn = this.ik(hj, f, 0.42, 0.42, v(sd * 0.18 + (i ? 0 : heel), 0, 1), T3).clone(); this.link(P.th[i], hj, kn); this.link(P.sh[i], kn, f); P.kn[i].position.copy(kn); P.foot[i].position.set(f.x, f.y - 0.07 - heel * 0.03, f.z); P.foot[i].rotation.set(heel * 0.95, fy, 0, 'YXZ');
    }
    P.club.position.copy(hands).lerp(rh, R).addScaledVector(cd, -0.08 * rs); T1.copy(cd).lerp(rcd, R).normalize(); // The toe points square off the swing plane at the ball and rolls up as the wrists turn, both ways.
    const roll = putt ? 0 : smooth(0.08, 0.55, Math.abs(s)) * 1.3 * rs; T2.set(0, E.z + roll, -E.y).addScaledVector(T1, -T2.dot(T1)).normalize(); T3.copy(T1).negate(); TX.crossVectors(T3, T2); P.club.quaternion.setFromRotationMatrix(M1.makeBasis(TX, T3, T2));
    P.hand[0].quaternion.copy(P.club.quaternion); P.hand[1].quaternion.copy(P.club.quaternion).slerp(Q0.identity(), R);
    this.headLocal = P.club.position.clone().addScaledVector(T1, this.clubLen);
    if (this.tail) { const w = U.uWind.value, gust = Math.min(1, w.length() / 12), yaw = this.root.rotation.y, lx = w.x * Math.cos(yaw) - w.y * Math.sin(yaw), lz = w.x * Math.sin(yaw) + w.y * Math.cos(yaw); this.tailSeg.forEach((q, i) => { q.rotation.x = (i ? 0.05 : 0.6) - lz * 0.018 + Math.sin(t * (2.2 + gust * 5) - i * 0.7) * (0.05 + gust * 0.1) - P.head.rotation.x * (i ? 0 : 0.7); q.rotation.z = lx * 0.03 + Math.sin(t * 1.9 - i * 0.6) * 0.06; }); }
    if (this.band) { const w = U.uWind.value, gust = Math.min(1, w.length() / 12), yaw = this.root.rotation.y, lx = w.x * Math.cos(yaw) - w.y * Math.sin(yaw), lz = w.x * Math.sin(yaw) + w.y * Math.cos(yaw); for (const q of this.bandSeg) { const { s, i } = q.userData; q.rotation.x = (i ? 0.06 : 0.55 - P.head.rotation.x * 0.7) - lz * 0.02 + Math.sin(t * (2.6 + gust * 6) - i * 0.9 + s) * (0.07 + gust * 0.14); q.rotation.z = (i ? 0 : s * 0.28) + lx * 0.03 + Math.sin(t * 2.1 - i * 0.7 + s) * 0.06; } }
  }
  // Distance to the ball: reach() in the golfer's own units, ballZ() in metres.
  ballZ() { return this.reach() * this.size; }
  reach() { return { driver: 0.86, iron: 0.72, wedge: 0.64, putter: 0.42 }[this.club]; }
  clubHeadWorld(out) { return out.copy(this.headLocal).applyMatrix4(this.root.matrixWorld); }
}
void ink; void clamp;
