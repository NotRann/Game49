#!/bin/sh
# table of WEAPON_REMASTER.md. Argument: folder of the version before, for its triangle counts
NM=${NM:-/tmp/esb}; cd "$(dirname "$0")" || exit 1; export NODE_PATH=$NM/node_modules; B=/tmp/remaster_doc; H=$(cd ../.. && pwd)
$NM/node_modules/.bin/esbuild remaster_doc.mjs --bundle --format=esm --platform=node --target=node18 --external:fs --outfile=$B.mjs --log-level=error || exit 1
if [ -n "$1" ]; then cp remaster_doc.mjs "$1/arsenal/tools/" && sed 's/, am = (await import([^)]*)).amList(w, s)/, am = []/' remaster_doc.mjs > "$1/arsenal/tools/remaster_doc.mjs" && $NM/node_modules/.bin/esbuild "$1/arsenal/tools/remaster_doc.mjs" --bundle --format=esm --platform=node --target=node18 --external:fs --outfile=$B.old.mjs --log-level=error && node $B.old.mjs "$1" "" count $B.json; rm -f "$1/arsenal/tools/remaster_doc.mjs"; fi
[ -f $B.json ] && node $B.mjs "$H" $B.json || node $B.mjs "$H"
