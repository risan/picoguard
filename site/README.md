# picoguard.risanb.com

Plain HTML, CSS and JavaScript in `public/`. To look at it, use any static file server, for example
`python3 -m http.server -d public`.

- `site.js`: tabs, copy buttons and the small animations below the first screen.
- `guard.js`: the 3D scene with Pico. It is built from `scene/` and contains
  [three.js](https://threejs.org/). Every tracker name in it must be on a default list, because the
  page says so.
- `scene.webp`: the still picture for visitors without scripts or without WebGL.
- `cast-*.webp`: strips of frames of the same characters, made from the 3D models.
- `cloud-*.webp`, `hammer.webp`: the clouds, and the mouse pointer of the line-up.
- `grass.svg`: one tile of the grass in the footer.
- `press-start-2p.woff2`: the font of the score. It is the original file, because its license reserves
  the name for unchanged copies.
- `three-LICENSE.txt` and `fonts-OFL.txt`: the licenses of what this page ships.

After a change in `scene/src`:

```sh
cd scene
npm ci
./build.sh                                  # writes public/guard.js
CHROMIUM=/path/to/chrome node pictures.mjs  # writes public/cast-*, cloud-* and hammer.webp
```

Deploy to Cloudflare Workers:

```sh
npm ci
npm run deploy -- --profile <your cf profile>
```
