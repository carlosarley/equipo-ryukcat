# Novedades del sector

Lo actualiza la rutina semanal de aprendizaje (rutinas/aprendizaje-semanal.md). Cada entrada: fecha, area, que cambio, fuente, a que agente afecta.

## Base (de lo aprendido antes, nov 2026)
- Video IA: Sora ya no existe (API cerrada 24-sep-2026). Explorar con Veo 3.1 Lite/Fast, final con Veo 3.1 Standard; Kling 3 y Runway Gen-4.5 para escenas reales. -> guionista, animador
- Preferir video hecho con codigo (HyperFrames, Teardown, Lemo-Opuscar): gratis, editable, sin artefactos. -> animador
- NO usar: onetake (no comercial), Open Higgsfield (sin licencia), Collage B-roll (clave de pago). -> todos

## Semana 23-30 nov 2026 (rutina del 30-nov)
- SEGURIDAD React Server Components CVE-2026-126187 (RCE sin autenticar, CVSS 9.5; fuente secundaria: aviso canadiense AV26-1152, 12-nov): afecta a los paquetes react-server-dom-webpack, -turbopack y -parcel < 19.0.9 / 19.1.10 / 19.2.9 / 19.3.1 (verificado en GHSA-xqc2-xf4c-x3h3 el 22-dic). ryuukcat.click usa react 19.2.4 pero sale como export estatico (sin servidor RSC en produccion): riesgo bajo en prod, actualizar igual a >= 19.2.9. Revisar cualquier app Next con servidor. -> implementador, pentester
- SEGURIDAD Next.js lote nov (3-nov, secundaria): 7 avisos medios (cache, cookie HttpOnly en Edge, filtro SVG de imagenes, self-hosted). Corregido en 16.4.5 / 15.5.29. ryuukcat.click ya esta en 16.4.6. -> implementador, pentester
- SEGURIDAD Node.js (11-nov, primaria nodejs.org): 16 vulnerabilidades HTTP/2 y TLS; corregido en 22.23.5 / 24.22.3 / 26.13.1. Node 20 ya sin soporte. -> implementador
- SEGURIDAD PHP (19-nov, secundaria): 8.2.36 / 8.3.37 / 8.4.28 / 8.5.13; critico CVE-2026-129289 en PHP-FPM (reuso FastCGI). Revisar version de PHP en el panel de Hostinger (mail.php). -> implementador, pentester
- Supabase (sin verificar en primaria): adaptadores Hono/H3/Elysia/NestJS de @supabase/server se eliminan el 1-dic-2026; TLS 1.2 CBC retirado desde 10-nov. -> implementador
- Claude Code (primaria, changelog 20-25 nov): tareas programadas de hasta 30 dias, skills desde servidores MCP (beta), marketplaces se autoactualizan desde ~30-nov (opt-out "autoUpdate": false). -> director
- Google core update de noviembre (desde 10-nov, ~2 semanas): no juzgar cambios de posiciones hasta una semana despues de terminar. -> seo, analista
- Google Ads (11-nov): prohibida la IA que suplanta figuras publicas aunque se etiquete. -> creativo, revisor
- Analitica (6-16 nov, sin verificar en primaria): GA4 grupos de usuarios y ventanas de atribucion; Meta conversion matching en dispositivo; Google Ads Data Manager ya no exige hash SHA-256. -> analista
- Playwright 1.65 (5-nov, secundaria): quita Node 20, agrega onlyFailures; revisar cambios incompatibles antes de actualizar. -> tester

## Semana 30-nov a 7-dic 2026 (rutina del 7-dic)
- SEGURIDAD Next.js: release de seguridad programada para el 15-dic-2026 (8 altas; linea 16.5.x; secundaria, anuncio en nextjs.org). Next 16.5.0 estable salio el 2-dic (primaria, GitHub). ryuukcat.click esta en 16.4.6: planear subir a la 16.5.x parcheada despues del 15-dic. -> implementador, pentester
- SEGURIDAD React CVE-2026-126187 (RSC): versiones corregidas 19.0.9 / 19.1.10 / 19.2.9 / 19.3.1 (advisory GHSA-xqc2-xf4c-x3h3, Critical). Fechas contradictorias entre fuentes (14-oct vs 10-nov). ryuukcat.click en 19.2.4: actualizar. -> implementador
- SEGURIDAD Node.js: release de seguridad del 9-dic-2026 (ver semana 7-14 dic para versiones). -> implementador
- SEGURIDAD npm (2-5 dic, ALTAS): tar, cross-spawn (Windows), dompurify, engine.io, websocket-driver, react-router, mongoose, @intlify/core, @convex-dev/auth. Varias son dependencias transitivas: correr `npm audit` en cada proyecto. -> implementador, pentester
- PHP 8.4: fin de soporte activo el 31-dic-2026 (secundaria); revisar version de Hostinger. -> implementador
- Claude Code 2.1.333-337 (3-4 dic): hook Interrupt, skills en segundo plano, `/plugin install <git>`, auto mode revisa mas comandos Bash. -> director
- HyperFrames 0.10.11-0.10.19 (2-7 dic): `hyperframes auto` (efectos y subtitulos a videos de cabeza parlante), preview sellado por defecto. -> animador
- Playwright 1.65.2 (1-dic): solo dependencias. -> tester
- Google: core update de diciembre preanunciado (24-nov); no juzgar posiciones hasta una semana despues de terminar. -> seo, estratega, analista

## Semana 7-14 dic 2026 (rutina del 14-dic)
- SEGURIDAD Node.js (primaria, 9-dic): 17 CVE (4 altas). Usar 22.24.0 / 24.24.0 / 26.15.0 o mas nuevas. -> implementador
- SEGURIDAD Next.js: 16.5.1 salio el 10-dic (primaria). La release de seguridad del 15-dic (ver semana 14-21 dic): al salir, subir todos los proyectos Next a esa version. -> implementador, pentester
- React: la 19.3.1 y las corregidas del CVE de RSC (19.2.9, etc.) estan publicadas desde el 14-oct (primaria, GitHub); el aviso es del 10-nov. Sin avisos nuevos. -> implementador
- npm (10-12 dic): convex / @convex-dev/auth (critico), mongodb (moderado), @circleci/mcp-server-circleci (critico). Ninguno de next, react, supabase, expo ni playwright. -> pentester
- PHP: sin release nueva; ojo que 8.5.12 (21-oct) ya corregia 2 CVE criticos de RCE: Hostinger debe estar en 8.5.13 / 8.4.28 o mas nuevo. -> implementador
- Playwright 1.66.0 (10-dic): cambios que rompen (locator.waitForFunction espera promesas, aria snapshot agrega [required], path de cookies con url). Revisar tests al actualizar. -> tester
- Claude Code 2.1.339-2.1.346 (7-11 dic): subagentes no suben a un modelo mas caro sin pedirlo; sandbox no lee credenciales SSH/nube por defecto; auto mode revisa scripts de hooks. -> director
- HyperFrames 0.10.34-0.10.43 (11-14 dic): policy meta tag para check/auto, snapshot --elements, soporte Chrome 160. -> animador
- Expo 59.0.1 / 58.1.3 (12-dic, parches). -> implementador
- Openverse API api-2026.12.14 (14-dic): Django 6, vistas async; sin cambios de licencias. -> recursos
- Google: core update de diciembre preanunciado, sin fecha de inicio confirmada al 8-dic; tambien un spam update (secundaria). -> seo

## Semana 14-21 dic 2026 (rutina del 21-dic)
- SEGURIDAD Next.js 16.5.2 (15-dic, primaria): corrige 8 avisos (5 altos, 3 moderados: XSS en prefetch, bypass de middleware, cache). Usar 16.5.3 (17-dic, Latest). Linea 15: 15.5.31. No hay parche para 16.4.x: subir a 16.5.3. ryukcat.click ya esta en 16.5.3 (22-dic). -> implementador, pentester
- SEGURIDAD Node.js 26.15.1 (17-dic): CVE-2026-143945 CRITICO en JSON.parse (solo linea 26; Node 22 y 24 no afectados). Linea 22: >= 22.24.0. -> implementador
- SEGURIDAD PHP (17-dic): releases de seguridad 8.5.14 / 8.4.29 / 8.3.38 / 8.2.37 / 8.6.1. Hostinger debe estar en estas o mas nuevas. -> implementador
- supabase/studio Docker (4-dic, alta): solo si hay Supabase self-hosted. -> pentester
- Expo 59.0.5 (18-dic): react-native-webview 17.1 solo Fabric, exige RN 0.80+ (sin Legacy Architecture). supabase-js 2.120.1 sin cambios que rompan. -> implementador
- Playwright 1.66.1 (18-dic): solo correcciones. -> tester
- Claude Code 2.1.347-2.1.353 (14-18 dic): hasta 64 subagentes en paralelo; CLAUDE_CONFIG_DIR ya no carga ~/.claude (cambio que rompe); un hook SubagentStop puede bloquear un reporte; Opus 4.1 con aviso de retiro. -> director
- HyperFrames 0.10.58 (20-dic): en render en la nube (Cloud Run) la red de las paginas queda restringida por defecto (PRODUCER_RESTRICT_PAGE_NETWORK=false para abrirla); check lee videos de telefono. -> animador
- Google: core update de diciembre del 2 al 18-dic y spam update 8-9 dic (secundaria). Evaluar posiciones desde ~25-dic. -> seo, analista
- Google Ads: actualizacion de politica de salud (OTC) para enero 2027 (secundaria). -> creativo

## Estudio del 22-dic 2026 (en la compu, verificado en fuentes oficiales salvo que diga lo contrario)
- MODELOS: Opus 5.6 y Sonnet 5.6 salieron el 21-dic, mismo precio que los 5.5 ($4/$20 y $2/$10 por millon). Haiku 5.5 sigue siendo el Haiku mas nuevo ($0.10/$0.50). El equipo usa alias (opus, sonnet, haiku) y ya resuelven a 5.6 / 5.6 / 5.5 con Claude Code 2.1.355. -> director
- WhatsApp Business Platform: desde el 1-oct-2026 los mensajes de servicio se cobran; 1.000 gratis por numero al mes; sin metodo de pago Meta deja de entregarlos al pasar el cupo. En Colombia suben utilidad, autenticacion y servicio el 1-ene-2027. -> estratega, redactor, creativo, implementador
- Next.js: saltarse el Proxy/middleware ya no se trata como vulnerabilidad: la autorizacion va en Server Components, Server Actions y capa de datos. -> implementador, pentester
- cross-spawn CVE-2026-137199 (critico, Windows): inyeccion al lanzar .bat/.cmd; corregido en 7.1.0 y 6.0.7. -> implementador, pentester
- PHP 8.2 queda sin soporte el 31-dic-2026; 8.4 pasa a solo seguridad. Usar 8.4 u 8.5. -> implementador
- Expo SDK 59: expo.dev solo muestra beta (16-dic); las entradas "59.0.x" de arriba son de GitHub. No migrar DinoTask (SDK 57) hasta que expo.dev anuncie la estable. -> implementador
- Supabase: tokens de URL firmada de Storage exigen expiracion (2-dic); aviso del pooler dedicado CVE-2026-145680 (17-dic, solo vimos el titulo). supabase-kt 4 aun es alpha y cambia de paquete: seguir en 3.x. -> implementador
- Google: core update de enero 2027 preanunciado el 16-dic, sin fecha (prensa del sector). Search Console tiene informes de IA. -> seo, analista
- YouTube: etiquetas de IA mas visibles y deteccion automatica desde may-2026. -> publicador, revisor
- Lemo-Opuscar 2.0.0, HyperFrames 0.10.63, Three.js r188, ffmpeg 9.1, Remotion 4.0.551 (gratis hasta 3 personas). -> realizador, animador

## Semana 21-28 dic 2026 (rutina del 28-dic)
- Seguridad: semana tranquila. Sin releases de seguridad de Next, React, Node ni PHP. Lo vigente: Next >= 16.5.3, Node 22 >= 22.24.0, PHP de Hostinger >= 8.4.29 / 8.5.14. Ojo: la pagina de advisories de Next lista 7 avisos con fecha 15-dic (4 altos, 3 moderados) aunque la release habla de 8: todos quedan cubiertos con 16.5.3. -> implementador, pentester
- npm (primaria GHSA): pnpm CRITICO (CVE-2026-145650, afecta 12.0.0 a <12.10.0, corregido en 12.10.0) y better-auth ALTO (CVE-2026-141323, corregido en 1.7.16). Si algun proyecto usa pnpm 12 o better-auth, actualizar. -> implementador, pentester
- supabase-js 2.121.0 (21-dic): JWT ES384/ES512 y escapes en URLs firmadas de Storage; sin avisos. -> implementador
- Expo 59.0.7 (22-dic): pide migrar del paquete viejo de @shopify/react-native-skia. -> implementador
- Claude Code 2.1.354 (21-dic): modelos 5.6 por defecto con 1M de contexto (Opus por defecto exige retencion de datos salvo ZDR; en planes enterprise hay que activarlo); sandbox.filesystem.ask; subir archivos a conectores. 2.1.355-358 solo arreglos. -> director
- HyperFrames 0.10.71-0.10.80 (25-28 dic): export con audio embebido; 0.10.80 cambia los nombres por defecto de renders simultaneos (rompe scripts que adivinan el nombre del archivo: pasar -o siempre). -> animador, realizador
- Remotion 4.0.552 (28-dic): render que se puede pausar o cancelar y binarios de Windows firmados. -> realizador
- Google: core update de enero 2027 preanunciado (16-dic, secundaria). -> seo
