#!/bin/sh
# Builds the public website into web/site/ (index.html plus icons and the share picture).
# usage: web/build-web.sh [site url]     then publish with: cd web/site && vercel deploy --prod --scope trevor-6113s-projects
cd "$(dirname "$0")/.." || exit 1
URL=${1:-https://sloptropica.org}
./build.sh dist/driftwind-isles.html >/dev/null || exit 1
mkdir -p web/site
python3 web/wrap.py dist/driftwind-isles.html web/head.html web/site/index.html "$URL" || exit 1
cp web/assets/* web/site/
cp web/CNAME web/site/CNAME
cp web/vercel.json web/site/vercel.json
printf 'User-agent: *\nAllow: /\n' > web/site/robots.txt
ls -la web/site
