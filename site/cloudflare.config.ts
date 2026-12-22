import { defineConfig } from "cf/config";

// An assets-only Worker: `npm run deploy` uploads the static files in ./public. No code runs.
export default defineConfig({
  worker: {
    name: "picoguard",
    compatibilityDate: "2026-12-20",
    domains: ["picoguard.risanb.com"],
    assets: {
      notFoundHandling: "404-page",
    },
  },
});
