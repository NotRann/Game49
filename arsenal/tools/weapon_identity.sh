#!/bin/sh
# identity of every weapon (needs esbuild as build.sh does)
NM=${NM:-/tmp/esb}; cd "$(dirname "$0")" || exit 1; export NODE_PATH=$NM/node_modules; $NM/node_modules/.bin/esbuild weapon_identity.mjs --bundle --format=esm --platform=node --target=node18 --external:fs --outfile=/tmp/weapon_identity.bundle.mjs --log-level=error && node /tmp/weapon_identity.bundle.mjs "$(cd ../.. && pwd)" "$@"
