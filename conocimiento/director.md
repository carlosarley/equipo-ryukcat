# Lecciones del director

Lecciones verificadas en trabajos reales. Una linea cada una, con fecha. Maximo ~60 lineas; el director resume cuando crece.

- 2026-11-24: Los subagentes no pueden lanzar otros subagentes; el director tiene que ser la sesion principal.
- 2026-11-24: Desde una sesion en la nube no se pueden crear repos nuevos en GitHub; el usuario los crea y luego se conectan.
- 2026-11-24: El usuario NO quiere dar creditos de cortesia. Solo los que exige la licencia (CC BY / BY-SA). Preferir CC0 y dominio publico; registro interno en licencias.md.
- 2026-11-24: Video de 30 s con Opus ~14-15 USD y 1.5-2 h; casi todo en arreglos. Abrir sesion nueva por ronda de arreglos y guardar plan y decisiones en archivos.
- 2026-11-24: Primer anuncio completo (A WhatsApp 15 s): flujo lector -> creativo (3 conceptos) -> animador (stills) -> usuario elige -> animador + sonidista en paralelo -> revision -> ronda de arreglos con agentes nuevos -> revisor. Funciono. Licencias.md debe incluir tambien fuentes y librerias.
- 2026-11-25: no dejar al tester (haiku) con Monitor de builds largos: manda avisos vacios en bucle; pedirle builds en background sin monitor, o probar yo.
- 2026-11-25: tras builds o pruebas, cerrar demonios de Gradle/Kotlin, emuladores de Firebase (puerto 9000) y Supabase local: dejaron 5 GB ocupados.
- 2026-11-25: con mas de 5 agentes en paralelo se agoto el limite de 5 h; trabajar por tandas de 3-5 y proyecto por proyecto (pedido de Carlos).
- 2026-11-25: claude-security solo corre en la sesion principal con Dynamic workflows; el revisor audita bien con security-review y el implementador arregla con tests.
- 2026-11-25: Supabase CLI en agente pide --yes para db push y functions deploy en prod: pedir confirmacion explicita a Carlos antes; respaldar con 'db dump --linked' (datos y esquema) a ~/.secrets/<app>/respaldos.
- 2026-11-25: antes de commitear, revisar git status: si los cambios del agente se mezclan con trabajo sin commit de Carlos en los mismos archivos, no commitear y avisar.
- 2026-11-25: Router ETB Nokia G-2425G-A (192.168.0.1): entrar con Playwright (login cifra en JS). Guardar UN cambio por vez: si se mandan varios juntos el router ignora todos. MU-MIMO bloqueado por ETB.
- 2026-11-26: tutoriales de apps = grabar app real en emulador (adb screenrecord por escena, show_touches, modo demo SystemUI) contra emuladores locales; voz edge-tts es-CO-SalomeNeural (gratis); montaje ffmpeg+ASS. Grabar con 1 agente toma ~2.5 h: pedir NOTAS.md en archivo porque el reporte final puede perderse.
- 2026-11-26: pedir al grabador que revise TODAS las hojas; quedaron 3 escenas con imagen distinta a la voz (E17, E18, E20 DinoTask).
- 2026-11-26: tutoriales de apps en serie (Dino -> Clase -> Cario -> Tode), plan y estado en Documents\01 Proyectos IA\_notas\tutoriales-apps.md; un sonidista solo hace la cama ambiente en ~13 min.
- 2026-11-26: Carlos prefiere su voz clonada (VoiceStudio) sobre las TTS; Brian (edge-tts en-US-BrianMultilingualNeural) es la alternativa gratis rapida. Tutorial con su voz: script reanudable montaje\todo_carlos.sh (~2-2,5 h).
- 2026-11-26: montar.py de DinoTask reutilizaba salida/voz-normalizada.flac en cache y sfx-dinotask.json tenia tiempos de escena fijos: al cambiar la voz salian videos con la voz VIEJA. Arreglado (siempre regenera + recalcular 'escenas' desde PLAN). Al cambiar voz: verificar el MP4 final (correlacion contra el wav nuevo o escuchar), no solo la duracion.
- 2026-11-26: Entregables de video: copiar finales a Documents\03 Marketing\<App>\Videos\<Tipo>\ con nombre '<App> - <Tipo> - <Formato>.mp4' + LEEME.txt; trabajo en <app>\tutorial\, viejos en versiones-anteriores\ (pedido de Carlos).
- 2026-11-26: Ante un fallo en el celular de Carlos, pedir USB + adb desde el primer intento en vez de adivinar (Tode Pro: 3 rondas perdidas).
- 2026-11-26: Cerrar SIEMPRE el emulador de Android (adb emu kill) apenas termine la grabacion: quedo abierto (3 GB) junto a VoiceStudio (3,7 GB) y Claude Code mato los procesos de fondo por falta de memoria.
- 2026-11-27: Tutorial de app = lector (mapa + qué ocultar) → guionista → implementador (backend local + seed demo + grabar, mismo agente con SendMessage) → voz (voz_carlos.py, VoiceStudio en 127.0.0.1:3900, 406 en GET = vivo) → animador (reusar montaje de Clase). Montar en paralelo con la voz.
- 2026-11-29: Carlos pide liberar memoria SIEMPRE: al terminar cada fase cerrar lo que ya no se usa (gradlew --stop + daemon Kotlin tras compilar, VoiceStudio tras la voz, emulador/Supabase/Docker al terminar de grabar). No correr emulador y VoiceStudio a la vez.
- 2026-11-29: Promo RyukCat: Carlos decide sin precios, sin testimonios, sin 'Google Play' y sin decir 'IA' (el bot de la web no usa IA). Falta ~/.claude/youtube/voice.md.
- 2026-11-29: Tutorial de app: 1 animador graba las dos apps reanudandolo con SendMessage (reutiliza scripts); voz+montaje con un animador nuevo. Corregir narracion.json con lo grabado ANTES de la voz.
- 2026-11-30: Dos promos en paralelo (un animador por app) funcionan bien; avisar de entrada que no reusen musica de otra marca y revisar la hoja de contacto antes de dar por listo.
- 2026-12-05: Si un .txt del Bloc de notas esta vacio en disco, el texto suele estar en pestanas sin guardar: %LOCALAPPDATA%\Packages\Microsoft.WindowsNotepad_8wekyb3d8bbwe\LocalState\TabState\*.bin (UTF-16). Elegir la pestana que encaje con los videos, no la primera.
- 2026-12-05: VoiceStudio MCP (127.0.0.1:3900/mcp/) puede estar caido al iniciar la sesion y abrir despues: hablarle por HTTP JSON-RPC directo. En CPU tarda ~6 min por frase (steps 16): dividir el guion en frases y correr en segundo plano. El audio queda en %APPDATA%\OmniVoice\outputs\<audio_id>.wav. Voz "El grinch" = perfil e1f1e715.
- 2026-12-06: Si el MCP de VoiceStudio sale "failed to connect" al iniciar, igual suele estar arriba (127.0.0.1:3900/mcp/): hablarle por JSON-RPC con curl/python (initialize -> tools/call). En CPU tarda ~200 s fijos + ~10 s por segundo de voz: generar frase por frase en segundo plano y verificar con su tool `transcribe`.
- 2026-12-06: Voz clonada suena mas natural con frases cortas generadas aparte + pausas armadas en ffmpeg (atempo <=1.08) que con el guion entero de una vez.
- 2026-12-07: Antes de unir videos, revisar huecos en el audio (`ffprobe -select_streams a -show_entries packet=pts_time` y saltos >0,1 s). El "Grinch - Salida" (salida de grinch/trabajo) habia perdido ~7 s de voz al armarse; se arreglo reponiendo voz-grinch.wav a los 2,5 s. Al unir, usar aresample=async=1 para no desfasar.
- 2026-12-07: VoiceStudio: `instruct` solo acepta su vocabulario (male, whisper, low pitch...; "excited" da error 400). Respuesta trae el audio en `wav_base64`; `transcribe` rechaza rutas (falta OMNIVOICE_MCP_BASE_PATH): mandar audio_base64.
