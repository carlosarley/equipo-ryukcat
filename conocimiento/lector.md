# Lecciones del lector

Lecciones verificadas en trabajos reales. Una linea cada una, con fecha. Maximo ~60 lineas; el director resume cuando crece.

- 2026-11-24: gh api da 403 para repos ajenos en sesiones en la nube; WebFetch sobre github.com sirve para licencia, arbol de carpetas y fecha en /commits/<rama>.
- 2026-11-24: los buscadores de skills (skills.sh, tessl, claudemarketplaces) traen datos sin verificar; confirmar cada repo en GitHub antes de recomendarlo.
- 2026-11-24: las skills de Next.js viven en la rama canary de vercel/next.js (carpeta skills/), no en main.
- 2026-11-24: Para leer un sitio entero: buscar primero /llms.txt o sitemap (indice completo con 1 lectura); si el sitio se bloquea, pedir permiso de red y descargar con script en vez de pagar pagina por pagina.
- 2026-11-24: Para identidad de marca, revisar git log de los CSS: puede haber cambios de paleta revertidos; usar siempre el HEAD actual.
- 2026-11-25: DinoTask: los textos de la app viven en assets/locales/es.json (no en locales/).
- 2026-11-26: adb no esta en PATH: C:\AndroidSdk\platform-toolsdb.exe. El java del PATH es JDK 25; usar JAVA_HOME (21).
- 2026-11-26: Antes de planear un video o deploy, revisar git status y versionName: en Clase al Volante la version en produccion (1.5.6) estaba SIN commit, y lo commiteado (1.5.3) era viejo.
- 2026-12-22: Si una pagina oficial (Meta, Canva, Wix, Google) no abre, firecrawl_scrape si la lee.
- 2026-11-30: En la nube, WebFetch falla por DNS en nextjs.org, react.dev, supabase.com, vercel.com, expo.dev, developers.facebook.com, support.google.com; si responden code.claude.com, nodejs.org y github.com/advisories. Marcar lo no verificado como "secundaria".
- 2026-11-30: Las busquedas dan versiones y fechas contradictorias; confirmar en primaria o marcar como secundaria.
- 2026-12-07: Para el seguimiento semanal, github.com/<repo>/releases por WebFetch da versiones y fechas en una lectura (el año a veces falta: confirmarlo en /commits/<rama>). En github.com/advisories buscar por nombre de paquete y abrir cada GHSA.
- 2026-12-07: Contar skills y estrellas en el repo real: buscadores y READMEs se contradicen.
- 2026-12-14: nodejs.org/en/blog/vulnerability/<slug> abre por WebFetch y trae versiones y CVE; github.com/advisories?query=ecosystem%3Anpm+<paquete> filtra por paquete (abrir cada GHSA para versiones); github.com/<repo>/releases?q=<version> muestra parches recientes.
- 2026-12-21: Avisos de Next: leer github.com/vercel/next.js/releases (la release trae la nota de seguridad) y github.com/vercel/next.js/security/advisories; las paginas GHSA-* dan 404 por WebFetch.
- 2026-12-22: En la compu de Carlos SI abren nextjs.org, react.dev, supabase.com, php.net y expo.dev (el bloqueo es solo en la nube). blender.org da 403. Para avisos npm: `gh api advisories/<GHSA>` trae paquetes y versiones exactas.
- 2026-12-28: github.com/advisories/<GHSA-...> por WebFetch si da severidad, CVE y versiones; la lista github.com/advisories?query= muestra la fecha en que entro a la base, no la de publicacion. Para el estable de Next usar /releases/tag/v16.5.x (la pagina 1 solo trae canaries).
