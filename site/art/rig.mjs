// Every sprite is a small SVG puppet, measured in game pixels, with its feet at 0,0.
const r = (n) => +n.toFixed(2);
const g = (t, ...c) => `<g transform="${t}">${c.join('')}</g>`;
const p = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
const line = (d, color, w = 1.5) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const c = (x, y, rad, fill) => `<circle cx="${r(x)}" cy="${r(y)}" r="${rad}" fill="${fill}"/>`;
const e = (x, y, rx, ry, fill, more = '') => `<ellipse cx="${r(x)}" cy="${r(y)}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}/>`;
const box = (x, y, w, h, fill, rx = 0, more = '') => `<rect x="${r(x)}" y="${r(y)}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${more}/>`;
const lin = (id, x1, y1, x2, y2, ...stops) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, col]) => `<stop offset="${o}" stop-color="${col}"/>`).join('')}</linearGradient>`;
const rad = (id, cx, cy, rr, ...stops) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${rr}">${stops.map(([o, col]) => `<stop offset="${o}" stop-color="${col}"/>`).join('')}</radialGradient>`;

export const defs = [
  lin('tunic', 0, 0, 1, .25, [0, '#ff6b5e'], [.35, '#e8323f'], [.7, '#c2203a'], [1, '#8d1537']),
  lin('sleeve', 0, 0, 1, 0, [0, '#ff6b5e'], [.45, '#e8323f'], [1, '#a51a38']),
  lin('trouser', 0, 0, 1, 0, [0, '#4a5cab'], [.5, '#2f3a7e'], [1, '#1f2558']),
  lin('fur', 0, 0, 1, .15, [0, '#5b4a8c'], [.22, '#3b2c63'], [.55, '#241a42'], [1, '#150e2a']),
  rad('skin', .42, .4, .75, [0, '#ffe0c2'], [.55, '#fdc49c'], [1, '#e8946f']),
  lin('gold', 0, 0, 0, 1, [0, '#fff0a8'], [.45, '#ffcf4a'], [1, '#d98a1f']),
  lin('hamY', 0, 0, 0, 1, [0, '#fff3b0'], [.3, '#ffd84f'], [.75, '#f2a92c'], [1, '#c9751c']),
  lin('hamR', 0, 0, 0, 1, [0, '#ff9b8a'], [.3, '#f4483f'], [.8, '#c2203a'], [1, '#8d1537']),
  lin('plume', 0, 0, 1, 1, [0, '#ffffff'], [.5, '#bfe4ff'], [1, '#6fb0ea']),
  lin('adbox', 0, 0, .8, 1, [0, '#ff8069'], [.4, '#ee3e42'], [1, '#a81a3a']),
  lin('burst', 0, 0, 0, 1, [0, '#fff3a8'], [1, '#ffb52e']),
  lin('coat', 0, 0, 1, .2, [0, '#e2b076'], [.45, '#c08548'], [1, '#7d4d24']),
  lin('felt', 0, 0, 1, .3, [0, '#c98d55'], [1, '#6d4020']),
  rad('eye', .4, .35, .7, [0, '#ffffff'], [.7, '#f1ecff'], [1, '#b9b2dd']),
  rad('iris', .4, .4, .6, [0, '#6fd0ff'], [1, '#1d5a99']),
  rad('germ', .36, .3, .8, [0, '#c79bff'], [.4, '#8d5ae0'], [.8, '#5f37ad'], [1, '#3f2183']),
  lin('paper', 0, 0, .6, 1, [0, '#ffffff'], [.6, '#f3eefc'], [1, '#c9bfe2']),
  lin('win', 0, 0, .6, 1, [0, '#ffffff'], [.55, '#e9f7ff'], [1, '#a9d3f2']),
  lin('bar', 0, 0, 0, 1, [0, '#7fd0ff'], [1, '#2f86d6']),
  rad('globe', .35, .3, .8, [0, '#b8f1ff'], [.45, '#5cc0f5'], [1, '#1f69b5']),
  lin('can', 0, 0, 1, 0, [0, '#6fa7b8'], [.18, '#d5f0f0'], [.4, '#8fc0c9'], [.75, '#4b7f93'], [1, '#2a4f66']),
  lin('canlid', 0, 0, 0, 1, [0, '#e3f7f5'], [.5, '#8fc0c9'], [1, '#3e6f85']),
].join('');

const INK = '#2a0f2b';

function hammer(squash = 1) {
  // A squeaky toy hammer. The handle goes up from the hand.
  return box(-1.700, -26, 3.400, 32, 'url(#hamY)', 1.500) + box(-2.300, 1, 4.600, 6, '#2f86d6', 1.500) + g(`translate(0 -32) scale(1 ${squash})`,
    ...[-13, -10.500, -8].map((x, i) => box(x - (i === 0 ? 1.500 : 0), -8.500 + i * .6, i === 0 ? 4 : 2, 17 - i * 1.200, 'url(#hamR)', 1)),
    ...[13, 10.500, 8].map((x, i) => box(x - (i === 0 ? 2.500 : 2), -8.500 + i * .6, i === 0 ? 4 : 2, 17 - i * 1.200, 'url(#hamR)', 1)),
    box(-7, -7.500, 14, 15, 'url(#hamY)', 2), p('M0 -4.500l1.400 3 3.300.3-2.500 2.200.8 3.200-3-1.700-3 1.700.8-3.200-2.500-2.200 3.300-.3z', '#fff'));
}

function arm(x, y, angle, hold = '') {
  return g(`translate(${x} ${y}) rotate(${r(angle)})`, box(-4.300, -3, 8.600, 15, 'url(#sleeve)', 4), box(-4.700, 9, 9.400, 4.500, '#27306b', 1.200), box(-4.700, 9, 9.400, 1.200, '#ffcf4a'), c(0, 16, 4, 'url(#skin)'), hold);
}

function epaulette(x) {
  return e(x, -42.500, 5, 2.600, '#27306b') + line(`M${x - 4.300} -41.300q4.300 2.200 8.600 0`, '#ffcf4a', 1.100);
}

const furEdge = (() => {
  // A tall soft block with a ragged edge.
  const pts = []; const at = (t) => { const a = Math.PI * (1 - t); return [Math.cos(a) * 20.500, -88 - Math.pow(Math.sin(a), .62) * 25]; };
  for (let y = -62; y > -88; y -= 4.300) { pts.push([-18.500 - (-62 - y) * -.08 * -1 - 1.500, y], [-17.800, y - 2]); }
  for (let i = 0; i <= 14; i++) { const [x, y] = at(i / 14); const k = i % 2 ? 1.040 : .975; pts.push([x * k, -88 + (y + 88) * k]); }
  for (let y = -86; y < -62; y += 4.300) { pts.push([20, y], [18.400, y + 2]); }
  return `M${pts.map(([x, y]) => `${r(x)} ${r(y)}`).join('L')}`;
})();

function hat(tilt, lift) {
  const strands = [[-12, -104, 9], [-6, -109, 8], [2, -111, 7], [9, -106, 9], [-15, -92, 10], [-9, -95, 11], [-1, -99, 10], [6, -95, 11], [13, -92, 9], [-13, -78, 9], [-5, -82, 10], [3, -84, 9], [10, -78, 10], [15, -80, 7], [-8, -70, 6], [0, -71, 6], [7, -69, 5]];

  return g(`translate(0 ${r(lift)}) rotate(${r(tilt)} 0 -64)`,
    // The plume sits low on the side, as on a real bearskin.
    p('M-16 -72c-7-2-11-10-10-24 7 3 13 11 13 20z', 'url(#plume)'), line('M-24 -92c1 8 4 13 9 17', '#6fb0ea', 1),
    p(`${furEdge}L17 -58L14 -61L11 -57.500L8 -60.500L5 -57L2 -60L-1 -57L-4 -60L-7 -57L-10 -60.500L-13 -57.500L-16 -60.500L-18 -58z`, 'url(#fur)'),
    ...strands.map(([x, y, l], i) => line(`M${x} ${y}q${x < 0 ? -1.500 : 1} ${l / 2} ${x < 0 ? -2 : .5} ${l}`, i % 3 === 0 ? '#7d6ab3' : x > 4 ? '#3b2c63' : '#54427f', 1.100)));
}

function face(o) {
  const x = 2.500; // Turned a little to the right.
  const eye = (ex) => o.eyes === 'shut' ? line(`M${ex - 2.600} -52.500q2.600 2.400 5.200 0`, INK, 1.600)
    : o.eyes === 'happy' ? line(`M${ex - 2.800} -51q2.800 -3.600 5.600 0`, INK, 1.800)
      : e(ex, -52.500, 2.700, 3.600, INK) + c(ex + .9, -54, 1.200, '#fff') + box(ex - 1.500, -50.800, 1.200, 1, '#7d6ab3');
  const mouth = { smile: line(`M${x - 2.600} -45.800q2.600 2.400 5.200 0`, INK, 1.400), open: p(`M${x - 3.500} -47.200h7c.4 4-1.400 5.800-3.500 5.800s-3.900-1.800-3.500-5.800z`, '#7a1230') + e(x, -42.900, 2, 1.200, '#ff8a92'), oh: e(x, -45, 1.700, 2.100, '#7a1230'), grin: p(`M${x - 4} -47h8c0 3-1.600 4.400-4 4.400s-4-1.400-4-4.400z`, '#fff') + line(`M${x - 4} -47h8c0 3-1.600 4.400-4 4.400s-4-1.400-4-4.400z`, INK, 1) }[o.mouth ?? 'smile'];

  return e(-16.500, -52, 3, 3.800, 'url(#skin)') + e(17, -52, 2.500, 3.600, '#e8946f')
    + p('M-16.500 -60h33.500v10c0 7-6 11.500-16.500 11.500S-16.500 -43-16.500 -50z', 'url(#skin)')
    + e(x - 10.500, -47.500, 3, 1.800, '#ff9d94') + e(x + 10, -47.500, 2.800, 1.800, '#f58a86') + eye(x - 6.300) + eye(x + 6.300)
    + (o.brows ? line(`M${x - 9.500} -58.500l6 2.400M${x + 9.500} -58.500l-6 2.400`, INK, 1.800) : '') + mouth
    // The chin strap: a brass chain.
    + line('M-14.500 -58c0 10 4 17 15.500 17.400S15.800 -48 15.500 -58', '#c9751c', 1.300);
}

export function pico(o = {}) {
  const { step = 0, bob = 0, armR = -38, tool = 14, armL = 14, lean = 0, tilt = 0, lift = 0, crouch = 0, squash = 1, bare = false, apart = 0 } = o;
  const leg = (x, a) => g(`translate(${x} -21) rotate(${r(a)}) scale(1 ${r(1 - crouch / 24)})`, box(-4.300, -2, 8.600, 18, 'url(#trouser)', 2), box(x < 0 ? -4.300 : 2.400, 0, 1.900, 14, '#e8323f'),
    p('M-4.800 14h9.200v3.500c3 .4 5 1.600 5.200 3.500H-4.800z', '#2b2140'), box(-3.500, 15, 2, 3.500, '#6a5a92', 1));
  if (o.headOnly) {
    return face(o) + hat(tilt, lift);
  }

  const held = bare ? '' : g(`translate(0 16) rotate(${r(tool - armR)})`, hammer(squash));

  return [leg(6, -step - apart), leg(-5.500, step + apart),
    g(`translate(0 ${r(crouch - bob)}) rotate(${r(lean)} 0 -22)`,
      o.back ? arm(12.500, -41.500, armR, held) : '',
      o.far ? '' : arm(-13, -41.500, armL),
      p('M-13.500 -46.500c4-2 23-2 27 0l1.500 14-1 6 2.500 10c-9 3-24 3-33 0l2.500-10-1-6z', 'url(#tunic)'),
      line('M-15.500 -17.500c9 2.600 22 2.600 31 0', '#fff', 1.200), line('M1 -45v27', '#8d1537', 1.200), line('M2.200 -45v27', '#fff4ec', .9),
      ...[-39, -33.500, -28, -22.500].map((y) => c(-3.800, y, 1.350, 'url(#gold)') + c(7.300, y, 1.350, 'url(#gold)')),
      p('M-7 -47h16l-2 5.500h-12z', '#27306b'), line('M-6 -42h12.500', '#ffcf4a', 1), 
      g('translate(0 -1.500)', face(o), hat(tilt, lift)),
      epaulette(-13.500), epaulette(14), o.far ? arm(-9, -39, armL) : '', o.back ? '' : arm(12.500, -41.500, armR, held))].join('');
}

// ---- The names. ----
const legs = (s, x, y, color = INK) => g(`translate(${-x} ${y}) rotate(${r(s)})`, box(-1.200, 0, 2.400, -y - 1.500, color), box(-1.200, -y - 2.500, 5, 2.500, color, 1)) + g(`translate(${x} ${y}) rotate(${r(-s)})`, box(-1.200, 0, 2.400, -y - 1.500, color), box(-1.200, -y - 2.500, 5, 2.500, color, 1));

function eyes(mood, x, y, gap, size, look = 1) {
  if (mood === 'dizzy') {
    const spiral = (cx) => c(cx, y, size + .6, '#fff') + line(`M${cx} ${y}q1.300 -1.300 1.500 .3t-2.300 1.500t-1.800 -2.600t3.600 -2.400t3 3.300t-3 3.200`, INK, .95);
    return spiral(x - gap) + spiral(x + gap);
  }

  if (mood === 'hit') {
    return [x - gap, x + gap].map((cx) => line(`M${cx - 2.300} ${y - 2.300}l4.600 4.600M${cx + 2.300} ${y - 2.300}l-4.600 4.600`, INK, 1.600)).join('');
  }

  return [x - gap, x + gap].map((cx) => c(cx, y, size, '#fff') + c(cx + look, y + .4, size * .55, INK) + c(cx + look + .6, y - .8, .7, '#fff')).join('');
}

export const beasts = {
  ad: (m) => p('M0 -41l3 4 5-2.500 1 5 5.500-.3-.8 5.300H-13.700l-.8-5.300 5.500.3 1-5 5 2.500z', 'url(#burst)') + box(-15.500, -32, 31, 25, 'url(#adbox)', 3) + box(-12.500, -19.500, 25, 10, '#fff8f0', 1.500) + box(-12.500, -11, 25, 1.500, '#e0cfd8', 0)
    + p('M-10 -17.500h1.500l.8 3.500 1-3h1.400l1 3 .8-3.500h1.500l-1.500 6h-1.600l-.9-2.700-.9 2.700h-1.600zM.2 -17.500h1.600v6H.2zM3.500 -17.500h1.400l2.400 3.400v-3.400h1.500v6H7.400L5 -14.800v3.300H3.500zM10.200 -17.500h1.500l-.2 4h-1.100zM10.300 -12.800h1.300v1.300h-1.300z', '#c2203a')
    + eyes(m, 0, -25.500, 5.500, 3.400) + (m === 'walk' ? line('M-10.500 -30.500l5 1.500M10.500 -30.500l-5 1.500', INK, 1.300) : ''),
  spy: (m) => p('M-13 -4l2.500-19c.8-5 5-7.500 10.500-7.500S9.700 -28 10.500 -23L13 -4z', 'url(#coat)') + p('M0 -21l-6.500-8-3 6.500 7 6.500zM0 -21l6.500-8 3 6.500-7 6.500z', '#f0cb94') + line('M0 -20v15', '#6d4020', 1.200) + c(-3, -13, 1.200, '#6d4020') + c(-3, -8, 1.200, '#6d4020') + box(-12, -15.500, 24, 0, INK)
    + c(0, -31.500, 8.700, 'url(#eye)') + (m === 'walk' ? c(2, -31, 4.700, 'url(#iris)') + c(2.500, -31, 2.300, INK) + c(3.800, -33, 1.200, '#fff') : m === 'dizzy' ? line('M0 -31q1.800 -1.800 2.200 .4t-3.400 2.300t-2.700 -4t5.400 -3.500t4.400 5t-4.600 4.800', INK, 1.300) : line('M-4 -35l8 8M4 -35l-8 8', INK, 1.800))
    + p('M-15.500 -37.500c4-3 27-3 31 0 .8 1.600-.8 2.400-2.800 2-7-1.300-18.400-1.300-25.400 0-2 .4-3.600-.4-2.800-2z', '#7d4d24') + p('M-8.300 -38.500c0-6 2.500-8.500 8.300-8.500s8.300 2.500 8.300 8.500c-5-1-11.600-1-16.600 0z', 'url(#felt)') + p('M-8.300 -38.300c5-1 11.600-1 16.600 0v-2.200c-5-1-11.600-1-16.600 0z', INK),
  germ: (m) => p('M0 -42l3.800 5 5.700-3.500 1.300 6.500 6.500-.8-1.300 6.300 6 2.500-4.300 5 3 5.800-6.300 1.500-.8 6.500-6.300-2.500L3 -6 0 -9.500-4 -5.800l-3.300-5-6 2-.8-6.500-6.400-1.700 3.500-5.500-4.200-5 6-2.700-1-6.300 6.500.8 1.700-6.300 5.300 3.500z', 'url(#germ)') + c(-10, -29, 2, '#5f37ad') + c(11, -16.500, 2.300, '#4a2a92') + c(8, -34, 1.500, '#5f37ad') + e(-6, -34.500, 2.500, 1.300, '#e3c9ff')
    + eyes(m, .5, -26, 5, 3.500) + (m === 'walk' ? line('M-9 -32l6 2.500M10 -32l-6 2.500', INK, 1.700) + p('M-6.500 -19.500h14c-.8 5.500-3.700 7.500-7 7.500s-6.200-2-7-7.500z', '#3a0f2e') + p('M-5 -19.500h3.500l-1.700 3.300zM2.500 -19.500H6l-1.700 3.300z', '#fff') : e(.5, -16.500, 2.300, 2.700, '#3a0f2e')),
  mask: (m) => box(-16, -33, 32, 26, 'url(#paper)', 3) + box(-16, -33, 32, 5.500, '#8c7bb8', 2.500) + c(-12.500, -30.300, 1.100, '#ff8069') + c(-9, -30.300, 1.100, '#ffd84f')
    + p('M-1.800 -22c-.8 3.200-2.300 4.500-1.400 6.200 1.300 1.300 5.100 1.300 6.400 0 .9-1.700-.6-3-1.400-6.200z', '#f0a27f') + p('M0 -14.500c-2.300-2-6.500-1.500-9 1.300 3.200 1.200 6.800 1.200 9 0 2.200 1.200 5.800 1.200 9 0-2.500-2.800-6.700-3.300-9-1.300z', INK)
    + eyes(m, 0, -21.500, 5.800, 3.200) + `<circle cx="-5.800" cy="-21.500" r="4" fill="none" stroke="${INK}" stroke-width="1.400"/><circle cx="5.800" cy="-21.500" r="4" fill="none" stroke="${INK}" stroke-width="1.400"/>` + line('M-1.800 -22h3.600', INK, 1.400),
  page: (m) => box(-15.500, -34, 31, 27, 'url(#win)', 3) + box(-15.500, -34, 31, 6.500, 'url(#bar)', 2.500) + c(-12, -30.800, 1.200, '#fff') + c(-8.300, -30.800, 1.200, '#d6f1ff') + box(-3.500, -32, 15.500, 2.600, '#e9f7ff', 1.200)
    + e(-9.500, -16.500, 2.200, 1.300, '#ffb0b0') + e(10, -16.500, 2.200, 1.300, '#ffb0b0') + [-4.500, 5.500].map((x) => e(x, -20, 1.700, 2.400, INK) + c(x + .6, -21, .8, '#fff')).join('') + line('M-2 -15.300q2.500 2.600 5 0', INK, 1.300),
  globe: (m) => c(0, -21, 14.500, 'url(#globe)') + p('M-11 -30c4-4 8-5 11-4 1 3-3 3-3 6s-5 2-5 5-4 1-5.500-1c0-2 1-4 2.500-6zM5 -34c4 1 7 4 8.500 8-2 1-4 0-5-2s-4-3-3.500-6zM-4 -13c4-1 9 0 9 3 0 2-3 3-5 3.300-3-.3-5-3.500-4-6.300z', '#7fd99a')
    + [-4, 6].map((x) => e(x, -22, 1.900, 2.700, INK) + c(x + .7, -23.200, .9, '#fff')).join('') + e(-9, -18, 2.200, 1.300, '#ff9db0') + e(10.500, -18, 2, 1.300, '#ff9db0') + line('M-1.500 -17q2.500 2.800 5 0', INK, 1.300),
};

export function beast(kind, { step = 0, bob = 0, mood = 'walk', sx = 1, sy = 1 } = {}) {
  return g(`scale(${sx} ${sy})`, legs(step, 5, -8), g(`translate(0 ${r(-bob)})`, beasts[kind](mood)));
}

export const bin = () => p('M-20 -44h40l-3.500 44h-33z', 'url(#can)') + [-13, -6.500, 0, 6.500, 13].map((x) => line(`M${x} -40l${r(-x * .16)} 36`, '#2a4f66', 1.200)).join('') + box(-21.500, -46, 43, 4.500, 'url(#canlid)', 2) + box(-17.500, -4, 35, 3, '#2a4f66', 1) + box(-15, -31, 30, 12, '#fff8f0', 2)
  + p('M-11.500 -28h3v6h-3zM-10.500 -27v4h1v-4zM-7 -23h1.200v1.200H-7zM-4.500 -28h3v6h-3zM-3.500 -27v4h1v-4zM0 -23h1.200v1.200H0zM2.500 -28h3v6h-3zM3.500 -27v4h1v-4zM7 -23h1.200v1.200H7zM9 -28h3v6H9zM10 -27v4h1v-4z', INK, 'fill-rule="evenodd"');
export const binLid = () => p('M-22 0c0-6 9-9 22-9s22 3 22 9z', 'url(#canlid)') + box(-23.500, -1.500, 47, 4, '#6fa7b8', 2) + line('M-6 -9c0-5 12-5 12 0', '#2a4f66', 2);
