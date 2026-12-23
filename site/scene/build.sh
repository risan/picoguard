#!/bin/sh
# Builds the homepage scene into site/public/guard.js. Run `npm ci` in this folder first.
set -eu
cd "$(dirname "$0")"
npx esbuild src/start.js --bundle --format=iife --minify --loader:.bin=binary --legal-comments=none \
  --define:FILM="${FILM:-false}" --outfile="${1:-../public/guard.js}" --log-level=warning
