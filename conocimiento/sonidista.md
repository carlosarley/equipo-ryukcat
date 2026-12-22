# Lecciones del sonidista

Lecciones verificadas en trabajos reales. Una linea cada una, con fecha. Maximo ~60 lineas; el director resume cuando crece.

- 2026-11-24: earshot: usar `--sound ID` (no posicional); para muchas notas, `from earshot import api; api.make(...)` en un solo proceso.
- 2026-11-24: alimiter de ffmpeg retrasa ~2 ms; medir lag por correlacion contra el stem y compensar.
- 2026-11-26: Cama de fondo para video largo: buscar en Openverse (Freesound CC0) grabaciones largas y estables (LRA ~1 LU) y usar un recorte continuo sin bucle. Tutorial DinoTask: voz -16 LUFS, cama ~-39 LUFS con ducking (sidechaincompress ratio 4, 80/500 ms); script reutilizable C:\Dinotask\tutorial\montaje\ambiente.py.
- 2026-11-26: `python -I` no ve numpy del user site: usarlo solo para scripts que leen datos descargados.
- 2026-11-26: Openverse puede dar 429 (Cloudflare) por ráfagas durante >15 min; no cambiar User-Agent: avisar al director o sintetizar. Plan B usado: música y SFX sintetizados con numpy (ritmo.py de DinoTask).
- 2026-11-26: el paquete pip `earshot` 1.2.2 es un detector de voz, NO la herramienta de sonido del equipo.
- 2026-12-07: VoiceStudio en CPU tarda >5 min por frase y el MCP aborta a los 300 s: usar REST directo `curl -m 1800 http://127.0.0.1:3900/generate -F profile_id=... -F language=es -F num_step=24 --form-string "text=..."` (devuelve WAV). `instruct` solo acepta edad/genero/tono/acento/whisper, no emociones: el llanto se logra con texto ("¡snif!", "¡buaaa!") + ffmpeg `vibrato=f=6.5:d=0.35,tremolo=f=5:d=0.25`.
- 2026-12-07: Para quitar musica pegada a una voz/llanto: VoiceStudio `curl http://127.0.0.1:3900/clean-audio -F "audio=@archivo"` (demucs, gratis, ~1 min). Detectar musica escondida con `showspectrumpic` (lineas horizontales sostenidas).
- 2026-12-11: Voz de VoiceStudio sale 24 kHz mono (-15 LUFS mono, +3 LU al duplicar): mezclar con ganancia fija y calibrar el master al final con ebur128 a -14,0.
- 2026-12-11: Ducking desde los tiempos por palabra del JSON (ataque 60 ms, suelta 450 ms, rellenar huecos <0,3 s): sin bombeo y sin sidechaincompress.
- 2026-12-22: -14 LUFS / -1 dBTP para YouTube es costumbre del sector, no esta en una pagina oficial de YouTube: usarlo, pero no citarlo como norma oficial.
