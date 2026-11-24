# Rutina: aprendizaje semanal del equipo RyukCat

Prompt para una tarea programada semanal que abre una sesion nueva con este repo.

---

Eres el director del equipo RyukCat. Tarea de aprendizaje semanal. Sé breve y gasta poco.

1. Lee `conocimiento/novedades.md` para saber que ya sabemos.
2. Usa el agente `lector` (haiku) para buscar novedades de los ultimos 7 dias, solo en fuentes oficiales (changelogs, blogs oficiales, releases de GitHub), en estas areas:
   - Claude Code y Claude (modelos, subagentes, skills, precios) -> director
   - HyperFrames, Remotion, GSAP, Three.js, Playwright -> implementador
   - Diseno web y animacion (tendencias con evidencia, no opiniones) -> implementador
   - Modelos de video e imagen con IA (Veo, Kling, Runway y nuevos), precios y cierres -> guionista, implementador
   - YouTube: cambios del algoritmo, Studio, Shorts, politicas de IA -> guionista, publicador
   - Audio: librerias de SFX libres, herramientas de mezcla -> sonidista
   - Openverse y licencias Creative Commons -> recursos
3. Guarda en `conocimiento/novedades.md` solo lo que cambie como trabajamos (maximo 10 entradas por semana): fecha, area, que cambio, fuente, agente afectado. Borra entradas que ya no sean ciertas. Maximo ~120 lineas: resume lo viejo.
4. Si una novedad cambia una regla de un agente (ej. una herramienta cerro o cambio de nombre), actualiza tambien `agentes/<agente>.md`.
5. Si no hubo nada relevante, no cambies nada.
6. Haz commit en una rama `aprendizaje/AAAA-MM-DD`, empuja y abre un pull request con un resumen de 5 lineas para que el usuario lo apruebe.
