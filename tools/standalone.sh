#!/bin/sh
# usage: tools/standalone.sh <built game.html> <out.html>   wraps a build as a page that opens by double-click
cd "$(dirname "$0")/.." || exit 1
{ cat tools/standalone-prefix.html "$1"; printf '</body></html>'; } > "$2"
ls -la "$2"
