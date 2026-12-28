#!/bin/sh
# Rebuild the Arsenal/Gunsmith bundles (needs: npm i esbuild three@0.188.0 in $NM, default /tmp/esb).
#   viewer.min.js     3D viewer + weapon builder      ../gunsmith_data.js   compatibility table + model status
# add --docs to regenerate the tables inside the GUNSMITH_*.md documents
NM=${NM:-/tmp/esb}; cd "$(dirname "$0")/.." || exit 1; ES="$NM/node_modules/.bin/esbuild"; export NODE_PATH=$NM/node_modules
$ES src/viewer.js --bundle --minify --format=esm --target=es2020 --legal-comments=eof --outfile=viewer.min.js
# sound.min.js  the mixer and all sounds that are not a weapon in the hands · sound_worker.min.js  the same drawing, away from the picture
$ES src/audio/mixer.js --bundle --minify --format=esm --target=es2020 --legal-comments=eof --outfile=sound.min.js
$ES src/audio/sound_worker.js --bundle --minify --format=iife --target=es2020 --outfile=sound_worker.min.js
$ES tools/build_gunsmith.mjs --bundle --format=esm --platform=node --target=node18 --external:fs --outfile=/tmp/gsbuild.mjs --log-level=error && node /tmp/gsbuild.mjs "$(cd .. && pwd)" "$@"
case " $* " in *" --audit "*) $ES tools/audit_mounts.mjs --bundle --format=esm --platform=node --target=node18 --external:fs --outfile=/tmp/gsaudit.mjs --log-level=error && node /tmp/gsaudit.mjs "$(cd .. && pwd)" && $ES tools/iron_check.mjs --bundle --format=esm --platform=node --target=node18 --external:fs --outfile=/tmp/gsiron.mjs --log-level=error && node /tmp/gsiron.mjs "$(cd .. && pwd)" "$@" ;; esac
