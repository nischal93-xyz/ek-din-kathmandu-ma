#!/bin/sh
# Three full playthroughs of the day, each with a reload at a different point.
cd /home/user/game
echo "=== run 1: English, desktop, reload in mission 2" ; date
TAG=1 RELOAD_AT=2 npx playwright test tests/missions.spec.js 2>&1 | tail -12
echo "=== run 2: Nepali, desktop, reload in mission 5" ; date
TAG=2 RELOAD_AT=5 EXTRA=lang=ne npx playwright test tests/missions.spec.js 2>&1 | tail -12
echo "=== run 3: phone screen, reload in mission 6" ; date
TAG=3 RELOAD_AT=6 PHONE=1 npx playwright test tests/missions.spec.js 2>&1 | tail -12
echo "=== done" ; date
