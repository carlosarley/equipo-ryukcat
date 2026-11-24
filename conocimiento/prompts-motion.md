# Metodo de motion graphics con Claude (biblioteca del animador)

Aprendido de prompt-motion.com, leida COMPLETA el 24-nov-2026: 242 videos hechos con Claude Opus y sus prompts, las 6 guias del sitio (que analizan los 233 prompts) y sus 2 plantillas. Referencia interna; lo que hagamos no lleva credito.
Lo usan: animador (principal), creativo, guionista, disenador. Plantillas listas para copiar: conocimiento/plantillas-motion.md. Estilos visuales: conocimiento/estilos-animacion.md.

## 1. La leccion principal (con datos)
- El prompt mas copiado ("haz un showreel de 15 s, go all out", 26 palabras) se uso 46 veces: resultados de 0 a 17.000 likes, mediana 5. Un prompt corto deja todas las decisiones al azar.
- Los prompts de mas de 100 palabras: mediana 56 likes, contra 5 de los cortos. No por ser largos, sino porque deciden lo que el corto deja al azar.
- El esfuerzo maximo NO compensa un prompt vago (6 de esos 46 usaron esfuerzo maximo y quedaron en ambos extremos).
- Ningun prompt corto bueno es "vago": los cortos que funcionan dan una ESTRUCTURA (un proceso con inicio y fin, o una lista de escenas).

## 2. Las 5 piezas de un prompt fuerte (siempre)
1. UN CONCEPTO. Una idea que une todo: "una sola forma que nunca corta y se transforma en cada estado de la UI", "el punto naranja conecta todas las escenas", "CAOS -> CONTROL -> CLARIDAD -> MARCA". Sin concepto, Claude hace un tour de efectos.
2. LISTA DE PROHIBIDOS. Una linea de 5-9 cosas + "nada que parezca plantilla". Decir que hacer en su lugar.
3. TIEMPO CON RITMO. Tempo y compases ("120 BPM, 7 compases, algo pasa en cada golpe") en vez de "dinamico". Cortes en golpes o medios golpes.
4. METODO DE CONSTRUCCION. Como se renderiza, no solo que se ve (ver seccion 5). Sin esto Claude elige distinto cada vez.
5. PASO DE REVISION. "Antes del render completo, renderiza un cuadro por golpe, miralos y arregla lo apretado, vacio, encimado o ilegible".

Estructura en bloques que usan los mejores (copiar este esqueleto):
<inputs> que pedir al usuario antes de empezar + valores por defecto si no responde.
<direction> formato, paleta, tipografia, lenguaje de camara, concepto, Prohibido.
<structure> escenas o compases con tiempos.
<build> como construir y renderizar, numerado.
<gotchas> trampas conocidas.
<start> que mostrar antes de construir (concepto, storyboard en tabla de golpes, 4 stills) y cuando esperar aprobacion.

## 3. Lista de prohibidos (lo que delata "hecho por IA")
Mas prohibidos en los mejores prompts: brillos/neon, "nada que parezca plantilla", explosiones de particulas, pausas largas o tiempo muerto (>0.5-1 s sin motivo), crossfades/fundidos, easing con rebote (springs con overshoot minimo, <2%), degradados genericos, efectos 3D gratuitos, stock footage o kits de UI de stock, textos y marcos en las esquinas (HUD falso, timecodes, etiquetas), Math.random, ondas de choque, RGB split, camera shake, lens flares, suelos de cuadricula, fondos que parpadean, glassmorphism en todo, objeto girando lento como unica idea, palabras de animador en pantalla ("easing", "stagger").
Regla madre: "nada de movimiento que no salga de un elemento que ya esta en pantalla". Si una explosion no viene de algo ni va a algo, es relleno.
Como escribirla: empezar con los clasicos, agregar lo que salio mal en la primera prueba, decir la alternativa ("sin crossfades: cada escena nace de la anterior"), cerrar con "nada que parezca plantilla".

## 4. Direccion de arte que funciona
- Una tipografia (Geist, Inter o una display de Google Fonts), maximo 3 colores + blanco y negro, UN acento usado con significado (no en todo). Colores en HEX.
- Una sola lenguaje de camara: un movimiento con nombre por plano (dolly, crane, push-in, pan, rack focus), con easing; nunca zoom in y zoom out seguidos; nunca dos movimientos a la vez; zoom interpolado en escala logaritmica.
- Transiciones por objeto compartido (lo mas importante): "una linea del grafico se vuelve el borde del documento", "el boton se expande en la pagina", "el punto se vuelve la letra i". El espectador debe pensar "claro, la escena siguiente salio de esa".
- Un color que inunda el cuadro desde un objeto y se contrae en el siguiente (flood): debe pasar las 4 esquinas y durar ~0.3-0.35 s, si no parece un flash.
- Un cursor real (flecha macOS) que hace clics, arrastres y long-press le da realidad a cualquier video de producto.
- Texto: entra desde una linea de mascara; el viejo sale ANTES de que entre el nuevo (tiempos separados de entrada y salida).
- Menos texto: 3-4 palabras por pantalla, legible en celular (>=32 px a 1080p), un elemento foco que ocupe >=50-60 % del ancho.
- Primer 1-1.5 s ya impactante; nada de intro de logo de 5 s. Ultimo cuadro = primero si es loop.
- "Prefiero 3 momentos extraordinarios que 10 animaciones mediocres." "La confianza visual viene de la contencion."
- Producto real: inspeccionar el repo/web real, usar pantallas, colores, fuentes y logo reales (trazar el logo a SVG), no inventar funciones ni cifras; datos de demo claramente ficticios.

## 5. Metodo de construccion (compatible con HyperFrames)
- Un archivo HTML; todo estilo calculado desde el tiempo dentro de seek(t): sin transiciones CSS, sin timers, sin estado entre cuadros, sin Math.random (semillas). Asi cada cuadro se puede renderizar suelto. HyperFrames ya trabaja asi: usar su skill y su registry (bloques ya hechos, ej. colorama-wipe) antes de construir a mano.
- Springs de forma cerrada (respuesta al escalon). Un valor que cambia de objetivo muchas veces = suma de un spring por cambio (sigue siendo funcion pura del tiempo).
- Dos bordes de un indicador con springs distintos = el borde delantero se estira (efecto liquido).
- Arrastres: mientras se sostiene, el valor sale de la posicion del cursor; al soltar, spring desde donde quedo.
- Camara: un solo transform en un contenedor "mundo", con pistas [tiempo, zoom, x, y].
- Motion blur: renderizar 3-8 sub-cuadros por cuadro y mezclarlos (ffmpeg tmix). 4 deja "fantasmas" en movimientos rapidos: usar 8 y moverlo mas lento. El blur sigue la velocidad y direccion.
- Video real dentro: re-encodear todo intra (ffmpeg -g 1) o extraer JPGs a 30 fps; esperar 'seeked'/decode antes de dibujar.
- 3D: Three.js con MeshPhysicalMaterial, entorno PMREM (RoomEnvironment), sombras suaves, tone mapping ACES, niebla, luz key/fill/rim; camara de cine, no orbit controls; modo ?render con todo desde el tiempo. Trampas: shadow bias (rayas), planos near/far ajustados (parpadeo), sembrar todo random.
- Explicativos de matematica: Manim. Remotion solo si el producto ya es React (revisar su licencia comercial). Para todo lo demas: HyperFrames.
- Formato: decirlo SIEMPRE (9:16 1080x1920 para Reels/Shorts/TikTok; 16:9 1920x1080; 1:1 1080 o 1440). Si hay version vertical, recomponerla, no recortar.

## 6. Sonido
- Analizar la cancion (tempo, grilla de golpes, el drop) y empezar en un downbeat; el momento clave cae en el drop.
- Cada efecto colocado por su PICO medido, no por el inicio del archivo. Un efecto por evento (clic, tecla, whoosh, impacto en el drop y en el logo). Efectos mas bajos que la musica.
- Voz: musica por debajo (sidechain), voz ~9 dB sobre la musica; master a -14 LUFS, pico -1/-2 dBTP.
- Licencias (regla del equipo): CC0 o dominio publico primero; Mixkit y Pixabay sirven (uso comercial sin credito); nunca musica comercial con copyright. Si no hay audio seguro, entregar el video sin musica y una hoja de cues.
- Claude NO puede oir: usar earshot para escuchar y que el usuario lo escuche con los ojos cerrados.

## 7. El ciclo planear -> revisar -> arreglar (lo que mas mejora el resultado)
1. Planear antes de construir: 3 ideas de verdad distintas con 1 still cada una, lista de assets (de donde sale cada uno; lo que falte se pregunta, no se inventa), y tabla de golpes: tiempo | en pantalla | que se mueve | transicion | POR QUE existe ese golpe. Esperar aprobacion.
2. Revisar stills antes del render: hoja de contacto (1 still del medio de cada golpe). Buscar: un foco por cuadro, texto legible, nada en las esquinas, espaciado parejo, nunca el mismo layout dos veces seguidas.
3. Revisar el movimiento: tiras con todos los cuadros de 0.3 s antes a 0.3 s despues de cada transicion; buscar "pops" de un cuadro (diferencias 3x mayores que sus vecinos); preview rapida a velocidad real.
4. Arreglar UNA cosa a la vez, nombrando el segundo exacto y lo que debe pasar: "En 18.3 s corta del boton a un chat vacio; el texto sobre el boton debe despegar, viajar al chat y crecer a su tamano". Proteger lo que funciona ("no cambies nada desde 2.9 s"). Pedir evidencia: "muestrame todos los cuadros de 18.0 a 19.0 s".
5. Guardar plan, tabla de golpes y decisiones en archivos del proyecto.

Arreglos tipicos (que decir):
- Cosas chicas flotando en cuadros vacios -> "el foco ocupa al menos 60 % del ancho; recorta en los bordes antes que achicar".
- Textos que se enciman -> "las salidas antes que las entradas".
- Escenas que solo cortan o funden -> "en [t], [elemento] sale de [A], viaja a [B] y se vuelve [su rol alli]".
- Todo se mueve al mismo tiempo -> "duraciones, retrasos y velocidades distintas por elemento; nunca staggers iguales".
- Rebote en todo -> "asentamientos suaves, sin rebote ni overshoot".
- Cosas que aparecen de la nada -> "nada aparece: crece, entra desde un borde o se revela con una mascara".
- Tirones o render distinto -> "todo desde el tiempo; sin animaciones CSS, timers ni random sin semilla".
- Cortes fuera del ritmo -> "mapea los golpes del audio primero; cada corte en golpe o medio golpe".

## 8. Costo y sesiones (ahorro de creditos)
- Un video de 30 s cuesta aprox. 14-15 USD y 1.5-2 h con Opus (precios API). 3 ideas con still: ~3 USD. Casi todo se va en arreglos.
- Cada ronda de arreglos en la misma sesion cuesta mas (5.8 -> 9.7 -> 13.5 USD): Claude relee toda la conversacion. Abrir sesion NUEVA por ronda de arreglos, leyendo el plan y decisiones desde los archivos.
- Pruebas baratas: 5-8 s, esfuerzo normal, stills antes de renderizar. Esfuerzo maximo solo para la pieza final.

## 9. Lo que Claude no puede juzgar
- El sonido (no oye): earshot + oido del usuario.
- Si el movimiento "se siente" bien: Claude distingue suave de brusco, pero no competente de excelente. El usuario mira cada render a velocidad real y describe lo que siente en terminos accionables.

## 10. Recetas por tipo de video (resumen; detalle en plantillas-motion.md)
- Lanzamiento de producto (el 40 % de la biblioteca): producto + promesa en una linea; 3-5 momentos REALES a mostrar en orden; colores HEX, una fuente, claro u oscuro; duracion + tempo + "algo cambia en cada golpe"; prohibidos; final (logo, URL o una linea).
- Explicativo: dar un PROCESO con inicio y fin ("de vaso vacio a coctel terminado, mostrando ingredientes y medidas mientras caen") o una lista de escenas ("5 escenas: el problema del cliente, que hago, como funciona en 3 pasos, una prueba, mi nombre"). Agregar: publico ("para alguien sin conocimientos de..."), ~5 s por idea, estilo, "investiga primero y no inventes cifras ni citas" (ninguno de 27 lo pedia), sonido o narracion.
- Showreel / pieza de marca: concepto nombrado en una linea ("la tinta se vuelve tipografia que se vuelve arquitectura"), cada plano hecho del anterior, mostrar rango (tipografia cinetica, morph de formas, un momento 2D->3D, un momento de datos o UI, titulo final) con tiempo igual.
- UI en movimiento: una sola forma que se transforma de estado en estado (boton -> loader -> check -> player -> slider -> toggle -> tabs -> grafica -> paleta de comandos -> toast -> boton), cursor real, springs, loop.
- Recorrido 3D de una landing: capturar la pagina con Playwright, separar piezas que se levantan, una camara continua que baja por la pagina, sube a vista cenital y se zambulle en el hero para el titulo final.
- Tipografia cinetica / frase: mensaje bloqueado palabra por palabra, roles para las palabras, mascaras derivadas de la palabra que sale, misregistro de impresion solo en golpes de impacto.
- Historia corta / cortometraje: pedir que invente la historia, duracion, sin dialogo si se quiere ("el sonido cuenta la mitad"), estilo visual concreto.
- Viralidad: un loop perfecto (ultimo cuadro = primero) y un gancho en el primer segundo.

## 11. Skills de la biblioteca a evaluar
- html-demo (demo de app en ventana tipo Mac, un solo reloj): `npx skills add MengTo/Skills --skill html-demo`. Pendiente de revisar.
- taste-skill: ya instalada.
