#!/bin/sh
# Publishes the recorded lines. Vercel's free plan takes at most 100 MB per site, so the recordings are split
# over two small sites (voice/out/1 and voice/out/2); the game picks the site from the last character of a line's id.
# usage: tools/voice/deploy.sh        (run from the project folder; needs the Vercel CLI signed in)
cd "$(dirname "$0")/../.." || exit 1
SCOPE=trevor-6113s-projects
for n in 1 2; do
  d=voice/out/$n; [ -d "$d" ] || continue
  size=$(du -sm "$d" | cut -f1); count=$(ls "$d" | grep -c '\.mp3$')
  echo "site $n: $count recordings, $size MB"
  [ "$size" -gt 95 ] && { echo "  over the 100 MB limit: add a third site (pass --bases to gen.mjs) before publishing"; exit 1; }
  cat > "$d/vercel.json" <<'JSON'
{ "headers": [ { "source": "/(.*)", "headers": [
  { "key": "Access-Control-Allow-Origin", "value": "*" },
  { "key": "Cache-Control", "value": "public, max-age=604800" },
  { "key": "X-Content-Type-Options", "value": "nosniff" } ] } ] }
JSON
  printf 'User-agent: *\nDisallow: /\n' > "$d/robots.txt"
  printf '.env*\n.gitignore\n' > "$d/.vercelignore"
  ( cd "$d" || exit 1
    [ -f .vercel/project.json ] || { vercel project add driftwind-voices-$n --scope $SCOPE >/dev/null 2>&1; vercel link --yes --project driftwind-voices-$n --scope $SCOPE >/dev/null 2>&1; }
    rm -f .env.local .gitignore                      # `vercel link` drops a token file here: never publish or print it
    # one archive, not thousands of single files: the free plan allows only 5,000 file uploads a day
    vercel deploy --prod --yes --archive=tgz --scope $SCOPE 2>&1 | grep -E "Production|Aliased|Error|Too many" | head -4 )
done
