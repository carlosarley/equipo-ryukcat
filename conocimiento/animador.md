# Lecciones del animador

Lecciones verificadas en trabajos reales. Una linea cada una, con fecha. Maximo ~60 lineas; el director resume cuando crece.

- 2026-11-24: CORREGIDO tras leer la biblioteca completa: los prompts cortos y vagos dan resultados al azar (mediana 5 likes); los estructurados (concepto + prohibidos + ritmo + metodo + revision) mediana 56. El esfuerzo maximo no compensa un prompt vago.
- 2026-11-24: El ciclo planear -> revisar stills -> arreglar una cosa a la vez es lo que mas mejora. Sesion nueva por cada ronda de arreglos (cada ronda en la misma sesion cuesta mas).
- 2026-11-24: Formula que funciona: prompt base + tema + bloque de estilo, deterministico, gancho a los 2 s. Ver estilos-animacion.md.
- 2026-11-24: Titulares de 132-148 px en Archivo wdth 120 no caben en 1080 px si la linea pasa de ~12 caracteres. Medir el ancho real con la fuente cargada antes de fijar tamano, o partir la linea.
- 2026-11-24: Google Fonts carga desde la nube; Archivo con eje ancho: family=Archivo:wdth,wght@62..125,100..900.
- 2026-11-24: HyperFrames con una funcion render(t): tl.to(S,{t:15,ease:"none",modifiers:{t:v=>{render(v);return v}}}) (onUpdate no se dispara al hacer seek). Registrar literal: window.__timelines["main"] = tl.
- 2026-11-24: Fuentes variables: bajar del repo google/fonts (ofl/archivo/Archivo[wdth,wght].ttf); el CSS de Google con UA viejo da solo estaticas. Render 1080x1920 60 fps draft ~80 s con 4 CPU.
- 2026-11-24: snapshot --keep reutiliza nombres: borrar la carpeta antes de releer cuadros editados.
- 2026-11-24: Un push de camara con scale desde el centro saca de la zona segura los textos pegados al margen; anclar transform-origin en el margen.
- 2026-11-24: Medir el ancho real del texto antes de fijar el ancho de su burbuja (clip-path inset(0) lo corta).
- 2026-11-24: Ronda de arreglos con agente nuevo leyendo archivos: rapida y barata (~5 min). Funciona; repetir el patron.
- 2026-11-26: boxblur falla si el radio >= mitad de la altura del recorte (usar 40:4:20:4 en bandas bajas). Los campos cambian de altura al cerrar el teclado: revisar difuminados en varios instantes.
- 2026-11-26: Los segundos de origen de un concepto del creativo son estimados: sacar hoja de contacto con drawtext de la hora antes de fijar cortes.
- 2026-11-26: Textos como pills PNG de PIL + overlay enable=between(t,a,b) dan control exacto de beat y zona segura sin depender de ASS.
- 2026-11-26: Entregar siempre en Documents\03 Marketing\<App>\Videos\<Tipo>\ con nombre '<App> - <Tipo> - <Formato>.mp4'.
- 2026-11-27: Los segundos de `.taps.txt` van 1,5-2,3 s por delante de lo que se ve en screenrecord: fijar cortes, difuminados y SFX mirando fotogramas, no con los taps.
- 2026-11-27: Coordenadas de difuminado: leerlas de una cuadrícula dibujada sobre el cuadro original, no de hojas de contacto reescaladas (falló 2 veces).
- 2026-11-27: Con música externa en ritmo.py (`musica_externa`), -27 LUFS queda inaudible con ducking; usar ~-22. Probar el montaje con voz falsa (3,2 palabras/s) antes de tener la real.
- 2026-11-29: Voz clonada ~4-5 min por escena de 20 s (tutorial de 17 escenas ≈ 70 min). Detectar colas cortadas sin escuchar: energia ultimos 60 ms ≤48 dB vs 70 dB de habla (colas.py de Tode).
- 2026-11-29: Tapar con color liso bajo overlays oscuros (recorridos, dialogos) deja un rectangulo brillante: ahi difuminar.
- 2026-11-29: Probar un pipeline copiado con voz falsa (silencio de palabras/3,2 s) antes de gastar horas en la voz real.
- 2026-11-29: Emulador: imagen ilustrada como camara con -camera-back/-camera-front "imagefile:C:\ruta_sin_espacios.jpg" (ML Kit la acepta). adb input text no escribe tildes y autocapitaliza tras coma: redactar textos sin tildes ni comas.
- 2026-11-29: Antes de grabar, comprobar en la pantalla real que cada dato/funcion del guion exista (nivel, calificacion, botones); ajustar narracion antes de generar la voz.
- 2026-11-30: Remotion: Sequence anidada usa el frame GLOBAL en from (OffthreadVideo salia negro). render --scale exige dimensiones enteras (0.25/0.5 si, 0.33 no); preview a 0.25 revisa todo en ~1,5 min.
- 2026-11-30: Capturas Playwright de webs con animacion al scroll: hacer scroll lento por la seccion antes de capturar. Si se altera texto del DOM para ocultar algo, avisar a Carlos (es su copy real).
- 2026-11-30: Promo 15s nuevo = copiar render.py de C:\Dinotask\tutorial\promo\v2 como base (celular 3D, transiciones) y cambiar solo tomas, textos y tarjeta: sale en una sesion. Cada app con su propia musica sintetizada (no reusar el tema infantil de DinoTask).
- 2026-11-30: Tapar una linea que aparece a mitad de toma: hallar el cuadro exacto por diferencia de pixeles; mirar 1 cuadro/s deja colar texto. Extraer cada tramo de un clip a su propia carpeta de cuadros.
- 2026-12-10: ffmpeg 9 ya no acepta -filter_complex_script (usar -/filter_complex archivo) ni -vsync. Zoom suave sin Remotion: scale=eval=frame + crop con x,y en funcion de t. Subtitulos sin whisper: silencedetect; mejor transcribir con VoiceStudio (/elevenlabs/v1/speech-to-text).
- 2026-12-11: Comprimir una escena con un reloj interno escalado (g=(f-S)*3) en vez de reescribir cada tiempo; los springs siguen bien.
- 2026-12-11: Morph tarjeta->adorno: primero redondear a circulo, luego viajar, con salidas escalonadas (0/3/6 frames).
- 2026-12-11: Subtitulos: omitir palabras que ya estan como texto gigante en ese instante; quitar etiquetas que ocupen el tercio inferior.
