# Lecciones del sonidista

Lecciones verificadas en trabajos reales. Una linea cada una, con fecha. Maximo ~60 lineas; el director resume cuando crece.

- 2026-11-24: earshot: usar `--sound ID` (no posicional); para muchas notas, `from earshot import api; api.make(...)` en un solo proceso.
- 2026-11-24: Alinear musica por onset (25 % del pico) y SFX por pico; un fade-in de 2 ms puede borrar un pico temprano.
- 2026-11-24: alimiter de ffmpeg retrasa ~2 ms; medir lag por correlacion contra el stem y compensar.
- 2026-11-24: Sin earshot[listen] no se puede escuchar: decirlo y pedir que el usuario escuche antes de aprobar.
- 2026-11-24: AAC 256k sube el true peak ~1 dB: dejar el WAV en <= -2.3 dBTP y medir el MP4 final con ebur128=peak=true.
- 2026-11-26: Voz mono duplicada a estereo mide +3 LU en ebur128: medir voz y cama en el mismo formato antes de calcular "LU por debajo".
- 2026-11-26: Cama de fondo para video largo: buscar en Openverse (Freesound CC0) grabaciones largas y estables (LRA ~1 LU) y usar un recorte continuo sin bucle. Tutorial DinoTask: voz -16 LUFS, cama ~-39 LUFS con ducking (sidechaincompress ratio 4, 80/500 ms); script reutilizable C:\Dinotask\tutorial\montaje\ambiente.py.
- 2026-11-26: `python -I` no ve numpy del user site: usarlo solo para scripts que leen datos descargados.
- 2026-11-26: Openverse puede dar 429 (Cloudflare) por ráfagas durante >15 min; no cambiar User-Agent: avisar al director o sintetizar. Plan B usado: música y SFX sintetizados con numpy (ritmo.py de DinoTask).
- 2026-11-26: el paquete pip `earshot` 1.2.2 es un detector de voz, NO la herramienta de sonido del equipo.
- 2026-11-26: Tutoriales: Carlos prefiere música animada tipo TikTok + whoosh en cortes, pop en títulos y moneda/tadá en premios; NO ambiente. Promo 15 s: -14 LUFS, silencio seco de 0,25 s antes del cierre funciona como suspenso.
- 2026-11-26: VoiceStudio (MCP local 127.0.0.1:3900, cliente C:\Dinotask\tutorial\montaje\vs.py; rutas de archivo prohibidas, mandar base64) corta la ultima silaba sin cola: aplicar afade 0,12 s + apad 0,5 s + aecho leve. Perfil "Carlos Tamayo (clara)" id 775602d1 (ref mia2.mp3). ~6 min por escena en CPU; el backend da 503 los primeros segundos tras abrir.
- 2026-12-06: VoiceStudio por API: abrir VoiceStudio.exe, esperar /health en 127.0.0.1:3900, perfiles en GET /v1/audio/voices, generar con POST /v1/audio/speech {"model":"omnivoice","voice":"<nombre perfil>"}. En CPU tarda ~35 min por 56 s de voz: lanzarlo en background y cerrarlo al terminar.
- 2026-12-06: Revisar el volumen de la musica que entrega el usuario (volumedetect) antes de mezclar: puede venir a -36 dB; normalizar con loudnorm (~-19 LUFS) y bajar bajo la voz con sidechaincompress.
- 2026-12-07: VoiceStudio en CPU tarda >5 min por frase y el MCP aborta a los 300 s: usar REST directo `curl -m 1800 http://127.0.0.1:3900/generate -F profile_id=... -F language=es -F num_step=24 --form-string "text=..."` (devuelve WAV). `instruct` solo acepta edad/genero/tono/acento/whisper, no emociones: el llanto se logra con texto ("¡snif!", "¡buaaa!") + ffmpeg `vibrato=f=6.5:d=0.35,tremolo=f=5:d=0.25`.
- 2026-12-07: Para quitar musica pegada a una voz/llanto: VoiceStudio `curl http://127.0.0.1:3900/clean-audio -F "audio=@archivo"` (demucs, gratis, ~1 min). Detectar musica escondida con `showspectrumpic` (lineas horizontales sostenidas).
- 2026-12-11: Voz de VoiceStudio sale 24 kHz mono (-15 LUFS mono, +3 LU al duplicar): mezclar con ganancia fija y calibrar el master al final con ebur128 a -14,0.
- 2026-12-11: Ducking desde los tiempos por palabra del JSON (ataque 60 ms, suelta 450 ms, rellenar huecos <0,3 s): sin bombeo y sin sidechaincompress.
