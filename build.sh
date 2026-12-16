#!/bin/sh
# usage: ./build.sh [out.html] [island files...]   (default: all islands)
set -e
cd "$(dirname "$0")"
OUT=${1:-dist/driftwind-isles.html}; if [ "$#" -gt 0 ]; then shift; fi
ISL=$(printf "%s\n" "$@" | grep -v "/hub.js$" | tr "\n" " "); [ -z "$*" ] && ISL=$(ls src/islands/*.js | grep -v '/hub.js' );
mkdir -p "$(dirname "$OUT")"
CORE="src/core/art.js src/core/avatar.js src/core/m3.js"
[ -f src/core/avatar3d.js ] && CORE="$CORE src/core/avatar3d.js"
CORE="$CORE src/core/engine.js src/core/talk.js src/core/audio.js src/core/ui.js src/core/story.js src/core/r3d.js src/core/r3map.js src/core/main.js src/core/account.js src/core/folklore.js src/core/cases.js src/core/wilds.js src/core/leads.js src/core/post.js"
{
  cat src/shell.html
  printf '<script>\n/* three.js r170 (MIT) + postprocessing addons */\n'; cat vendor/three.bundle.js; printf '\n</script>\n'
  # Inline the pure simulation modules in the same classic script scope as the game.
  printf '<script>\n'
  node --input-type=module -e '
    import { stripTypeScriptTypes } from "node:module";
    import { readFileSync } from "node:fs";
    for (const name of ["flight", "rescues", "atlas", "voyages", "hoist", "post"]) {
      const source = readFileSync("src/core/" + name + ".mts", "utf8");
      console.log(stripTypeScriptTypes(source).replace(/^export /gm, ""));
    }
  '
  printf '</script>\n'
  for f in $CORE src/islands/hub.js $ISL; do
    printf '<script>\n/* %s */\n' "$f"; cat "$f"; printf '\n</script>\n'
  done
  printf '<script>boot();</script>\n'
} > "$OUT"
echo "built $OUT"
