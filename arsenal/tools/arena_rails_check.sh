#!/bin/sh
# the rails of the Gunsmith (needs esbuild + three as build.sh does)
NM=${NM:-/tmp/esb}; cd "$(dirname "$0")" || exit 1; export NODE_PATH=$NM/node_modules; F=arena_rails_check; [ "$1" = ammo ] && F=arena_ammo_check && shift
$NM/node_modules/.bin/esbuild $F.mjs --bundle --format=esm --platform=node --target=node18 --external:fs --outfile=/tmp/$F.bundle.mjs --log-level=error && node /tmp/$F.bundle.mjs "$(cd ../.. && pwd)" "$@"
