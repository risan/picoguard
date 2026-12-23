#!/bin/bash
set -e; cd "$(dirname "$0")"; S=$1
rm -rf $S/trial3; cp -r $S/trial $S/trial3; rm $S/trial3/{actors,stage,sky}.png $S/trial3/sprites.js $S/trial3/guard.js
npx esbuild src/start.js --bundle --format=iife --minify --legal-comments=none --define:FILM=${FILM:-false} --outfile=$S/trial3/guard.js --log-level=warning
sed -i 's#<script src="/sprites.js" defer></script>##' $S/trial3/index.html
gzip -9c $S/trial3/guard.js | wc -c
