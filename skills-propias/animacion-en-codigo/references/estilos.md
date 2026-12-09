# Catálogo de estilos

Arrancar con un estilo que ya funciona pesa más que el prompt. Elige aquí y luego aplica `direccion.md`.

## Cómo elegir rápido

| Lo que piden | Empieza por |
|---|---|
| Video corto para redes, loop, 5–10 s | Bloques rápidos (abajo, sección A) |
| Motion graphics pulido, marca o producto | Prompts MG-15 (sección B) |
| Película con historia, voz, música, 30–60 s | Lemo-Opuscar, 99 estilos (sección C) |
| Personaje que actúa (emociones, gags) | Plantilla de personaje en `fuentes.md` (ClaudeAnimationBase) |
| Videoclip con letra sincronizada | Ruta karaoke en `direccion.md` §9 |
| 3D realista, producto, CGI | Three.js (sección A: CGI) o Blender (`fuentes.md` §Blender) |

Datos del corpus de ~1.100 videos hechos con Claude: los juegos tiran a 3D, los anuncios y lanzamientos a motion graphics; las paletas se dividen en dos modos, fondo oscuro neutro o claro neutro, y los anuncios usan poco color (≈18 % de píxeles saturados) frente a los videoclips (≈45 %).

---

## A. Bloques rápidos (10 estilos, un solo prompt base)

Idea de la *Guía ESTILO* de @_mati.alvez: el mismo tema en 10 estilos, cambiando solo un bloque. Plantilla:

> Haz una animación [vertical 9:16, 1080×1920 | horizontal 16:9] de [N] segundos en un único HTML, en loop. Tema: **[TEMA]**. Estilo: **[BLOQUE]**. Fondo con profundidad y mucho detalle, un protagonista claro al centro, cámara que se mueve suave, cosas moviéndose todo el tiempo (partículas, humo, luces) y un golpe fuerte a los 2 s. Todo depende del tiempo t, nada al azar sin semilla, para que salga igual cada vez.

Bloques (redactados aquí con nuestras palabras):

1. **Pixel art 8-bit** — canvas interno diminuto (p. ej. 135×240 o 320×180) escalado con `image-rendering: pixelated`; paleta corta, contornos oscuros, sombras de 3–4 tonos del mismo color, cielo en franjas con tramado, estrellas que parpadean, ventanas encendidas, HUD con fuente pixel (Press Start 2P).
2. **Pizarrón** — fondo verde con textura y manchas de borrador, marco de madera y bandeja de tizas; trazos blancos irregulares (filtro SVG `feTurbulence` + `feDisplacementMap`) que se dibujan solos, con flechas, fórmulas y notas a mano (Caveat).
3. **Boceto luminoso (glow sketch)** — fondo casi negro, líneas doradas finas con resplandor (desenfoque sumado), trazo doble tipo lápiz, rayado en las sombras, un haz de luz en degradé, chispas que suben.
4. **Videojuego de PS2** — Three.js low poly con sombreado plano, render a 1/3 de resolución y reescalado pixelado, texturas pequeñas sin filtrar, niebla, cielo de atardecer, cámara que sigue al protagonista a saltitos.
5. **Cómic** — viñetas con borde negro grueso, colores planos saturados, trama Ben-Day, rayos giratorios de fondo, líneas de velocidad, onomatopeya grande dentro de una explosión (Bangers) y una segunda viñeta con globo de diálogo.
6. **Flat vector** — SVG de formas planas con una sola sombra, tres capas de ciudad con ventanas, luna grande, nubes que se inflan, siluetas de público abajo.
7. **Minimalista (tipo Dan Koe)** — negro puro, líneas blancas de 1–2 px que se trazan solas, un personaje de palitos pequeño, piso de puntos y una frase corta en máquina de escribir; mucho vacío.
8. **CGI de película** — Three.js con materiales físicos (pintura con clearcoat, metal), mapa de entorno, tone mapping ACES, luz principal cálida + contraluz azul, piso reflectante, humo con sprites, ciudad nocturna.
9. **Mundo de bloques de juguete** — todo de ladrillos en Three.js (`InstancedMesh` de cajas con pivotes cilíndricos), placa base verde, plástico brillante, sombras suaves, piezas translúcidas para fuego y vidrio. *(Genérico: nada de marcas ni minifiguras reconocibles.)*
10. **3D suave "¿qué pasaría si…?"** — 3D realista y suave, luz cálida difusa, sombras blandas, bruma, materiales brillantes, colores tierra, cámara cercana que se acerca lento.

Mezclar: pega dos bloques y di cuál manda ("base cómic con iluminación CGI").
Si sale vacío: "triplica el detalle del fondo: luces, texturas y cosas pequeñas que se muevan". Si un estilo 3D no carga: Three.js desde CDN y revisar la consola.

---

## B. Motion graphics: 15 prompts completos (`mg-styles-15/`)

Cada archivo trae un prompt largo y probado (formato: Style · Output · Technical route · Creative seed · Signature features) con su calificación de jurado IA. Para usarlo: copia el bloque `text`, cambia **solo** el *Creative seed* (historia, marca inventada, textos, colores) y, si hace falta, el *Output* (p. ej. 1080×1920). **No toques *Signature features***: es lo que hace reconocible el estilo. Las notas de estilo están en chino; los prompts, en inglés.

| Archivo | Estilo | Ruta técnica | Nota jurado |
|---|---|---|---|
| `01-flat-vector.md` | Flat vector 2D (explainer corporativo) | SVG + GSAP, rebote `cubic-bezier(0.34,1.56,0.64,1)` | 7.6 |
| `02-line-art.md` | Línea continua | SVG `stroke-dashoffset`, cámara que sigue la punta | 7.6 |
| `03-isometric.md` | Isométrico 2.5D | Three.js ortográfica + sombras + AO | 8.0 |
| `04-3d-render.md` | 3D tipo C4D/Blender | Blender CLI (bpy → Cycles) → PNG → ffmpeg | 7.7 |
| `05-cel-boil.md` | Cel a mano, línea que hierve | Canvas pincel de ancho variable, 3–4 variantes cada 2 cuadros | 8.1 |
| `06-collage.md` | Collage / recortes | Recortes PNG (rembg), borde blanco, trama, 12 fps | — |
| `07-liquid.md` | Líquido | Shader WebGL2, metaballs SDF | 7.6 |
| `08-morph.md` | Morph de formas | SVG + flubber / MorphSVG | 7.6 |
| `09-bauhaus.md` | Geométrico Bauhaus | Retícula estricta a 120 BPM | 7.7 |
| `10-synthwave.md` | Synthwave 80s / VHS | Shader rejilla+sol, cromado, pasada VHS | 8.2 |
| `12-aurora-glass.md` | Aurora + glassmorphism | Shader degradé + refracción | 8.1 |
| `18-hanazi.md` | Rótulos de variedades (vertical) | DOM/SVG multicapa, pops con muelle | 7.6 |
| `19-paperclip.md` | Explainer de stickers con borde grueso | Lienzo gigante + cámara | 7.7 |
| `20-pixel.md` | Pixel art | 320×180 ×6 vecino más cercano | 8.1 |
| `22-hud.md` | HUD ciberpunk / FUI | Capas SVG/Canvas + holograma Three.js | 7.9 |

Licencia MIT (Vincentwei1021). Para escribir un estilo nuevo con el mismo formato: rellena Style, Output, Technical route, Creative seed (con beats por segundo) y Signature features **comprobables** ("overshoot con `cubic-bezier(...)`, escalonado de 2–4 cuadros", no "que sea elástico").

---

## C. Lemo-Opuscar: 99 estilos de película (15 categorías)

Sistema completo: dirección, partitura original, voz TTS, mezcla. Galería con demo de cada estilo: https://lemomo-ai.github.io/lemo-opuscar/ . **No copiamos sus STYLE.md** (licencia CC BY-NC); se instala como plugin y se pide por nombre (ver `fuentes.md`). Las películas que hagas con él son tuyas, también comerciales.

Pedirlo: *"Haz una película de 45 s en el estilo `watercolor` sobre …, narradora cálida en español."* ✦ = necesita generador de imágenes propio.

| Categoría | Estilo | Carpeta (para pedirlo) |
|---|---|---|
| Edit & Documentary | Caption News | `caption-news` |
| Edit & Documentary | 1920s Newsreel | `newsreel` |
| Edit & Documentary | Live Countdown Split-screen | `countdown` |
| Edit & Documentary | City Symphony | `city-symphony` |
| Edit & Documentary | Visual Investigation | `visual-investigation` |
| Edit & Documentary | Constructivist Montage | `kino-montage` |
| Edit & Documentary | Sports Telestrator | `telestrator` |
| Edit & Documentary | Broadcast News Package | `news-package` |
| Painting & Illustration | Crayon Picture Book | `crayon-book` |
| Painting & Illustration | Watercolor Brush | `watercolor` |
| Painting & Illustration | Impasto Oil Painting | `impasto` |
| Painting & Illustration | Urban Sketch · Pen & Wash | `urban-sketch` |
| Painting & Illustration | Colored-Pencil Science Illustration | `colored-pencil` |
| Sketch & Board | One-line Drawing | `one-line` |
| Sketch & Board | Whiteboard Explainer | `whiteboard` |
| Sketch & Board | Chalkboard | `chalkboard` |
| Sketch & Board | Sketchnote | `sketchnote` |
| Sketch & Board | Stick-figure Explainer | `stick-explainer` |
| Sketch & Board | Tablet Sketch Explainer | `ipad-sketch` |
| Sketch & Board | Marker on Paper | `marker-paper` |
| Traditional Crafts | Chinese Ink Wash | `ink-wash` |
| Traditional Crafts | Shadow Puppetry | `shadow-puppet` |
| Traditional Crafts | Ukiyo-e | `ukiyoe` |
| Traditional Crafts | Red Paper-cut | `papercut-red` |
| Traditional Crafts | Paper-cut Lightbox | `paper-lantern` |
| Traditional Crafts | Stained Glass | `stained-glass` |
| Traditional Crafts | Gilded Illumination | `gilded-illumination` |
| Print & Printmaking | Risograph Print | `risograph` |
| Print & Printmaking | Halftone Dossier | `halftone-dossier` |
| Print & Printmaking | Woodcut Print | `woodcut` |
| Print & Printmaking | Copperplate Engraving | `engraving` |
| Print & Printmaking | Silkscreen Travel Poster | `silkscreen-poster` |
| Print & Printmaking | Scratchboard Long Take | `printed-long-take` |
| Print & Printmaking | Pop Art | `pop-art` |
| Print & Printmaking | Vintage Engraving Collage | `vintage-collage` |
| Graphic & Type | Swiss Motion Graphics | `swiss-motion` |
| Graphic & Type | 60s Spy Title Sequence | `spy-titles` |
| Graphic & Type | Art Deco | `art-deco` |
| Graphic & Type | Pictogram Motion | `pictogram-motion` |
| Graphic & Type | Bauhaus Shapes | `bauhaus-shapes` |
| Graphic & Type | Scale Zoom Explainer | `flat-space-explainer` |
| Graphic & Type | Text Flash Cuts ✦ | `text-flash-cuts` |
| Graphic & Type | Silhouette Rhythm | `silhouette-rhythm` |
| Line Diagrams | Blueprint | `blueprint` |
| Line Diagrams | Isometric Infographic | `iso-infographic` |
| Line Diagrams | Exploded Teardown | `teardown` |
| Line Diagrams | Line-Art Cutaway | `hardcore-info` |
| Line Diagrams | Color-Coded Mechanism | `precise-mechanism` |
| Line Diagrams | Instruction Manual Art | `instruction-manual` |
| Line Diagrams | Pen Plotter | `pen-plotter` |
| Line Diagrams | Assembly-Line Diagram | `assembly-line-diagram` |
| Cartoons | 1930s Rubber Hose Cartoon | `rubber-hose` |
| Cartoons | 80s Cel Anime | `cel-anime-80s` |
| Cartoons | Sci-Fi Sitcom Toon | `scifi-toon` |
| Cartoons | Mid-century Cartoon | `midcentury-toon` |
| Cartoons | Comic History Cartoon ✦ | `comic-history` |
| Cartoons | Manga Panels ✦ | `manga-panels` |
| Games | 16-bit Pixel RPG | `pixel-rpg` |
| Games | 2.5D Pixel Art | `hd-2d` |
| Games | Microgame Frenzy | `microgame` |
| Games | Rhythm Game Show | `game-show` |
| Film & Tape | CRT ASCII Terminal | `ascii-crt` |
| Film & Tape | 1920s Silent Film | `silent-film` |
| Film & Tape | Liminal Found Footage | `backrooms` |
| Film & Tape | Scratch Film | `scratch-film` |
| Film & Tape | Double Exposure | `double-exposure` |
| Screens & Interfaces | Dark Tech Keynote | `dark-keynote` |
| Screens & Interfaces | Mascot Screencast | `living-screencast` |
| Screens & Interfaces | Sci-fi Hologram HUD | `hologram-hud` |
| Screens & Interfaces | Tabletop App Flythrough | `desktop-flythrough` |
| Screens & Interfaces | Spreadsheet Film | `spreadsheet` |
| Screens & Interfaces | 1-bit Dither | `one-bit-dither` |
| Light & Lines | Circuit Board | `circuit-board` |
| Light & Lines | Firefly Pointillism | `firefly-pointillism` |
| Light & Lines | Flow-field Wind Lines | `flow-field` |
| Light & Lines | Oscilloscope Math | `oscilloscope-math` |
| Light & Lines | Neon Tubes | `neon-tubes` |
| 3D & Miniature | Brick Toy | `brick-toy` |
| 3D & Miniature | Paper Pop-up Book | `paper-popup` |
| 3D & Miniature | Tilt-Shift Miniature | `tilt-shift` |
| 3D & Miniature | Low-poly Isometric Island | `lowpoly-island` |
| 3D & Miniature | Glass Product Render | `glass-product` |
| 3D & Miniature | Memphis Diorama | `memphis-diorama` |
| 3D & Miniature | Isometric People Scene | `isometric-picture-book` |
| 3D & Miniature | Crayon World 3D | `crayon-world` |
| Instruments & Evidence | Satellite Briefing | `satellite-briefing` |
| Instruments & Evidence | Engineering Briefing Board | `briefing-board` |
| Instruments & Evidence | LiDAR Survey | `lidar-survey` |
| Instruments & Evidence | Under the Microscope | `microscope` |
| Instruments & Evidence | Archive Light Table | `archive-lighttable` |
| Instruments & Evidence | Security X-ray | `security-xray` |
| Instruments & Evidence | Radar Sweep Documentary | `dark-documentary` |
| Instruments & Evidence | Thermal Camera | `thermal-camera` |
| Data & Maps | Data Storytelling | `dataviz` |
| Data & Maps | Projection-Mapped Model | `white-model` |
| Data & Maps | Data Physicalization | `data-physical` |
| Data & Maps | Transit Map | `transit-map` |
| Data & Maps | 3D Map Explainer | `map-explainer` |
| Data & Maps | Blob Simulation | `pip-simulation` |
