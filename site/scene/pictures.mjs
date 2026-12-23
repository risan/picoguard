// Makes the pictures in site/public that show the 3D models and the clouds. It needs a Chromium and a graphics card:
//   CHROMIUM=/path/to/chrome node pictures.mjs
import { writeFileSync } from "node:fs";
import { chromium } from "playwright-core";
import { build } from "esbuild";

const site = new URL("../public/", import.meta.url).pathname;
const { outputFiles: [script] } = await build({ entryPoints: ["src/pictures.js"], bundle: true, write: false, loader: { ".bin": "binary" }, define: { FILM: "true" } });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ["--use-gl=angle", "--use-angle=gl-egl", "--ignore-gpu-blocklist"] });
const page = await browser.newPage();
await page.route("**/*", (route) => {
  const { pathname } = new URL(route.request().url());
  return pathname === "/" ? route.fulfill({ contentType: "text/html", body: '<link rel="stylesheet" href="/style.css">' }) : route.fulfill({ path: site + pathname });
});
await page.goto("https://pictures.test/");
await page.addScriptTag({ content: script.text });

for (const [name, data] of Object.entries(await page.evaluate(async () => ({ ...window.clouds(), ...await window.pictures() })))) {
  writeFileSync(`${site}${name}.webp`, Buffer.from(data.split(",")[1], "base64"));
}

await browser.close();
