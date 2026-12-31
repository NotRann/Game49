#!/bin/sh
# which parts of ARENA FPS fit which weapon, for the match server (needs esbuild + three as build.sh does)
NM=${NM:-/tmp/esb}; cd "$(dirname "$0")" || exit 1; export NODE_PATH=$NM/node_modules
$NM/node_modules/.bin/esbuild online_fits.mjs --bundle --format=esm --platform=node --target=node18 --external:fs --outfile=/tmp/online_fits.bundle.mjs --log-level=error && node /tmp/online_fits.bundle.mjs "$(cd ../.. && pwd)"
