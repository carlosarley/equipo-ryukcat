# Equipo RyukCat

Equipo de agentes de Claude Code: un director (Opus) y 17 especialistas en desarrollo, contenido, marketing y publicidad, repartidos por modelo para ahorrar creditos, que aprenden de cada trabajo y de las novedades del sector.

| Agente | Modelo | Rol |
|---|---|---|
| director | Opus | Jefe. Sesion principal: planifica, reparte, revisa, guarda lecciones. |
| lector | Haiku | Lee, busca e investiga. Nunca edita. |
| recursos | Haiku | Imagenes y audio de Openverse (CC0 primero, sin creditos salvo que la licencia los exija). |
| publicador | Haiku | Titulo, miniatura, SEO, capitulos, shorts. |
| guionista | Sonnet | Ideas, ganchos y guiones en tu voz. |
| implementador | Sonnet | Codigo, web, video con codigo, Blender. |
| realizador | Sonnet | Animacion con historia o estilo, render final y jurado de video (skill animacion-en-codigo). |
| sonidista | Sonnet | Efectos, musica y mezcla con grabaciones reales. |
| revisor | Sonnet | Control de calidad final. Nunca edita. |
| pentester | Sonnet | Hacker etico: ataca nuestras apps con prueba de concepto; luego re-test. |

## Instalar en Windows (Claude Code en tu PC)
```powershell
git clone https://github.com/carlosarley/equipo-ryukcat $HOME\equipo-ryukcat
```
```powershell
powershell -ExecutionPolicy Bypass -File $HOME\equipo-ryukcat\instalar.ps1
```
Para actualizar: `git -C $HOME\equipo-ryukcat pull` y vuelve a correr `instalar.ps1`.

## Arquitecto: antes de cada proyecto
Escribe `/arquitecto` (o di "proyecto nuevo"). Te pregunta paso a paso segun lo que vas a hacer (web, app, video, reel, campana, auditoria): por ejemplo en un reel, que tipo de animacion y que estilo; en una app, React o Vue, Expo o Kotlin, backend, pagos. Recomienda, confirma contigo y deja un `PLAN.md` que el equipo ejecuta sin volver a preguntar. Basado en The Architect (MIT) con la linea base de 19 reglas de seguridad.

## Por que el director es la sesion principal
En Claude Code los subagentes no pueden lanzar otros subagentes. Si el director fuera un subagente, no podria mandar a nadie. Por eso corre como sesion principal en Opus y los especialistas son sus subagentes.

## Instalar
```bash
git clone https://github.com/<tu-usuario>/equipo-ryukcat ~/equipo-ryukcat
```
```bash
~/equipo-ryukcat/instalar.sh --director
```
Sin `--director`, usalo solo cuando quieras con `claude --agent director`.

## Como aprende
1. **De cada trabajo:** cada agente lee sus lecciones (`conocimiento/<agente>.md`) al empezar y reporta "Lecciones nuevas" al terminar. El director guarda solo las verificadas y hace commit.
2. **De las novedades:** una tarea programada semanal (`rutinas/aprendizaje-semanal.md`) busca cambios en fuentes oficiales, actualiza `conocimiento/novedades.md` y abre un pull request para que lo apruebes.

## Skills y plugins
- Skills externas: lista en `skills.txt` (marketingskills, claude-ads, Vercel, Supabase, superpowers). `instalar.sh` las instala; para agregar una, sumala a la lista con su repo.
- Skills propias: carpeta `skills-propias/` (p. ej. `animacion-en-codigo`). Los instaladores las copian a `~/.claude/skills`.
- Plugins del catalogo (se instalan desde claude.ai): claude-security, Backend Design.

## Estructura
- `agentes/` definiciones de los agentes
- `conocimiento/` lecciones por agente y novedades del sector
- `rutinas/` prompts de tareas programadas
- `instalar.sh` enlaza todo en `~/.claude`
