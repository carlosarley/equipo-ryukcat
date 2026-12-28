# Lecciones del animador

Lecciones verificadas en trabajos reales. Una linea cada una, con fecha. Maximo ~60 lineas; el director resume cuando crece.

- 2026-11-24: CORREGIDO tras leer la biblioteca completa: los prompts cortos y vagos dan resultados al azar (mediana 5 likes); los estructurados (concepto + prohibidos + ritmo + metodo + revision) mediana 56. El esfuerzo maximo no compensa un prompt vago.
- 2026-11-24: El ciclo planear -> revisar stills -> arreglar una cosa a la vez es lo que mas mejora. Sesion nueva por cada ronda de arreglos (cada ronda en la misma sesion cuesta mas).
- 2026-11-24: Formula que funciona: prompt base + tema + bloque de estilo, deterministico, gancho a los 2 s. Ver estilos-animacion.md.
- 2026-11-24: Google Fonts carga desde la nube; Archivo con eje ancho: family=Archivo:wdth,wght@62..125,100..900.
- 2026-11-24: HyperFrames con una funcion render(t): tl.to(S,{t:15,ease:"none",modifiers:{t:v=>{render(v);return v}}}) (onUpdate no se dispara al hacer seek). Registrar literal: window.__timelines["main"] = tl.
- 2026-11-24: Fuentes variables: bajar del repo google/fonts (ofl/archivo/Archivo[wdth,wght].ttf); el CSS de Google con UA viejo da solo estaticas. Render 1080x1920 60 fps draft ~80 s con 4 CPU.
- 2026-11-24: snapshot --keep reutiliza nombres: borrar la carpeta antes de releer cuadros editados.
- 2026-11-24: Ronda de arreglos con agente nuevo leyendo archivos: rapida y barata (~5 min). Funciona; repetir el patron.
- 2026-11-26: boxblur falla si el radio >= mitad de la altura del recorte (usar 40:4:20:4 en bandas bajas). Los campos cambian de altura al cerrar el teclado: revisar difuminados en varios instantes.
- 2026-11-26: Textos como pills PNG de PIL + overlay enable=between(t,a,b) dan control exacto de beat y zona segura sin depender de ASS.
- 2026-11-29: Emulador: imagen ilustrada como camara con -camera-back/-camera-front "imagefile:C:\ruta_sin_espacios.jpg" (ML Kit la acepta). adb input text no escribe tildes y autocapitaliza tras coma: redactar textos sin tildes ni comas.
- 2026-11-29: Antes de grabar, comprobar en la pantalla real que cada dato/funcion del guion exista (nivel, calificacion, botones); ajustar narracion antes de generar la voz.
- 2026-11-30: Remotion: Sequence anidada usa el frame GLOBAL en from (OffthreadVideo salia negro). render --scale exige dimensiones enteras (0.25/0.5 si, 0.33 no); preview a 0.25 revisa todo en ~1,5 min.
- 2026-11-30: Capturas Playwright de webs con animacion al scroll: hacer scroll lento por la seccion antes de capturar. Si se altera texto del DOM para ocultar algo, avisar a Carlos (es su copy real).
- 2026-11-30: Promo 15s nuevo = copiar render.py de C:\Dinotask\tutorial\promo\v2 como base (celular 3D, transiciones) y cambiar solo tomas, textos y tarjeta: sale en una sesion. Cada app con su propia musica sintetizada (no reusar el tema infantil de DinoTask).
- 2026-12-07 (novedad): HyperFrames 0.10.19 trae 'hyperframes auto' (efectos y subtitulos automaticos para videos de cabeza parlante) y preview sellado por defecto.
- 2026-12-10: ffmpeg 9 ya no acepta -filter_complex_script (usar -/filter_complex archivo) ni -vsync. Zoom suave sin Remotion: scale=eval=frame + crop con x,y en funcion de t. Subtitulos sin whisper: silencedetect; mejor transcribir con VoiceStudio (/elevenlabs/v1/speech-to-text).
- 2026-12-11: Comprimir una escena con un reloj interno escalado (g=(f-S)*3) en vez de reescribir cada tiempo; los springs siguen bien.
- 2026-12-11: Morph tarjeta->adorno: primero redondear a circulo, luego viajar, con salidas escalonadas (0/3/6 frames).
- 2026-12-11: Subtitulos: omitir palabras que ya estan como texto gigante en ese instante; quitar etiquetas que ocupen el tercio inferior.
- 2026-12-14 (novedad): HyperFrames 0.10.43: policy meta tag en index.html para check/auto y snapshot --elements.
- 2026-12-21 (novedad): HyperFrames 0.10.50+: render en Cloud Run restringe la red de la pagina por defecto (PRODUCER_RESTRICT_PAGE_NETWORK=false para abrirla).
- 2026-12-22: Remotion es gratis hasta 3 personas en la organizacion (Carlos solo: gratis). No saltar a Remotion 5 sin leer la licencia. HyperFrames va en 0.10.63.
- 2026-12-28 (novedad): HyperFrames 0.10.80 cambia los nombres por defecto de renders simultaneos: pasar siempre -o con el nombre de salida.
