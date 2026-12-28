# Lecciones del implementador

Lecciones verificadas en trabajos reales. Una linea cada una, con fecha. Maximo ~60 lineas; el director resume cuando crece.

- 2026-11-25: una lista que arranca en [] no distingue vacia de no cargada; para ocultar algo por su tamano usar bandera de listo y mostrar mientras no llegue.
- 2026-11-25: grant por columna rompe select * del cliente: mover el secreto a otra tabla. Triggers de proteccion SECURITY INVOKER.
- 2026-11-26: emulador RTDB solo aplica reglas al namespace por defecto; declarar database como lista con ambas instance (demo-x y <proyecto>-default-rtdb).
- 2026-11-26: borrar cuentas del Auth emulator cierra la sesion de la app; resembrar = volver a entrar.
- 2026-11-26: Modo demo para tutoriales: worktree aparte (ruta corta, p. ej. C:\cav-demo) + rama demo/tutorial; bandera BuildConfig.USE_EMULATORS solo en debug (-PdemoEmuladores=true); release siempre a produccion. Si las reglas exigen sign_in_provider google.com, en emulador usar GoogleAuthProvider.getCredential(json falso) y pre-crear el usuario con accounts:batchCreate (Bearer owner).
- 2026-11-26: El emulador de Firestore carga reglas por project ID: arrancarlo con el mismo ID de google-services.json.
- 2026-11-27: Git Bash + adb: rutas `/sdcard/...` necesitan `MSYS_NO_PATHCONV=1`. AVD Pixel_9 con 2 GB se congela con apps KMP: arrancar con `-memory 3584`.
- 2026-11-27: Cario para grabar demo: `npx supabase start -x studio,imgproxy,vector,logflare,mailpit` + `supabase/demo/reiniciar-demo.sh`; build `-Plocal`. Pico y placa es preferencia local (pm clear lo resetea).
- 2026-11-29: Tode demo local: reiniciar-demo.sh [--con-solicitud] [--pro]; gradle -Plocal :composeApp:assembleCustomerDebug/assembleProviderDebug -> co.tode.app.dev / co.tode.pro.dev. Si /functions/v1 da 503: docker start supabase_edge_runtime_tode.
- 2026-11-30 (novedad): React RSC CVE-2026-126187 (React < 19.2.9) y lote de Next.js nov (corregido 16.4.5): en cada proyecto Next revisar package.json y si hay servidor (no export estatico). Node >= 22.23.5. PHP de Hostinger al dia.
- 2026-12-07 (novedad): Next 16.5 estable (2-dic) y release de seguridad de Next el 15-dic; Node seguridad 9-dic; React >= 19.2.9. Correr npm audit en cada proyecto (avisos altos en tar, cross-spawn, dompurify, react-router).
- 2026-12-10: SDK @anthropic-ai/sdk 1.x trae messages.parse + helpers/zod (zodOutputFormat, exige zod 4); resultado en parsed_output. next lint sin .eslintrc abre asistente interactivo.
- 2026-12-10: Next 16.5: middleware -> proxy.ts (funcion proxy), serverComponentsExternalPackages -> serverExternalPackages, `next lint` ya no existe (eslint . con flat config); `agentRules: false` evita AGENTS.md. lucide-react 1.x no trae iconos de marca.
- 2026-12-10: Tailwind 4: `npx @tailwindcss/upgrade --force` sin git; migrar tailwind.config a @theme a mano. tailwind-merge descarta tamanos propios (text-cap) si no se registran con extendTailwindMerge.
- 2026-12-10: Supabase: FK simple a tabla padre salta RLS; usar FK compuesta (id, user_id) + unique. `.contains()` sobre jsonb filtra mal: usar `.filter(col,'cs',JSON.stringify(v))`. GoTrue local no limita logins por contrasena: hook password_verification_attempt.
- 2026-12-10: Apps con IA: tope en vivo atomico (RPC security definer) en TODAS las rutas que llaman al modelo; no reembolsar si ya hubo llamada al modelo; auditor que falla cerrado; cifras finales comparadas en codigo contra el ledger de herramientas.
- 2026-12-10: matcher del proxy `/ruta/:path*` atrapa imagenes de public/ con el mismo nombre -> next/image 400. No borrar .next ni hacer build con next dev corriendo. icon.svg mejor que .ico hecho con ffmpeg.
- 2026-12-14 (novedad): Node >= 22.24.0 (9-dic, 4 CVE altas); Next 16.5.1 (10-dic) y parche de seguridad del 15-dic en la linea 16.5.x: subir todos los proyectos Next al salir.
- 2026-12-21 (novedad): Next >= 16.5.3 en todos los proyectos (16.5.2 corrigio 5 avisos altos; sin parche confirmado para 16.4.x). PHP de Hostinger >= 8.4.29 / 8.5.14. Expo 59.0.5: webview solo Fabric, RN 0.80+.
- 2026-12-22: Autorizacion nunca solo en middleware/Proxy de Next: repetirla en Server Components, Server Actions y consultas. Revisar cross-spawn >= 7.1.0 (Windows) con `npm ls cross-spawn`.
- 2026-12-22: Bot de WhatsApp Cloud API: contar mensajes de servicio (1.000 gratis al mes por numero) y tener metodo de pago, o deja de responder al pasar el cupo.
- 2026-12-28 (novedad): pnpm 12 < 12.10.0 tiene falla critica (CVE-2026-145650) y better-auth < 1.7.16 una alta: revisar si algun proyecto los usa.
