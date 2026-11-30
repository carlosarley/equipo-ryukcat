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
- 2026-11-30 (novedad): React RSC CVE-2026-126187 (React < 19.2.9) y lote de Next.js nov (corregido 16.4.5): en cada proyecto Next revisar package.json y si hay servidor (no export estatico). Node >= 22.23.5. PHP de Hostinger al dia.
