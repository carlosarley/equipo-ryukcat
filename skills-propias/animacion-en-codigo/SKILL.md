---
name: animacion-en-codigo
description: Hacer animaciones y videos en código (HTML/Canvas/SVG/Three.js/Blender) con calidad profesional - elegir estilo, dirigir, animar, sonorizar y renderizar a MP4. Úsala cuando pidan una animación, motion graphics, explainer, video para redes, loop, videoclip o película animada.
---

# Animar con Claude

La diferencia entre "una película" y "palitos" casi nunca es el prompt: es **arrancar con un estilo que ya funciona** y trabajar como un pequeño estudio (dirigir, revisar, sonorizar). Esta skill reúne lo mejor de 8 repos abiertos de animación con Claude, la guía de 10 estilos y los recursos de Blender.

## Archivos

- `references/estilos.md` — catálogo: 10 bloques rápidos, 15 prompts MG completos, 99 estilos de Lemo-Opuscar. **Léelo para elegir.**
- `references/mg-styles-15/*.md` — los 15 prompts largos de motion graphics (MIT).
- `references/direccion.md` — historia, timing, principios de animación, cámara, sonido, técnica, revisión, videoclip con karaoke, costos. **Léelo antes de escribir código.**
- `references/rubrica.md` — jurado independiente y ronda de corrección.
- `references/brief.md` — brief de producción para encargos de clientes.
- `references/fuentes.md` — repos, licencias, Blender (MCP + 94 skills), instalación.
- `references/indice-prompts-opus55.csv` — 703 prompts de videos virales indexados (buscar con grep por categoría/técnica/tema).
- `templates/base/` — `index.html` (contrato de render + vista previa con barra de tiempo) y `lib.js` (easing, `bezier`, aleatorio con semilla, ruido, muelle, pulso, planos, cámara 2D).
- `scripts/render.mjs` — HTML → MP4, fotogramas, hojas de contacto y tiras; motion blur opcional.
- `scripts/sfx.py` — efectos y música sintetizados (sin licencias de terceros) con mezclador.
- `scripts/master.py` — une video + audio a −14 LUFS / −1 dBTP y mide el resultado.

## Flujo

1. **Brief (una sola ronda de preguntas, solo si falta algo que cambie el resultado)**: tema, duración (defecto: loop de 8 s para redes; 30–60 s si es película), formato (9:16 1080×1920 para redes; 16:9 1920×1080 si no), idioma, si traen voz/música/logo/fotos y con qué derechos, y si quieren storyboard antes. Si no responden, decide con esos defectos y dilo.
2. **Elegir ruta** con `estilos.md`:
   - Corto y vistoso → bloque rápido (A) sobre `templates/base`.
   - Motion graphics de marca/producto → prompt MG-15 (B): cambia solo el *Creative seed* y el *Output*.
   - Película con historia, voz y música → Lemo-Opuscar (C) si está instalado (`/lemo-opuscar:lemo-opuscar`); si no, esta skill con `direccion.md` completo.
   - Personaje que actúa → motor de ClaudeAnimationBase con personaje propio.
   - 3D serio/producto → Three.js (CGI) o Blender vía MCP si está conectado (`fuentes.md`).
   - ¿Buscas inspiración para un tema concreto? `grep -i "<tema>" references/indice-prompts-opus55.csv`.
3. **Tratamiento escrito** (`TREATMENT.md`): logline, referentes (qué aprender / qué no copiar), paleta en hex y arco de color, planos con su porqué, **lecturas con tiempos**, mapa de cues y tabla de sonido. Ver `direccion.md` §1–3.
4. **Probar el look**: 2–3 cuadros fijos con el código real (`render.mjs <dir> --stills 0.5,2,6`), mirarlos y corregir hasta que ninguno se vea "plantilla".
5. **Construir** sobre `templates/base`: copia `index.html` y `lib.js` a la carpeta del proyecto, fija `DUR/FPS/W/H`, escribe un plano a la vez con `shots()`. Reglas duras: todo es función de `t`; semillas fijas; nada de `Date.now()`, `Math.random()` sin semilla ni estado entre cuadros; un solo mundo→pantalla; grano en ffmpeg, no en la página. Exporta los golpes en `window.EV = [{t, type}]` para el sonido.
6. **Revisar** (barato, no saltarlo): `--sheet 0:DUR:0.5`, `--strip` en cada acción y transición, recortes de caras y texto. Checklist en `direccion.md` §8.
7. **Sonido**: `mix.py` del proyecto con `sfx.py`, a partir de `window.EV` y la retícula de pulsos; al menos un silencio antes del momento fuerte.
8. **Render final**: `node <skill>/scripts/render.mjs <dir> --audio out/mix.wav` (agrega `--mb 4` si hay movimientos rápidos). Verifica duración, resolución, fps, LUFS y cuadros negros; mira el MP4 con sonido.
9. **(Si importa)** jurado independiente con `rubrica.md` usando otro agente, y una ronda de arreglos.
10. **Entregar**: el MP4 (y `poster.jpg`), el HTML fuente, `TREATMENT.md`, `CREDITS.md` (cada fuente, muestra o dato de terceros con su licencia) y un reporte breve: concepto en 2 frases, beats con tiempos, mediciones y 3 debilidades honestas. Si quieren algo para ver y compartir en el navegador, el HTML también sirve como página publicada.

## Instalación rápida del entorno (por proyecto)

```sh
npm i puppeteer-core          # en la carpeta del proyecto
pip install numpy             # para sfx.py
# ffmpeg y Chrome/Edge en el sistema; CHROME=<ruta> si no se encuentra
node <skill>/scripts/render.mjs . --sheet 0:8:0.5 --scale 0.5   # previa rápida
```

## Reglas de derechos

- Marcas, logos y personajes inventados salvo que la persona sea dueña o tenga derecho. Nada de personajes conocidos (tampoco Clawd en trabajos comerciales).
- Recursos solo CC0, dominio público, OFL, Apache, MIT o CC BY (con crédito), anotados en `CREDITS.md`.
- Los STYLE.md de Lemo-Opuscar se usan para tus películas pero no se redistribuyen; los prompts de opus-video-prompts y PDoomVideo no tienen licencia: solo referencia.
- Música de terceros solo con permiso.
