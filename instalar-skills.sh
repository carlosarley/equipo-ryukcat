#!/usr/bin/env bash
# Instala las skills externas listadas en skills.txt en ~/.claude/skills
set -uo pipefail
REPO="$(cd "$(dirname "$0")" && pwd)"
D="$HOME/.claude/skills"; T="$(mktemp -d)"; mkdir -p "$D"
grep -vE '^\s*(#|$)' "$REPO/skills.txt" | while IFS='|' read -r src dir list; do
  src=$(echo $src); dir=$(echo $dir); key=$(echo "$src" | tr / _)
  [ -d "$T/$key" ] || git clone -q --depth 1 "https://github.com/$src" "$T/$key" || { echo "fallo: $src"; continue; }
  for s in $list; do
    if [ -f "$T/$key/$dir/$s/SKILL.md" ]; then rm -rf "$D/$s"; cp -r "$T/$key/$dir/$s" "$D/$s"; echo "ok $s"
    else echo "no existe: $src/$dir/$s"; fi
  done
done
rm -rf "$T"
