## Recursos multimedia (todos los proyectos)
- Para imagenes, audio o recursos graficos, buscar SIEMPRE primero en Openverse: https://openverse.org/es-co
  (API: https://api.openverse.org/v1/images/ y https://api.openverse.org/v1/audio/)
- Licencias: preferir SIEMPRE CC0 o dominio publico (no piden credito). CC BY o CC BY-SA solo si no hay alternativa y avisando antes al usuario, porque obligan a dar credito al publicar. Nunca NC ni ND.
- Creditos publicos SOLO cuando la licencia los exige (CC BY / BY-SA). No dar creditos de cortesia: ni a prompts, ni a guias, ni a skills, ni a CC0.
- Registro interno (no se publica): licencias.md del proyecto con recurso, licencia y enlace, para poder demostrar el permiso si alguien reclama.
- Usar otra fuente solo si Openverse no tiene nada adecuado, y avisar antes.

## Mapa de herramientas instaladas
- Video con codigo: hyperframes (+ hyperframes-cli, -registry, media-use, slideshow, style-sampling, reverse-any-video).
- Peliculas con estilo artistico: lemo-opuscar. Maquinas 3D que se desarman: teardown.
- Sonido: real-sfx (efectos reales al fotograma), earshot (crear/escuchar sonidos), real-sound (banda sonora completa).
- YouTube: yt-script, yt-package, yt-seo, yt-shorts, yt-edit, yt-chapters, yt-retention, yt-plan, yt-viral, yt-audit, yt-comment.
  Perfil de voz del creador: ~/.claude/youtube/voice.md (pedir al usuario que lo llene si esta vacio).
- Diseno web: impeccable, taste-skill, skills de Emil Kowalski.
- earshot[listen] (modelos de 2.2 GB) solo se instala cuando un proyecto lo necesita.

## Video con IA (aprendido de eltelar.es, nov 2026)
- Preferir video hecho con codigo (HyperFrames, Teardown, Lemo-Opuscar): gratis, editable y sin artefactos de IA.
- Modelos generativos (Veo 3.1, Kling 3, Runway Gen-4.5) solo para escenas reales/de apoyo. Sora ya no existe (API cerrada 24-sep-2026).
- Costo: presupuestar por intentos (escena simple 1-2, dos personajes hablando ~10). Explorar con Veo 3.1 Lite/Fast, final con Standard.
- Prompt de video: vocabulario de cine (travelling lateral, zoom lento, cenital, camara en mano) + que se mueve, cuando, y que NO cambia.
- Dialogo: texto exacto entre comillas, frases cortas, indicar tono. Fallan fluidos, pelo y telas; lo rigido sale mejor.
- Mismo personaje en varios clips: generar primero una imagen de referencia y usarla en cada clip. Videos largos = encadenar clips.
- Guardar guion, prompts y archivos fuente independientes del proveedor (leccion de Sora).
- Etiquetar como IA el contenido que parezca real; nunca personas reales sin permiso ni voces clonadas ajenas.
- Otras herramientas: SupoClip (largo a clips verticales), Shotcut (montaje), HandBrake (comprimir), OBS (grabar), VoiceStudio (voz local).
- Claude Animation Base (github.com/JohnHeibel/ClaudeAnimationBase): carpeta de proyecto para dibujos animados; clonar cuando haga falta.
- NO usar: onetake (solo uso no comercial), Open Higgsfield (sin licencia, generacion de pago), Collage B-roll (clave de pago).

## Blender (aprendido de aldopaucar.com)
- En la compu local: MCP for Blender (github.com/ahujasid/mcp-for-blender, `uvx mcp-for-blender setup`; en Blender: N > MCP for Blender > Start).
- 94 skills de Blender: github.com/arjun988/blender-skills (copiar .claude/skills al proyecto, no globales: son muchas).
- En la nube no hay Blender con interfaz: usar `blender -b --python script.py` si se instala, o hacerlo en la compu local.
