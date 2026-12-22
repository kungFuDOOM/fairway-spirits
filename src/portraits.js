// Expressive SVG portraits. One rig, many moods.
let uid = 0;
const EYE = { calm: 1, focus: 0.7, happy: 0, shock: 1.18, angry: 0.68, sad: 0.72, smug: 0.58, broken: -1, power: 0.85 };
const eyes = (c1, c2, ink, mood, glow, slit) => {
  const op = EYE[mood] ?? 1; let s = '';
  for (const k of [-1, 1]) {
    const x = 100 + k * 27, y = 112;
    if (op === 0) s += `<path d="M${x - 15} ${y + 5}Q${x} ${y - 15} ${x + 15} ${y + 5}" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`;
    else if (op < 0) s += `<g fill="none" stroke="${ink}" stroke-width="4"><path d="M${x} ${y}m-12 0a12 12 0 1 0 12-12a8 8 0 1 0 6 14a4 4 0 1 0-6-4"/></g>`;
    else {
      const h = 19 * op, id = 'e' + ++uid;
      s += `<clipPath id="${id}"><path d="M${x - 15} ${y + 1}Q${x - 14} ${y - h} ${x + k * 2} ${y - h}Q${x + 15} ${y - h} ${x + 15} ${y + 1}Q${x + 12} ${y + h * 0.95} ${x} ${y + h * 0.95}Q${x - 12} ${y + h * 0.95} ${x - 15} ${y + 1}Z"/></clipPath><g clip-path="url(#${id})"><rect x="${x - 18}" y="${y - 26}" width="36" height="52" fill="#fff"/><ellipse cx="${x - k * 1.5}" cy="${y + 1}" rx="${mood === 'shock' ? 7.5 : 11.5}" ry="${mood === 'shock' ? 10 : 16.5}" fill="${c1}"/><path d="M${x - 14} ${y + 4}h28v16h-28z" fill="${c2}" opacity=".75" clip-path="url(#${id})"/><ellipse cx="${x - k * 1.5}" cy="${y + 1}" rx="${slit ? 2.6 : mood === 'shock' ? 3 : 5}" ry="${mood === 'shock' ? 4 : slit ? 12 : 8.5}" fill="${ink}"/><rect x="${x - 18}" y="${y - 26}" width="36" height="${26 - h + 7}" fill="${ink}" opacity=".28"/><circle cx="${x - 5}" cy="${y - 6}" r="4.6" fill="#fff"/><circle cx="${x + 5}" cy="${y + 8}" r="2.4" fill="#fff"/>${glow ? `<ellipse cx="${x}" cy="${y}" rx="16" ry="18" fill="${glow}" opacity=".35"/>` : ''}</g><path d="M${x - k * -17} ${y - h * 0.35}Q${x + k * 9} ${y - h * 1.2} ${x} ${y - h - 1}Q${x - k * 12} ${y - h} ${x - k * 15.5} ${y - 1}" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x + k * 15} ${y - h * 0.4}l${k * 7} ${-5}" stroke="${ink}" stroke-width="3.6" stroke-linecap="round"/><path d="M${x - 6} ${y + h * 0.95 + 1}h12" stroke="${ink}" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>`;
    }
  }
  return s;
};
const brows = (c, mood, w = 4.6) => { const m = { calm: [0, 0], focus: [6, -2], happy: [-3, -4], shock: [-6, -7], angry: [10, -3], sad: [-8, 2], smug: [4, -5], broken: [-9, 0], power: [9, -3] }[mood] || [0, 0]; let s = ''; for (const k of [-1, 1]) { const x = 100 + k * 27, y = 85 + m[1]; const up = mood === 'smug' && k > 0 ? -6 : 0; s += `<path d="M${x - k * 13} ${y + m[0] + up}Q${x} ${y - 4 + up} ${x + k * 16} ${y - m[0] * 0.5 + up}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; } return s; };
const mouth = (ink, mood, fang) => ({
  calm: `<path d="M91 145Q100 151 109 145" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`,
  focus: `<path d="M92 147L108 146" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`,
  happy: `<path d="M84 140Q100 146 116 140Q113 163 100 163Q87 163 84 140Z" fill="#b8324b" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><path d="M91 157Q100 151 109 157Q105 163 100 163Q95 163 91 157Z" fill="#ff8d98"/>${fang ? '<path d="M89 142l4 8 4-7z" fill="#fff"/>' : ''}`,
  shock: `<ellipse cx="100" cy="150" rx="8" ry="11" fill="#8f2440" stroke="${ink}" stroke-width="3"/>`,
  angry: `<path d="M86 142Q100 138 114 142L112 153Q100 149 88 153Z" fill="#fff" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><path d="M87 147.500Q100 143.500 113 147.500M95 141v10M105 141v10" stroke="${ink}" stroke-width="1.600" fill="none"/>`,
  sad: `<path d="M90 151Q95 144 100 148Q105 152 110 146" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`,
  smug: `<path d="M88 144Q102 153 115 140" fill="none" stroke="${ink}" stroke-width="3.200" stroke-linecap="round"/>${fang ? '<path d="M107 146l3 7 4-9z" fill="#fff" stroke="' + ink + '" stroke-width="1"/>' : ''}`,
  broken: `<path d="M84 150Q88 143 92 150T100 150T108 150T116 149" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`,
  power: `<path d="M83 139Q100 145 117 138Q114 160 101 160Q87 160 83 139Z" fill="#8f1f45" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><path d="M88 142l4 7 4-6zM106 143l4 6 3-7z" fill="#fff"/>`,
}[mood] || '');
const FACE = 'M57 88Q55 128 72 149Q88 168 100 172Q112 168 128 149Q145 128 143 88Q140 52 100 50Q60 52 57 88Z';
const marks = (mood) => (mood === 'angry' ? `<g transform="translate(146 62)" stroke="#e5263f" stroke-width="4.500" fill="none" stroke-linecap="round"><path d="M-9-3Q-2-2-3-10M3-10Q2-2 9-3M9 4Q2 3 3 11M-3 11Q-2 3-9 4"/></g>` : mood === 'sad' || mood === 'broken' || mood === 'shock' ? `<path d="M149 72Q159 88 149 93Q139 88 149 72Z" fill="#8fdcff" stroke="#fff" stroke-width="2"/>${mood !== 'shock' ? '<g stroke="#4a3f7a" stroke-width="3" opacity=".45"><path d="M72 58v20M82 55v24M118 55v24M128 58v20"/></g>' : ''}` : mood === 'happy' ? '<g fill="#ffe14f" stroke="#fff" stroke-width="1.500"><path d="M160 58l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/></g>' : '');

function golfer(mood, L) {
  const ink = '#33203a', h = L.hair, h2 = L.hair2, back = L.fem
    ? `<path d="M52 70Q20 60 18 108Q14 150 40 188Q30 140 50 118Z" fill="${h2}" stroke="${ink}" stroke-width="3.500" stroke-linejoin="round"/><path d="M50 76Q30 74 29 112Q28 140 38 160" stroke="${h}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M46 60Q40 120 60 158L140 158Q160 120 154 60Z" fill="${h2}" stroke="${ink}" stroke-width="3.500"/>`
    : `<path d="M50 120L30 116L44 96L24 78L46 72L34 44L62 48L66 22L90 38L108 14L120 38L146 24L144 50L170 48L156 72L176 84L156 98L168 120L148 120Z" fill="${h2}" stroke="${ink}" stroke-width="3.500" stroke-linejoin="round"/>`;
  const front = L.fem
    ? `<path d="M56 104Q50 64 74 52L66 84Q84 74 90 54Q92 74 84 90Q108 78 112 54Q118 72 114 88Q130 78 130 58Q150 70 145 106Q158 84 150 58Q138 30 100 30Q62 30 50 58Q43 84 56 104Z" fill="${h}" stroke="${ink}" stroke-width="3.500" stroke-linejoin="round"/><path d="M57 100Q48 128 54 152Q62 140 63 118Z M144 100Q153 128 147 152Q139 140 138 118Z" fill="${h}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><path d="M66 50Q80 40 100 40" stroke="#fff" stroke-width="5" opacity=".55" fill="none" stroke-linecap="round"/>`
    : `<path d="M54 108L50 70L62 50L72 92L84 56L92 98L102 56L116 92L122 54L136 88L140 56L150 74L146 108Q164 84 154 56Q138 30 100 30Q62 30 46 56Q38 84 54 108Z" fill="${h}" stroke="${ink}" stroke-width="3.500" stroke-linejoin="round"/><path d="M62 48Q80 38 104 39" stroke="#8fa5ff" stroke-width="5" opacity=".6" fill="none" stroke-linecap="round"/>`;
  const cap = `<path d="M45 62Q48 40 100 38Q152 40 155 62Q100 48 45 62Z" fill="${L.cap}" stroke="${ink}" stroke-width="3.500" stroke-linejoin="round"/><path d="M40 66Q100 34 160 66Q146 74 100 62Q54 74 40 66Z" fill="${L.cap}" stroke="${ink}" stroke-width="3.500" stroke-linejoin="round"/><circle cx="100" cy="50" r="6" fill="${L.trim}" stroke="${ink}" stroke-width="2"/>`;
  return `<path d="M24 214Q30 178 78 172L100 188L122 172Q170 178 176 214Z" fill="${L.top}" stroke="${ink}" stroke-width="3.500"/><path d="M86 158h28v18q-14 14-28 0z" fill="${L.skin}" stroke="${ink}" stroke-width="3"/><path d="M87 164q13 12 26 0v6q-13 10-26 0z" fill="#e9a994" opacity=".7"/><path d="M76 172L100 196L124 172L134 178L104 212H96L66 178Z" fill="${L.trim}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`
    .replace(/^/, back) + `<path d="${FACE}" fill="${L.skin}" stroke="${ink}" stroke-width="3.500"/><path d="M60 92Q82 78 100 80T140 92L142 76Q100 48 58 76Z" fill="#e9a994" opacity=".45"/>${mood === 'shock' || mood === 'broken' ? '<path d="M59 84Q100 66 141 84L139 104Q100 92 61 104Z" fill="#8d8be0" opacity=".35"/>' : ''}<g fill="#ff8a93" opacity="${mood === 'happy' || mood === 'angry' ? 0.6 : 0.32}"><ellipse cx="67" cy="136" rx="9" ry="5"/><ellipse cx="133" cy="136" rx="9" ry="5"/></g><path d="M100 127l-3 7h4" fill="none" stroke="#c97f70" stroke-width="2.400" stroke-linecap="round"/>${eyes(L.eye, L.eye2, ink, mood)}${mouth(ink, mood)}${front}${cap}${brows(h2, mood)}${marks(mood)}`;
}
// Daichi: broad shoulders, square jaw, swept-up quiff, headband, cheek plaster.
const JAW = 'M57 88Q55 128 65 151Q82 171 100 174Q118 171 135 151Q145 128 143 88Q140 52 100 50Q60 52 57 88Z';
function bigGolfer(mood, L) {
  const ink = '#33203a', o = `stroke="${ink}" stroke-width="3.500" stroke-linejoin="round"`;
  return `<path d="M52 66L22 74L8 92L26 92L18 112L40 100L56 82Z" fill="${L.cap}" ${o}/><path d="M50 106L46 86L34 68L49 62L38 36L61 43L62 14L84 29L99 5L113 26L136 9L137 35L161 28L152 55L167 65L154 86L150 106Z" fill="${L.hair2}" ${o}/>
    <path d="M4 214Q10 174 74 166L100 188L126 166Q190 174 196 214Z" fill="${L.top}" ${o}/><path d="M4 214Q10 174 74 166L80 172Q54 184 50 214Z M196 214Q190 174 126 166L120 172Q146 184 150 214Z" fill="${L.yoke}" ${o}/>
    <path d="M78 154h44v22q-22 16-44 0z" fill="${L.skin}" stroke="${ink}" stroke-width="3"/><path d="M79 163q21 15 42 0v7q-21 13-42 0z" fill="${L.sh}" opacity=".75"/><path d="M70 168L100 198L130 168L140 176L106 214H94L60 176Z" fill="${L.trim}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
    <g fill="${L.skin}" stroke="${ink}" stroke-width="3"><ellipse cx="55" cy="115" rx="9" ry="13"/><ellipse cx="145" cy="115" rx="9" ry="13"/></g>
    <path d="${JAW}" fill="${L.skin}" stroke="${ink}" stroke-width="3.500"/><path d="M59 90Q100 68 141 90L142 72Q100 48 58 72Z" fill="${L.sh}" opacity=".5"/>${mood === 'shock' || mood === 'broken' ? '<path d="M59 84Q100 66 141 84L139 104Q100 92 61 104Z" fill="#8d8be0" opacity=".35"/>' : ''}
    <g fill="#ff6f6a" opacity="${mood === 'happy' || mood === 'angry' ? 0.55 : 0.28}"><ellipse cx="67" cy="137" rx="9" ry="5"/><ellipse cx="133" cy="137" rx="9" ry="5"/></g><path d="M100 126l-4 9h6" fill="none" stroke="#a85f4a" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M52 78L52 116L60 108L64 80Z M148 78L148 116L140 108L136 80Z" fill="${L.hair2}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>${eyes(L.eye, L.eye2, ink, mood)}${mouth(ink, mood)}
    <g transform="translate(131 139) rotate(-20)"><rect x="-13" y="-5" width="26" height="10" rx="4" fill="#fff3d0" stroke="${ink}" stroke-width="2.200"/><path d="M-4-4v8M4-4v8" stroke="${ink}" stroke-width="1.300" opacity=".6"/></g>
    <path d="M49 72L45 46L63 51L66 23L86 38L103 12L113 35L135 20L134 43L156 42L151 72Q100 50 49 72Z" fill="${L.hair}" ${o}/><path d="M72 48L74 36M96 40L102 26M120 44L128 32" stroke="#fff" stroke-width="4.500" opacity=".4" fill="none" stroke-linecap="round"/>
    <path d="M48 61Q100 41 152 61L153 78Q100 57 47 78Z" fill="${L.cap}" ${o}/><circle cx="100" cy="59" r="6.500" fill="${L.top}"/><path d="M116 44Q110 66 122 82Q124 66 134 54Z" fill="${L.hair}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>${brows(L.hair2, mood, 7.5)}${marks(mood)}`;
}
// The Course spirit takes on the mood of each hole.
const FORMS = {
  sakura: { ink: '#3a1f3f', hair: '#7be08a', hair2: '#3aa86a', skin: '#fff0ea', e: '#ff4f93', e2: '#ffb0d0', a: '#ff8fbf', a2: '#ffd3e4', robe: '#ffffff', orn: 'petal' },
  storm: { ink: '#1b2140', hair: '#8fd3ff', hair2: '#3f78c9', skin: '#eef3ff', e: '#f3b52a', e2: '#ffe99a', a: '#ffd34d', a2: '#fff3b8', robe: '#2f4c86', orn: 'bolt' },
  neon: { ink: '#14083a', hair: '#c06bff', hair2: '#5a2ad0', skin: '#f3e4ff', e: '#22e6f0', e2: '#c4ffff', a: '#ff4fd8', a2: '#5ff4ff', robe: '#1d1160', orn: 'neon' },
  maple: { ink: '#3a1c22', hair: '#ff9a4c', hair2: '#cf4632', skin: '#fff0e2', e: '#d9582a', e2: '#ffd79a', a: '#ff5a3c', a2: '#ffd04a', robe: '#6b2f45', orn: 'petal' },
  marsh: { ink: '#14263a', hair: '#6fd0b8', hair2: '#2f7a86', skin: '#f2fff2', e: '#e8a92a', e2: '#fff0a0', a: '#ff9fcf', a2: '#ffe0f0', robe: '#1f4a5e', orn: 'petal' },
  frost: { ink: '#22305a', hair: '#e9f4ff', hair2: '#8fb4e8', skin: '#f7faff', e: '#3f8fe6', e2: '#d6f0ff', a: '#7fd0ff', a2: '#ffffff', robe: '#ffffff', orn: 'bolt' },
  dune: { ink: '#43202c', hair: '#ffd98a', hair2: '#d9914a', skin: '#ffe2bd', e: '#1fa7a8', e2: '#b8fff2', a: '#27b7b4', a2: '#ffe08a', robe: '#c8504a', orn: 'neon' },
  ember: { ink: '#1c0a18', hair: '#ff6a32', hair2: '#8f1f2e', skin: '#ffe0cf', e: '#ffb01f', e2: '#fff2a0', a: '#ffc23d', a2: '#ff7a2a', robe: '#2c1626', orn: 'bolt' },
  crown: { ink: '#2a1d55', hair: '#fff3cf', hair2: '#c3a4f2', skin: '#fff6ee', e: '#8a5cf0', e2: '#ffd6f6', a: '#ffc83d', a2: '#fff0a8', robe: '#5a44c8', orn: 'petal' },
};
function spirit(mood, form) {
  const S = FORMS[form];
  const k = S.ink, pw = mood === 'power';
  const flower = (x, y, r, c, c2) => { let s = ''; for (let i = 0; i < 5; i++) { s += `<g transform="translate(${x} ${y}) rotate(${i * 72}) scale(${r})"><path d="M0 0Q-9-8-5-17L0-13L5-17Q9-8 0 0Z" fill="${c}" stroke="${k}" stroke-width="${2 / r}"/></g>`; } return s + `<circle cx="${x}" cy="${y}" r="${3.4 * r}" fill="${c2}"/>`; };
  const horns = S.orn === 'bolt' ? `<path d="M62 46L44 6L58 20L62 2L78 40Z M138 46L156 6L142 20L138 2L122 40Z" fill="${S.a}" stroke="${k}" stroke-width="3.500" stroke-linejoin="round"/>` : S.orn === 'neon' ? `<path d="M56 58L36 8L84 38Z M144 58L164 8L116 38Z" fill="${S.hair2}" stroke="${k}" stroke-width="3.500" stroke-linejoin="round"/><path d="M57 46L47 22L72 38Z M143 46L153 22L128 38Z" fill="${S.a}"/>` : `<path d="M66 44Q52 30 54 8M54 24Q42 20 38 8M134 44Q148 30 146 8M146 24Q158 20 162 8" fill="none" stroke="${k}" stroke-width="10" stroke-linecap="round"/><path d="M66 44Q52 30 54 8M54 24Q42 20 38 8M134 44Q148 30 146 8M146 24Q158 20 162 8" fill="none" stroke="#b98252" stroke-width="5" stroke-linecap="round"/>`;
  const back = `<path d="M54 56Q14 74 20 134Q4 168 24 204L62 196Q50 150 62 120Z M146 56Q186 74 180 134Q196 168 176 204L138 196Q150 150 138 120Z" fill="${S.hair2}" stroke="${k}" stroke-width="3.500" stroke-linejoin="round"/><path d="M40 84Q26 124 34 160M160 84Q174 124 166 160" stroke="${S.hair}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/><path d="M48 60Q44 130 62 164L138 164Q156 130 152 60Z" fill="${S.hair2}" stroke="${k}" stroke-width="3.500"/>`;
  const front = `<path d="M56 112Q42 76 60 50Q76 28 100 28Q124 28 140 50Q158 76 144 112Q142 84 128 66Q124 92 108 100Q114 80 110 62Q100 92 74 100Q84 82 80 64Q60 82 56 112Z" fill="${S.hair}" stroke="${k}" stroke-width="3.500" stroke-linejoin="round"/><path d="M57 100Q44 140 56 176Q66 150 63 116Z M143 100Q156 140 144 176Q134 150 137 116Z" fill="${S.hair}" stroke="${k}" stroke-width="3" stroke-linejoin="round"/><path d="M66 50Q82 36 104 37" stroke="#fff" stroke-width="5" opacity=".6" fill="none" stroke-linecap="round"/>`;
  const orn = S.orn === 'petal' ? flower(56, 56, 1, S.a, '#ffe14f') + flower(74, 40, 0.6, S.a2, '#ffe14f') : S.orn === 'bolt' ? `<path d="M100 26l-9 15h8l-5 14 16-19h-9l6-10z" fill="${S.a}" stroke="${k}" stroke-width="2.500" stroke-linejoin="round"/>` : `<path d="M44 78h112l-6 12h-100z" fill="${S.a2}" opacity=".28"/><circle cx="50" cy="104" r="10" fill="${S.robe}" stroke="${S.a}" stroke-width="4"/><circle cx="150" cy="104" r="10" fill="${S.robe}" stroke="${S.a}" stroke-width="4"/>`;
  const mk = `<g fill="${S.a}"><path d="M100 72l4 7-4 7-4-7z"/><path d="M66 128l10 4-10 3zM134 128l-10 4 10 3z" opacity=".8"/></g>`;
  const aura = pw ? `<g fill="${S.a}" opacity=".55"><path d="M100-6L118 40L150 4L146 50L196 34L168 72L208 100L168 112L190 160L150 140H50L10 160L32 112L-8 100L32 72L4 34L54 50L50 4L82 40Z"/></g>` : '';
  return `${aura}${back}${horns}<path d="M18 214Q30 180 76 170L100 186L124 170Q170 180 182 214Z" fill="${S.robe}" stroke="${k}" stroke-width="3.500"/><path d="M86 156h28v18q-14 14-28 0z" fill="${S.skin}" stroke="${k}" stroke-width="3"/><path d="M74 170L100 206L126 170L136 176L106 214H94L64 176Z" fill="${S.a}" stroke="${k}" stroke-width="3" stroke-linejoin="round"/><path d="${FACE}" fill="${S.skin}" stroke="${k}" stroke-width="3.500"/><path d="M60 92Q82 78 100 80T140 92L142 76Q100 48 58 76Z" fill="${S.hair2}" opacity=".22"/>${mk}<path d="M100 127l-3 7h4" fill="none" stroke="${k}" opacity=".5" stroke-width="2.200" stroke-linecap="round"/>${eyes(S.e, S.e2, k, mood, pw ? S.a2 : '', true)}${mouth(k, mood, true)}${front}${orn}${brows(S.hair2, mood)}${marks(mood)}`;
}
const GL = {
  hana: { skin: '#ffe3d2', hair: '#ff9455', hair2: '#d9532c', top: '#fff', trim: '#ff5f92', cap: '#ff5f92', eye: '#1fa878', eye2: '#a6f5c8', fem: 1 },
  ren: { skin: '#ffe0cb', hair: '#46589a', hair2: '#232c57', top: '#24c0c4', trim: '#fff', cap: '#fff', eye: '#d8862a', eye2: '#ffe08a', fem: 0 },
  daichi: { skin: '#f3bf98', sh: '#cf8464', hair: '#7a4a35', hair2: '#432630', top: '#e23b35', yoke: '#3b3257', trim: '#ffc83d', cap: '#fff', eye: '#2f7fe0', eye2: '#a8dcff', big: 1 },
};
const cache = {};
export function portrait(who, mood = 'calm', form = 'sakura') {
  const key = who + mood + form; if (cache[key]) return cache[key];
  const body = who === 'spirit' ? spirit(mood, form) : (GL[who].big ? bigGolfer : golfer)(mood, GL[who]);
  return (cache[key] = `<svg viewBox="0 0 200 210" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`);
}
