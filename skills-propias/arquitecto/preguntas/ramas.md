# Fase 2 - Preguntas por rama

En orden. Salta lo ya respondido. Opciones en AskUserQuestion con la recomendada primero. ★ = valor por defecto en modo rapido. "→" = sub-pregunta que se abre segun la respuesta.

---

## WEB (landing, sitio de empresa, tienda, blog)

1. **Tipo**: "¿Que tipo de sitio?" - Landing de una pagina ★ · Sitio de varias paginas (inicio, servicios, nosotros, contacto) · Tienda online · Blog o sitio de contenido.
   → Tienda: "¿Cuantos productos y como cobras?" (Wompi ★ para Colombia: PSE, Nequi, tarjetas · Mercado Pago · Shopify si quiere administrarla sin codigo · WooCommerce si ya usa WordPress).
2. **Tecnologia**: "¿Con que la hacemos?"
   - Astro ★ (rapida, ideal para landing y contenido, se publica gratis en Vercel)
   - Next.js (React) - si luego crece a app o necesita login/panel
   - Nuxt (Vue) - si prefieres Vue
   - WordPress - si quien la va a editar no programa y quiere panel de siempre
   Si elige React o Vue, confirma en una linea la libreria de componentes (shadcn/ui ★ en React; Nuxt UI en Vue).
3. **Contenido**: "¿La vas a actualizar seguido?" - No, contenido fijo ★ · Si, yo mismo desde un panel (→ CMS: Sanity, Decap o WordPress) · Si, con blog.
4. **Captar**: "¿Que tiene que pasar cuando alguien entra?" - Formulario de contacto ★ · WhatsApp directo · Lista de espera / newsletter · Agendar cita · Comprar. (→ ¿a donde llegan los leads? correo, Google Sheets, CRM).
5. **Diseno**: "¿Tienes marca (logo, colores, tipografia) o la definimos?" → si no: "¿Que estilo? Minimal y limpio · Atrevido y colorido · Oscuro y tecnologico · Calido y cercano", y "¿Algun sitio de referencia que te guste?" (link -> el lector lo analiza).
6. **SEO e idiomas**: "¿Necesita posicionar en Google para algo concreto? ¿Solo espanol o tambien ingles?"
7. **Dominio y hosting**: "¿Ya tienes dominio? ¿Donde lo publicamos?" - Vercel ★ (gratis para empezar) · Tu hosting actual (Dongee u otro, para PHP/WordPress) · Netlify / Cloudflare Pages.
   → Extras: video de presentacion o animacion en el hero (abre rama Video), textos de venta (redactor), SEO (seo).
- Conocimiento: `archetypes/marketing-site.md` (o `content-platform.md` si es blog), `building-blocks/frontend-stacks.md`, `styling-systems.md`, `deployment-patterns.md`.
- Flujo tipico: estratega (si es lanzamiento) -> disenador + redactor + seo -> implementador -> tester -> revisor.

---

## APP WEB (SaaS: usuarios con cuenta)

1. **Lo principal**: "¿Que crea o gestiona el usuario?" (tareas, citas, pedidos, cursos...). Pide las 3-5 acciones clave.
2. **Frontend**: "¿En que la hacemos?" - Next.js (React) ★ · Nuxt (Vue) · SvelteKit · React + Vite (si es solo panel sin SEO). Si ya tienes base en uno, ese.
3. **Backend y datos**: "¿Backend?" - Supabase ★ (Postgres + login + archivos + tiempo real) · Firebase · API propia (Node/Hono, PHP/Laravel). → ¿hay datos existentes que migrar?
4. **Usuarios y roles**: "¿Como entran y que roles hay?" - Correo + Google ★ · Telefono con codigo SMS · Solo correo. Roles: un solo tipo ★ · admin + usuario · equipos/organizaciones.
5. **Cobros**: "¿Se cobra?" - No por ahora ★ · Suscripcion · Pago por uso o por servicio · Comision (marketplace). → pasarela: Wompi ★ (Colombia) · Mercado Pago · Stripe (internacional).
6. **Tiempo real e integraciones**: "¿Algo en vivo (chat, notificaciones) o integraciones (WhatsApp, Google Calendar, correo, IA)?"
7. **Diseno** (igual que Web P5) y **dominio/hosting** (Vercel ★).
- Conocimiento: `archetypes/saas-webapp.md`, `auth-patterns.md`, `database-patterns.md`, `state-management.md`, `api-design-patterns.md`, `testing-patterns.md`, `security-baseline.md` (obligatorio), `stack-compatibility.md`.
- Flujo: lector -> disenador -> implementador -> tester -> pentester (si hay usuarios/pagos/datos) -> revisor.

---

## APP MOVIL

1. **Plataformas**: "¿Android, iPhone o ambos?" - Ambos ★ · Solo Android · Solo iPhone.
2. **Tecnologia**: "¿En que la construimos?"
   - Expo / React Native ★ (un codigo para ambos, actualizaciones sin pasar por la tienda; lo usamos en Tode)
   - Kotlin Multiplatform + Compose (nativo, lo usamos en Cario; mejor rendimiento en Android)
   - Flutter
   - Nativo puro (Kotlin / Swift) - solo si hay razon fuerte
3. **Backend**: Supabase ★ · Firebase · API existente.
4. **Sin internet**: "¿Tiene que funcionar sin conexion?" - No ★ · Parcialmente (ver datos guardados) · Totalmente (sincroniza despues).
5. **Funciones del celular**: camara, GPS/mapas, notificaciones push, pagos dentro de la app, biometria, Bluetooth... (multiple).
6. **Usuarios, roles y cobros** (igual que App web P4-P5). Ojo: cobros de contenido digital dentro de la app pasan por la tienda (comision Google/Apple).
7. **Publicacion**: "¿La publicamos en Play Store / App Store?" → cuenta de desarrollador propia, nombre del paquete, politica de privacidad y eliminacion de cuenta (obligatorias en Play).
   → Extras: tutorial o promo de la app (abre rama Video: animador), ficha de tienda (publicador).
- Conocimiento: `archetypes/mobile-app.md`, `auth-patterns.md`, `state-management.md` (si offline), `api-design-patterns.md`, `security-baseline.md`.
- Flujo: lector -> disenador -> implementador -> tester (celular real) -> pentester -> revisor -> publicador.

---

## BACKEND / API

1. Consumidores: tu frontend · app movil · terceros · todos.
2. Estilo: REST ★ · tRPC (si todo es TypeScript propio) · GraphQL (solo si hay muchos clientes con necesidades distintas).
3. Tecnologia: Supabase Edge Functions ★ · Node con Hono · PHP/Laravel · Python/FastAPI.
4. Autenticacion: tokens de usuario (JWT) ★ · API keys · OAuth.
5. Trabajos en segundo plano: correos, archivos, tareas programadas, webhooks.
6. Volumen esperado, cache y limites de uso.
- Conocimiento: `archetypes/api-backend.md`, `api-design-patterns.md`, `database-patterns.md`, `deployment-patterns.md`, `security-baseline.md`.

---

## HERRAMIENTA INTERNA / PANEL

1. ¿De donde salen los datos? (base existente, Google Sheets, APIs).
2. ¿Cuantas personas la usan y con que roles?
3. ¿Que hacen sobre todo? (ver tableros, llenar formularios, aprobar, gestionar registros).
4. ¿Exportar (Excel/PDF) o reportes?
5. Tecnologia: Next.js + shadcn ★ · Nuxt · Google Sheets + Apps Script si es muy simple.
- Conocimiento: `archetypes/internal-tool.md`, `frontend-stacks.md`, `auth-patterns.md`.

---

## PLATAFORMA DE CONTENIDO

1. Tipo de contenido (articulos, cursos, documentacion, contenido de usuarios, multimedia).
2. ¿Quien publica? (equipo editorial, usuarios, ambos).
3. ¿Como se descubre? (busqueda, categorias, feed).
4. Social: comentarios, likes, perfiles.
5. Monetizacion: gratis ★ · suscripcion · contenido pago · anuncios.
- Conocimiento: `archetypes/content-platform.md`, `frontend-stacks.md`, `database-patterns.md`.

---

## VIDEO (reel, short, YouTube, anuncio, tutorial, promo, animacion)

1. **Formato y donde se publica**: "¿Que pieza es?"
   - Reel / Short / TikTok (9:16, 15-60 s) ★
   - Video de YouTube (16:9, varios minutos)
   - Anuncio en video (lo define la campana: 9:16, 1:1 o 16:9)
   - Tutorial o promo de una app (grabacion de pantalla + animacion)
   (Otros: videoclip con letra, pelicula animada corta, intro/logo animado, loop para web.)
2. **Material de partida**: "¿Con que contamos?"
   - Nada, todo animado desde cero ★
   - Video crudo grabado por ti (camara) → edicion de reel con tu estilo: `Documents\03 Marketing\video-editor-architect` (/editar). Pregunta: cortes sin aires · subtitulos palabra por palabra · tarjetas · stickers/memes · musica.
   - Grabacion de pantalla de una app → animador (tutorial/promo).
   - Fotos, logo, capturas.
3. **Tipo de animacion** (si hay animacion): "¿Que tipo de animacion quieres?"
   - Motion graphics (formas, textos y UI que se mueven; marca y producto) ★
   - Ilustrado / dibujado a mano (pizarron, linea, acuarela, comic, papel recortado)
   - 3D (producto, mundo, personaje; Three.js o Blender)
   - Retro / juego (pixel art, PS2, synthwave, terminal)
   → Sub-pregunta de estilo concreto, mostrando 3-4 opciones de `animacion-en-codigo/references/estilos.md` y `conocimiento/estilos-animacion.md` que encajen con el tema (ej. motion graphics -> flat vector, isometrico, aurora/glass, HUD, Bauhaus). Si no sabe: propon 2-3 con una linea de por que y ofrece un cuadro de prueba de cada uno.
   → ¿Hay un personaje? (mascota de la marca, personaje nuevo, ninguno ★). Si hay: ¿ya existe su diseno?
4. **Historia y guion**: "¿Ya tienes guion o texto?" - No, lo escribe el guionista ★ · Tengo la idea, falta el guion · Tengo el guion listo. → ¿Que tiene que entender o sentir quien lo ve? ¿Llamado a la accion al final?
5. **Voz**: "¿Lleva voz?" - Sin voz, solo musica y efectos ★ (reels) · Tu voz grabada · Tu voz clonada (VoiceStudio) · Voz sintetica. → Subtitulos: quemados en el video ★ · archivo .srt · ninguno. Idioma.
6. **Sonido**: musica original sintetizada ★ · musica de biblioteca CC0 · cancion propia/licenciada (videoclip). Efectos: si ★.
7. **Duracion, fecha y referencia**: "¿Cuanto dura y para cuando? ¿Algun video de referencia?" (link -> analizar ritmo y estilo, sin copiar).
   → ¿Storyboard para aprobar antes de animar? Si ★ en piezas de mas de 30 s o para clientes.
- Conocimiento: `conocimiento/video.md` (a quien va cada tipo), estilos de animacion (rutas arriba).
- Flujos: ver `conocimiento/video.md`.

---

## CAMPANA / ANUNCIOS

1. **Objetivo**: ventas ★ · leads · instalaciones de app · reconocimiento · visitas al local.
2. **Plataformas**: Meta (Facebook + Instagram) ★ · Google (busqueda, YouTube) · TikTok.
3. **Publico y zona**: quien compra, ciudad/pais, edad, intereses. ¿Hay clientes actuales para publico similar?
4. **Presupuesto y duracion**: diario o total, fechas. (Nunca se gasta sin su si.)
5. **Oferta y destino**: que se ofrece (precio, descuento, prueba gratis) y a donde llevan los anuncios (web, WhatsApp, tienda de apps). ¿El destino existe o hay que hacerlo? (abre rama Web).
6. **Creativos**: imagen ★ · video (abre rama Video) · carrusel. ¿Cuantas variantes para probar? (3 angulos ★).
7. **Medicion**: ¿pixel/conversiones instaladas? ¿GA4?
- Conocimiento: `conocimiento/campanas.md`.
- Flujo: estratega -> creativo -> (animador / realizador / recursos / sonidista) -> revisor -> [aprobacion y publicacion por el usuario] -> analista.

---

## AUDITORIA DE SEGURIDAD

1. ¿Que app? (ruta del repo, URL de staging). Solo apps NUESTRAS.
2. Entorno: local ★ · staging · produccion solo lectura y con permiso explicito.
3. ¿Que preocupa mas? (datos de usuarios, pagos, roles, secretos, chatbot/IA).
4. ¿Hay cuentas de prueba con distintos roles?
- Flujo: pentester -> implementador -> pentester (re-test) -> revisor. Checklist: `~/.claude/equipo/conocimiento/checklist-seguridad.md`.
