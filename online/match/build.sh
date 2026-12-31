#!/bin/sh
# puts the match server into one file for Cloudflare. Again after every change of the rules of ARENA FPS, of weapons or parts (needs esbuild: NM as in arsenal/tools/build.sh)
NM=${NM:-/tmp/esb}; cd "$(dirname "$0")" || exit 1; sh ../../arsenal/tools/online_fits.sh && NODE_PATH=$NM/node_modules $NM/node_modules/.bin/esbuild worker.mjs --bundle --minify --format=esm --target=es2022 --outfile=dist/worker.js --log-level=warning && ls -la dist/worker.js && gzip -c dist/worker.js | wc -c
