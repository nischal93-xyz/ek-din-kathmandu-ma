#!/bin/sh
cd /home/user/game
for f in world life screens ui; do echo "=== $f"; date; PHASE=8 npx playwright test tests/$f.spec.js 2>&1 | tail -6; done
echo "=== full day once more after the last fixes"; date
TAG=4 RELOAD_AT=3 npx playwright test tests/missions.spec.js 2>&1 | tail -8
echo "=== done"; date
