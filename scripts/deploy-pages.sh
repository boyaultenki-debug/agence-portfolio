#!/bin/sh
# Compile le site et le publie sur la branche gh-pages (GitHub Pages).
set -e
cd "$(dirname "$0")/.."
REMOTE=$(git remote get-url origin)
npm run build
touch dist/.nojekyll   # sinon GitHub ignore le dossier _astro
cd dist
rm -rf .git
git init -q -b gh-pages
git add -A
git commit -q -m "Publication du $(date '+%Y-%m-%d %H:%M')"
git push -q -f "$REMOTE" gh-pages
rm -rf .git
echo "Publié : https://boyaultenki-debug.github.io/agence-portfolio/"
