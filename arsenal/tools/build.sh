#!/bin/sh
# Rebuild arsenal/viewer.min.js (needs: npm i esbuild three@0.188.0 in $NM, default /tmp/esb). Models: gltfpack -cc -km -kv
NM=${NM:-/tmp/esb}; cd "$(dirname "$0")/.." && NODE_PATH=$NM/node_modules $NM/node_modules/.bin/esbuild src/viewer.js --bundle --minify --format=esm --target=es2020 --legal-comments=eof --outfile=viewer.min.js
