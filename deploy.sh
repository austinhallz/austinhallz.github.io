#!/usr/bin/env bash
# Build the static site and publish it to the gh-pages branch.
set -euo pipefail
cd "$(dirname "$0")"

node build-static.js

NAME="$(git config user.name || echo deploy)"
EMAIL="$(git config user.email || echo deploy@localhost)"
REMOTE="$(git remote get-url origin)"

TMP="$(mktemp -d)"
cp -r dist/. "$TMP/"
cd "$TMP"
git init -q -b gh-pages
git config user.name "$NAME"
git config user.email "$EMAIL"
git add -A
git commit -qm "Deploy $(date -u +%Y-%m-%dT%H:%MZ)"
git remote add origin "$REMOTE"
git push -q -f origin gh-pages
cd - >/dev/null
rm -rf "$TMP"
echo "deployed to gh-pages"
