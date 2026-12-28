#!/bin/sh
# makes arsenal/src/signature_data.js from tools/data/signature_ideas.txt (needs esbuild + three as build.sh does)
NM=${NM:-/tmp/esb}; cd "$(dirname "$0")" || exit 1; export NODE_PATH=$NM/node_modules; F=signature_make;
$NM/node_modules/.bin/esbuild $F.mjs --bundle --format=esm --platform=node --target=node18 --external:fs --outfile=/tmp/$F.bundle.mjs --log-level=error && node /tmp/$F.bundle.mjs "$(cd ../.. && pwd)" "$@"
