# picoguard.risanb.com

Plain HTML, CSS and JavaScript in `public/`. There is no build step: open it with any static file
server, for example `python3 -m http.server -d public`.

- `site.js`: tabs and copy buttons.
- `guard.js`: Pico and the names he swats. It uses [Matter.js](https://brm.io/matter-js/) for the
  physics. If a script does not load, or when the visitor prefers less motion, the scene is a still picture.
- `matter-LICENSE.txt` and `fonts-OFL.txt`: the licenses of what this page ships.
- Every tracker name in `guard.js` must be on a default list, because the page says so.

Deploy to Cloudflare Workers:

```sh
npm ci
npm run deploy -- --profile <your cf profile>
```
