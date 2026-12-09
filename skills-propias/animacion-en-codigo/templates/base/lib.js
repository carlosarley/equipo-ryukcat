// lib.js — utilidades deterministas para animar en función del tiempo t.
// Todo es puro: el mismo t da siempre el mismo cuadro (requisito para render en paralelo y para el MP4 exacto).

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const inv = (a, b, x) => clamp((x - a) / (b - a));            // 0→1 mientras x va de a a b
export const remap = (x, a, b, c, d, ease = (k) => k) => lerp(c, d, ease(inv(a, b, x)));

// Curvas de aceleración (slow in / slow out). Casi nada se mueve a velocidad constante.
export const ease = {
  linear: (k) => k,
  inQuad: (k) => k * k, outQuad: (k) => 1 - (1 - k) ** 2,
  inOut: (k) => (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2),
  inCubic: (k) => k ** 3, outCubic: (k) => 1 - (1 - k) ** 3,
  inOutCubic: (k) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2),
  outExpo: (k) => (k >= 1 ? 1 : 1 - 2 ** (-10 * k)),
  inOutExpo: (k) => (k <= 0 ? 0 : k >= 1 ? 1 : k < 0.5 ? 2 ** (20 * k - 10) / 2 : (2 - 2 ** (-20 * k + 10)) / 2),
  backOut: (k, s = 1.70158) => 1 + (s + 1) * (k - 1) ** 3 + s * (k - 1) ** 2,   // overshoot y regreso
  backIn: (k, s = 1.70158) => (s + 1) * k ** 3 - s * k * k,                      // anticipación
  elasticOut: (k) => (k === 0 || k === 1 ? k : 2 ** (-10 * k) * Math.sin((k * 10 - 0.75) * (2 * Math.PI) / 3) + 1),
  bounceOut: (k) => {
    const n = 7.5625, d = 2.75;
    if (k < 1 / d) return n * k * k;
    if (k < 2 / d) return n * (k -= 1.5 / d) * k + 0.75;
    if (k < 2.5 / d) return n * (k -= 2.25 / d) * k + 0.9375;
    return n * (k -= 2.625 / d) * k + 0.984375;
  },
};
// cubic-bezier(x1,y1,x2,y2) igual que en CSS, p. ej. bezier(0.34,1.56,0.64,1) para el rebote del flat vector.
export function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const X = (t) => ((ax * t + bx) * t + cx) * t, Y = (t) => ((ay * t + by) * t + cy) * t, dX = (t) => (3 * ax * t + 2 * bx) * t + cx;
  return (x) => { let t = x; for (let i = 0; i < 8; i++) { const e = X(t) - x; if (Math.abs(e) < 1e-6) break; t -= e / (dX(t) || 1e-6); } return Y(clamp(t)); };
}

// Aleatorio con semilla: NUNCA Math.random() sin semilla.
export function rng(seed = 1) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const hash = (i, s = 0) => { let h = Math.imul((i | 0) ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(s | 0, 0xc2b2ae35); h ^= h >>> 13; h = Math.imul(h, 0x27d4eb2f); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
// ruido suave 1D (para vaivenes, cámara en mano, "boil" de línea)
export function noise1(x, s = 0) { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i, s) * 2 - 1, hash(i + 1, s) * 2 - 1, u); }
// "boil": cambia de dibujo 12 veces por segundo, como animación a mano (animar en dos)
export const boil = (t, fps = 12) => Math.floor(t * fps);

// Muelle amortiguado cerrado (follow-through sin estado): respuesta a un salto ocurrido en t0.
export const spring = (t, t0, freq = 3, damp = 4) => (t < t0 ? 0 : 1 - Math.exp(-damp * (t - t0)) * Math.cos(2 * Math.PI * freq * (t - t0)));

// Tiempo musical: todo cae en el pulso.
export const beat = (t, bpm) => (t * bpm) / 60;
export const pulse = (t, bpm, decay = 8) => { const b = beat(t, bpm); return Math.exp(-decay * (b - Math.floor(b)) * 60 / bpm); };

// Línea de tiempo: shots = [[inicio, fn], ...]; llama a fn(t, tLocal, dur, k) del plano activo.
export function shots(list, DUR) {
  return (t) => { for (let i = list.length - 1; i >= 0; i--) if (t >= list[i][0]) { const end = list[i + 1] ? list[i + 1][0] : DUR, lt = t - list[i][0]; return list[i][1](t, lt, end - list[i][0], lt / (end - list[i][0])); } };
}

// Texto que se escribe solo (typewriter) y palabras que entran escalonadas.
export const typed = (str, t, t0, cps = 18) => str.slice(0, Math.max(0, Math.floor((t - t0) * cps)));
export const stagger = (i, t, t0, gap = 0.07, d = 0.45) => inv(t0 + i * gap, t0 + i * gap + d, t);

// Cámara 2D: un único mundo→pantalla para que zoom, iris y seguimiento apunten al mismo sitio.
export function camera(ctx, { x, y, zoom = 1, rot = 0 }, W, H) {
  ctx.translate(W / 2, H / 2); ctx.rotate(rot); ctx.scale(zoom, zoom); ctx.translate(-x, -y);
  return (wx, wy) => { const c = Math.cos(rot), s = Math.sin(rot), dx = (wx - x) * zoom, dy = (wy - y) * zoom; return [W / 2 + dx * c - dy * s, H / 2 + dx * s + dy * c]; };
}
