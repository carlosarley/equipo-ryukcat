# Lecciones del implementador

Lecciones verificadas en trabajos reales. Una linea cada una, con fecha. Maximo ~60 lineas; el director resume cuando crece.

- 2026-11-25: una lista que arranca en [] no distingue vacia de no cargada; para ocultar algo por su tamano usar bandera de listo y mostrar mientras no llegue.
- 2026-11-25: probar migraciones con 'npx supabase start -x edge-runtime,studio,realtime,storage-api' + 'supabase test db'; pglast solo valida sintaxis (no detecta recursion RLS 42P17).
- 2026-11-25: grant por columna rompe select * del cliente: mover el secreto a otra tabla. Triggers de proteccion SECURITY INVOKER.
- 2026-11-25: Edit/Write exigen Read previo; scripts con regex o comillas van en archivo con Write, no en heredoc.
- 2026-11-26: emulador RTDB solo aplica reglas al namespace por defecto; declarar database como lista con ambas instance (demo-x y <proyecto>-default-rtdb).
- 2026-11-26: borrar cuentas del Auth emulator cierra la sesion de la app; resembrar = volver a entrar.
- 2026-11-26: Modo demo para tutoriales: worktree aparte (ruta corta, p. ej. C:\cav-demo) + rama demo/tutorial; bandera BuildConfig.USE_EMULATORS solo en debug (-PdemoEmuladores=true); release siempre a produccion. Si las reglas exigen sign_in_provider google.com, en emulador usar GoogleAuthProvider.getCredential(json falso) y pre-crear el usuario con accounts:batchCreate (Bearer owner).
- 2026-11-26: El emulador de Firestore carga reglas por project ID: arrancarlo con el mismo ID de google-services.json.
- 2026-11-26: Para archivos de codigo grandes usar Write, no heredoc en Bash (rompe comillas y backticks).
- 2026-11-26: Google Sign-In que elige cuenta y no hace nada / codigo 10: leer la firma REAL del APK instalado (adb pull base.apk + apksigner verify --print-certs) y registrar ese SHA-1/256 en Firebase; no confiar en lo copiado de Play Console (Tode Pro: se registraron 2 llaves equivocadas antes).
- 2026-11-27: Git Bash + adb: rutas `/sdcard/...` necesitan `MSYS_NO_PATHCONV=1`. AVD Pixel_9 con 2 GB se congela con apps KMP: arrancar con `-memory 3584`.
- 2026-11-27: Cario para grabar demo: `npx supabase start -x studio,imgproxy,vector,logflare,mailpit` + `supabase/demo/reiniciar-demo.sh`; build `-Plocal`. Pico y placa es preferencia local (pm clear lo resetea).
- 2026-11-29: Tode demo local: reiniciar-demo.sh [--con-solicitud] [--pro]; gradle -Plocal :composeApp:assembleCustomerDebug/assembleProviderDebug -> co.tode.app.dev / co.tode.pro.dev. Si /functions/v1 da 503: docker start supabase_edge_runtime_tode.
- 2026-11-29: Tode: Kotlin y build.gradle.kts en CRLF en git; editar con newline='' y revisar git diff --stat.
- 2026-12-10: SDK @anthropic-ai/sdk 1.x trae messages.parse + helpers/zod (zodOutputFormat, exige zod 4); resultado en parsed_output. next lint sin .eslintrc abre asistente interactivo.
- 2026-12-10: Next 16.5: middleware -> proxy.ts (funcion proxy), serverComponentsExternalPackages -> serverExternalPackages, `next lint` ya no existe (eslint . con flat config); `agentRules: false` evita AGENTS.md. lucide-react 1.x no trae iconos de marca.
- 2026-12-10: Tailwind 4: `npx @tailwindcss/upgrade --force` sin git; migrar tailwind.config a @theme a mano. tailwind-merge descarta tamanos propios (text-cap) si no se registran con extendTailwindMerge.
- 2026-12-10: Supabase: FK simple a tabla padre salta RLS; usar FK compuesta (id, user_id) + unique. `.contains()` sobre jsonb filtra mal: usar `.filter(col,'cs',JSON.stringify(v))`. GoTrue local no limita logins por contrasena: hook password_verification_attempt.
- 2026-12-10: Apps con IA: tope en vivo atomico (RPC security definer) en TODAS las rutas que llaman al modelo; no reembolsar si ya hubo llamada al modelo; auditor que falla cerrado; cifras finales comparadas en codigo contra el ledger de herramientas.
- 2026-12-10: matcher del proxy `/ruta/:path*` atrapa imagenes de public/ con el mismo nombre -> next/image 400. No borrar .next ni hacer build con next dev corriendo. icon.svg mejor que .ico hecho con ffmpeg.
