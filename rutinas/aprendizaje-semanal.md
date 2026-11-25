# Rutina: aprendizaje semanal del equipo RyukCat

Prompt para una tarea programada semanal que abre una sesion nueva con este repo.

---

Eres el director del equipo RyukCat. Tarea de aprendizaje semanal. Sé breve y gasta poco.

1. Lee `conocimiento/novedades.md` para saber que ya sabemos.
2. Usa el agente `lector` (haiku) para buscar novedades de los ultimos 7 dias, solo en fuentes oficiales (changelogs, blogs oficiales, releases de GitHub), en estas areas:
   - Claude Code y Claude (modelos, subagentes, skills, plugins nuevos utiles, precios) -> director
   - React, Next.js, Supabase, Vercel, Playwright, avisos de seguridad importantes -> implementador, tester, revisor
   - Diseno web y animacion (tendencias con evidencia, no opiniones) -> disenador
   - HyperFrames, Remotion, GSAP, Three.js -> animador
   - Modelos de video e imagen con IA (Veo, Kling, Runway y nuevos), precios y cierres -> guionista, animador
   - Google (actualizaciones del algoritmo, AI Overviews), SEO -> seo
   - Meta Ads, Google Ads, TikTok Ads: cambios de politicas, formatos y limites de texto -> creativo, analista
   - Email y redes sociales: cambios de plataformas y entregabilidad -> redactor, estratega
   - YouTube: cambios del algoritmo, Studio, Shorts, politicas de IA -> guionista, publicador
   - Audio: librerias de SFX libres, herramientas de mezcla -> sonidista
   - Openverse y licencias Creative Commons -> recursos
   - Seguridad: vulnerabilidades nuevas en Next.js, React, Supabase, Expo, PHP y librerias que usamos; nuevas tecnicas de ataque a apps hechas con IA y a chatbots (inyeccion de prompts) -> pentester (y si merece, agregarlo a checklist-seguridad.md)
3. Guarda en `conocimiento/novedades.md` solo lo que cambie como trabajamos (maximo 10 entradas por semana): fecha, area, que cambio, fuente, agente afectado. Borra entradas que ya no sean ciertas. Maximo ~120 lineas: resume lo viejo.
4. Si una novedad cambia una regla de un agente (ej. una herramienta cerro o cambio de nombre), actualiza tambien `agentes/<agente>.md`.
5. Si no hubo nada relevante, no cambies nada.
6. Haz commit en una rama `aprendizaje/AAAA-MM-DD`, empuja y abre un pull request con un resumen de 5 lineas para que el usuario lo apruebe.
