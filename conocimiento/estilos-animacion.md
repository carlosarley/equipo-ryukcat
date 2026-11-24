# Estilos de animacion con codigo (biblioteca del animador)

Fuente: "Guia ESTILO - 10 estilos de animacion con Claude", de @_mati.alvez (instagram.com/_mati.alvez), guia gratuita, nov 2026. Adaptado para HyperFrames. Referencia interna: los videos que hagamos con estas tecnicas no llevan credito.
Lo usan: animador (principal), creativo y guionista (para elegir estilo), disenador (referencias visuales).

## Formula
PROMPT BASE + [TEMA] + [BLOQUE DE ESTILO]. El tema no cambia; solo se cambia el bloque de estilo.

## Prompt base (plantilla)
Crea una animacion [vertical 9:16, 1080x1920 | horizontal 16:9, 1920x1080 | cuadrada 1:1] en un solo archivo HTML que dure [8] segundos y se repita en loop.
Tema: [TEMA].
Estilo: [BLOQUE DE ESTILO].
Que tenga: fondo con profundidad y muchos detalles, un protagonista claro en el centro, movimiento de camara suave, cosas que se muevan todo el tiempo (particulas, humo, luces) y un momento fuerte a los 2 segundos.
Todo debe depender del tiempo, sin nada al azar, para que se vea igual cada vez.

Por que funciona (y encaja con HyperFrames):
- "Todo depende del tiempo, sin azar" = animacion deterministica: se puede renderizar cuadro por cuadro sin diferencias. Es la regla de HyperFrames; usar semillas fijas si hace falta "aleatoriedad".
- "Momento fuerte a los 2 s" = gancho temprano: clave para Reels, Shorts, TikTok y anuncios.
- "Protagonista claro + fondo con profundidad + movimiento constante" evita el resultado vacio y plano.

## Los 10 bloques de estilo
1. Pixel Art 8-bit: todo en un canvas de 135x240 escalado con image-rendering: pixelated. Paleta limitada, contornos oscuros, sombras con 3-4 tonos del mismo color, cielo en bandas con tramado, estrellas que titilan, ventanas encendidas y un HUD con letra pixel (Press Start 2P).
2. Pizarron: fondo verde con textura y manchas de borrador, marco de madera y bandeja con tizas. Todo dibujado con tiza (trazos blancos irregulares con filtro SVG de turbulencia) que se dibuja solo, con flechas, formulas y anotaciones a mano (fuente Caveat).
3. Glow Sketch (boceto que brilla): fondo casi negro, lineas doradas finas con resplandor (desenfoque + merge), trazos dobles como de lapiz, rayado en las sombras, haz de luz en degradado y particulas brillantes que suben.
4. PS2 (juego de PlayStation 2): escena 3D con Three.js low poly y sombreado plano, renderizada a un tercio de la resolucion y escalada pixelada, texturas chiquitas sin suavizar, niebla, cielo de atardecer y camara que sigue al protagonista a saltitos.
5. Comic: vinetas con borde negro grueso, colores planos y saturados, trama de puntos (Ben-Day), rayos de fondo que giran, lineas de velocidad, onomatopeya grande dentro de una explosion (fuente Bangers) y una segunda vineta con personaje y globo de dialogo.
6. Flat Vector (SVG): formas planas con una sola sombra, 3 capas de ciudad con ventanas encendidas, luna grande con crateres, estrellas, nubes que se inflan y siluetas de publico abajo.
7. Minimalista lineal (estilo "Dan Koe"): fondo negro puro, lineas blancas finas de 1-2 px que se dibujan solas, personaje de palitos chiquito, piso de puntos y una frase corta en letra de maquina de escribir. Mucho espacio vacio.
8. CGI de pelicula: Three.js con materiales fisicos (pintura con clearcoat, metal), mapa de entorno, tone mapping ACES, luz calida principal y contraluz azul, piso que refleja, humo con sprites y ciudad de noche con ventanas que brillan.
9. Mundo Lego: todo armado con ladrillos en Three.js (cajas con studs cilindricos, usando InstancedMesh), placa base verde, colores de plastico brillante, sombras suaves y piezas transparentes para fuego y vidrios. (Usar como estetica de "ladrillos de juguete"; no usar la marca LEGO ni minifiguras oficiales en trabajos publicos o comerciales.)
10. 3D "que pasaria si" (estilo "ZackD Films"): 3D realista y suave, luz calida difusa con sombras blandas, bruma, materiales brillantes, colores tierra y camara cercana que se acerca lento.

Nota: los nombres de creadores (Dan Koe, ZackD Films) solo describen una estetica. No decir que el trabajo es suyo ni copiar sus personajes o piezas concretas.

## Correcciones rapidas (en lenguaje normal, sobre el mismo archivo)
- Se ve vacio o plano -> "agrega el triple de detalles al fondo: luces, texturas y cosas chiquitas que se muevan".
- Estilos 3D no cargan -> usar Three.js desde un CDN con version fija y revisar la consola.
- Mezclar estilos -> pegar los dos bloques y decir cual manda: "base Comic con iluminacion CGI".
- Ajustes de ritmo -> "mas lento", "que la camara se acerque mas", "mas detalle en el fondo".

## Pasarlo a video
- Rapido (borrador): grabar la pantalla completa (Windows: Win + Alt + R; Mac: Cmd + Shift + 5).
- Final (siempre para entregar): HyperFrames, render cuadro por cuadro: `npx hyperframes render . -o animacion.mp4` (1080x1920 a 30 fps para vertical). Leer antes la skill hyperframes.
