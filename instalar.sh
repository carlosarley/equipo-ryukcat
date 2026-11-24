#!/usr/bin/env bash
# Instala el equipo RyukCat: enlaza los agentes y el conocimiento en ~/.claude
set -euo pipefail
REPO="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$HOME/.claude/agents"

# El conocimiento vive en el repo; ~/.claude/equipo apunta a el
ln -sfn "$REPO" "$HOME/.claude/equipo"

# Cada agente es un enlace al archivo del repo (cambios en el repo = cambios en el agente)
for f in "$REPO"/agentes/*.md; do
  ln -sf "$f" "$HOME/.claude/agents/$(basename "$f")"
done

# Reglas del equipo en el CLAUDE.md global (una sola vez)
CM="$HOME/.claude/CLAUDE.md"
touch "$CM"
if ! grep -q "## Equipo RyukCat" "$CM"; then
  printf '\n' >> "$CM"; cat "$REPO/CLAUDE-equipo.md" >> "$CM"
fi

# Opcional: que la sesion principal sea el director (Opus)
if [ "${1:-}" = "--director" ]; then
  python3 - "$HOME/.claude/settings.json" <<'PY'
import json, os, sys
p = sys.argv[1]
d = json.load(open(p)) if os.path.exists(p) else {}
d["agent"] = "director"
json.dump(d, open(p, "w"), indent=2)
PY
  echo "Sesion principal = director"
fi
echo "Equipo RyukCat instalado: $(ls "$REPO"/agentes | wc -l) agentes."
