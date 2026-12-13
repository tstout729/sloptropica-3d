#!/bin/sh
# usage: ./build.sh [out.html] [island files...]   (default: all islands)
cd "$(dirname "$0")"
OUT=${1:-dist/driftwind-isles.html}; shift 2>/dev/null
ISL=$(printf "%s\n" "$@" | grep -v "/hub.js$" | tr "\n" " "); [ -z "$*" ] && ISL=$(ls src/islands/*.js | grep -v '/hub.js' );
mkdir -p "$(dirname "$OUT")"
CORE="src/core/art.js src/core/avatar.js src/core/m3.js"
[ -f src/core/avatar3d.js ] && CORE="$CORE src/core/avatar3d.js"
CORE="$CORE src/core/engine.js src/core/talk.js src/core/audio.js src/core/ui.js src/core/story.js src/core/r3d.js src/core/r3map.js src/core/main.js src/core/account.js"
{
  cat src/shell.html
  printf '<script>\n/* three.js r170 (MIT) + postprocessing addons */\n'; cat vendor/three.bundle.js; printf '\n</script>\n'
  for f in $CORE src/islands/hub.js $ISL; do
    printf '<script>\n/* %s */\n' "$f"; cat "$f"; printf '\n</script>\n'
  done
  printf '<script>boot();</script>\n'
} > "$OUT"
echo "built $OUT"
