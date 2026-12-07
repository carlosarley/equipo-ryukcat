# VoiceStudio (voz clonada de Carlos) - guia unica

Consolidado el 7-dic-2026 desde las lecciones de director, sonidista, animador y guionista. Lo usan: sonidista, animador, guionista, director.

## Arranque y conexion
- App local en la compu de Carlos: VoiceStudio.exe. Servidor en 127.0.0.1:3900 (salud: GET /health; el backend da 503 los primeros segundos tras abrir; un 406 en GET /mcp/ = esta vivo).
- Aunque el MCP salga "failed to connect" al iniciar la sesion, suele estar arriba: hablarle por HTTP directo.
  - API: perfiles en GET /v1/audio/voices; generar con POST /v1/audio/speech {"model":"omnivoice","voice":"<nombre del perfil>"}.
  - MCP por JSON-RPC (initialize -> tools/call) con curl/python. No acepta rutas de archivo: mandar audio en base64. Cliente reutilizable: C:\Dinotask\tutorial\montaje\vs.py.
- El audio queda en %APPDATA%\OmniVoice\outputs\<audio_id>.wav.
- Perfiles: "Carlos Tamayo (clara)" id 775602d1 (ref mia2.mp3); "El grinch" e1f1e715.

## Rendimiento (CPU)
- ~200 s fijos + ~10 s por segundo de voz (≈ 4-6 min por escena de 20 s; 56 s de voz ≈ 35 min). Tutorial de 17 escenas ≈ 70 min.
- Siempre en segundo plano, frase por frase, y verificar con su tool `transcribe`.
- Cerrar VoiceStudio al terminar la voz. Nunca correrlo a la vez que el emulador de Android (memoria).

## Calidad
- Suena mas natural con frases cortas generadas aparte + pausas armadas en ffmpeg (atempo <= 1.08) que con el guion entero.
- Corta la ultima silaba sin cola: aplicar afade 0.12 s + apad 0.5 s + aecho leve. Detectar colas cortadas sin escuchar: energia de los ultimos 60 ms <= 48 dB vs ~70 dB de habla (colas.py de Tode).
- Guion para esta voz: no terminar frases en vocal (se corta); cerrar con consonante (-r, -s, -n, -l, -d). Habla ~200 palabras por minuto (no 145): estimar duracion con eso.
- Corregir narracion.json con lo grabado ANTES de generar la voz. Probar el montaje primero con voz falsa (silencio de palabras/3.2 s).
- Al cambiar la voz, verificar el MP4 final (correlacion contra el wav nuevo o escuchar), no solo la duracion: un cache viejo dejo videos con la voz anterior.
- Alternativa gratis rapida: edge-tts es-CO-SalomeNeural o en-US-BrianMultilingualNeural. Carlos prefiere su voz clonada.
