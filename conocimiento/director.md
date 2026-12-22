# Lecciones del director

Lecciones verificadas en trabajos reales. Una linea cada una, con fecha. Maximo ~60 lineas; el director resume cuando crece.

- 2026-11-24: Los subagentes no pueden lanzar otros subagentes; el director tiene que ser la sesion principal.
- 2026-11-24: Desde una sesion en la nube no se pueden crear repos nuevos en GitHub; el usuario los crea y luego se conectan.
- 2026-11-24: Video de 30 s con Opus ~14-15 USD y 1.5-2 h; casi todo en arreglos. Abrir sesion nueva por ronda de arreglos y guardar plan y decisiones en archivos.
- 2026-11-24: Primer anuncio completo (A WhatsApp 15 s): flujo lector -> creativo (3 conceptos) -> animador (stills) -> usuario elige -> animador + sonidista en paralelo -> revision -> ronda de arreglos con agentes nuevos -> revisor. Funciono. Licencias.md debe incluir tambien fuentes y librerias.
- 2026-11-25: Router ETB Nokia G-2425G-A (192.168.0.1): entrar con Playwright (login cifra en JS). Guardar UN cambio por vez: si se mandan varios juntos el router ignora todos. MU-MIMO bloqueado por ETB.
- 2026-11-26: tutoriales de apps en serie (Dino -> Clase -> Cario -> Tode), plan y estado en Documents\01 Proyectos IA\_notas\tutoriales-apps.md; un sonidista solo hace la cama ambiente en ~13 min.
- 2026-12-05: Si un .txt del Bloc de notas esta vacio en disco, el texto suele estar en pestanas sin guardar: %LOCALAPPDATA%\Packages\Microsoft.WindowsNotepad_8wekyb3d8bbwe\LocalState\TabState\*.bin (UTF-16). Elegir la pestana que encaje con los videos, no la primera.
- 2026-11-30 (novedad): Claude Code ahora permite tareas programadas de hasta 30 dias y skills desde servidores MCP (beta).
- 2026-12-07 (novedad): Claude Code agrega hook Interrupt, skills en segundo plano y /plugin install <git>.
- 2026-12-07: Antes de unir videos, revisar huecos en el audio (`ffprobe -select_streams a -show_entries packet=pts_time` y saltos >0,1 s). El "Grinch - Salida" (salida de grinch/trabajo) habia perdido ~7 s de voz al armarse; se arreglo reponiendo voz-grinch.wav a los 2,5 s. Al unir, usar aresample=async=1 para no desfasar.
- 2026-12-07: VoiceStudio: `instruct` solo acepta su vocabulario (male, whisper, low pitch...; "excited" da error 400). Respuesta trae el audio en `wav_base64`; `transcribe` rechaza rutas (falta OMNIVOICE_MCP_BASE_PATH): mandar audio_base64.
- 2026-12-10: Antes de un video 'explica como implementaste X', verificar en el codigo que X existe; si no, implementarlo primero (Dashboard no tenia tool calling). Proyecto viejo: comprobar que su backend (Supabase) sigue vivo; si no, Supabase local en Docker. Carlos pide pasos secuenciales por RAM: un agente a la vez y cerrar Docker/VoiceStudio entre pasos. VoiceStudio sirve HTTP en 127.0.0.1:3900 (/v1/audio/speech) aunque el MCP este desconectado.
- 2026-12-10 (retro Marketing Ryu): mantener UN implementador reanudado con SendMessage en todo el proyecto ahorro contexto y rondas. Lanzar disenador y recursos en paralelo al implementador funciono. Error: el servidor de QA heredo la llave real de .env.local -> antes de QA/pentest dejar `ANTHROPIC_API_KEY=` vacia en .env.development.local y verificar /api/ai/status. "Subagentes" puede referirse a los de la APP, no al equipo: preguntar.
- 2026-12-10: Al configurar apps Flutter (LocalSend) editando su settings.json, solo tocar claves de texto conocidas; un bool donde va String la tumba. Verificar abriendo la app y con netstat.
- 2026-12-11: Mostrar previews en HD desde la primera ronda (la 0.25 se ve "fea" y cuesta una ronda). Preguntar el estilo con 2-3 cuadros de prueba antes de construir: personajes costaron 3 rondas y se descartaron.
- 2026-12-11: VoiceStudio 0.6 (omnivoice-gguf): el preset de rendimiento da 409 (producir.py ya lo tolera) y clonar exige perfil con transcripcion: usar "Carlos Tamayo (mejorada)".
- 2026-12-21 (novedad): Claude Code admite hasta 64 subagentes en paralelo, pero la regla de 3-5 a la vez sigue por el limite de uso.
- 2026-12-22: Modelos: dejar siempre los ALIAS (opus, sonnet, haiku) en los agentes; se actualizan solos con Claude Code. Comprobar con `claude -p ok --model <alias> --output-format json` (campo modelUsage), no de memoria.
- 2026-12-22: La rutina de los lunes deja sus lecciones en un PR: si no se integra, el equipo NO aprende (se juntaron 4 semanas). Al empezar la semana mirar `gh pr list -R carlosarley/equipo-ryukcat`, integrar el ultimo (incluye los anteriores) y correr instalar.ps1.
- 2026-12-22: Un lector puede corregir mal un aviso de seguridad: confirmar con `gh api advisories/<GHSA>` (sin barra inicial en Git Bash) antes de guardar.
- 2026-12-22: Los subagentes admiten `effort` en su encabezado (low, medium, high, xhigh, max). Opus 5.6 y Sonnet 5.6 arrancan en medium.
- 2026-12-22: instalar.ps1 leia settings.json sin UTF-8 y danaba las tildes en cada corrida (corregido). Tras instalar, comparar settings.json y CLAUDE.md con el respaldo.
