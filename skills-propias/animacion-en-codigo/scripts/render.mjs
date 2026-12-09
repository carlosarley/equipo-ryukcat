#!/usr/bin/env node
// render.mjs — renderizador determinista HTML → video / fotogramas / hojas de contacto.
//
// Contrato de la página (index.html del proyecto):
//   window.DUR    = 8;                      // duración en segundos
//   window.FPS    = 30;                     // opcional (por defecto 30)
//   window.SIZE   = [1080, 1920];           // opcional [ancho, alto] (por defecto 1920x1080)
//   window.render = async (t) => { ... };   // dibuja el cuadro del segundo t. Puro: sin Date.now, sin estado entre cuadros
//   window.READY  = true;                   // cuando fuentes, imágenes y librerías ya cargaron
//
// Uso:
//   node render.mjs <carpeta>                          → <carpeta>/out/video.mp4 (sin audio)
//   node render.mjs <carpeta> --audio mix.wav          → mezcla el audio y masteriza a −14 LUFS
//   node render.mjs <carpeta> --stills 0.5,2,4         → PNG en <carpeta>/out/stills/
//   node render.mjs <carpeta> --sheet 0:8:0.5          → hoja de contacto (de 0 a 8 s cada 0.5 s) en out/sheet.jpg
//   node render.mjs <carpeta> --strip 2.0:2.6          → tira cuadro a cuadro de un momento en out/strip.jpg
//   opciones: --out ruta.mp4  --fps 30  --size 1080x1920  --from 0 --to 8  --workers 2  --crf 16  --scale 0.5 (previa rápida)
//             --mb 4 (motion blur: promedia N subcuadros)  --shutter 0.5  --cols 6
//
// Requiere: Node 18+, ffmpeg en el PATH, Chrome/Chromium/Edge instalado y `npm i puppeteer-core` (en la carpeta o global).
// Variable CHROME=<ruta> si el navegador no está en un lugar estándar.

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));

const require = createRequire(import.meta.url);
function loadPuppeteer(dir) {
  for (const base of [dir, process.cwd(), HERE]) {
    try { return createRequire(path.join(base, 'x.js'))('puppeteer-core'); } catch {}
  }
  try { return require('puppeteer-core'); } catch {}
  console.error('Falta puppeteer-core. Instálalo:  npm i puppeteer-core');
  process.exit(1);
}

function args(argv) {
  const a = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k.startsWith('--')) { const n = argv[i + 1]; if (n === undefined || n.startsWith('--')) a[k.slice(2)] = true; else { a[k.slice(2)] = n; i++; } }
    else a._.push(k);
  }
  return a;
}

function findChrome() {
  if (process.env.CHROME && fs.existsSync(process.env.CHROME)) return process.env.CHROME;
  const c = process.platform === 'win32' ? [
    `${process.env['PROGRAMFILES']}\\Google\\Chrome\\Application\\chrome.exe`,
    `${process.env['PROGRAMFILES(X86)']}\\Google\\Chrome\\Application\\chrome.exe`,
    `${process.env.LOCALAPPDATA}\\Google\\Chrome\\Application\\chrome.exe`,
    `${process.env['PROGRAMFILES(X86)']}\\Microsoft\\Edge\\Application\\msedge.exe`,
    `${process.env['PROGRAMFILES']}\\Microsoft\\Edge\\Application\\msedge.exe`,
  ] : process.platform === 'darwin' ? [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  ] : ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/snap/bin/chromium'];
  const hit = c.find((p) => p && fs.existsSync(p));
  if (!hit) { console.error('No encontré Chrome/Edge. Pon CHROME=<ruta al ejecutable>.'); process.exit(1); }
  return hit;
}

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.gif': 'image/gif',
  '.ttf': 'font/ttf', '.otf': 'font/otf', '.woff': 'font/woff', '.woff2': 'font/woff2', '.wav': 'audio/wav', '.mp3': 'audio/mpeg',
  '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json', '.bin': 'application/octet-stream', '.hdr': 'application/octet-stream', '.wasm': 'application/wasm' };

function serve(root) {
  return new Promise((res) => {
    const s = http.createServer((req, r) => {
      let p = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
      if (!p.startsWith(root)) { r.writeHead(403); return r.end(); }
      if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
      if (!fs.existsSync(p)) { r.writeHead(404); return r.end('404'); }
      r.writeHead(200, { 'Content-Type': MIME[path.extname(p).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      fs.createReadStream(p).pipe(r);
    });
    s.listen(0, '127.0.0.1', () => res(s));
  });
}

const A = args(process.argv.slice(2));
const dir = path.resolve(A._[0] || '.');
if (!fs.existsSync(path.join(dir, 'index.html'))) { console.error(`No hay index.html en ${dir}`); process.exit(1); }
const out = path.join(dir, 'out');
fs.mkdirSync(out, { recursive: true });
const puppeteer = loadPuppeteer(dir);
const chrome = findChrome();
const srv = await serve(dir);
const url = `http://127.0.0.1:${srv.address().port}/index.html`;
const GPU = (process.env.GPU_ARGS || '').split(' ').filter(Boolean);
const browser = await puppeteer.launch({ executablePath: chrome, headless: true,
  args: ['--no-sandbox', '--hide-scrollbars', '--mute-audio', '--force-color-profile=srgb', '--font-render-hinting=none', '--enable-unsafe-swiftshader', ...GPU] });

async function openPage(W, H, scale) {
  const page = await browser.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await page.setViewport({ width: W, height: H, deviceScaleFactor: scale });
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForFunction('window.READY === true && typeof window.render === "function"', { timeout: 60000 }).catch(() => {
    console.error('La página nunca puso window.READY = true o no definió window.render.\n' + errs.join('\n')); process.exit(1);
  });
  await page.evaluate(() => document.fonts && document.fonts.ready);
  return { page, errs };
}

// Lee la configuración de la página
const probe = await openPage(1920, 1080, 1);
const meta = await probe.page.evaluate(() => ({ dur: window.DUR, fps: window.FPS, size: window.SIZE }));
await probe.page.close();
const DUR = Number(A.duration || meta.dur);
if (!(DUR > 0)) { console.error('Define window.DUR (segundos) en la página.'); process.exit(1); }
const FPS = Number(A.fps || meta.fps || 30);
let [W, H] = A.size ? A.size.split('x').map(Number) : (meta.size || [1920, 1080]);
const SCALE = Number(A.scale || 1);
const MB = Math.max(1, Number(A.mb || 1));
const SHUTTER = Number(A.shutter || 0.5);

async function grab(page, t) {
  if (MB === 1) {
    await page.evaluate(async (tt) => { await window.render(tt); }, t);
    return page.screenshot({ type: 'png', captureBeyondViewport: false });
  }
  // motion blur: promedio de subcuadros dentro del obturador
  const shots = [];
  for (let i = 0; i < MB; i++) {
    const tt = t + (i / MB - 0.5) * SHUTTER / FPS;
    await page.evaluate(async (x) => { await window.render(x); }, Math.max(0, tt));
    shots.push(await page.screenshot({ type: 'png' }));
  }
  return { blur: shots };
}

function ffmpeg(argv, input) {
  return new Promise((res, rej) => {
    const p = spawn('ffmpeg', argv, { stdio: [input ? 'pipe' : 'ignore', 'ignore', 'inherit'] });
    p.on('exit', (c) => (c === 0 ? res() : rej(new Error('ffmpeg salió con ' + c))));
    if (input) input(p.stdin);
  });
}

function times(spec, step) {
  const [a, b, s] = spec.split(':').map(Number);
  const r = []; for (let t = a; t <= (b ?? a) + 1e-9; t += (s || step)) r.push(+t.toFixed(4)); return r;
}

async function tile(list, file, cols) {
  const st = list.length > 1 ? list[1] - list[0] : 0;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tile-'));
  const { page, errs } = await openPage(W, H, SCALE);
  for (let i = 0; i < list.length; i++) {
    let png = await grab(page, list[i]);
    if (png.blur) png = png.blur[Math.floor(png.blur.length / 2)];
    fs.writeFileSync(path.join(tmp, `f${String(i).padStart(4, '0')}.png`), png);
  }
  const c = Number(cols || Math.min(6, list.length)), rws = Math.ceil(list.length / c);
  const tw = Math.round(Math.min(480, 2880 / c));
  await ffmpeg(['-y', '-loglevel', 'error', '-i', path.join(tmp, 'f%04d.png'), '-vf',
    `scale=${tw}:-2,drawtext=text='%{expr\\:n*${st}+${list[0]}} s':x=6:y=6:fontsize=14:fontcolor=white:box=1:boxcolor=black@0.5,tile=${c}x${rws}:padding=4:color=gray`,
    '-frames:v', '1', file]).catch(async () => {
    await ffmpeg(['-y', '-loglevel', 'error', '-i', path.join(tmp, 'f%04d.png'), '-vf', `scale=${tw}:-2,tile=${c}x${rws}:padding=4:color=gray`, '-frames:v', '1', file]);
  });
  fs.rmSync(tmp, { recursive: true, force: true });
  if (errs.length) console.warn('Errores en la página:\n' + errs.slice(0, 10).join('\n'));
  console.log(`Hoja: ${file}  (tiempos: ${list.join(', ')})`);
}

try {
  if (A.stills) {
    const d = path.join(out, 'stills'); fs.mkdirSync(d, { recursive: true });
    const { page, errs } = await openPage(W, H, SCALE);
    for (const t of String(A.stills).split(',').map(Number)) {
      let png = await grab(page, t); if (png.blur) png = png.blur[0];
      const f = path.join(d, `t${t.toFixed(2).padStart(6, '0')}.png`); fs.writeFileSync(f, png); console.log(f);
    }
    if (errs.length) { console.error('Errores en la página:\n' + errs.join('\n')); process.exitCode = 2; }
  } else if (A.sheet) {
    await tile(times(String(A.sheet), 1), path.join(out, 'sheet.jpg'), A.cols);
  } else if (A.strip) {
    await tile(times(String(A.strip), 1 / FPS), path.join(out, 'strip.jpg'), A.cols || 8);
  } else {
    const from = Number(A.from || 0), to = Math.min(DUR, Number(A.to || DUR));
    const N = Math.round((to - from) * FPS);
    const workers = Math.max(1, Number(A.workers || Math.min(4, Math.max(1, os.cpus().length >> 1))));
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'frames-'));
    let done = 0; const t0 = Date.now();
    const jobs = [...Array(N).keys()];
    async function worker() {
      const { page, errs } = await openPage(W, H, SCALE);
      while (jobs.length) {
        const i = jobs.shift();
        const t = from + i / FPS;
        let r = await grab(page, t);
        const f = path.join(tmp, `f${String(i).padStart(6, '0')}`);
        if (r.blur) { r.blur.forEach((b, k) => fs.writeFileSync(`${f}_${k}.png`, b)); }
        else fs.writeFileSync(f + '.png', r);
        if (++done % FPS === 0) process.stdout.write(`\r${done}/${N} cuadros · ${((Date.now() - t0) / 1000).toFixed(0)} s`);
      }
      if (errs.length) console.warn('\nErrores en la página:\n' + errs.slice(0, 10).join('\n'));
      await page.close();
    }
    await Promise.all([...Array(workers)].map(worker));
    console.log('');
    if (MB > 1) { // promedia subcuadros con ffmpeg
      for (let i = 0; i < N; i++) {
        const f = path.join(tmp, `f${String(i).padStart(6, '0')}`);
        const ins = []; for (let k = 0; k < MB; k++) ins.push('-i', `${f}_${k}.png`);
        await ffmpeg(['-y', '-loglevel', 'error', ...ins, '-filter_complex', `mix=inputs=${MB}`, f + '.png']);
      }
    }
    const silent = path.join(out, 'video_silent.mp4');
    const outFile = path.resolve(A.out || path.join(out, 'video.mp4'));
    await ffmpeg(['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f%06d.png'),
      '-c:v', 'libx264', '-preset', 'medium', '-crf', String(A.crf || 16), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', A.audio ? silent : outFile]);
    if (A.audio) {
            const r = spawnSync(process.platform === 'win32' ? 'python' : 'python3', [path.join(HERE, 'master.py'), silent, path.resolve(A.audio), outFile], { stdio: 'inherit' });
      if (r.status !== 0) throw new Error('master.py falló');
    }
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log(`Listo: ${outFile}  (${Math.round(W*SCALE)}x${Math.round(H*SCALE)}, ${FPS} fps, ${(N / FPS).toFixed(2)} s)`);
  }
} finally {
  await browser.close(); srv.close();
}
