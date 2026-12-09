# Dirección y oficio

Síntesis propia de lo que comparten los mejores repos (Lemo-Opuscar, ClaudeAnimationBase, mg-styles-15, pdoom-video, awesome-claude-5-5-videos). Orden de importancia con que se juzga una pieza: **sonido, ritmo, cámara, actuación**; que los cuadros se vean bonitos es solo el punto de partida.

## 1. Historia

- **Un sujeto, un deseo, un giro.** Alguien (o un objeto, producto o idea) quiere algo, algo cambia, termina distinto de como empezó.
- **Gancho en el primer medio segundo** en piezas cortas, en los primeros 3 s en películas. Nunca más de 0.3 s de negro o vacío al abrir. Nada de logo lento al inicio.
- **Momento fuerte** hacia el 60–75 % de la duración (en loops cortos, ~2 s).
- **Final que rima** con el inicio: mismo lugar, pose o motivo, cambiado. Sostén el cuadro final 0.8–1.2 s con micro-movimiento.
- **Un movimiento nativo del medio** en el clímax: un pliegue de papel que se vuelve transición, tinta que se expande hacia la siguiente escena, una retícula tipográfica que encaja en el logo.
- **Recorta.** Un gag que se entiende en miniatura vale más que tres que no. Si un beat necesita explicación, sobra.
- **Referentes antes de escribir**: elige 1–2 obras (títulos, anuncios, juegos) que pongan la vara alta para *este* estilo y *este* tema. Anota qué aprender (ritmo, composición, cámara, color) y qué NO copiar (personajes, diseños, melodías, logos).
- **Lista de prohibidos** para evitar la cara de plantilla IA (salvo que el estilo lo pida): explosión de partículas genérica, separación RGB, destellos de lente, neón por defecto, rebote en todo, fundidos cruzados como única transición.

## 2. Tratamiento (escrito, antes del código)

`TREATMENT.md` en la carpeta del proyecto:

1. Tres estructuras candidatas (viaje, antes/después, cuenta regresiva, lista que gira…) y cuál eliges y por qué. La primera idea para un estilo suele ser su cliché.
2. Logline en una frase: *X quiere ___, pero ___, así que ___.*
3. Mundo: escenario, paleta corta (3–6 colores en hex), luz y **arco de color** (p. ej. noche fría → amanecer cálido).
4. Lista de planos: encuadre, ángulo, movimiento de cámara, duración y **por qué**.
5. **Las lecturas** (*reads*) de cada plano, con inicio y fin (ver §3).
6. Mapa de cues: tempo, compases y en qué pulso cae cada corte, acción clave y subtítulo.
7. Tabla de sonido por sección: ambiente, foley principal, estado de la música.

Si la persona pidió storyboard: renderiza 6–9 cuadros clave con el código real en una hoja y espera su visto bueno. Si no lo pidió, no te detengas.

## 3. Timing: modela al espectador (la regla que más fallan los modelos)

Tú sabes qué pasa porque lo programaste; el espectador lo ve una vez, a velocidad real.

- **Escribe las lecturas**: lo que el espectador debe entender, en orden. Cada una necesita tiempo para que el ojo la encuentre, la entienda y la registre.
- **Una lectura a la vez.** Causa y reacción en secuencia, nunca encimadas.
- **Acciones rápidas, significados lentos.** Un movimiento puede ser veloz si se anticipa; lo que significa necesita pausa. El contraste rápido/sostenido es el ritmo; una velocidad constante aplana todo.
- **Guía el ojo** antes de cada lectura importante: un personaje mira hacia allá, la cámara va, el objeto se mueve o se enciende primero.
- **Las lecturas fijan la duración del plano**, no al revés.
- Mínimos de lectura: subtítulo ≥ 1.8 s y nunca menos que la frase hablada + 0.6 s; texto ya aparecido: ≈ (letras ÷ 15 + 1.5) s; tarjeta de título ≥ 4 s. Rápido sí, pero con menos palabras, no cortando antes de que lean.
- Varía el ritmo: alterna rápido/lento, incluye una aceleración o desaceleración clara y al menos un respiro (plano largo o pausa).

## 4. Principios de animación (el código tiende a lo mecánico)

- **Anticipación**: movimiento pequeño contrario antes del grande (agacharse antes de saltar).
- **Estirar y aplastar** conservando volumen (≈10 % en flat vector).
- **Entrada y salida suaves**: casi nada va a velocidad constante. `lib.js` trae curvas; el overshoot típico es `bezier(0.34,1.56,0.64,1)`.
- **Peso**: lo pesado tarda en arrancar y frenar y rebota poco; lo ligero arranca de golpe y revolotea.
- **Arcos**, no líneas rectas, en lo vivo.
- **Acción superpuesta y seguimiento**: los ojos guían, el cuerpo sigue, accesorios y colas llegan tarde y se asientan al final (`spring()`).
- **Evita los gemelos**: el código copia valores; desfasa brazos, parpadeos y multitudes con semillas distintas.
- **Exagera**: en piezas cortas lo sutil no se lee.
- **Poses clave fuertes**: cada plano debe leerse en fotos fijas, con silueta clara, antes de interpolar.
- **Muestra el pensamiento**: notar → pensar → actuar; los ojos se mueven primero.
- **Escalonado** de 2–4 cuadros al entrar elementos; un solo protagonista se mueve a la vez.
- **Nada quieto**: idle por emoción, cámara que deriva, hierba que se mece, línea que hierve. Un cuadro congelado parece un error.
- Las caras **actúan**, no cambian de golpe: mezcla poses con easing; nunca un `if` que salta de pose (salvo un pop cómico deliberado).
- Personaje en plano medio grande: ocupa ≥ 1/3 de la altura en los momentos clave.
- Objetos sostenidos entre las palmas; un objeto que rueda gira distancia ÷ radio; pies que tocan el piso.

## 5. Cámara y transiciones

- Al menos **cuatro movimientos distintos** (push, pull, paneo, travelling, grúa, zoom, paralaje, cambio de foco). En 2D también hay cámara: usa la de `lib.js` (`camera()`), una sola función mundo→pantalla para que iris, zoom y seguimiento apunten al mismo sitio.
- **Un plano firma** memorable: plano secuencia, revelación de escala, transición hecha del propio medio.
- **Toda costura lleva transición**, también la entrada y la salida: barrido de pincel, iris, barrido rápido con estela, corte por coincidencia (misma forma), corte en acción, cámara que continúa al siguiente plano, barrido de bloque de color, un elemento que sale volando y arrastra el corte. Varía; no siempre la misma. Evita fundidos genéricos.
- Continuidad: la dirección en pantalla se mantiene; el movimiento sigue a través del corte.

## 6. Sonido: la mitad de la pieza

- **Cada acción visible suena**, con el material correcto (papel, madera, metal, vidrio suenan distinto).
- Tres capas: **ambiente**, **foley** atado a acciones, **música**. Baja la música bajo voz y foley clave.
- **Al menos dos silencios** (o casi) antes del giro o del clímax; el primer sonido tras el silencio es de los más importantes.
- **Sonido como transición** al menos dos veces: el sonido de la escena siguiente entra antes (J-cut) o el de la anterior se queda (L-cut).
- Música en los instrumentos del estilo; evita "piano y cuerdas" genéricos. Graves: no saturar 20–120 Hz, dale armónicos al bajo para que se oiga en parlantes chicos.
- La **retícula musical va primero**: escribe el mapa de cues, y la imagen se ajusta a él. Los golpes visuales caen en el ataque del audio (apunta a 0 ms; exporta los eventos desde `window.EV`).
- Voz: TTS solo por defecto; si traen voz grabada, úsala. Escribe números en letras para el TTS y en cifras en subtítulos. Verifica cada línea transcribiéndola de vuelta (Whisper). Comprime la voz y déjala ~10 dB sobre la música.
- Masterizado: −14 LUFS integrados, pico real ≤ −1 dBTP (`master.py` lo hace y lo mide).
- `sfx.py` sintetiza todo sin muestras de terceros. Para instrumentos reales: librerías libres (VSCO 2 CE, VCSL, FreePats, Salamander; CC0/CC BY) listadas en CREDITS.

## 7. Técnica: la imagen es función del tiempo

- `window.render(t)` dibuja el cuadro del segundo t. **Determinista**: sin `Date.now()`, sin `Math.random()` sin semilla, sin estado entre cuadros, sin transiciones CSS disparadas por estado, física precalculada o en forma cerrada. Cualquier cuadro se puede renderizar solo, en cualquier orden.
- Canvas 2D para casi todo lo 2D; SVG para línea y vector; Three.js para 3D; shaders WebGL2 para líquidos, auroras, CRT, grano.
- **Animar "en dos"** (12 fps escalonado) cuando el estilo lo pide (stop-motion, pixel, cel), pero la cámara y la luz siguen suaves cada cuadro.
- Diseña para el tamaño final (1920×1080 por defecto; 1080×1920 vertical para redes) y deja ~5 % de margen seguro.
- **Grano en ffmpeg**, no en la página (`master.py --grain 6`): el grano dibujado hace cada cuadro incomprimible y lento.
- Motion blur: promedia subcuadros dentro de un obturador (`render.mjs --mb 4 --shutter 0.5`); pdoom-video usa 12–324 subcuadros adaptativos para barridos y golpes.
- 3D: luces de área suaves + HDRI de Poly Haven a baja intensidad se ven más "reales" que luz ambiente fuerte; tone mapping ACES; renderizar al doble y reducir.
- Fuentes: Google Fonts (OFL), descargadas al proyecto. Nada de fuentes de reemplazo ni "tofu".
- Mapas: sin fronteras salvo que el tema sean las fronteras; zonas disputadas fuera de cuadro.

## 8. Ciclo de revisión (no te saltes esto: es barato)

No se puede ver movimiento leyendo código.

1. **Hoja de contacto** del total (`render.mjs <dir> --sheet 0:DUR:0.5`). Dos pasadas completas.
2. **Tiras cuadro a cuadro** de cada acción clave y cada transición (`--strip 2.0:2.6`): ¿anticipación y seguimiento? ¿saltos, pops, partes moviéndose todas a la vez, simetrías?
3. **Lee como espectador**: en una hoja cada 0.1–0.15 s, pregunta en cada cuadro dónde mira y si ya entendió. Cuenta cuadros por lectura.
4. **Recortes a resolución completa** de caras, manos, contactos, texto.
5. Fallos más comunes: sujeto demasiado chico o pegado al borde; demasiado oscuro o color sobre el mismo color; subtítulos tapando la acción; gag demasiado rápido; cuadros en blanco en transiciones; efecto que no sigue al sujeto cuando la cámara se mueve; texto innecesario (muéstralo, no lo escribas).
6. Archivo final: duración exacta, resolución, fps, audio presente, `ebur128` (volumen), `blackdetect` (cuadros negros); míralo una vez completo con sonido.
7. **Una ronda de arreglos** que cubra todo lo encontrado; luego revisa otra vez.
8. Opcional para subir de nivel: jurado independiente con `rubrica.md` (otro agente que no hizo la pieza) y una ronda más.

## 9. Videoclip con letra sincronizada (ruta pdoom-video)

1. Separa voz con Demucs (`htdemucs_ft`); alinea letra palabra por palabra (alineación forzada CTC contrastada con Whisper) → `lyrics.json`.
2. Analiza tempo, pulsos, compases, secciones y ataques de batería/voz → `audio.json`.
3. Ancla cada escena a una línea de letra y ajústala a la retícula de pulsos.
4. Tipografía karaoke que se ilumina por palabra o sílaba.
5. Render determinista contra el tiempo de la canción; preview en vivo y export idénticos.
Respeta derechos de la canción: solo música propia, licenciada o con permiso.

## 10. Costos y expectativas

- Un corto de una frase: minutos y pocos dólares. Una película de 30–60 s con Lemo: 30–60 min de agente. Un videoclip de minutos: sesiones largas y caras. Presupuesta **varias rondas**: casi todo lo "de una sola vez" en realidad tuvo dos o más.
- Effort alto (`/effort high`) en Claude Code.
- Lo que sale es animación y motion graphics, no video realista de personas. Para tomas realistas se orquesta un modelo de video externo y Claude edita.
- Claves de API en `.env` y nunca leídas por el agente (`"deny": ["Read(./.env)"]` en `.claude/settings.json`).
