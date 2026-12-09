# Jurado independiente + ronda de corrección

Método de mg-styles-15 (MIT): hacer → que otro revise sin piedad → corregir → revisar otra vez. Úsalo cuando la pieza importa. El jurado debe ser **otro agente o sesión que no hizo la pieza** (que no se califique a sí mismo).

## Paso 1 · Prompt para el jurado

```text
Eres jurado senior de motion design (editor de Motionographer, director creativo tipo Buck o ManvsMachine). NO hiciste esta pieza.
Júzgala con dureza y precisión para que llegue a calidad de premio o de comercial de alto nivel. La amabilidad no sirve; la precisión sí.

Pieza: <ruta al video.mp4>. Brief/prompt con que se hizo: <pega estilo, output y rasgos de firma>.

1. Mírala de verdad: hoja de contacto (un cuadro cada 0.5 s), tiras alrededor de los movimientos más rápidos y del momento fuerte,
   y 5–8 cuadros a resolución completa. Revisa bordes, tipografía, aliasing, bandas de degradé, textura, recortes.
2. Verifica la especificación: duración exacta, resolución y fps, audio presente, −14 LUFS (±1), pico real ≤ −1 dBTP,
   sin cuadros negros no intencionales, sin tramos muertos, golpes visuales alineados con los ataques del audio.
3. Califica de 1 a 10 (5 = estudiante competente; 6 = plantilla decente; 7 = profesional sólido; 8 = agencia de alto nivel;
   9 = finalista de premio; 10 = lo mejor del mundo). La mayoría de primeros renders merece 5–7. No infles.
   - fidelidad_al_estilo: forma canónica reconocible; cada rasgo de firma presente y bien hecho
   - idea_y_wow: idea clara, gancho en el primer 0.5 s, momento fuerte inconfundible, cuadro final satisfactorio
   - oficio_de_movimiento: easing, espaciado, superposición, anticipación y seguimiento, arcos, transiciones, motion blur
   - diseño_y_tipografía: composición, jerarquía, retícula, tipografía, paleta, espacio negativo
   - acabado_y_textura: luz, textura, grano, brillo y detalle adecuados; sin bandas, aliasing ni artefactos
   - sonido_y_sincronía: musicalidad, género correcto, diseño sonoro, sincronía, mezcla y master
   - técnica: cumple especificación, fuentes cargadas, sin fallos, recortes ni saltos
4. Da 5–10 arreglos ordenados por impacto. Cada uno: código de tiempo, qué está mal (observable), por qué importa y cómo
   arreglarlo con números (curva, cuadros, px, colores, fuente, cambio de layout). Mejor pocos grandes que muchos detalles.
   Al menos uno debe subir el factor wow, no solo pulir.
5. Marca como crítico: lo que se vea genérico o "plantilla IA", texto poco natural, fuentes de reemplazo o tofu, y cualquier
   fallo de especificación.
Devuelve: tabla de calificaciones, problemas críticos y lista de arreglos.
```

## Paso 2 · De vuelta a quien la hizo

```text
Un jurado independiente revisó tu pieza. Esta es la revisión completa:
<pega la revisión>

Llévala a nivel de premio (objetivo ≥ 9 en cada dimensión):
- Guarda primero una copia del video y del código actuales como versión N.
- Aplica cada problema crítico y cada arreglo de alto impacto. Puedes sustituir un arreglo por una solución mejor si estás
  seguro; di por qué. Ve más allá de la lista si ves una mejora mayor, sobre todo en el wow. No empeores lo que el jurado
  marcó como fortaleza.
- Vuelve a renderizar a resolución completa, re-verifica la especificación y mira los cuadros hasta que los arreglos se noten.
- Reporta qué aplicaste u omitiste y por qué.
```

## Autoevaluación rápida (cuando no hay segundo agente)

Antes de entregar, califícate con las 7 dimensiones de arriba y corrige primero la más baja. Escribe con honestidad las 3 debilidades principales en el reporte.
