// Cel-shading toolkit. Everything works in display (sRGB) space so palettes land exactly as authored.
import * as THREE from 'three';
THREE.ColorManagement.enabled = false;

// One look per hole. Besides colours: `amb` is the drifting stuff in the air [colour, colour, count, fall speed], `drift` its shape (0 petal, 1 maple leaf, 2 firefly, 3 glint, 4 flake, 5 ember, 6 bubble), `leaf` what a struck tree sheds,
// `outer` the trees on the far hills, `fl` wild flowers, `map` tree dots on the minimap, `tee` the tee markers.
// Switches for the shaders: `neon`, `lava`, `ice`, `clouds` (soft, no ripples), `caustic` (light nets on the ground), `mirror` (water shows the sky), `bank` (glow along the waterline).
export const THEMES = {
  sakura: {
    sun: [0.55, 0.7, 0.42], shade: '#8c86c9', rim: '#fff3d6', fog: '#f6d3e2', fogNear: 170, fogFar: 760, skyTop: '#2674de', skyMid: '#86cdfd', skyLow: '#ffd9e6',
    rough: ['#42a258', '#338e50'], fair: ['#94df5a', '#7dd04f'], green: ['#c0f581', '#aceb6e'], fringe: '#62c052', sand: ['#ffefbe', '#f3cb7c'], rock: ['#a89a94', '#8c7d80'], shore: '#d9c79a',
    water: ['#2390dc', '#55caf4', '#f0fcff'], line: '#235238', accent: '#ff7fb2', ink: '#2b1d3a',
    amb: ['#ffc4dc', '#ff9cc6', 420, -1.1], drift: 0, outer: ['sakura', 'pine'], fl: ['#ffffff', '#ff9cc6', '#ffe27a'], map: '#f391bb', tee: '#ff5a6e',
  },
  cliff: {
    sun: [0.55, 0.6, 0.35], shade: '#6d7fae', rim: '#ffe7b0', fog: '#b9cbd8', fogNear: 120, fogFar: 620, skyTop: '#2c4470', skyMid: '#7a9cbe', skyLow: '#f3dcae',
    rough: ['#4f9160', '#407e57'], fair: ['#97d569', '#82c55d'], green: ['#bdee87', '#aae076'], fringe: '#6cb35e', sand: ['#fbe6ba', '#e6c891'], rock: ['#8d8596', '#6d6680'], shore: '#8d8596',
    water: ['#17648f', '#2b92b8', '#eefaff'], line: '#24453f', accent: '#ffd34d', ink: '#1d2036',
    amb: ['#e9f5d0', '#b9d98a', 90, -1.1], drift: 0, leaf: ['#5fae72', '#8fd08f'], fl: ['#ffffff', '#ffe27a'], map: '#2d7a5c', tee: '#ff5a6e',
  },
  neon: {
    sun: [0.5, 0.72, 0.3], shade: '#5a4fb0', rim: '#8ff6ff', fog: '#3a2170', fogNear: 110, fogFar: 640, skyTop: '#0c0830', skyMid: '#33187a', skyLow: '#d23fa4',
    rough: ['#1b5674', '#174768'], fair: ['#33b196', '#2a9d85'], green: ['#5ff0b0', '#4bdc9f'], fringe: '#2f9e92', sand: ['#d8b6ff', '#a884e6'], rock: ['#5a4a96', '#41357a'], shore: '#6a4fb8',
    water: ['#1a1f86', '#3b3fd0', '#5ff4ff'], line: '#0e2747', accent: '#ff4fd8', ink: '#0d0626', neon: 1,
    amb: ['#ff8bea', '#5ff4ff', 260, -1.1], drift: 3, leaf: ['#ff8bea', '#5ff4ff'], outer: ['neon', 'neon2'], fl: ['#ff6fe0', '#5ff4ff'], map: '#c43fd0', tee: '#3df6ff',
  },
  maple: {
    sun: [0.62, 0.52, 0.34], shade: '#a0709c', rim: '#ffe6ae', fog: '#f8cfa4', fogNear: 160, fogFar: 740, skyTop: '#4a62b8', skyMid: '#f3a583', skyLow: '#ffe3a2',
    rough: ['#93a34a', '#7f9142'], fair: ['#c8dc5e', '#b3cc53'], green: ['#e2f283', '#d0e570'], fringe: '#a2ba4c', sand: ['#fff0c9', '#efcf90'], rock: ['#a5837a', '#84666a'], shore: '#b99c86',
    water: ['#2a6d9e', '#5db2ca', '#f4fbff'], line: '#4c3826', accent: '#ff6a2e', ink: '#35182a',
    amb: ['#ff7a3c', '#ffc23d', 260, -1.0], drift: 1, leaf: ['#ff6a3c', '#ffb52e', '#d9362e'], outer: ['maple', 'ginkgo'], fl: ['#ffffff', '#ffb84d', '#e8503a'], map: '#d9532c', tee: '#e8483f',
  },
  marsh: {
    sun: [0.45, 0.62, 0.42], shade: '#5a6cb0', rim: '#e4ffd0', fog: '#86a9b4', fogNear: 110, fogFar: 620, skyTop: '#1d2a66', skyMid: '#4d79a8', skyLow: '#ffc59a',
    rough: ['#3f8068', '#35705e'], fair: ['#8ccb6a', '#7abb60'], green: ['#bce88c', '#a9da7c'], fringe: '#62a35f', sand: ['#ece2c0', '#cfc097'], rock: ['#7f8c8a', '#647176'], shore: '#86845f',
    water: ['#1c5570', '#2f8894', '#d8fff0'], line: '#1b3a3a', accent: '#ffd45e', ink: '#141f30',
    amb: ['#fff59a', '#c9ff7a', 130, 0.18], drift: 2, leaf: ['#9fd98a', '#5fb07a'], outer: ['moso', 'willow'], fl: ['#ffd1ea', '#ffffff', '#ffe27a'], map: '#6fd08f', tee: '#ffb03a',
  },
  frost: {
    sun: [0.5, 0.56, 0.44], shade: '#94a8e0', rim: '#ffffff', fog: '#dce9fa', fogNear: 120, fogFar: 640, skyTop: '#3154ac', skyMid: '#93c0f0', skyLow: '#ffe3ee',
    rough: ['#f1f6ff', '#dde8fa'], fair: ['#a4dcb6', '#92cfa9'], green: ['#c6f3c0', '#b1e6b0'], fringe: '#bfe4d2', sand: ['#d3bf9f', '#b7a285'], rock: ['#8995b8', '#6c78a0'], shore: '#cde1f5',
    water: ['#3a7fc4', '#86caec', '#ffffff'], line: '#4a5f94', accent: '#ff4f7f', ink: '#22305a',
    amb: ['#ffffff', '#dcebff', 420, -1.5], drift: 4, leaf: ['#ffffff', '#cfe4ff', '#8fc4c0'], outer: ['snowpine', 'snowpine'], fl: ['#9fc6f2', '#ffffff'], map: '#5f95a8', tee: '#ff4f7f', ice: 1,
  },
  dune: {
    sun: [0.42, 0.78, 0.3], shade: '#c98a94', rim: '#fff5cf', fog: '#fbe3b8', fogNear: 170, fogFar: 760, skyTop: '#1b86d2', skyMid: '#78cdea', skyLow: '#fff1c8',
    rough: ['#ebbd72', '#deab60'], fair: ['#90d062', '#7dc056'], green: ['#bdf084', '#a8e071'], fringe: '#b0b75a', sand: ['#fff5d6', '#f7dfa6'], rock: ['#d58d5e', '#b56f4e'], shore: '#cda663',
    water: ['#1a9cb0', '#56d6cf', '#f2fffb'], line: '#80492e', accent: '#ff4f7a', ink: '#3f1f2c',
    amb: ['#fff0c4', '#f0cf8a', 110, -0.35], drift: 4, leaf: ['#5fb85f', '#a7d95f'], outer: ['palm', 'cactus'], fl: ['#ff8fb0', '#fff3c0', '#a9c25a'], map: '#3f8f4a', tee: '#22b8ee',
  },
  ember: {
    sun: [0.5, 0.56, 0.36], shade: '#80508c', rim: '#ffb871', fog: '#85384a', fogNear: 110, fogFar: 620, skyTop: '#1c0f32', skyMid: '#6e2140', skyLow: '#ff8d3f',
    rough: ['#6b5768', '#5a485a'], fair: ['#9cba62', '#89a856'], green: ['#cbea84', '#b7d972'], fringe: '#7c8c50', sand: ['#d6c3b6', '#b39e94'], rock: ['#4e3848', '#382736'], shore: '#2d1d2a',
    water: ['#d2300f', '#ff861e', '#fff0a0'], line: '#1c1022', accent: '#ffd23d', ink: '#180a1a',
    amb: ['#ffb04a', '#ff5a2a', 170, 0.9], drift: 5, leaf: ['#ff9a3c', '#ff5a2a', '#5a4652'], outer: ['char', 'obsidian'], fl: ['#ff7a3c', '#ffc23d'], map: '#ff7a3c', tee: '#ffb03a', lava: 1,
  },
  crown: {
    sun: [0.5, 0.66, 0.36], shade: '#8f86dc', rim: '#fff4c8', fog: '#e8c8f0', fogNear: 170, fogFar: 820, skyTop: '#22185f', skyMid: '#7866dc', skyLow: '#ffc8e4',
    rough: ['#5cbcae', '#4caaa2'], fair: ['#b6ee9c', '#a2e08c'], green: ['#e4ffb4', '#d0f6a0'], fringe: '#88d69c', sand: ['#fff7de', '#f4e0b0'], rock: ['#bfaadb', '#9886c0'], shore: '#bfaadb',
    water: ['#e3bdee', '#fdebfa', '#ffffff'], line: '#3f3a78', accent: '#ffb82e', ink: '#2a1d55',
    amb: ['#fff3c0', '#ffd1ee', 220, -0.5], drift: 3, leaf: ['#fff3c0', '#ffd1ee', '#ffffff'], fl: ['#ffffff', '#ffe27a', '#ffc4ee'], map: '#ffe79a', tee: '#ffc83d', clouds: 1,
  },
  koi: {
    sun: [0.5, 0.68, 0.42], shade: '#6f9fb8', rim: '#f6ffe0', fog: '#c2ecdc', fogNear: 130, fogFar: 640, skyTop: '#0f86a6', skyMid: '#7fdcd0', skyLow: '#f8ffdc',
    rough: ['#2f9c70', '#268862'], fair: ['#a9e56c', '#92d65e'], green: ['#d2f98f', '#bbec7b'], fringe: '#5cc274', sand: ['#fff4d2', '#ecd69c'], rock: ['#93a89e', '#6d8782'], shore: '#a3b89c',
    water: ['#0f948a', '#45d4b8', '#f2fffa'], line: '#1b4a44', accent: '#ff6a3c', ink: '#14302f',
    amb: ['#e8fff4', '#a8ecd0', 170, -0.5], drift: 4, leaf: ['#5fd08c', '#a8ecb0', '#2f9c70'], outer: ['jade', 'karst'], fl: ['#ffffff', '#ffb0c8', '#ffe27a'], map: '#1f7a5c', tee: '#ff6a3c',
  },
  raijin: {
    sun: [0.6, 0.5, 0.4], shade: '#7565ac', rim: '#dfe6ff', fog: '#75629a', fogNear: 130, fogFar: 680, skyTop: '#150f38', skyMid: '#42327e', skyLow: '#f0ab58',
    rough: ['#d2a244', '#bb8a36'], fair: ['#a4d056', '#8fbe4c'], green: ['#d8f47c', '#c2e368'], fringe: '#a3a548', sand: ['#efe4d4', '#c8b39e'], rock: ['#6d6190', '#4f4574'], shore: '#6d6190',
    water: ['#28327a', '#5268c4', '#e4ecff'], line: '#4a2f2c', accent: '#ffe14f', ink: '#1a1030',
    amb: ['#ffe6a0', '#e0b050', 200, -0.4], drift: 0, leaf: ['#ffd45e', '#e0a23a', '#9fd8ff'], outer: ['gilt', 'gilt'], fl: ['#ffffff', '#b8a4ff', '#ffe27a'], map: '#ffd45e', tee: '#7ad0ff',
  },
  coral: {
    sun: [0.34, 0.86, 0.3], shade: '#4a78cc', rim: '#c4fff6', fog: '#0f5ea6', fogNear: 60, fogFar: 430, skyTop: '#4fd0ee', skyMid: '#1784c8', skyLow: '#0d559c',
    rough: ['#62aab4', '#5099a8'], fair: ['#62e4a4', '#50d496'], green: ['#b0ffcc', '#96f2b8'], fringe: '#4fc4a4', sand: ['#fff2dc', '#ecd2b2'], rock: ['#7f6fba', '#5d4f9a'], shore: '#4a6ab0',
    water: ['#071c52', '#0f4694', '#6feaff'], line: '#134a6c', accent: '#ff9ac6', ink: '#08204a',
    amb: ['#eaffff', '#9fe8ff', 170, 0.75], drift: 6, leaf: ['#ff9ac6', '#ffc88a', '#7ff0d8'], outer: ['coral', 'kelp'], fl: ['#ff9ac6', '#ffe27a', '#c8a4ff'], map: '#ff8fb8', tee: '#ff8fb8', clouds: 1, caustic: 1, bank: '#1fb4e8',
  },
  clock: {
    sun: [0.58, 0.6, 0.38], shade: '#8a6c98', rim: '#fff0c4', fog: '#e8c694', fogNear: 150, fogFar: 700, skyTop: '#1f6272', skyMid: '#8fbca6', skyLow: '#ffdc94',
    rough: ['#5f9484', '#508274'], fair: ['#bcdc6c', '#a6ca5e'], green: ['#e0f692', '#cbe67d'], fringe: '#88b272', sand: ['#f6cca2', '#dba274'], rock: ['#b47a50', '#8a5a3e'], shore: '#96704c',
    water: ['#1f726e', '#52c4b2', '#ecfff8'], line: '#3a2a24', accent: '#ffb03a', ink: '#2a1a18',
    amb: ['#ffe2a0', '#ffc46a', 120, 0.22], drift: 3, leaf: ['#6fc4a8', '#e0a050', '#ffd890'], outer: ['patina', 'stack'], fl: ['#ffd890', '#ffffff', '#ff9a6c'], map: '#c87a3c', tee: '#ffb03a',
  },
  castle: {
    sun: [0.52, 0.58, 0.36], shade: '#4f54a0', rim: '#ff9ca4', fog: '#2c2756', fogNear: 120, fogFar: 640, skyTop: '#050820', skyMid: '#1a2456', skyLow: '#9c2a48',
    rough: ['#2d4f66', '#254258'], fair: ['#5fae90', '#509c80'], green: ['#a8e6b6', '#90d4a2'], fringe: '#46846f', sand: ['#dedaf0', '#aea9ce'], rock: ['#5f5f82', '#434364'], shore: '#40405e',
    water: ['#0e1640', '#3c2e68', '#ff8a94'], line: '#0e1832', accent: '#ff4059', ink: '#070a1e',
    amb: ['#ff5a6e', '#c42a48', 200, -0.9], drift: 0, leaf: ['#ff5a6e', '#c42a48', '#3a4a7c'], outer: ['blackpine', 'crimson'], fl: ['#ff4059', '#ffffff'], map: '#e0405a', tee: '#ff4059',
  },
  glow: {
    sun: [0.46, 0.68, 0.4], shade: '#40609c', rim: '#a8ffe4', fog: '#10505a', fogNear: 70, fogFar: 430, skyTop: '#03161f', skyMid: '#0a3a48', skyLow: '#2f8c84',
    rough: ['#225f55', '#1b514c'], fair: ['#58c480', '#4ab174'], green: ['#a0f8a2', '#88e88e'], fringe: '#3a9470', sand: ['#dccaf4', '#b4a0da'], rock: ['#50507e', '#3a3a62'], shore: '#2c4a5c',
    water: ['#0b5478', '#18aebc', '#ccfff6'], line: '#0a2c30', accent: '#ff7ae0', ink: '#04161e',
    amb: ['#c8fff0', '#ff9aec', 170, 0.2], drift: 2, leaf: ['#ff7ae0', '#7affe4', '#c8fff0'], outer: ['elder', 'glowcap'], fl: ['#7affe4', '#ff9aec', '#ffffff'], map: '#ff7ae0', tee: '#7affe4', bank: '#1fd8cc',
  },
  bone: {
    sun: [0.5, 0.62, 0.36], shade: '#7d7a9c', rim: '#fffad0', fog: '#cfca8a', fogNear: 120, fogFar: 620, skyTop: '#33462c', skyMid: '#a4ae58', skyLow: '#f8efa4',
    rough: ['#a39c8c', '#8f8878'], fair: ['#a6c258', '#92b04c'], green: ['#d6f070', '#c0de5e'], fringe: '#8d9c5a', sand: ['#fbf5e4', '#dcd2b8'], rock: ['#938a7e', '#6e675f'], shore: '#6e6a4c',
    water: ['#3f9c1e', '#9fe42e', '#f6ffb8'], line: '#3a352c', accent: '#ff5a3c', ink: '#211d1a',
    amb: ['#f4eed0', '#d8d0a8', 130, -0.3], drift: 4, leaf: ['#f4eed8', '#cfc4a4', '#a39c8c'], outer: ['bonewood', 'fang'], fl: ['#ff6a4a', '#f4eed8'], map: '#f4eed8', tee: '#ff5a3c', bank: '#6fd81e',
  },
  eclipse: {
    sun: [0.5, 0.6, 0.38], shade: '#5c60a0', rim: '#ffe9b4', fog: '#2c2c4a', fogNear: 150, fogFar: 760, skyTop: '#030309', skyMid: '#10122c', skyLow: '#7a6472',
    rough: ['#606e8e', '#505c7c'], fair: ['#abc9bc', '#96b6aa'], green: ['#e2f5e0', '#cce6d0'], fringe: '#7f98a4', sand: ['#f6f2ff', '#ccc8e0'], rock: ['#42425e', '#2b2b42'], shore: '#2b2b42',
    water: ['#0a0b1c', '#2a2e54', '#ffe9b0'], line: '#141628', accent: '#ffd76b', ink: '#05050f',
    amb: ['#ffe9b0', '#ffffff', 130, 0.12], drift: 3, leaf: ['#ffffff', '#ffe9b0', '#aab4d8'], fl: ['#ffffff', '#ffe9b0'], map: '#e8ecff', tee: '#ffd76b', mirror: 1,
  },
  root: {
    sun: [0.52, 0.62, 0.4], shade: '#8a80cc', rim: '#fff8cc', fog: '#ffe9b8', fogNear: 180, fogFar: 860, skyTop: '#1c4cae', skyMid: '#86cbe8', skyLow: '#ffe07e',
    rough: ['#3ea263', '#328f57'], fair: ['#adf26a', '#96e25d'], green: ['#e6ff9c', '#d0f586'], fringe: '#78d062', sand: ['#fffae2', '#f8dfa0'], rock: ['#b0906c', '#886c50'], shore: '#c4b07c',
    water: ['#1fb0a6', '#86f4d4', '#fffde0'], line: '#24503a', accent: '#ffb82e', ink: '#2a2038',
    amb: ['#fff3b0', '#ffd0dc', 260, -0.55], drift: 0, leaf: ['#fff3b0', '#ffd0dc', '#b8f07a'], outer: ['dawn', 'sunpine'], fl: ['#ffffff', '#ffe27a', '#ffb0cc'], map: '#ffe79a', tee: '#ffb82e', bank: '#ffd860',
  },
};
export const col = (c) => new THREE.Color(c);
// The air on each hole. `mist` lies in the low ground: [colour, depth in metres, strength, how far off it is thickest]. `lite` is the light in the painted sky that water glitters under:
// [across the canvas 0..1, pixels above the horizon, colour, strength]. `lamp` is what the lamps throw on the turf: [colour, strength].
const AIR = {
  sakura: { mist: ['#ffe6f0', 9, 0.3, 330], lite: [0.5, 220, '#fff4e0', 0.4], lamp: ['#ffd890', 0.3] },
  cliff: { mist: ['#e4e6dc', 7, 0.4, 420], lite: [0.49, 120, '#ffe8b4', 0.75], lamp: ['#ffd890', 0.6] },
  neon: { mist: ['#a03cd0', 8, 0.42, 300], lite: [0.6, 430, '#ff9af0', 0.8], lamp: ['#4ff0ff', 0.8] },
  maple: { mist: ['#ffd8a4', 10, 0.42, 280], lite: [0.565, 175, '#ffe2a0', 0.7], lamp: ['#ffce7a', 0.5] },
  marsh: { mist: ['#a8c8d4', 5, 0.52, 240], lite: [0.57, 380, '#ffe9b0', 0.8], lamp: ['#ffce5a', 0.95] },
  frost: { mist: ['#f2f8ff', 12, 0.4, 260], lite: [0.5, 420, '#c4fff0', 0.35], lamp: ['#ffdc90', 0.6] },
  dune: { mist: ['#ffeccc', 9, 0.3, 380], lite: [0.6, 520, '#fffbe0', 0.6] },
  ember: { mist: ['#d8482a', 7, 0.36, 300], lite: [0.535, 390, '#ff8a2a', 0.6], lamp: ['#ff8a34', 0.95] },
  crown: { mist: ['#ffe4f8', 9, 0.4, 380], lite: [0.6, 470, '#ffe0d8', 0.6], lamp: ['#ffe9a0', 0.6] },
  koi: { mist: ['#f0fff6', 8, 0.5, 300], lite: [0.6, 430, '#fffff0', 0.65], lamp: ['#ffe08a', 0.4] },
  raijin: { mist: ['#c08a94', 7, 0.4, 340], lite: [0.5, 40, '#ffc070', 0.65], lamp: ['#8fdcff', 0.75] },
  coral: { mist: ['#1c86cc', 9, 0.36, 220], lite: [0.54, 600, '#d8ffff', 0.4], lamp: ['#ffd8f4', 0.6] },
  clock: { mist: ['#ffe2ac', 9, 0.4, 320], lite: [0.57, 190, '#ffe4a0', 0.7], lamp: ['#ffd488', 0.7] },
  castle: { mist: ['#8a2c54', 7, 0.5, 300], lite: [0.535, 330, '#ff5a5c', 1], lamp: ['#ff7a3c', 1] },
  glow: { mist: ['#2fa89c', 7, 0.5, 230], lite: [0.52, 260, '#9affe0', 0.55], lamp: ['#5cffe6', 0.95] },
  bone: { mist: ['#b8d860', 7, 0.42, 300], lite: [0.585, 360, '#fffcb8', 0.55], lamp: ['#b4ff4a', 0.75] },
  eclipse: { mist: ['#6a6488', 5, 0.34, 380], lite: [0.515, 395, '#ffe6b0', 0.7], lamp: ['#ffe6b0', 0.8] },
  root: { mist: ['#fff2c0', 10, 0.45, 360], lite: [0.5, 150, '#fff0b0', 0.8], lamp: ['#ffe07a', 0.6] },
};
for (const k in THEMES) Object.assign(THEMES[k], AIR[k]);

// Uniforms shared by every toon material.
export const U = {
  uTime: { value: 0 }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uShade: { value: col('#888') }, uRim: { value: col('#fff') },
  uFog: { value: col('#fff') }, uFogS: { value: col('#fff') }, uFogN: { value: 100 }, uFogF: { value: 600 }, uRain: { value: 0 }, uFlash: { value: 0 }, uWind: { value: new THREE.Vector2() }, uNeon: { value: 0 }, uPx: { value: 0.001 },
  uMist: { value: new THREE.Vector4(0, 8, 0, 300) }, uMistC: { value: col('#fff') }, uLite: { value: new THREE.Vector3(0, 1, 0) }, uLiteC: { value: col('#000') },
  uCamFocus: { value: new THREE.Vector4(0, 0, 0, 0) },
};
export function applyTheme(t) {
  U.uSun.value.set(...t.sun).normalize(); U.uShade.value.set(t.shade); U.uRim.value.set(t.rim); U.uFog.value.set(t.fog); U.uFogS.value.set(t.skyLow); U.uFogN.value = t.fogNear; U.uFogF.value = t.fogFar; U.uNeon.value = t.neon ? 1 : 0;
  const m = t.mist || ['#fff', 8, 0, 300]; U.uMistC.value.set(m[0]); U.uMist.value.set(0, m[1], m[2], m[3]); // the scene sets the level (x)
  const l = t.lite || [0.5, 300, '#000', 0], a = (l[0] - 0.5) * Math.PI; U.uLite.value.set(Math.sin(a), (l[1] / 1024) * 0.75, -Math.cos(a)).normalize(); U.uLiteC.value.set(l[2]).multiplyScalar(l[3]);
}

export const GLSL = /* glsl */ `
uniform float uTime,uFogN,uFogF,uRain,uFlash,uNeon,uPx; uniform vec3 uSun,uShade,uRim,uFog,uFogS,uMistC,uLite,uLiteC; uniform vec4 uMist,uCamFocus; uniform vec2 uWind;
float h21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec3 wx(vec3 c,vec3 ray){ // weather + aerial perspective; haze warms toward the sun
  float fogD=length(ray);
  float g=dot(c,vec3(.3,.55,.15)); c=mix(c,mix(vec3(g),c,.72)*vec3(.72,.78,.9),uRain*.75);
  float tow=max(dot(ray.xz,uSun.xz)/(fogD*length(uSun.xz)+1e-3),0.); vec3 fc=mix(uFog,uFogS,tow*tow*.55); fc=mix(fc,fc*vec3(.55,.6,.72),uRain*.8);
  float f=smoothstep(uFogN*(1.-uRain*.55),uFogF*(1.-uRain*.4),fogD); c=mix(c,fc,f*.92);
  float ml=exp(-max(cameraPosition.y+ray.y-uMist.x,0.)/uMist.y)*uMist.z*smoothstep(40.,uMist.w,fogD); c=mix(c,mix(uMistC,uMistC*vec3(.55,.6,.72),uRain*.8),ml*(1.-f*.5)); // mist pooled in the low ground, with ridges standing clear of it
  return c+uFlash*vec3(.55,.6,.7);
}`;
const CUT_GLSL = /* glsl */ `
bool cutBlocker(vec3 p){
  if(uCamFocus.w<=0.) return false;
  vec3 ab=uCamFocus.xyz-cameraPosition, ap=p-cameraPosition;
  float len=length(ab), d=length(ap);
  if(d<2.6) return true;
  if(len<.5) return false;
  float t=dot(ap,ab)/(len*len);
  if(t<=0.||t>=.95) return false;
  float perp=length(ap-ab*t), r=uCamFocus.w*(.55+.45*smoothstep(0.,.6,t));
  if(perp>=r) return false;
  float fade=smoothstep(r*.45,r,perp);
  vec2 q=mod(floor(gl_FragCoord.xy),2.);
  float bayer=(q.x+q.y*2.+mod(q.x+q.y,2.))*.25;
  return fade<bayer+.12;
}`;

// Generic toon material: vertex colours * colour, 2.5 bands, rim, optional sway/emissive/map. `metal` polishes it; `far` below 1 lets a landmark cut through the haze.
export function toon(o = {}) {
  const d = {};
  if (o.vc) d.VC = 1; if (o.map) d.MAP = 1; if (o.sway) d.SWAY = 1; if (o.dapple) d.DAPPLE = 1; if (o.spec) d.SPEC = 1; if (o.hair) d.HAIR = 1; if (o.tuft) d.TUFT = 1; if (o.patch) d.PATCH = 1; if (o.metal) d.METAL = 1;
  return new THREE.ShaderMaterial({
    defines: d, side: o.side ?? THREE.FrontSide, transparent: !!o.transparent, depthWrite: o.depthWrite ?? true,
    uniforms: { ...U, ...(o.shade ? { uShade: { value: col(o.shade) } } : {}), uCol: { value: col(o.color ?? '#fff') }, uEm: { value: o.em ?? 0 }, uMap: { value: o.map ?? null }, uRimK: { value: o.rim ?? 0.35 }, uAlpha: { value: o.alpha ?? 1 }, uHit: { value: 0 }, uFar: { value: o.far ?? 1 } },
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
      #ifdef TUFT
        w.xz+=(uWind*.035+vec2(sin(uTime*2.3+w.x*.35+w.z*.2),cos(uTime*1.9+w.z*.3))*.05)*position.y; vC*=mix(.74,1.12,smoothstep(0.,.42,position.y)); // blades: dark root, sunlit tip
      #endif
      vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: /* glsl */ `${GLSL}
      ${CUT_GLSL}
      uniform vec3 uCol;uniform float uEm,uRimK,uAlpha,uHit,uFar;uniform sampler2D uMap;varying vec3 vN,vW,vC;varying vec2 vUv;varying float vEm;
      void main(){
      #ifdef SWAY
        if(cutBlocker(vW))discard;
      #endif
      vec3 N=normalize(vN); if(!gl_FrontFacing)N=-N; vec3 ray=vW-cameraPosition; vec3 V=-normalize(ray); vec3 b=uCol*vC; float a=uAlpha;
      #ifdef MAP
        vec4 t=texture2D(uMap,vUv); b*=t.rgb; a*=t.a; if(a<.02)discard;
      #endif
      #ifdef PATCH
        { float q=vn(vW.xz*.035)+(vn(vW.xz*.16)-.5)*.3; b*=mix(.93,1.05,step(.5,q)); b*=mix(1.,1.07,step(.72,q)); } // far hills in broad brush strokes
      #endif
      float l=dot(N,uSun)*.5+.5;
      #ifdef DAPPLE
        float dk=1.-smoothstep(45.,130.,length(ray)); l+=((vn(vW.xz*2.3+vW.y*1.9)-.5)*.34+(vn(vW.zy*5.1+vW.x*2.)-.5)*.14)*dk; // fades out before it can shimmer
      #endif
      float e=max(uEm,vEm);
      float aa=clamp(fwidth(l)*.8,.002,.03); // steps stay about a pixel wide at any distance
      float s1=smoothstep(.485-aa,.485+aa,l), s2=smoothstep(.815-aa,.815+aa,l), s0=smoothstep(.22-aa,.22+aa,l);
      vec3 sh=b*uShade; sh=mix(sh,sh*1.14+.012,smoothstep(.1,-.55,N.y)*.8); // light bounced off the turf
      vec3 c=mix(sh,b,s1); c=mix(c*mix(vec3(.8,.78,.92),vec3(1.),s0),c,s1); c=mix(c,min(b*1.15+.05,vec3(1.)),s2);
      float tb=s1*(1.-smoothstep(.535-aa,.535+aa,l)); float bg=dot(b,vec3(.3,.55,.15)); c=mix(c,clamp(mix(vec3(bg),b,1.32),0.,1.)*mix(vec3(1.),uShade,.3),tb*.75); // saturated band where light turns to shade
      float fr=1.-max(dot(N,V),0.),ra=clamp(fwidth(fr),.004,.05); float rim=smoothstep(.69-ra,.69+ra,fr)*step(.35,l+uNeon*.3)*(1.-.5*smoothstep(60.,170.,length(ray))); c=mix(c,uRim,rim*uRimK*mix(.55,1.15,s1)); // thin edge light, strongest on the sunny side
      c*=.94+.1*smoothstep(.45,1.,l); // a breath of gradient inside the lit side, so big shapes turn instead of sitting flat
      #ifdef METAL
        { vec3 R=reflect(-V,N); float h=R.y+(vn(vW.xy*.35+vW.z*.2)-.5)*.1; vec3 ev=mix(b*vec3(.34,.3,.36),mix(uFogS,b,.3),smoothstep(-.22,.06,h)); ev=mix(ev,mix(uFog,b,.45)*.86,smoothstep(.1,.6,h)); c=mix(c,ev,.46); float hs=max(dot(R,uSun),0.); c+=uRim*(smoothstep(.93,.985,hs)*.5+hs*hs*hs*hs*.16)*s1; } // polished: a bright horizon line and a hot spot
      #endif
      #ifdef HAIR
        float hb=N.y+sin(atan(N.x,N.z)*9.)*.045+dot(N,V)*.12; c=mix(c,min(b*1.2+vec3(.2,.17,.15),vec3(1.)),smoothstep(.60,.62,hb)*(1.-smoothstep(.72,.74,hb))*s1*.75); // the ring of light on anime hair
      #endif
      #ifdef SPEC
        vec3 H=normalize(uSun+V); c+=smoothstep(.93,.95,max(dot(N,H),0.))*.55;
      #endif
      c=mix(c,b,clamp(e,0.,1.)); c=mix(c,vec3(1.),uHit);
      vec3 o=wx(c,ray*uFar); o=mix(o,b*(1.+max(0.,e-1.)*.5),clamp(e,0.,1.)*.8);
      gl_FragColor=vec4(o,a); }`,
  });
}

// Inverted-hull ink line, roughly constant in screen space with a world-space cap.
export function ink(o = {}) {
  const d = {}; if (o.sway) d.SWAY = 1;
  return new THREE.ShaderMaterial({
    defines: d, side: THREE.BackSide,
    uniforms: { ...U, uInk: { value: col(o.color ?? '#2b1d3a') }, uW: { value: o.w ?? 2.2 }, uMax: { value: o.max ?? 0.12 }, uFar: { value: o.far ?? 1 } },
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
    fragmentShader: /* glsl */ `${GLSL} ${CUT_GLSL} uniform vec3 uInk;uniform float uFar;varying vec3 vW; void main(){
      #ifdef SWAY
        if(cutBlocker(vW))discard;
      #endif
      gl_FragColor=vec4(wx(uInk,(vW-cameraPosition)*uFar),1.); }`,
  });
}

// Mesh + ink child sharing geometry.
export function inked(geo, mat, w = 2.2, max = 0.05, color) { // the line fades into the haze exactly as its mesh does
  const g = new THREE.Mesh(geo, mat), o = new THREE.Mesh(geo, ink({ w, max, color, far: mat.uniforms?.uFar?.value })); g.add(o); g.userData.ink = o; return g;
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
      uniforms: { ...U, uCol: { value: col(o.color || '#fff') }, uCol2: { value: col(o.color2 || o.color || '#fff') }, uW: { value: o.w || 4 }, uMin: { value: o.min || 0.02 }, uDash: { value: o.dash || 0 }, uA: { value: o.alpha ?? 1 }, uFade: { value: o.fade ? 1 : 0 }, uEdge: { value: col(o.ink || '#000') }, uEdgeK: { value: o.ink ? 1 : 0 }, uSig: { value: 0 } },
      vertexShader: `${GLSL} attribute vec3 nxt;attribute float side,u;uniform float uW,uMin,uFade,uSig;varying float vU,vS,vD;
        void main(){ vU=u;vS=side; vec4 a=viewMatrix*vec4(position,1.),b=viewMatrix*vec4(nxt,1.); vec2 d=b.xy/max(.1,-b.z)-a.xy/max(.1,-a.z); d=length(d)>1e-6?normalize(d):vec2(1,0);
        float w=max(uMin,-a.z*uPx*uW)*(uFade>.5?mix(.15,1.,u):1.)*(uSig>.5?1.-.55*smoothstep(.93,1.,u):1.); vD=-a.z; a.xy+=vec2(-d.y,d.x)*side*w; gl_Position=projectionMatrix*a; }`,
      fragmentShader: `${GLSL} uniform vec3 uCol,uCol2,uEdge;uniform float uDash,uA,uFade,uEdgeK,uSig;varying float vU,vS,vD;
        void main(){ float a=uA; if(uFade>.5)a*=smoothstep(1.2,7.,vD);
          if(uSig>.5){ // a Signature Shot: white-hot core, two strands of colour wound round it (smooth wind for one hero, torn fire for the other), all burning away toward the tail
            float r=abs(vS),t=uTime*(uSig>1.5?13.:9.),tear=uSig>1.5?(vn(vec2(vU*34.-t,vS*2.5))-.5)*.5:0.,ph=vU*58.-t,w=.17+.05*vU; float s1=1.-smoothstep(w*.55,w,abs(vS-.66*sin(ph)+tear)),s2=1.-smoothstep(w*.55,w,abs(vS+.66*sin(ph)-tear)); float fr1=smoothstep(-.5,.5,cos(ph)),st=max(s1*mix(.45,1.,fr1),s2*mix(1.,.45,fr1));
            float core=1.-smoothstep(.08,.24,r+(1.-vU)*.14),glow=(1.-r)*(1.-r); vec3 k=mix(uCol2,uCol,st*.12); k=mix(k,vec3(1.),core); a*=max(core*smoothstep(.05,.6,vU),max(st*.92,glow*.6))*smoothstep(0.,.5,vU); if(a<.01)discard; gl_FragColor=vec4(k,a); return; }
          if(uDash>0.){ float f=fract(vU*uDash-uTime*1.6); a*=smoothstep(0.,.08,f)*(1.-smoothstep(.58,.66,f)); } if(uFade>.5)a*=vU*vU; vec3 c=mix(uCol2,uCol,smoothstep(.35,.6,1.-abs(vS))); c=mix(c,uEdge,uEdgeK*smoothstep(.72,.8,abs(vS))*.85); a*=smoothstep(1.,mix(.8,.93,uEdgeK),abs(vS)); if(a<.01)discard; gl_FragColor=vec4(c,a); }`,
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
