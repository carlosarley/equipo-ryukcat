# Lecciones del realizador

Lecciones verificadas en trabajos reales. Una linea cada una, con fecha. Maximo ~60 lineas; el director resume cuando crece.

- 2026-12-09: Base aprendida de 8 repos (Lemo-Opuscar, mg-styles-15, ClaudeAnimationBase, opus-video-prompts, awesome-opus5-5-videos, awesome-claude-5-5-videos, pdoom-video, PDoomVideo), la guia ESTILO y la guia de Blender de Aldo Paucar. Todo en la skill animacion-en-codigo.
- 2026-12-09: El fallo mas comun de los modelos es el TIMING: todo a la misma velocidad y lecturas encimadas. Escribir las lecturas con tiempos en el tratamiento lo evita.
- 2026-12-09: render.mjs probado: 8 s a 1920x1080 30 fps ~15 s con 2 workers en la nube; master.py dejo -14.3 LUFS y -1.2 dBTP. alimiter necesita level=false o renormaliza y se pasa del pico.
- 2026-12-09: Lemo-Opuscar exige ffmpeg 7+ (6.x recorta el audio en loudnorm). Desde la 2.0.0 (12-nov-2026) guias, estilos y prompts son CC BY-NC 4.0: nuestras peliculas son nuestras, tambien comerciales y sin credito; no publicar ni redistribuir esos documentos.
- 2026-12-22: Fijar version de Three.js por proyecto y leer la guia de migracion antes de subir (r188 salio el 21-dic). Scripts viejos de Blender: probar con `blender -b` en 5.2 LTS (cambio la API de Geometry Nodes; dato de fuente secundaria).
- 2026-12-28 (novedad): Remotion 4.0.552 permite pausar o cancelar un render; HyperFrames 0.10.80: usar siempre -o en renders.
