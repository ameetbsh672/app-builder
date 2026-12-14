#!/bin/sh
# One command per task: build, test, screenshot, contact sheets.  Usage: npm run check -- M1-TASK2
set -e
[ -n "$1" ] || { echo "usage: npm run check -- M1-TASK2" >&2; exit 1; }
rm -rf "screenshots/$1"
log=$(mktemp)
if SHOTS="$1" npm test >"$log" 2>&1; then grep -E 'passed|skipped|flaky' "$log" | tail -3; rm "$log"
else cat "$log"; rm "$log"; exit 1; fi
command -v magick >/dev/null || { echo "ImageMagick missing: review the PNGs one by one"; exit 0; }
for v in mobile laptop; do
  ls "screenshots/$1"/*-$v-*.png >/dev/null 2>&1 || continue
  if [ $v = mobile ]; then geo=260x cols=4; else geo=480x cols=2; fi
  magick montage -gravity north -label '%t' "screenshots/$1"/*-$v-*.png -tile ${cols}x -geometry "$geo+6+6" -background '#888' "screenshots/$1/sheet-$v.jpg"
  echo "review: screenshots/$1/sheet-$v.jpg"
done
