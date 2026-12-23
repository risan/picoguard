import fs from 'fs'; import * as R from './rig.mjs';
const font = fs.readFileSync('/home/risan/projects/code/picoguard/.claude/worktrees/pico-logo/site/public/dela-gothic-one.woff2').toString('base64');
const g = (t, ...c) => `<g transform="${t}">${c.join('')}</g>`, p = (d, f, m = '') => `<path d="${d}" fill="${f}" ${m}/>`, box = (x, y, w, h, f, rx = 0, m = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${rx}" ${m}/>`, c = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`, line = (d, s, w = 1) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const txt = (x, y, size, fill, t, m = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Dela" font-size="${size}" fill="${fill}" ${m}>${t}</text>`;
const lin = (id, v, ...st) => `<linearGradient id="${id}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}">${st.map(([o, k]) => `<stop offset="${o}" stop-color="${k}"/>`).join('')}</linearGradient>`;
export const defs = R.defs + `<style>@font-face{font-family:Dela;src:url(data:font/woff2;base64,${font})}</style>` + [
  lin('wood', 1, [0, '#e09a5c'], [1, '#a85f35']), lin('woodD', 1, [0, '#b56a3c'], [1, '#74391f']), lin('bezel', 0, [0, '#5a4a78'], [.3, '#33264f'], [1, '#1d1433']), lin('metal', 1, [0, '#f2f0fb'], [.5, '#c3bcd9'], [1, '#8a80ab']),
  lin('tvsky', 1, [0, '#4b3f9e'], [.45, '#c65a9c'], [.8, '#ff9a6b'], [1, '#ffd27a']), lin('lapscr', 1, [0, '#e9f7ff'], [1, '#a6d3f5']), lin('phscr', 1, [0, '#6b5be0'], [.6, '#c266d6'], [1, '#ff8fb0']),
  lin('wall', 1, [0, '#ffe3ad'], [1, '#ffc98f']), lin('roof', 1, [0, '#ef5a55'], [1, '#a82545']), lin('brick', 0, [0, '#d8566b'], [1, '#97304f']), lin('leaf', 0, [0, '#6fd08a'], [1, '#2a8a63']), lin('pot', 0, [0, '#fff8f0'], [1, '#d8b9c9']), lin('shade', 1, [0, '#fff3b0'], [1, '#ffb84f']),
  lin('boxN', 0, [0, '#5066c4'], [.3, '#33428f'], [1, '#1d2559']), lin('inside', 1, [0, '#120c2b'], [1, '#2a2354']), lin('stone', 0, [0, '#fffdf8'], [.5, '#f6e5ea'], [1, '#d3adc2']), lin('redS', 0, [0, '#ff6b5e'], [1, '#b3203f']), lin('portal', 1, [0, '#4aa3ef'], [.6, '#a5dcff'], [1, '#effaff']), lin('gsign', 1, [0, '#4a2a6b'], [1, '#25103f']),
  lin('sun', 1, [0, '#fff6c2'], [1, '#ffcf5e']), lin('cl', 1, [0, '#fff7f8'], [.6, '#ffdbe4'], [1, '#ffc0d0']), lin('t1', 1, [0, '#ff9db8'], [1, '#ffb1c2']), lin('t2', 1, [0, '#f283a6'], [1, '#ff9ebb']), lin('pave', 1, [0, '#d95a74'], [.3, '#b93c5e'], [1, '#7f2449'])].join('');

const plant = (x, y, k = 1) => g(`translate(${x} ${y}) scale(${k})`, ...[[-9, -26, -34], [-4, -32, -12], [3, -33, 12], [9, -26, 36], [0, -25, 0]].map(([dx, dy, a]) => g(`translate(${dx} ${dy}) rotate(${a})`, p('M0 13c-6-6-6-14 0-21 6 7 6 15 0 21z', 'url(#leaf)'), line('M0 11v-15', '#1f6b50', .8))), p('M-7 -13H7L5 0H-5z', 'url(#pot)'), box(-8, -14, 16, 3, '#fff8f0', 1));

// The room. The floor is at y 0, the way out is on the right.
function room() {
  const W = 262; let s = box(0, -112, W - 8, 112, 'url(#wall)');
  for (let x = 6; x < W - 12; x += 12) { s += box(x, -112, 4, 100, '#ffd59c'); }
  s += box(0, -13, W - 8, 13, '#f0a06f') + box(0, -14.500, W - 8, 2, '#fff3dc');
  // Window with a view, picture, shelf.
  s += box(112, -98, 44, 40, '#fff8f0', 1) + box(115, -95, 38, 34, 'url(#portal)') + p('M115 -70c5-6 10-4 13-1 4-6 11-5 13 1 4-3 9-2 12 2v7h-38z', '#fff') + box(133, -95, 2.500, 34, '#fff8f0') + box(115, -80, 38, 2, '#fff8f0') + box(109, -59, 50, 3.500, '#e09a5c', 1)
    + p('M108 -101h13c0 16-3 30-12 38z', '#ee3e42') + p('M160 -101h-13c0 16 3 30 12 38z', '#c2203a') + line('M106 -102h56', '#74391f', 2.500) + c(106, -102, 2, '#ffcf4a') + c(162, -102, 2, '#ffcf4a');
  s += box(182, -99, 26, 31, 'url(#wood)', 1) + box(185, -96, 20, 25, '#bfe4ff') + g('translate(194.500 -71) scale(.33)', R.pico({ bare: true }).replace(/<g transform="translate\(6 -21\).*?<\/g>/, ''));
  s += box(20, -101, 62, 3.500, 'url(#wood)') + box(27, -97.500, 2, 4, '#74391f') + box(73, -97.500, 2, 4, '#74391f') + [[24, 12, '#2f86d6'], [28.500, 14, '#ee3e42'], [33, 11, '#ffcf4a'], [37.500, 13, '#4b3f9e'], [42, 12, '#6fd08a']].map(([x, h, k]) => box(x, -101 - h, 4, h, k, .5) + box(x + .7, -99 - h, 2.600, 1, '#fff8f0')).join('') + plant(68, -101, .42);
  // Roof and wall ends.
  s += box(W - 12, -112, 10, 60, 'url(#brick)') + [-104, -96, -88, -80, -72, -64, -56].map((y, i) => box(W - 12, y, 10, 1, '#ffb1b8') + box(W - (i % 2 ? 9 : 5), y - 7, 1, 7, '#ffb1b8')).join('') + box(W - 15, -54, 16, 4, '#fff3dc', 1);
  s += box(196, -170, 20, 40, 'url(#brick)') + box(193, -173, 26, 6, '#fff3dc', 1) + p(`M-6 -152H${W - 34}L${W + 10} -112H-6z`, 'url(#roof)');
  s += `<clipPath id="roofc"><path d="M-6 -152H${W - 34}L${W + 10} -112H-6z"/></clipPath><g clip-path="url(#roofc)">`;
  for (let row = 0; row < 5; row++) { for (let x = -4 + (row % 2) * 6; x < W - 30 + row * 9; x += 12) { s += line(`M${x} ${-151 + row * 8}q6 9 12 0`, '#7f1f3f', 1.100); } }
  s += '</g>';
  s += box(-6, -114, W + 18, 5, '#fff3dc', 1) + box(-6, -110, W + 18, 1.500, '#e0a58a');
  return s;
}

const sideboard = () => box(-47, -29, 94, 25, 'url(#wood)', 2) + box(-49, -31, 98, 4, '#f0b27a', 1) + box(-43, -4, 4, 4, '#74391f') + box(39, -4, 4, 4, '#74391f') + [[-43, 27], [-13.500, 27], [16, 27]].map(([x, w]) => box(x, -24, w, 17, 'url(#woodD)', 1) + box(x + 1.500, -22.500, w - 3, 14, '#c67c48', 1) + box(x + w / 2 - 3, -18, 6, 1.700, '#ffcf4a')).join('');
// A thin modern television with a small show on it.
const tv = (f) => box(-9, -39, 18, 8, 'url(#bezel)') + box(-16, -33, 32, 2.500, '#33264f', 1) + box(-44, -88, 88, 51, 'url(#bezel)', 3) + box(-41, -85, 82, 44, 'url(#tvsky)') + c(20, -66 + f, 8, 'url(#sun)')
  + p(`M-41 -58l13-12 11 10 9-7 14 15 12-9 23 14v6h-82z`, '#5b3a8f') + p('M-41 -50q20-8 41 0t41-1v10h-82z', '#2d2464')
  + g(`translate(${-20 + f * 3} ${-49 - (f % 2) * 1.500})`, box(-7, -6, 14, 6, '#ee3e42', 2) + p('M-4 -6l2-4h5l2 4z', '#bfe4ff') + c(-4, 0, 2, '#120c2b') + c(4, 0, 2, '#120c2b'))
  + box(-38, -82, 15, 5, '#ee3e42', 1) + line('M-35 -79.500h9', '#fff', 1.200) + p('M-41 -85h20l-30 44h10z', '#fff', 'opacity=".12"') + c(39, -39, 1, '#6fd08a');
const desk = () => box(-36, -31, 72, 4, '#f0b27a', 1) + box(-32, -27, 4, 27, 'url(#woodD)') + box(28, -27, 4, 27, 'url(#woodD)') + box(6, -27, 22, 11, 'url(#wood)') + box(14, -22.500, 6, 1.700, '#ffcf4a') + g('translate(-29 -31)', box(-4, -8, 7, 8, '#fff8f0', 1) + line('M3 -6.500q3.500 .5 0 4', '#fff8f0', 1.300) + box(-4, -5, 7, 1.500, '#ee3e42'));
const laptop = (f) => p('M-22 -33h44l3 33h-50z', 'url(#metal)') + box(-20.500, -31.500, 41, 27, 'url(#bezel)', 1.500) + box(-18.500, -29.500, 37, 23, 'url(#lapscr)') + box(-18.500, -29.500, 37, 4, '#2f86d6') + c(-16, -27.500, .9, '#fff') + box(-12, -28.500, 20, 2, '#d6f1ff', 1)
  + box(-16, -23, 18, 3.500, '#33264f') + [-17.500, -15, -12.500].map((y) => box(-16, y, 18 - (y === -12.500 ? 6 : 0), 1.200, '#6f9fc4')).join('') + (f ? box(5, -23.500, 12, 14, '#ffcf4a') + box(6.500, -21.500, 9, 5, '#ee3e42') + box(6.500, -14.500, 9, 2, '#c9751c') : box(5, -23.500, 12, 14, '#ee3e42') + box(6.500, -21.500, 9, 5, '#fff') + box(6.500, -14.500, 9, 2, '#ffcf4a')) + box(-16, -10, 14, 1.200, '#6f9fc4')
  + p('M-26 -1.500h52l-2 3h-48z', '#8a80ab') + box(-27, -3, 54, 3, 'url(#metal)', 1) + box(-5, -3, 10, 1, '#8a80ab');
const table = () => p('M-15 -30h30l-1.500 4h-27z', '#f0b27a') + box(-2, -26, 4, 23, 'url(#woodD)') + box(-9, -3.500, 18, 3.500, '#74391f', 1.500);
const phone = (f) => box(-8, -3, 16, 3, 'url(#metal)', 1) + g('rotate(4)', box(-10, -39, 20, 37, 'url(#bezel)', 3.500) + box(-8.500, -36.500, 17, 32, 'url(#phscr)', 2) + box(-3, -37.500, 6, 1.700, '#120c2b', .8)
  + [[-6.500, -33, '#ffcf4a'], [-1.700, -33, '#6fd08a'], [3.100, -33, '#fff'], [-6.500, -27.500, '#ff8fb0'], [-1.700, -27.500, '#6fd0ff'], [3.100, -27.500, '#ff9a6b']].map(([x, y, k]) => box(x, y, 3.700, 3.700, k, 1)).join('') + box(-6.500, -21 - f, 13, 8, '#fff', 1.500) + box(-5, -19 - f, 4, 4, '#ee3e42', 1) + box(0, -18.500 - f, 5, 1.100, '#8a80ab') + box(0, -16.500 - f, 4, 1.100, '#c3bcd9') + box(-5, -9.500, 10, 3, '#fff', 1.500, 'opacity=".5"'));
const lamp = () => box(-1, -76, 2, 74, '#74391f') + box(-8, -3, 16, 3, '#74391f', 1.500) + p('M-8 -92H8L13 -74h-26z', 'url(#shade)') + line('M-8 -92H8', '#fff8f0', 1.200);

const sentry = () => p('M-28 -108L0 -137l28 29z', 'url(#roof)') + line('M-28 -108L0 -137l28 29', '#ffb1b8', 1) + c(0, -138, 3.500, 'url(#gold)') + box(-26, -108, 52, 108, 'url(#boxN)', 1) + box(-28, -110, 56, 5, '#fff3dc', 1) + p('M-17 0v-74a17 17 0 0 1 34 0V0z', 'url(#inside)') + line('M-17 0v-74a17 17 0 0 1 34 0V0', '#ffcf4a', 1.300) + [-90, -60, -30].map((y) => line(`M-25 ${y}h6M19 ${y}h6`, '#7f93e0', 1)).join('') + box(-28, -4, 56, 4, '#1d2559') + box(-16, -104, 32, 9, 'url(#gold)', 1.500) + txt(0, -96.700, 7.500, '#2a0f2b', 'PICO');
const ARCH = 'M-52 0v-82a52 52 0 0 1 104 0V0z', HOLE = 'M-34 0v-80a34 34 0 0 1 68 0V0z';
const portal = () => p(HOLE, 'url(#portal)') + c(14, -84, 9, 'url(#sun)') + p('M-34 -44c8-10 18-6 21 0 6-9 17-6 19 2 8-7 20-6 28 2V0h-68z', '#fff') + p('M-34 -26c8-8 18-5 23 1 8-8 18-5 22 2 7-5 16-5 23 1V0h-68z', '#cfeaff') + line('M-18 -70h8M-14 -74v8M20 -58h5M22.500 -60.500v5', '#fff', 1.200);
const arch = () => `<path fill-rule="evenodd" fill="url(#stone)" d="${ARCH}${HOLE}"/><clipPath id="ac"><path clip-rule="evenodd" d="${ARCH}${HOLE}"/></clipPath><g clip-path="url(#ac)">${[-8, 1, 2, 3, 4].map((i) => box(-60, -26 * i - 18, 120, 13, 'url(#redS)', 0, 'transform="skewY(-14)"')).join('')}${box(-60, -26, 120, 13, 'url(#redS)', 0, 'transform="skewY(-14)"')}</g>` + line(HOLE.slice(0, -1), '#7f1f3f', 1.500) + box(-56, -7, 22, 7, 'url(#stone)', 1) + box(34, -7, 22, 7, 'url(#stone)', 1)
  + box(-47, -145, 94, 23, 'url(#gsign)', 3) + `<rect x="-45.500" y="-143.500" width="91" height="20" rx="2" fill="none" stroke="#ffcf4a" stroke-width="1"/>` + txt(0, -129, 12.500, '#ffe3ad', 'INTERNET') + line('M-30 -122v8M30 -122v8', '#25103f', 2.500);
const boom = (a) => g(`translate(-43 -34) rotate(${a})`, box(-4, -3.500, 92, 7, '#fff8f0', 3) + [4, 24, 44, 64].map((x) => p(`M${x} -3.500h10l-4 7h-10z`, 'url(#redS)')).join('') + c(84, 0, 2.500, '#ffcf4a')) + box(-50, -44, 13, 44, 'url(#boxN)', 2) + c(-43.500, -34, 3.500, 'url(#gold)') + c(-43.500, -41, 1.700, a ? '#6fd08a' : '#ff6b5e');

const cloud = (k) => g(`scale(${k} ${k * .9})`, p('M-34 0c-8 0-9-11 0-12-1-10 12-13 16-6 3-11 21-12 24 0 6-6 17-2 16 6 11-1 13 12 3 12z', 'url(#cl)'));
function city(seed, W, base, colour, light, dark) {
  let x = 0, s = '', n = seed; const rnd = () => (n = (n * 16807) % 2147483647) / 2147483647;
  while (x < W) { const w = 22 + Math.floor(rnd() * 26), h = base + Math.floor(rnd() * base * .9), kind = Math.floor(rnd() * 4), ww = Math.min(w, W - x);
    s += box(x, -h, ww, h, colour) + (kind === 0 ? p(`M${x - 1} ${-h}L${x + ww / 2} ${-h - 14}L${x + ww + 1} ${-h}z`, dark) : kind === 1 ? p(`M${x} ${-h}a${ww / 2} ${ww / 2.300} 0 0 1 ${ww} 0z`, dark) : kind === 2 ? box(x + 4, -h - 9, 5, 9, dark) + box(x - 0, -h, ww, 2.500, dark) : box(x + ww / 2 - .7, -h - 14, 1.400, 14, dark) + box(x + 3, -h - 4, ww - 6, 4, dark));
    for (let wy = -h + 8; wy < -8; wy += 10) { for (let wx = x + 4; wx < x + ww - 6; wx += 8) { if (rnd() < .5) { s += box(wx, wy, 3.500, 5, rnd() < .3 ? '#ffe9b0' : light); } } } x += w; }
  return s;
}
const pop = (t, k) => g('rotate(-7)', p('M0 -17l5 6 8-5 1 8 11-1-5 7 7 5-9 3 2 8-10-2-3 7-6-6-7 5-2-8-10 1 4-7-9-4 8-5-4-7 11 1 1-8z', 'url(#burst)', `transform="scale(${k} 1)"`), txt(0, 4.500, 10.500, '#a81a3a', t));
const star = () => p('M0 -4l1.300 2.700 3 .4-2.200 2 .6 3L0 2.700l-2.700 1.400.6-3-2.200-2 3-.4z', '#ffd84f');
const puff = (k) => c(0, 0, k, '#fff') + c(-k * .7, k * .4, k * .6, '#ffe3ea') + c(k * .8, k * .3, k * .55, '#ffe3ea');

const F = (name, w, h, ox, oy, art, line = true) => ({ name, w, h, ox, oy, art, line });
const two = [0, 1], four = [0, 1, 2, 3];
export const actors = [
  ...[0, 1, 2, 3].map((i) => ['idle' + i, { bob: [0, .5, 1, .5][i], tilt: [0, .5, 0, -.5][i], tool: 14 + [0, 1, 2, 1][i], armL: 14 + [0, 1, 2, 1][i] }]), ['blink', { eyes: 'shut' }],
  ...Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2; return ['walk' + i, { step: Math.sin(a) * 30, bob: Math.abs(Math.cos(a)) * 2, armL: 14 - Math.sin(a) * 26, armR: -42 + Math.sin(a) * 6, tool: 16 + Math.sin(a * 2) * 4, lean: 4, tilt: -4 + Math.sin(a * 2) * 2.500, brows: 1 }]; }),
  ['wind0', { armR: -110, tool: -4, armL: -10, lean: -4, tilt: -5, mouth: 'oh', brows: 1 }], ['wind1', { armR: -152, tool: -22, armL: -38, lean: -8, tilt: -9, mouth: 'open', brows: 1, lift: -1 }],
  ['hit0', { armR: -72, tool: 104, armL: 48, lean: 11, crouch: 5, tilt: 10, mouth: 'open', eyes: 'happy', squash: .62, apart: 15 }], ['hit1', { armR: -70, tool: 98, armL: 40, lean: 8, crouch: 3, tilt: 5, mouth: 'open', eyes: 'happy', apart: 12 }],
  ...Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2; return ['carry' + i, { step: Math.sin(a) * 24, bob: Math.abs(Math.cos(a)) * 1.700, armR: -78 + Math.sin(a * 2) * 3, armL: -72, far: true, bare: true, lean: -4, mouth: 'grin', tilt: -4 + Math.sin(a) * 2 }]; }),
  ['toss', { armR: -112, armL: -120, far: true, bare: true, lean: 10, tilt: 6, mouth: 'open', eyes: 'happy', apart: 10 }], ['pick', { armR: -34, armL: -20, bare: true, lean: 16, crouch: 7, tilt: 10, apart: 12, mouth: 'oh' }],
  ['salute0', { armL: 128, eyes: 'happy' }], ['salute1', { armL: 140, eyes: 'happy', bob: 1, tilt: -2 }], ['jump', { armR: -150, tool: -8, armL: 140, eyes: 'happy', mouth: 'open', step: 18, lift: -3, tilt: 4 }],
].map(([n, o]) => F(n, 136, 146, 56, 138, R.pico(o))).concat(Object.keys(R.beasts).flatMap((k) => [
  ...Array.from({ length: 6 }, (_, i) => { const a = i / 6 * Math.PI * 2; return F(`${k}-w${i}`, 64, 64, 32, 58, R.beast(k, { step: Math.sin(a) * 34, bob: Math.abs(Math.cos(a)) * 2 })); }),
  ...(k === 'page' || k === 'globe' ? [] : [F(`${k}-hit`, 72, 64, 36, 58, R.beast(k, { mood: 'hit', sx: 1.400, sy: .4 })), F(`${k}-up`, 64, 72, 32, 62, R.beast(k, { mood: 'hit', sx: .86, sy: 1.120 })), F(`${k}-d0`, 64, 64, 32, 58, g('rotate(-5)', R.beast(k, { mood: 'dizzy', step: 12 }))), F(`${k}-d1`, 64, 64, 32, 58, g('rotate(5)', R.beast(k, { mood: 'dizzy', step: -12 })))]),
]), F('bin', 60, 60, 30, 54, R.bin()), F('lid', 60, 30, 30, 20, R.binLid()), F('star', 16, 16, 8, 8, star()), ...[2.500, 4, 3].map((k, i) => F('puff' + i, 20, 16, 10, 9, puff(k), false)), F('pop0', 72, 56, 36, 30, pop('PIKO!', 1.250)), F('pop1', 72, 56, 36, 30, pop('SQUEAK!', 1.350).replace('font-size="10.500"', 'font-size="6.300"').replace('y="4.500"', 'y="3"')), F('pop2', 72, 56, 36, 30, pop('NOPE!', 1.250)));
export const stage = [F('room', 290, 186, 8, 180, room()), F('sideboard', 108, 40, 54, 36, sideboard()), ...four.map((f) => F('tv' + f, 100, 100, 50, 94, tv(f))), F('desk', 84, 50, 42, 45, desk()), ...two.map((f) => F('laptop' + f, 64, 44, 32, 38, laptop(f))), F('table', 40, 40, 20, 34, table()), ...two.map((f) => F('phone' + f, 34, 50, 17, 45, phone(f))), F('lamp', 40, 104, 20, 98, lamp()), F('plant', 44, 56, 22, 50, plant(0, 0, 1.150)), F('sentry', 72, 156, 36, 148, sentry()),
  F('portal', 80, 126, 40, 122, portal(), false), F('arch', 124, 158, 62, 152, arch()), ...[0, -25, -52, -78].map((a, i) => F('boom' + i, 120, 140, 56, 134, boom(a)))];
export const sky = [F('cloud0', 110, 40, 56, 34, cloud(1.300), false), F('cloud1', 90, 36, 46, 30, cloud(.95), false), F('far', 480, 120, 0, 120, city(77, 480, 44, 'url(#t1)', '#ffc4d0', '#ffa3bb'), false), F('near', 480, 90, 0, 90, city(1234, 480, 26, 'url(#t2)', '#ffb0c6', '#ee7a9f'), false),
  F('pave', 64, 14, 0, 0, box(0, 0, 64, 14, 'url(#pave)') + box(0, 0, 64, 1.500, '#ff9db0') + [0, 16, 32, 48].map((x) => box(x, 2, 1, 5, '#7f2449') + box(x + 8, 8, 1, 6, '#5e1638')).join('') + box(0, 7, 64, 1, '#7f2449'), false)];
export const frames = { actors, stage, sky }[process.env.SHEET];
