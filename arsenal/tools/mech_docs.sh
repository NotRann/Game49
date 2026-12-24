#!/bin/sh
# needs frontend/tests/out_mech.json (written by frontend/tests/mechanism_test.py)
NM=${NM:-/tmp/esb}; cd "$(dirname "$0")/.." || exit 1; NODE_PATH=$NM/node_modules $NM/node_modules/.bin/esbuild tools/mech_docs.mjs --bundle --format=esm --platform=node --external:fs --outfile=/tmp/mechdocs.mjs --log-level=error && node /tmp/mechdocs.mjs "$(cd .. && pwd)"
