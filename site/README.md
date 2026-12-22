# picoguard.risanb.com

Plain HTML, CSS and one small script in `public/`. There is no build step: open it with any static
file server, for example `python3 -m http.server -d public`.

Deploy to Cloudflare Workers:

```sh
npm ci
npm run deploy -- --profile <your cf profile>
```
