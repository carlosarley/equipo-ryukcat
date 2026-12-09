# Video: a quien va cada tipo y con que herramienta

| Pieza | Quien la hace | Herramienta / ruta | Flujo |
|---|---|---|---|
| Reel con video crudo de camara (hablando a camara) | animador | `Documents\03 Marketing\video-editor-architect` (`/editar`): cortes sin aires, subtitulos, tarjetas, estilo entrenado | guionista (opcional) -> grabas -> animador -> sonidista -> revisor -> publicador |
| Tutorial o promo de una app | animador | Grabacion de pantalla + HyperFrames/Remotion, voz (VoiceStudio), base de promos previas | guionista -> animador (graba y monta) -> sonidista -> revisor -> publicador |
| Reel/short animado corto (5-20 s, loop) | animador | Bloques rapidos de `estilos-animacion.md` + HyperFrames | guionista (gancho) -> animador -> sonidista -> revisor |
| Motion graphics de marca o producto (10-30 s) | realizador | Prompt MG-15 del estilo + `animacion-en-codigo` | guionista -> realizador (tratamiento + stills) -> sonidista -> realizador (render) -> jurado -> publicador |
| Pelicula animada con historia, explainer largo, personaje que actua | realizador | Lemo-Opuscar o `animacion-en-codigo` completo, storyboard aprobado | guionista -> realizador -> recursos -> sonidista -> realizador -> jurado -> publicador |
| Videoclip con letra sincronizada | realizador | Ruta karaoke (`direccion.md` seccion 9) | realizador -> sonidista (stems) -> realizador -> jurado |
| 3D de producto o escena | realizador | Three.js o Blender (MCP / `blender -b`) | disenador (referencias) -> realizador -> sonidista -> jurado |
| Anuncio en video | creativo define angulos; animador o realizador produce | Segun el tipo de arriba, en 9:16 / 1:1 / 16:9 | estratega -> creativo -> animador/realizador -> sonidista -> revisor |

## Valores por defecto
- Reels/Shorts/TikTok: 1080x1920, 30 fps, 15-45 s, gancho en el primer segundo, subtitulos quemados, zona segura (nada importante en el 15 % inferior ni 10 % superior).
- YouTube: 1920x1080, 30 fps, capitulos y miniatura (publicador).
- Volumen: -14 LUFS, pico <= -1 dBTP.
- Entrega: `Documents\03 Marketing\<App>\Videos\<Tipo>\<App> - <Tipo> - <Formato>.mp4` (leccion del animador).

## Costos que piden si
Voz clonada (tiempo), video con IA (Veo, Kling, Runway), musica licenciada, recursos pagos. Lo animado en codigo y la musica sintetizada no cuestan extra.
