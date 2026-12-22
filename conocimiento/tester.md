# Lecciones del tester

Lecciones verificadas en trabajos reales. Una linea cada una, con fecha. Maximo ~60 lineas; el director resume cuando crece.

- 2026-11-25: adb en C:\AndroidSdk\platform-tools\adb.exe. Capturas con screencap a /sdcard + adb pull (redirigir > en PowerShell 5.1 corrompe el PNG). Tap: coordenadas reales = mostradas x1.21 en Pixel_9.
- 2026-11-25: DinoTask sigue el idioma del sistema (expo-localization); set-app-locales no lo cambia y el emulador no da root.
- 2026-12-10: Demo sin gastar API: reemplazar window.fetch con add_init_script y devolver ReadableStream con pausas; grabar una sola toma con marcas de tiempo y cortar con ffmpeg; cursor visible con un div que sigue mousemove. Revisar antes como la app pinta el markdown.
- 2026-12-10: imagenes con carga diferida dan naturalWidth 0 bajo el pliegue: desplazar y esperar antes de darlas por rotas. Primera carga de next dev es lenta: no medir tiempos en frio.
- 2026-12-22: Portadas o capturas con Playwright: ocultar la barra de desplazamiento y mirar los bordes. addInitScript persiste: probar 'sin permiso de cookies' en un contexto nuevo.
- 2026-12-14 (novedad): Playwright 1.66 rompe locator.waitForFunction (espera promesas), aria snapshots ([required]) y path de cookies: revisar tests al actualizar.
