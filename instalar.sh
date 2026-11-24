#!/usr/bin/env bash
# Instala el equipo RyukCat: enlaza los agentes y el conocimiento en ~/.claude
set -euo pipefail
REPO="$(cd "$(dirname "$0")" && pwd)"
A="$HOME/.claude/agents"; mkdir -p "$A"

# El conocimiento vive en el repo; ~/.claude/equipo apunta a el
ln -sfn "$REPO" "$HOME/.claude/equipo"

# Quitar enlaces viejos del equipo y enlazar cada agente (las carpetas son solo orden)
find "$A" -maxdepth 1 -type l -lname "$REPO/*" -delete
find "$REPO/agentes" -name '*.md' | while read -r f; do ln -sf "$f" "$A/$(basename "$f")"; done

# Skills externas del equipo (skills.txt)
bash "$REPO/instalar-skills.sh" | grep -v "^ok " || true

# Reglas del equipo en el CLAUDE.md global (reemplaza la version anterior)
CM="$HOME/.claude/CLAUDE.md"; touch "$CM"
python3 - "$CM" "$REPO/CLAUDE-equipo.md" <<'PY'
import re, sys
cm, eq = sys.argv[1], open(sys.argv[2]).read().strip()
s = open(cm).read()
s = re.sub(r"\n*## Equipo RyukCat.*?(?=\n## |\Z)", "", s, flags=re.S).rstrip()
open(cm, "w").write(s + "\n\n" + eq + "\n")
PY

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
echo "Equipo RyukCat instalado: $(find "$REPO/agentes" -name '*.md' | wc -l) agentes."
