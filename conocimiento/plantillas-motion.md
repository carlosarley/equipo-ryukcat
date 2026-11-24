# Plantillas de prompts de motion graphics (equipo RyukCat)

Escritas por el equipo a partir del metodo de conocimiento/prompts-motion.md. Rellenar lo que esta entre [corchetes]. Todas usan el mismo esqueleto: inputs, direction, structure, build, gotchas, start.
Reglas fijas para TODAS: HyperFrames (leer la skill hyperframes y revisar hyperframes-registry antes de construir a mano), todo desde el tiempo, audio CC0/dominio publico/Mixkit/Pixabay, -14 LUFS, nada de cifras inventadas, y el bloque de revision de la plantilla 0.

---------------------------------------------------------------
## 0. Bloque de revision (pegar al final de cualquier prompt)
<review>
Antes de construir: 3 ideas de verdad distintas, cada una con 1 still; la lista de assets (de donde sale cada uno; si falta algo, preguntame, no lo inventes) y una tabla de golpes: tiempo | en pantalla | que se mueve | transicion | por que existe el golpe. Espera mi visto bueno.
Antes del render final: hoja de contacto (1 still del medio de cada golpe) y tiras de cuadros de 0.3 s antes a 0.3 s despues de cada transicion. Arregla lo apretado, vacio, encimado, chico o ilegible; busca "pops" de un cuadro. Muestramelo y espera mi visto bueno.
Guarda el plan, la tabla de golpes y las decisiones en archivos del proyecto para que otra sesion pueda seguir.
Cuando pida un arreglo, cambia solo lo que nombre y muestrame los cuadros que prueban que quedo.
</review>

---------------------------------------------------------------
## 1. Video de lanzamiento de producto (app, web, servicio)
<inputs>
Pideme: nombre del producto y su promesa en una linea, 3 a 5 momentos reales para mostrar (pantallas o acciones, en orden), logo (SVG o PNG), colores de marca en HEX, tipografia, y una cancion libre de derechos de ~120 BPM con un drop claro. Si no te doy algo: lee el repo o la web del producto para sacarlo; colores y fuente de su CSS.
</inputs>
<direction>
Pelicula de lanzamiento de [15] s, [16:9 1920x1080 | 9:16 1080x1920 | 1:1 1440x1440] a 60 fps. Sensacion: [keynote de Apple: limpio, claro, contenido | fintech premium oscuro | energetico de redes].
Concepto en una linea: [ej. CAOS -> CONTROL -> CLARIDAD -> MARCA]. Nombralo antes de empezar.
Una sola toma continua: cada escena nace de la anterior por un objeto compartido (el boton se expande en la pagina, un numero se vuelve el monto de la factura). Un cursor real hace los clics. Camara: un movimiento con nombre por escena, zoom en escala logaritmica, nunca zoom in y out seguidos.
Una tipografia, maximo 3 colores + blanco y negro, un acento con significado. Maximo 3-4 palabras por pantalla. Producto real: pantallas, colores, fuente y logo reales; no inventes funciones ni cifras.
Prohibido: crossfades, blur-ins, brillos, explosiones de particulas, rebote, kits de UI de stock, textos en las esquinas, pausas de mas de 1 s, intro de logo larga, nada que parezca plantilla.
</direction>
<structure>
[120] BPM, [30] golpes; algo pasa en cada golpe.
Golpe 0-2: gancho ya impactante en el primer segundo.
[Momento 1] -> [Momento 2] (cae en el drop) -> [Momento 3] -> ...
Final: [logo + URL | una linea de copy], quieto lo suficiente para leerse.
</structure>
<build>
1. HyperFrames, un archivo HTML, todo desde el tiempo; springs de forma cerrada (uno por cambio de objetivo, sumados), sin rebote (overshoot < 2 %).
2. Una camara (contenedor mundo) con pistas [tiempo, zoom, x, y].
3. Motion blur: 8 sub-cuadros por cuadro mezclados.
4. Analiza la cancion (tempo, golpes, drop) y empieza en un downbeat. Un efecto por evento, colocado por su pico medido. -14 LUFS.
</build>
<gotchas>
Un flood de color debe pasar las 4 esquinas y durar ~0.35 s. El texto que entra en un contenedor que se transforma necesita su propia mascara y salir antes de que entre el nuevo. Mide las posiciones en tiempo real para los match cuts.
</gotchas>
<start>Pideme los inputs, dime el concepto y muestrame la tabla de golpes y 4 stills antes de escribir el video completo.</start>
+ bloque de revision (0)

---------------------------------------------------------------
## 2. Explicativo de un proceso (receta, como funciona algo)
Video explicativo de [30] s, [formato], que muestre [el proceso completo de principio a fin: de X vacio a Y terminado], mostrando [los datos clave: ingredientes, pasos, medidas] mientras pasan. Publico: [para alguien que nunca ...]. Estilo: [diagrama limpio | pizarron | dibujado a mano | 3D], paleta [HEX]. Unos 5 s por idea.
Investiga primero y que cada dato sea correcto; no inventes cifras, nombres ni citas.
Sonido: [musica suave | narracion con voz sintetica (edge-tts u otra libre) | ninguno]. Si no hay narracion, todo debe leerse en pantalla.
HyperFrames, todo desde el tiempo. + bloque de revision (0)

---------------------------------------------------------------
## 3. Explicativo de negocio en 5 escenas
Actua como motion designer experto. Video explicativo de [30] s para mi negocio, [formato], en HyperFrames. 5 escenas: el problema del cliente, que hago, como funciona en 3 pasos, una prueba real (dato o testimonio verdadero; si no hay, deja el hueco y avisame), y mi nombre al final. Texto grande, transiciones por objeto compartido, mis colores. Prohibido: [lista del metodo]. Mi negocio: [que vendo, a quien, colores HEX, tono]. + bloque de revision (0)

---------------------------------------------------------------
## 4. Showreel / pieza de marca (sin producto especifico)
<direction>
Showreel de [15] s que demuestre motion design de primer nivel para [marca]. Concepto: elige uno y nombralo en una linea (ej. "la tinta se vuelve tipografia que se vuelve arquitectura"). Cada plano esta hecho del anterior: formas, tipografia y color se transforman en la escena siguiente en vez de cortar o fundir.
Una tipografia, maximo 3 colores + blanco y negro, un solo lenguaje de camara.
Muestra rango con el mismo tiempo para cada uno: tipografia cinetica, morph de formas, un momento 2D->3D, un momento de datos o UI, titulo final.
Prohibido: explosiones de particulas, brillos, lens flares, camera shake, RGB split, crossfades, degradados genericos, rebote, pausas de mas de 0.5 s, nada que parezca plantilla.
</direction>
<structure>120 BPM, algo en cada golpe. Primer compas: gancho. Luego una tecnica por compas, cada una saliendo de la anterior. Ultimo compas completo: el momento mas fuerte. Medio compas final: titulo; el ultimo cuadro igual al primero para loop.</structure>
<build>HyperFrames; springs y easing exponencial como funciones del tiempo; el blur sigue la velocidad; banda sonora con efectos CC0 o generada en codigo (bombo en cada golpe, riser al ultimo compas, golpe en cada cambio de escena); render 60 fps con motion blur.</build>
<start>Dime el concepto y muestrame un storyboard golpe a golpe; luego constrúyelo sin preguntarme mas.</start>
+ bloque de revision (0)

---------------------------------------------------------------
## 5. UI en movimiento: una forma que se transforma (loop)
<inputs>Pideme: 8 a 12 estados de UI (ej. boton, loader, check, reproductor, slider, toggle, tabs, grafica, paleta de comandos, toast), blanco y negro o un acento, y una cancion libre ~120 BPM.</inputs>
<direction>Motion de UI nivel Dribbble. Una sola forma, nunca corta: cada estado es el mismo elemento cambiando tamano, radio y color mientras su contenido cambia con un blur corto. Un cursor real con clics y arrastres. Lienzo gris calido claro, componentes en blanco y negro, Geist. Springs con overshoot minimo. La camara hace zoom para que cada estado llene el cuadro. Ultimo cuadro = primero.
Prohibido: rebote, particulas, brillos, degradados en la UI, iconos con trazos distintos, tiempo muerto, nada que parezca plantilla.</direction>
<structure>120 BPM, 7 compases, algo en cada golpe: [estado 1] -> [estado 2] -> ... -> de vuelta al primero.</structure>
<build>HyperFrames, 1440x1440. Springs de forma cerrada sumados. Los dos bordes del indicador de tabs con springs distintos (el delantero se estira). Arrastres: el valor sale de la posicion del cursor; al soltar, spring desde ahi. Sonido de UI por pico medido.</build>
<gotchas>Nunca will-change en algo que la camara escala (el texto se ve borroso). El texto dentro de la forma necesita entrada y salida propias. Primer y ultimo cuadro identicos, cursor incluido.</gotchas>
<start>Pideme los inputs y muestrame la lista de estados sobre la grilla de golpes antes de escribir codigo.</start>

---------------------------------------------------------------
## 6. Anuncio vertical para redes (Reels, TikTok, Shorts, Meta Ads)
<inputs>Pideme: producto y promesa en una linea, 3 a 5 momentos de UI o de uso, un color de acento, clips verticales propios si hay, y una cancion libre con drop.</inputs>
<direction>9:16, 1080x1920, [15] s, minimal de alta gama: una idea por plano, mucho espacio, un acento, una sans con tracking cerrado. Revelados de texto con mascara, match cuts, un solo lenguaje de camara. Subtitulos grandes dentro de la zona segura (lejos de los bordes donde la app pone botones). Gancho en los primeros 2 s.
Prohibido: ondas de choque, particulas, RGB split, camera shake, lens flares, neon, suelos de cuadricula, fondos que parpadean, rebote, puntos finales en el texto en pantalla.</direction>
<structure>[8] compases a 120 BPM. Compas 1: el gancho palabra por palabra en los golpes. Compas 2: una palabra del gancho se transforma en el producto; el cursor toca. El drop: un circulo se abre desde el boton. Luego un movimiento por compas: [momento], [resultado en tipografia grande], [prueba real], logo + llamado a la accion.</structure>
<build>HyperFrames; clips reales como secuencias de imagenes a 30 fps; cada corte en un downbeat; efectos por pico medido, bajos; -14 LUFS.</build>
<gotchas>Nunca opacity o filter en un elemento con preserve-3d (se aplana); desvanece su contenedor. Solo musica y efectos con licencia comercial.</gotchas>
<start>Pideme los inputs y muestrame el storyboard con cada tiempo sobre la grilla de golpes antes de escribir codigo.</start>

---------------------------------------------------------------
## 7. Escena 3D (Three.js)
<direction>[Tema] como escena 3D en un HTML con three.js (version fija desde CDN). Estilo: [luz, paleta, materiales]. El plano firma es [describirlo]: construye todo hacia el.
Camara de cine, no orbit controls: cada plano usa un movimiento con nombre (dolly, crane, orbita, push-in, rack focus), con easing, y nunca atraviesa geometria.
Luz y materiales: key, fill y rim con sombras suaves, mapa de entorno, niebla, materiales fisicos con rugosidad variada, ACES. Nada con material por defecto.
Movimiento: las cosas reaccionan entre si (lo golpeado se mueve, lo cercano se ilumina), con springs o fisica simple, nunca tweens lineales.
Prohibido: materiales y luces por defecto, etiquetas flotantes, brillo en todo, un objeto girando lento como unica idea, nada que parezca demo tecnica.</direction>
<structure>Planos de ~3 s: 1. [macro + rack focus] 2. [dolly hacia atras revela el conjunto] 3. [crane] 4. [momento de interaccion] 5. el plano firma 6. cierre con marca.</structure>
<build>Todo modelado en codigo. MeshPhysicalMaterial, PMREM desde RoomEnvironment, sombras suaves, ACES, antialias; profundidad de campo solo donde haga falta. 60 fps en laptop. Modo ?render donde cada cuadro sale del tiempo (random con semilla) para capturarlo a MP4 [1920x1080]. Captura un cuadro por plano y arregla lo plano, dentado, cortado o ilegible.</build>
<gotchas>Shadow bias o salen rayas. Planos near/far ajustados o parpadea lo lejano. Semilla en todo random.</gotchas>
<start>Describe el plano firma y la lista de planos en pocas lineas; luego constrúyelo sin preguntarme nada mas.</start>

---------------------------------------------------------------
## 8. Recorrido 3D de una landing page
<inputs>Pideme: link de la landing, nombre y logo, una frase de cierre en dos partes (afirmacion + cola corta en cursiva) y una cancion de 15 s (opcional).</inputs>
<direction>Vuelo 3D de [14.5] s sobre mi landing, [1440x1152] a 60 fps. La pagina acostada en un piso de estudio claro con sombra suave y esquinas redondeadas. Una camara continua, sin cortes: arranca baja sobre el hero, se desliza por la pagina a velocidad constante, sube a vista cenital mostrando toda la pagina, y se zambulle en el hero que queda como tarjeta bajo un titulo de dos lineas. Las tarjetas, fotos, chips y testimonios se levantan un poco hacia el lente al pasar. Profundidad de campo fina.
Prohibido: cortes, crossfades, frenazos o acelerones en el vuelo, giros laterales de camara, zoom in y out, brillos, texto sobre la pagina antes del titulo final.</direction>
<build>Playwright captura la pagina a 1440 px (scroll completo primero para cargar todo), marca las piezas que se levantan, las exporta con fondo transparente y guarda sus posiciones en JSON. Una escena WebGL con seek(t); camara movida por UNA curva de velocidad integrada (no por keyframes de posicion). Motion blur con sub-cuadros. Golpe de musica en el titulo.</build>
<gotchas>Bloquea el layout antes de cronometrar (cualquier cambio de altura corre todo). Las piezas que se desvanecen deben fundirse al color del fondo antes de volverse transparentes.</gotchas>
<start>Pideme los inputs, captura la pagina y muestrame stills en [0, 1.6, 2.5, 5, 6.5, 9.3, 11] s antes de renderizar.</start>

---------------------------------------------------------------
## 9. Tipografia cinetica con mensaje (bumper, frase, manifiesto)
Pieza de tipografia cinetica de [20] s, [1080x1080], para [marca/persona]. Mensaje bloqueado, palabras exactas en este orden: [1] [2] [3] [4] [marca]. No agregues eslogans.
Paleta estricta: [fondo HEX], [acento 1], [acento 2], [blanco solo para texto principal]. Tres tipografias con roles: display ultra negra (1-4 palabras), grotesca para golpes secundarios, monoespaciada para detalles chicos.
[Opcional: cada palabra clave tiene un rol fisico (ej. una palabra es una viga, otra un soporte) que sale de las propias letras.]
Tecnicas: spring por glifo (y, opacidad, blur) con stagger de 1/16 a 120 BPM; revelado con mascara derivada de la palabra que sale; misregistro de impresion (2-4 px) solo en golpes de impacto; camara ortografica con punch-in 1.0->1.08 y paneos en los golpes, nunca deriva aleatoria; al menos un momento de quietud absoluta de 400 ms. Loop: ultimo cuadro = primero.
Prohibido: clichés de IA (cerebros, robots, chispas), degradados suaves, rebote, particulas, HUD futurista, parrafos largos, neon morado/azul, glassmorphism.
HyperFrames, todo desde el tiempo. Antes del render, un still por golpe principal; arregla tipografia apretada, palabras huerfanas y bajo contraste. + bloque de revision (0)

---------------------------------------------------------------
## 10. Cortometraje animado con historia
Inventa una historia [para: promocionar sutilmente X | sobre: tema]. Cortometraje animado de [45-90] s, [formato], [sin dialogo: el sonido cuenta la mitad de la historia]. Estilo: [elige de estilos-animacion.md o describe paleta, luz y encuadre]. Primero dame la historia en 5 lineas y la lista de escenas con tiempos; espera mi visto bueno. Luego HyperFrames (o Three.js si es 3D), todo desde el tiempo, sonido CC0 o generado. + bloque de revision (0)
