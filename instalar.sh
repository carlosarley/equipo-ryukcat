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

# Skills propias del equipo (skills-propias/)
for d in "$REPO"/skills-propias/*/; do [ -f "$d/SKILL.md" ] && { rm -rf "$HOME/.claude/skills/$(basename "$d")"; cp -r "$d" "$HOME/.claude/skills/"; }; done

# CLAUDE.md global: instrucciones generales (CLAUDE-global.md) + reglas del equipo, reemplazando versiones anteriores
CM="$HOME/.claude/CLAUDE.md"; touch "$CM"
python3 - "$CM" "$REPO/CLAUDE-global.md" "$REPO/CLAUDE-equipo.md" <<'PY2'
import re, sys
cm = sys.argv[1]; g = open(sys.argv[2]).read().strip(); eq = open(sys.argv[3]).read().strip()
s = open(cm).read()
s = re.sub(r"\n*## (Recursos multimedia|Mapa de herramientas|Video con IA|Blender|Equipo RyukCat).*?(?=\n## |\Z)", "", "\n" + s, flags=re.S).strip()
open(cm, "w").write(((s + "\n\n") if s else "") + g + "\n\n" + eq + "\n")
PY2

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
