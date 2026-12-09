# Fuentes, herramientas e instalación

Revisado el 9 de diciembre de 2026. Licencias verificadas en cada repo.

## Repos de la guía de Dongee

| Repo | Para qué sirve | Licencia | Cómo usarlo |
|---|---|---|---|
| [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 99 estilos de película, guías de dirección y técnica, partitura con muestras libres, voz TTS, mezcla. 30–60 min por película. | Código MIT; documentos CC BY-NC 4.0 con permiso extra: puedes usarlos para tus películas, incluso comerciales y de clientes, pero **no compartirlos ni venderlos aparte**. Películas que hagas: tuyas. | `claude plugin marketplace add lemomo-ai/lemo-opuscar` y `claude plugin install lemo-opuscar@lemolab`; luego `/lemo-opuscar:lemo-opuscar`. Necesita Node 20+, **ffmpeg 7+**, Python 3.11+. |
| [Vincentwei1021/mg-styles-15](https://github.com/Vincentwei1021/mg-styles-15) | 15 estilos de motion graphics de 10 s con prompt, código y rúbrica de jurado. | MIT | Prompts copiados en `references/mg-styles-15/`. Renderizador propio en el repo (`harness/render.mjs`) y kit de audio `lib/audio` con 103 muestras. |
| [JohnHeibel/ClaudeAnimationBase](https://github.com/JohnHeibel/ClaudeAnimationBase) | Kit de personaje en p5.js + p5.brush: 31 emociones actuadas, vistas giratorias dibujadas, transiciones de pincel, render con hojas/tiras/recortes. | MIT. **Ojo:** Clawd (el personaje naranja) es de Anthropic; para trabajo comercial usa el motor con un personaje tuyo. | `git clone`, abrir en Claude Code: *"Lee ANIMATION_GUIDE.md y haz un video de 15 s de …"*. Las acuarelas son lentas sin GPU dedicada: pide reemplazarlas. |
| [joeseesun/opus-video-prompts](https://github.com/joeseesun/opus-video-prompts) | 18 prompts completos + 54 casos (en chino) con consejos de escritura. | **Sin licencia** (derechos de cada autor): úsalo como referencia, no copies los prompts a entregables. | Leer en GitHub. |
| [yihui-dev/awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) | 703 prompts de videos virales (motion 369, 3D 117, explainer 116, interactivo 101). | MIT (índice); los prompts son de sus autores. | Índice local: `references/indice-prompts-opus55.csv` (categoría, técnica, resumen, enlaces). Busca con grep y abre el prompt completo en el enlace. |
| [athemeroy/awesome-claude-5-5-videos](https://github.com/athemeroy/awesome-claude-5-5-videos) | Guía de campo: análisis de ~1.100 videos, qué modelo para qué, rutas de producción, plantilla de brief. | CC BY 4.0 | Resumen en `direccion.md` y `brief.md`. |
| [mexicat/pdoom-video](https://github.com/mexicat/pdoom-video) | Videoclip en código con karaoke por palabra, motion blur adaptativo, render 4K real. | MIT (la canción no es suya) | Referencia técnica de la ruta karaoke (`direccion.md` §9). Bun + Vite + three.js. |
| [JohnHeibel/PDoomVideo](https://github.com/JohnHeibel/PDoomVideo) | Otro videoclip de la misma canción, 100 % generado por el modelo con subagentes en paralelo. | **Sin licencia** | Solo referencia. Su sucesor es ClaudeAnimationBase. |

Elección de modelo según la guía de campo: Fable 5.2 para 3D complejo, Blender y películas largas (más fiable al primer intento, más caro); Opus 5.5 para motion graphics y lanzamientos; Sonnet 5.5 para explainers interactivos y como subagente; Haiku 5.5 para edición, subtítulos y lotes.

## Otros proyectos abiertos útiles (MIT)

- [francozanardi/papermotion](https://github.com/francozanardi/papermotion): animación de papel recortado con física determinista y rigs.
- [makevoid/motion-graphics-music-video-skill](https://github.com/makevoid/motion-graphics-music-video-skill): skill para videoclips a partir de una canción.
- [nicceasy/3d-product](https://github.com/nicceasy/3d-product): película de producto 3D desde planos, fotos o CAD.
- [Ucmp0001/video-production-skills](https://github.com/Ucmp0001/video-production-skills): 11 skills (investigación, guion, planos, voz, entrega).

## Pasarlo a video

- **Rápido**: abre el HTML a pantalla completa y graba (Windows: `Win + Alt + R`; Mac: `Cmd + Shift + 5`).
- **Perfecto, cuadro a cuadro**: `scripts/render.mjs` de esta skill. Alternativa: [HyperFrames](https://github.com/heygen-com/hyperframes) (`npx hyperframes render . -o animacion.mp4`); si el conector HyperFrames está activo en la sesión, también puede renderizar.

## Blender (guía de Aldo Paucar)

- **MCP for Blender** — [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender), GPL-3.0, de terceros (no oficial de Blender). Conecta Claude con Blender para modelar, iluminar y renderizar por instrucciones. Ejecuta código Python dentro de Blender: guarda el archivo antes de pedir cambios grandes.
  - Windows (PowerShell): `winget install --id=astral-sh.uv -e`, abre otra terminal y `uvx mcp-for-blender setup` (detecta Claude Desktop/Claude Code, agrega la entrada `blender` y guarda un `.bak` de cada config). Luego cierra del todo la app de Claude y ábrela; abre Blender: el add-on arranca el servidor (en Blender, tecla **N** → pestaña *MCP for Blender* → *Start MCP Server* si no arrancó).
  - Manual: Claude Code `claude mcp add blender uvx mcp-for-blender`; Claude Desktop: Ajustes → Desarrollador → Editar config con `{"mcpServers":{"blender":{"command":"uvx","args":["mcp-for-blender"]}}}`; add-on: `uvx mcp-for-blender install-addon` y activarlo en Edit → Preferences → Add-ons.
- **Blender Skills** — [arjun988/blender-skills](https://github.com/arjun988/blender-skills), MIT, 94 skills (modelado, materiales, luz, cámara, animación, rigging, estilos low poly, PSX, anime, pixel, voxel, etc.) con un `blender-director` que enruta. Instalar en un proyecto de Claude Code: `git clone https://github.com/arjun988/blender-skills.git` y copiar `blender-skills/.claude/skills` a `<proyecto>/.claude/skills/`. Funciona sobre MCP for Blender.
- Ruta Blender para un video (como `04-3d-render.md`): script `bpy` → Cycles/EEVEE → secuencia PNG → ffmpeg; texto y grano encima con HTML o ffmpeg.
- PDF de recursos del autor: https://aldopaucar.com/recursos/blender/blender.pdf

## Requisitos de la máquina

Node 18+ (20+ para Lemo), ffmpeg (7+ para Lemo; en Windows `winget install Gyan.FFmpeg`), Chrome o Edge, Python 3.11+ con numpy. Para `render.mjs`: `npm i puppeteer-core` en la carpeta del proyecto.
