# picoguard.risanb.com

Plain HTML, CSS and JavaScript in `public/`. To look at it, use any static file server, for example
`python3 -m http.server -d public`.

- `site.js`: tabs, copy buttons and the small animations below the first screen.
- `sound.js`: the sounds. The browser makes them, so there are no sound files. They play only for what the visitor does.
- `guard.js`: the 3D scene with Pico. It is built from `scene/` and contains
  [three.js](https://threejs.org/). Every tracker name in it must be on a default list, because the
  page says so.
- `style.css`: the sizes for text and the distances between parts are listed at the top. Use only those.
- `og.jpg`: the picture that chat apps and social networks show with a link.
- `scene.webp`: the still picture for visitors without scripts or without WebGL.
- `cast-*.webp`: strips of frames of the same characters, made from the 3D models.
- `device-*.webp`, `block-*.webp`, `scale-*.webp`, `feather.webp`: the devices of the scene, and the scale that
  compares the memory. They are made from 3D models too. The devices also move: `scene/src/devices.js` draws them.
- `leaves.webp`: the twigs of the maple trees. With `scene/src/trees.bin` it holds two trees of the game
  Waybound, which were grown with [ProcThreeTree](https://github.com/maxliebscher/ProcThreeTree). The start of
  `scene/src/trees.js` describes the file.
- `cloud-*.webp`, `hammer.webp`: the clouds, and the mouse pointer of the line-up.
- `grass.svg`: one tile of the grass in the footer.
- `press-start-2p.woff2`: the font of the score. It is the original file, because its license reserves
  the name for unchanged copies.
- `three-LICENSE.txt`, `trees-LICENSE.txt` and `fonts-OFL.txt`: the licenses of what this page ships.

After a change in `scene/src`:

```sh
cd scene
npm ci
./build.sh                                  # writes public/guard.js
CHROMIUM=/path/to/chrome node pictures.mjs  # draws the pictures above again
```

Deploy to Cloudflare Workers:

```sh
npm ci
npm run deploy -- --profile <your cf profile>
```
