# Lecciones del revisor

Lecciones verificadas en trabajos reales. Una linea cada una, con fecha. Maximo ~60 lineas; el director resume cuando crece.

- 2026-11-24: freezedetect da falsos positivos con pausas deliberadas de motion: mirar los cuadros antes de marcar error.
- 2026-11-24: Sincronia: comparar el primer cuadro con diferencia > 0 contra el inicio del audio (no el maximo de cambio).
- 2026-11-25: en Expo Router ocultar una pestana con href:null segun dato asincrono la hace aparecer de golpe; revisar el estado inicial del dato.
- 2026-11-25: en RTDB, validar 'monedas bajaron X' por hijo deja reusar una bajada en update() multi-ruta: amarrar compras a un contador +1.
- 2026-11-25: en Supabase, RLS filtra filas no columnas: buscar tokens/secretos en tablas con lectura publica; requireAdmin va en cada page.tsx, no solo en layout.
- 2026-11-25: un .validate no corre al borrar; create y update se revisan por separado (secuestro de documentos).
- 2026-12-10: recalcular a mano las cifras de respuestas demo contra los datos semilla encuentra incoherencias entre trazas que los tests no ven. Comparar fecha de capturas vs codigo antes de juzgar diseno.
- 2026-12-22: En videos y anuncios revisar la etiqueta de IA: solo es obligatoria en YouTube si parece real (persona, lugar o hecho); no para guion, titulos, miniaturas ni animacion claramente irreal.
