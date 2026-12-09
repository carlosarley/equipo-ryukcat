# Línea base de seguridad (obligatoria en todo proyecto)

Estas 19 reglas van en **todo** blueprint y en el `CLAUDE.md` de **toda** app. No son opcionales: lo único que cambia de un proyecto a otro es *cómo* se cumplen según el stack. Si una regla de verdad no aplica (p. ej. no hay web, entonces no hay cookies), el blueprint lo dice explícitamente con el motivo, en vez de omitirla.

Una regla se considera cumplida cuando **la protege el servidor** (base de datos, Edge Function, reglas de Firestore, configuración del proveedor). Lo que solo valida la app es UX, no seguridad: cualquiera puede llamar la API sin pasar por la app.

---

## Las reglas

### 1. Oculta las claves API
Ninguna clave privada (service role, llaves de pasarelas, APIs pagas, OpenAI, etc.) vive en el código del cliente ni en el bundle web/APK.
- **Supabase**: en el cliente solo `SUPABASE_URL` + clave `anon`/publishable. Todo lo demás en `supabase secrets` y se usa desde Edge Functions.
- **Firebase**: la config web de Firebase es pública por diseño; lo que protege son las reglas (regla 4) y App Check (regla 11). Llaves de terceros solo en Cloud Functions / Secret Manager.
- **Móvil (KMP/Android)**: secretos en `local.properties` → código generado en build; nunca en `strings.xml` ni en el repo. Lo que llega al APK se considera público.
- **Next.js**: solo variables `NEXT_PUBLIC_*` llegan al navegador; las demás solo en Server Components / Route Handlers.

### 2. Elimina secretos de git
- `.gitignore` desde el primer commit: `.env*` (salvo `.env.example`), `local.properties`, `google-services.json`, `GoogleService-Info.plist`, `*.jks`, `*.keystore`, `*.p8`, `*.p12`, `supabase/.temp/`.
- Antes del primer push: escanear el historial (`gitleaks detect` o `git log -p | grep`) y, si algo se filtró, **rotar la llave** (borrarla del historial no basta: ya está expuesta).
- Activar *secret scanning* y *push protection* en GitHub. En repos **privados** de cuentas gratis no existen: usar `gitleaks` en CI (`docker run zricethezav/gitleaks git /repo --redact`). Revisar cada hallazgo: la `apiKey` web de Firebase y las plantillas `.env.example` vacías son falsos positivos (`.gitleaksignore` / `.gitleaks.toml`).

### 3. Usa una clave pública para la base de datos
El cliente se conecta con la clave pública (`anon`/publishable en Supabase, config web en Firebase) y **toda** la autorización la hace la base (regla 4). La clave `service_role` / Admin SDK solo existe en el servidor y solo cuando hay un motivo justificado para saltarse las políticas.

### 4. Activa RLS (o reglas de seguridad)
- **Supabase/Postgres**: toda tabla con datos de usuarios nace con `enable row level security` y al menos una política **en la misma migración**. Vistas con `security_invoker` o filtrando por `auth.uid()`. Funciones `security definer` con `set search_path`.
- **Firestore/Storage (Firebase)**: reglas con `request.auth.uid` por documento; nunca `allow read, write: if true`. Probar las reglas con el emulador.
- Buckets de archivos privados por defecto; públicos solo si el contenido es público por naturaleza (p. ej. foto de perfil).

### 5. Cifra los datos sensibles
- En tránsito: TLS siempre (regla 18).
- En reposo: el proveedor cifra el disco; además, los datos sensibles (documentos de identidad, datos de salud, biometría, números de cuenta) van en buckets/tablas privadas y, si se guardan como texto, cifrados (`pgsodium`/Vault, KMS) o tokenizados por el proveedor (tarjetas → token de la pasarela, nunca el PAN).
- En el celular: tokens de sesión en almacenamiento seguro (Keystore/EncryptedSharedPreferences, Keychain). supabase-kt guarda la sesión en preferencias **en claro** por defecto: pasarle un `SessionManager` y un `CodeVerifierCache` propios sobre AES-GCM con llave en el Android Keystore. Nada sensible en logs ni en analítica.
- Números de documento en Postgres: `pgcrypto` (`pgp_sym_encrypt`) con la llave generada dentro de la base en Vault; un trigger guarda `*_enc` y deja en la columna solo los últimos 4 enmascarados. Leer el completo solo con funciones `security definer` (el dueño o service role). Ojo con lo que se guarda en `auth.users.raw_user_meta_data`: también es texto plano.
- Colombia (Ley 1581): datos sensibles solo con **autorización expresa**, guardando fecha y versión; política de privacidad publicada que los mencione.

### 6. Restringe el acceso a los registros
Cada usuario lee y escribe **solo** lo suyo y lo que comparte con otra parte (p. ej. su conversación). Los catálogos públicos salen de vistas o RPC que exponen solo columnas no sensibles. Las acciones de administración exigen un rol verificado en el servidor (`is_admin()`, custom claims), nunca un flag del cliente.

### 7. Bloquea la manipulación de campos
Los campos que decide la plataforma (estado de verificación/KYC, aprobaciones, rol, saldos, calificaciones, precios cobrados, `is_verified`, `owner_id`) **no los puede escribir el cliente**, aunque la política le deje editar su fila.
- **Postgres**: trigger `before insert or update` que restaura esos campos si quien escribe no es `service_role`/admin, o `with check` en la política que fije sus valores. Cuidado con triggers que reaccionan a un estado (p. ej. "si `status = passed`, aprobar"): también corren en `INSERT`.
- **Firestore**: en las reglas, `request.resource.data.diff(resource.data).affectedKeys().hasOnly([...])`.

### 8. Protege las cookies de sesión
- **Web**: cookies `HttpOnly`, `Secure`, `SameSite=Lax` (o `Strict`), con expiración; nunca tokens en `localStorage`. En Next.js + Supabase usar `@supabase/ssr`. Protección CSRF en formularios que mutan.
- **Móvil**: no hay cookies; aplica a los tokens: almacenamiento seguro (regla 5), refresh token rotativo, cerrar sesión borra todo lo local.
- Si el proyecto no tiene web, el blueprint lo indica como "no aplica (sin web)".

### 9. Hashea las contraseñas
Nunca guardar contraseñas propias. Usar el proveedor de auth (Supabase Auth, Firebase Auth, Clerk), que las hashea con bcrypt/scrypt. Si un backend propio las maneja: Argon2id o bcrypt con sal, nunca MD5/SHA sin sal. Exigir mínimo 8 caracteres y bloquear contraseñas filtradas si el proveedor lo permite.

### 10. Limita los intentos de inicio de sesión
- **Supabase Auth**: revisar los *rate limits* del proyecto (inicio de sesión, OTP, recuperación) y no subirlos sin motivo. Activar la protección de contraseñas filtradas.
- **Firebase Auth**: protección contra abuso activada; bloqueo temporal tras varios intentos fallidos.
- Backend propio: límite por IP y por cuenta con espera exponencial.
- Mensajes de error genéricos ("correo o contraseña incorrectos"): no revelar si la cuenta existe.

### 11. Añade protección contra bots
- Registro, login, recuperación de contraseña y formularios públicos con CAPTCHA. **Supabase Auth solo acepta hCaptcha o Cloudflare Turnstile** (no reCAPTCHA); en Android, el SDK nativo de hCaptcha (JitPack) exige que la actividad sea `FragmentActivity`. Con Firebase, App Check: Play Integrity en la app y reCAPTCHA v3 en la web.
- Dejar el CAPTCHA apagado mientras la site key esté vacía, para no romper builds antes de crear la cuenta del proveedor.
- Apps móviles: Play Integrity (Android) / App Attest (iOS) o Firebase App Check para las APIs costosas.
- Endpoints que cuestan plata (SMS, APIs pagas, IA) con cuota por usuario (regla 16).

### 12. Monitoriza las consultas a la base
- Supabase: `npx supabase db advisors --linked` tras **cada** migración (Security y Performance Advisor). Hallazgos típicos: funciones de trigger y de cron ejecutables por `anon` vía `/rest/v1/rpc` (revocar `EXECUTE`; no revocar `is_admin()` si las políticas lo usan), `search_path` sin fijar, extensiones en `public`.
- Firebase: monitoreo de uso de Firestore y alertas de presupuesto.
- Registrar fallos de autorización y picos anómalos; nunca registrar datos sensibles en los logs.

### 13. Valida todas las entradas
En el borde del servidor (Edge Function, Route Handler, API): esquema estricto (Zod en TS) de cada body, query y parámetro; tipos, longitudes, rangos, formatos; rechazar lo desconocido. En la base: `check` constraints como segunda línea. La validación del cliente es solo para la UX.

### 14. Escapa el contenido del usuario
- Nunca `dangerouslySetInnerHTML`/`innerHTML`/`v-html` con texto del usuario; si hace falta HTML, sanitizar (DOMPurify).
- SQL siempre parametrizado (ORM/PostgREST/consultas preparadas); nunca concatenar.
- Compose/Jetpack/React Native escapan solo; el riesgo está en WebViews, correos HTML, plantillas y PDFs generados.
- No abrir URLs del usuario sin validar el esquema (`https:` solamente).

### 15. Restringe la subida de archivos
Tipos MIME permitidos y tamaño máximo configurados **en el servidor** (bucket de Storage / reglas de Storage), no solo en la app. Rutas con el UID del dueño (`<uid>/...`) y política que lo exija. Nombres generados por el servidor, nunca el nombre original. Reescalar/recomprimir imágenes antes de subir. Nada ejecutable.

### 16. Limita las respuestas de la API
- Paginación obligatoria y tope de filas (`max_rows` de PostgREST, `limit` en cada consulta).
- Seleccionar solo las columnas necesarias; nunca `select *` hacia vistas públicas.
- Rate limiting por usuario/IP en las funciones del servidor, sobre todo las que cuestan plata.
- Errores sin trazas internas ni SQL: códigos estables (`KYC_IN_REVIEW`) que la app traduce.

### 17. Añade cabeceras de seguridad
En todo sitio o API web: `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` (o `frame-ancestors 'none'`), `Referrer-Policy: strict-origin-when-cross-origin` y `Permissions-Policy`. Next.js en `next.config` (`headers()`); Firebase Hosting en `firebase.json`; Vercel en `vercel.json`. CORS solo con los orígenes propios en funciones que no son webhooks.

### 18. Fuerza HTTPS
- Web: redirección a HTTPS + HSTS (regla 17).
- Android: `usesCleartextTraffic="false"` (o `network_security_config` sin excepciones) y URLs `https://` validadas en el build de release.
- iOS: ATS sin excepciones.
- Webhooks y callbacks solo en HTTPS.

### 19. Escanea las dependencias
- Dependabot (o Renovate) activado en el repo, con alertas de seguridad.
- En CI: OSV-Scanner (`google/osv-scanner-action`) sobre el lockfile; `pnpm audit` de pnpm 9 se queda colgado contra el servicio viejo de npm. Las transitivas vulnerables se fijan con `pnpm.overrides`; las *peer* (p. ej. `vite` de `vitest`) hay que declararlas explícitas.
- Revisar que los workflows sean YAML válido (dos puntos sin comillas en un `name:` rompen el archivo entero) y que `gradlew` esté en git con permiso de ejecución (`git update-index --chmod=+x`), o el CI falla con código 126.
- Versiones fijas (lockfile commiteado); revisar el changelog antes de subir una mayor.

---

## Cómo usar este archivo

**En la Fase 4 (blueprint)**: llenar la sección "Seguridad" del blueprint con una fila por regla —cómo se cumple en este stack y en qué paso del Build Order se implementa— y copiar la lista compacta al `CLAUDE.md` del proyecto. Las reglas 3, 4, 6, 7, 13 y 15 deben tener un paso explícito en el Build Order (no "al final").

**Checklist antes de publicar** (va en el último paso del Build Order):
- [ ] Ningún secreto en el repo ni en el APK/bundle (1, 2)
- [ ] Todas las tablas con RLS y política; probadas con un usuario que no es el dueño (3, 4, 6)
- [ ] Probado que el cliente no puede escribir campos protegidos por REST/SDK directo (7)
- [ ] Datos sensibles privados, cifrados y con autorización registrada (5)
- [ ] Rate limits de auth y CAPTCHA activos (10, 11)
- [ ] Cada función del servidor valida su entrada con esquema (13)
- [ ] Buckets con tipos y tamaño máximo (15)
- [ ] Cabeceras de seguridad y HTTPS verificados (17, 18)
- [ ] Dependabot y auditoría en CI (19)
