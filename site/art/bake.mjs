// bake.mjs <frames.mjs export> : draws every frame 6 times too large on one sheet, for pixel.py.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url';
const S = process.argv[2], file = process.argv[3], out = process.argv[4]; const { chromium } = createRequire(S + '/pw/')('playwright');
const { frames, defs } = await import(pathToFileURL(path.resolve(file)).href + '?' + Date.now()); const K = 6;
const place = []; let x = 0, y = 0, rowH = 0; const W = 1024;
for (const f of frames) { if (x + f.w > W) { x = 0; y += rowH; rowH = 0; } place.push({ ...f, x, y }); x += f.w; rowH = Math.max(rowH, f.h); }
const H = y + rowH; const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W * K}" height="${H * K}" viewBox="0 0 ${W} ${H}"><defs>${defs}${place.map((f, i) => `<clipPath id="k${i}"><rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}"/></clipPath>`).join('')}</defs>${place.map((f, i) => `<g clip-path="url(#k${i})"><g transform="translate(${f.x + f.ox} ${f.y + f.oy})">${f.art}</g></g>`).join('')}</svg>`;
const b = await chromium.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome' }); const p = await b.newPage({ viewport: { width: W * K, height: H * K } });
await p.setContent(`<body style="margin:0">${svg}`); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: out + '.big.png', omitBackground: true }); await b.close();
fs.writeFileSync(out + '.json', JSON.stringify({ K, frames: place.map(({ name, x, y, w, h, ox, oy, line = true }) => ({ name, x, y, w, h, ox, oy, line })) }));
