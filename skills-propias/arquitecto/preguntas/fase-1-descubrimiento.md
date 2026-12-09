# Fase 1 - Descubrimiento

Objetivo: saber QUE es y clasificarlo en una rama. 1-3 preguntas. Si su primer mensaje ya lo dice, confirma en una linea y pasa a la rama.

## P1 - Que vamos a hacer (AskUserQuestion)
"¿Que vamos a crear?"
- **Pagina web** - landing, sitio de empresa, tienda, blog
- **App** - web app, app movil (Android/iOS) o ambas
- **Video o animacion** - reel/short, video de YouTube, anuncio en video, tutorial o promo de app, animacion
- **Campana o anuncios** - Meta, Google, TikTok
(Otras que puede escribir: API/backend, herramienta interna o panel, plataforma de contenido, auditoria de seguridad, automatizacion, investigacion.)

## P2 - Para quien y para que
"¿Para que marca o cliente es, y que tiene que lograr?" (vender, captar leads, explicar, educar, entretener, uso interno...).
- Si es una de nuestras marcas/apps conocidas (revisa `~/.claude/equipo/conocimiento/` y proyectos en `Documents\01 Proyectos IA\`), carga su contexto y no lo vuelvas a preguntar.

## P3 - Etapa y fecha (solo si importa)
"¿Es una prueba rapida para validar, o tiene que salir lista para usuarios/clientes? ¿Para cuando?"
- Prueba -> valores por defecto y menos alcance. Produccion -> manejo de errores, pruebas, seguridad, monitoreo.

## Clasificacion

| Si es principalmente... | Rama (en ramas.md) |
|---|---|
| Sitio para presentar o vender, contenido mayormente fijo | **Web** |
| Usuarios con cuenta que usan funciones (web) | **App web (SaaS)** |
| App instalable en el celular | **App movil** |
| API consumida por otras apps | **Backend / API** |
| Panel o herramienta para un equipo | **Herramienta interna** |
| Blog, cursos, documentacion, contenido de usuarios | **Plataforma de contenido** |
| Cualquier pieza audiovisual | **Video** |
| Anuncios pagados o campana de marketing | **Campana** |
| Probar la seguridad de una app nuestra | **Auditoria de seguridad** |

Mixtos: elige la rama principal y anota las secundarias (ej. "app movil + landing + reel de lanzamiento"). El plan las cubre todas.
