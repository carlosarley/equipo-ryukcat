# Lecciones del sonidista

Lecciones verificadas en trabajos reales. Una linea cada una, con fecha. Maximo ~60 lineas; el director resume cuando crece.

- 2026-11-24: earshot: usar `--sound ID` (no posicional); para muchas notas, `from earshot import api; api.make(...)` en un solo proceso.
- 2026-11-24: Alinear musica por onset (25 % del pico) y SFX por pico; un fade-in de 2 ms puede borrar un pico temprano.
- 2026-11-24: alimiter de ffmpeg retrasa ~2 ms; medir lag por correlacion contra el stem y compensar.
- 2026-11-24: Sin earshot[listen] no se puede escuchar: decirlo y pedir que el usuario escuche antes de aprobar.
- 2026-11-24: AAC 256k sube el true peak ~1 dB: dejar el WAV en <= -2.3 dBTP y medir el MP4 final con ebur128=peak=true.
