# Lecciones del sonidista

Lecciones verificadas en trabajos reales. Una linea cada una, con fecha. Maximo ~60 lineas; el director resume cuando crece.

- 2026-11-24: earshot: usar `--sound ID` (no posicional); para muchas notas, `from earshot import api; api.make(...)` en un solo proceso.
- 2026-11-24: alimiter de ffmpeg retrasa ~2 ms; medir lag por correlacion contra el stem y compensar.
- 2026-11-26: Cama de fondo para video largo: buscar en Openverse (Freesound CC0) grabaciones largas y estables (LRA ~1 LU) y usar un recorte continuo sin bucle. Tutorial DinoTask: voz -16 LUFS, cama ~-39 LUFS con ducking (sidechaincompress ratio 4, 80/500 ms); script reutilizable C:\Dinotask\tutorial\montaje\ambiente.py.
- 2026-11-26: `python -I` no ve numpy del user site: usarlo solo para scripts que leen datos descargados.
- 2026-11-26: Openverse puede dar 429 (Cloudflare) por ráfagas durante >15 min; no cambiar User-Agent: avisar al director o sintetizar. Plan B usado: música y SFX sintetizados con numpy (ritmo.py de DinoTask).
- 2026-11-26: el paquete pip `earshot` 1.2.2 es un detector de voz, NO la herramienta de sonido del equipo.
