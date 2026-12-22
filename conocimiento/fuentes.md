# Fuentes de aprendizaje por agente

Lo usa la rutina semanal (rutinas/aprendizaje-semanal.md) y cualquier agente que necesite verificar algo. Solo fuentes primarias: documentacion oficial, changelogs, blogs oficiales, releases de GitHub, avisos de seguridad. Blogs de terceros solo como pista, nunca como fuente final.
Cada agente puede proponer en sus "Lecciones nuevas" una fuente para agregar aqui.
En la nube muchos dominios oficiales no abren (nextjs.org, react.dev, supabase.com, vercel.com, expo.dev, php.net, developers.facebook.com, support.google.com): usar sus paginas de releases en GitHub (github.com/vercel/next.js/releases, github.com/facebook/react/releases, github.com/supabase/*, github.com/expo/expo/releases, github.com/php/php-src/releases) y github.com/advisories por paquete; lo demas por busqueda, marcado como secundaria.

| Agente | Que vigilar | Fuentes |
|---|---|---|
| director | Claude Code (subagentes, skills, hooks, precios, modelos nuevos), metodos de trabajo con agentes | docs.claude.com / code.claude.com (changelog), anthropic.com/news, github.com/anthropics/claude-code/releases |
| lector | Mejores formas de investigar y extraer (llms.txt, APIs), herramientas de busqueda disponibles | llmstxt.org, docs de Firecrawl, changelog de Claude Code |
| recursos | Cambios en Openverse, licencias CC, nuevos bancos CC0 | openverse.org (blog y API docs), creativecommons.org/blog |
| revisor | Nuevos criterios de calidad: accesibilidad (WCAG), politicas de anuncios, revision de codigo | w3.org/WAI, transparency.meta.com (politicas de publicidad), support.google.com/adspolicy |
| disenador | Tendencias con evidencia, accesibilidad, componentes, Figma | web.dev, developer.chrome.com/blog, nngroup.com, figma.com/release-notes, repos de impeccable/taste-skill/skills de Emil |
| implementador | Next.js, React, Supabase, Vercel, Expo/React Native, PHP, Node: versiones, cambios que rompen, deprecaciones | nextjs.org/blog, react.dev/blog, supabase.com/changelog, vercel.com/changelog, expo.dev/changelog, nodejs.org/en/blog, php.net |
| tester | Playwright, testing en movil y accesibilidad automatica | playwright.dev (release notes), github.com/microsoft/playwright/releases, axe-core releases |
| pentester | Vulnerabilidades nuevas (CVE) de lo que usamos, tecnicas de ataque nuevas, OWASP, ataques a LLM | github.com/advisories (npm, Next.js, Supabase, Expo), nextjs.org/blog (security), supabase.com/docs/guides/security, owasp.org (Top 10 web, API, LLM), portswigger.net/research, cve.org |
| guionista | YouTube: retencion, Shorts, politicas, formatos que funcionan | blog.youtube, support.google.com/youtube (novedades y politicas), YouTube Creator Insider |
| animador | HyperFrames, Remotion, GSAP, Three.js, modelos de video IA, nuevos prompts de motion | github.com/heygen-com/hyperframes/releases, remotion.dev/blog, gsap.com/blog, threejs.org (releases), prompt-motion.com (llms.txt: entradas nuevas y blog) |
| realizador | Lemo-Opuscar, mg-styles-15, ClaudeAnimationBase (estilos y guias nuevas), Three.js, Blender, ffmpeg, puppeteer, nuevos repos de animacion con Claude | github.com/lemomo-ai/lemo-opuscar (releases y README), github.com/Vincentwei1021/mg-styles-15, github.com/JohnHeibel/ClaudeAnimationBase, github.com/athemeroy/awesome-claude-5-5-videos, threejs.org (releases), blender.org (release notes), ffmpeg.org (changelog), github.com/ahujasid/mcp-for-blender/releases |
| sonidista | earshot, real-sfx, bancos CC0 de sonido, normas de loudness por plataforma | github.com/Leonxlnx/earshot, freesound.org (CC0), docs de loudness de YouTube/Meta/TikTok |
| publicador | YouTube SEO, miniaturas, capitulos, Shorts | blog.youtube, support.google.com/youtube, documentacion de YouTube Studio |
| estratega | Marketing digital en Colombia/LatAm, comportamiento de compra, nuevas plataformas | thinkwithgoogle.com, blog de Meta for Business, DANE/MinTIC (datos de Colombia) |
| redactor | Copywriting, email (entregabilidad, Gmail/Yahoo), WhatsApp Business | blog.google (Gmail), developers.facebook.com/docs/whatsapp (changelog), repo marketingskills |
| seo | Actualizaciones de Google, AI Overviews, Search Console | developers.google.com/search/blog, status.search.google.com (updates), search central docs |
| creativo | Meta Ads, Google Ads, TikTok Ads: formatos, limites de texto, politicas | facebook.com/business/news, ads.google.com (novedades), ads.tiktok.com/help, repo claude-ads |
| analista | Metricas, atribucion, GA4, cambios de privacidad que afectan datos | support.google.com/analytics (novedades), Meta (atribucion), repo claude-ads (ads-math) |

## Skills y herramientas
- Las skills externas (skills.txt) y las del script de inicio se clonan en su ultima version en cada sesion nueva: se actualizan solas.
- Una vez al mes la rutina busca skills o plugins NUEVOS que mejoren a algun agente (catalogo de plugins de Claude, repos de skills populares) y los PROPONE en el PR. Nunca los instala sola: el usuario decide.
