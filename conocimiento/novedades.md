# Novedades del sector

Lo actualiza la rutina semanal de aprendizaje (rutinas/aprendizaje-semanal.md). Cada entrada: fecha, area, que cambio, fuente, a que agente afecta.

## Base (de lo aprendido antes, nov 2026)
- Video IA: Sora ya no existe (API cerrada 24-sep-2026). Explorar con Veo 3.1 Lite/Fast, final con Veo 3.1 Standard; Kling 3 y Runway Gen-4.5 para escenas reales. -> guionista, animador
- Preferir video hecho con codigo (HyperFrames, Teardown, Lemo-Opuscar): gratis, editable, sin artefactos. -> animador
- NO usar: onetake (no comercial), Open Higgsfield (sin licencia), Collage B-roll (clave de pago). -> todos

## Semana 23-30 nov 2026 (rutina del 30-nov)
- SEGURIDAD React Server Components CVE-2026-126187 (RCE sin autenticar, CVSS 9.5; fuente secundaria: aviso canadiense AV26-1152, 12-nov): afecta React < 19.0.9 / 19.1.10 / 19.2.9. ryuukcat.click usa react 19.2.4 pero sale como export estatico (sin servidor RSC en produccion): riesgo bajo en prod, actualizar igual a >= 19.2.9. Revisar cualquier app Next con servidor. -> implementador, pentester
- SEGURIDAD Next.js lote nov (3-nov, secundaria): 7 avisos medios (cache, cookie HttpOnly en Edge, filtro SVG de imagenes, self-hosted). Corregido en 16.4.5 / 15.5.29. ryuukcat.click ya esta en 16.4.6. -> implementador, pentester
- SEGURIDAD Node.js (11-nov, primaria nodejs.org): 16 vulnerabilidades HTTP/2 y TLS; corregido en 22.23.5 / 24.22.3 / 26.13.1. Node 20 ya sin soporte. -> implementador
- SEGURIDAD PHP (19-nov, secundaria): 8.2.36 / 8.3.37 / 8.4.28 / 8.5.13; critico CVE-2026-129289 en PHP-FPM (reuso FastCGI). Revisar version de PHP en el panel de Hostinger (mail.php). -> implementador, pentester
- Supabase (sin verificar en primaria): adaptadores Hono/H3/Elysia/NestJS de @supabase/server se eliminan el 1-dic-2026; TLS 1.2 CBC retirado desde 10-nov. -> implementador
- Claude Code (primaria, changelog 20-25 nov): tareas programadas de hasta 30 dias, skills desde servidores MCP (beta), marketplaces se autoactualizan desde ~30-nov (opt-out "autoUpdate": false). -> director
- Google core update de noviembre (desde 10-nov, ~2 semanas): no juzgar cambios de posiciones hasta una semana despues de terminar. -> seo, analista
- Google Ads (11-nov): prohibida la IA que suplanta figuras publicas aunque se etiquete. -> creativo, revisor
- Analitica (6-16 nov, sin verificar en primaria): GA4 grupos de usuarios y ventanas de atribucion; Meta conversion matching en dispositivo; Google Ads Data Manager ya no exige hash SHA-256. -> analista
- Playwright 1.65 (5-nov, secundaria): quita Node 20, agrega onlyFailures; revisar cambios incompatibles antes de actualizar. -> tester
