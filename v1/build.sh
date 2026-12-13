#!/bin/sh
cd "$(dirname "$0")"
{ cat src/shell.html; echo '<script>'; cat src/art.js src/engine.js src/items.js src/cove.js src/moss.js src/frost.js src/main.js; echo '</script>'; } > dist/driftwind-isles.html
