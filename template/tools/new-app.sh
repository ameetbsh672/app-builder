#!/bin/sh
# Copy the starter into a new app folder, install and commit.  Usage: new-app.sh <dir> <App Name>
set -e
[ $# -eq 2 ] || { echo "usage: new-app.sh <dir> <App Name>" >&2; exit 1; }
src=$(cd "$(dirname "$0")/.." && pwd)
# Planning files may already be there; an existing app must not be overwritten.
for f in package.json src server tests; do [ ! -e "$1/$f" ] || { echo "$1/$f exists, not overwriting" >&2; exit 1; }; done
mkdir -p "$1"
cp -r "$src/index.html" "$src/vite.config.ts" "$src/playwright.config.ts" "$src/package.json" "$src/package-lock.json" "$src/src" "$src/server" "$src/tests" "$src/tools" "$1/"
rm "$1/tools/new-app.sh"
cp "$src/gitignore" "$1/.gitignore"
cd "$1"
slug=$(basename "$PWD")
sed -i "s/app-template/$slug/g" package.json package-lock.json
APP="$2" python3 -I -c 'import os,re,pathlib
name=os.environ["APP"]
for f,a,b in (("src/config.ts","APP_NAME = \x27App\x27","APP_NAME = "+repr(name)),("index.html","<title>App</title>","<title>"+name.replace("&","&amp;").replace("<","&lt;")+"</title>")):
    p=pathlib.Path(f); p.write_text(p.read_text().replace(a,b))'
echo 'This app is built with the app-builder skill. Read `~/Work/.claude/skills/app-builder/SKILL.md` and `PROGRESS.md` before doing anything. Work on one task at a time and wait for the user'"'"'s go before starting the next.' > CLAUDE.md
git init -q
npm ci --silent --prefer-offline --no-audit --no-fund
ls -d "${PLAYWRIGHT_BROWSERS_PATH:-$HOME/.cache/ms-playwright}"/chromium-* >/dev/null 2>&1 || npx playwright install chromium
if git config user.name >/dev/null && git config user.email >/dev/null; then git add -A && git commit -qm "Add app-builder starter"; echo "ready: $PWD"
else echo "ready: $PWD (NOT committed: git user.name/email not set, ask the user)"; fi
