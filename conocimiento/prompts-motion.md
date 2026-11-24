# Prompts de motion graphics (biblioteca del animador)

Fuente: prompt-motion.com, biblioteca gratuita de unos 240 videos hechos con Claude Opus (desde oct 2026), cada uno con su prompt o skill. El sitio permite copiar y usar los prompts libremente. Los videos que hagamos con ellos son nuestros y no llevan credito. Leida el 24-nov-2026 (muestra de 10 entradas).
Lo usan: animador (principal), creativo (anuncios en video), guionista y disenador.
Categorias del sitio: Product UI, Phone, Charts, Diagrams, Kinetic type, Shapes, Particles, Characters, Photos, Music, Code.
Para nuevas ideas: buscar ahi por categoria y adaptar (prompt-motion.com/customize reescribe un prompt segun objetivo, formato y colores).

## Lo que ensena la biblioteca
1. Los prompts que mejor salen son CORTOS y de intencion, no de especificacion. La calidad la ponen el modelo (Opus), el esfuerzo alto o maximo y la herramienta (HyperFrames, Remotion, Three.js, HTML/SVG).
2. Dar una vara de calidad y permiso para lucirse: "go all out", "como si fuera tu showreel", "lo mas detallado posible, tomate tu tiempo, usa cualquier tecnica".
3. Una idea con giro vale mas que una lista de efectos: "explica X donde cada explicacion tiene un estilo de video radicalmente distinto; autorreferente, ingenioso y rapido".
4. Escena + atmosfera + referencia estetica en una linea: "4 estaciones pasando por la ventana de un tren, vagon acogedor, taza de cafe en la mesa, estilo [pelicula de estetica simetrica y pastel]".
5. Fijar la tecnica cuando importa: "nivel Blender profesional, pero hecho con Three.js, no con Blender".
6. Musica como estructura: "sincronizado al ritmo, cambia de escena con la musica, los objetos se encienden en cada golpe, con algo de humor".
7. Para trabajo repetible, una SKILL en vez de un prompt (ej. un estilo de demo de producto que siempre sale igual).

## Plantillas listas (adaptadas al equipo; agregar siempre formato, duracion y marca)
- Showreel / intro de marca: "Haz un video de motion graphics dinamico de [15] s que muestre [la marca / el producto] como si fuera el showreel de un motion designer increible. Lucete. Formato [9:16 | 16:9], colores de marca [hex], logo al final."
- Explicativo con giro: "Un video que explique [concepto] donde cada explicacion use un estilo visual radicalmente distinto. Que sea ingenioso, autorreferente y rapido. [duracion], [formato]."
- Escena de atmosfera: "[escena concreta], [detalles que la hacen acogedora o tensa], estilo [referencia estetica descrita en palabras: paleta, encuadre, luz]. Loop de [8] s."
- Ritmo musical: "Animacion 3D en Three.js sincronizada a [musica / BPM]: [protagonista] cae y rebota por la escena, cada golpe ilumina un objeto, cambia de escena en cada seccion, con un toque de humor. Calidad de Blender profesional."
- Demo de app (Product UI): "Demo animada de [app]: una ventana tipo Mac que recorre la app paso a paso [pasos], todo controlado por un solo reloj para que se repita en loop, se pueda adelantar y congelar en cualquier paso."
- Datos (Charts): "Video de [10] s que cuente [dato principal] con una grafica que se construye sola, numeros que cuentan hacia arriba y un remate final con la cifra clave. Colores de marca."

## Reglas del equipo al usar estas ideas
- Primero el prompt corto de intencion; si el resultado no convence, corregir en lenguaje normal sobre el mismo archivo ("mas detalle en el fondo", "mas lento").
- Siempre deterministico (todo depende del tiempo, sin azar sin semilla) para renderizar con HyperFrames cuadro por cuadro.
- Esfuerzo alto o maximo solo para piezas finales o importantes: gasta mucho. Para pruebas, esfuerzo normal y 5-8 s.
- Referencias de peliculas o creadores = describir la estetica (paleta, luz, encuadre). Nunca recrear personajes, escenas concretas ni marcas de otros (ej. no "la pelea aerea de [pelicula]") en trabajos publicos o comerciales.
- Combinar con conocimiento/estilos-animacion.md: tema + bloque de estilo + plantilla de aqui.

## Ejemplos reales vistos (solo referencia interna para buscarlos)
- "Claude motion designer showreel": @stephanlivera (Opus, esfuerzo maximo) y @tequilafunks (con Remotion), mismo prompt de showreel de 15 s. Kiran (@sudo_kiran) solo escribio "Go all out."
- "Recursion explained in genres": @emollick. Explicativo donde cada parte cambia de genero visual.
- "Four seasons train window": @itsolelehmann. Escena de atmosfera con referencia estetica.
- "Beat-synced bouncing 3D ball": @Gorden_Sun. Three.js sincronizado a musica, nivel Blender.
- "Pelican riding a bicycle": @AxtonLiu. Pedir "lo mas complejo y fino posible, sin apuro, cualquier tecnica".
- Skill "HTML app demo": @MengTo (`npx skills add MengTo/Skills --skill html-demo`). Demo de app en ventana tipo Mac con un solo reloj. Pendiente de evaluar para instalar.
- Skill taste-skill (@LexnLin): ya instalada en el equipo.
