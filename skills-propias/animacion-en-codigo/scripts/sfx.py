#!/usr/bin/env python3
"""sfx.py — sonido 100 % sintetizado (sin muestras ni licencias de terceros): efectos, ritmo y notas para mezclar.

Uso típico (en el mix.py del proyecto):

    import sys; sys.path.insert(0, "<ruta a la skill>/scripts")
    from sfx import *
    m = Mix(8.0)                                  # duración en segundos (igual a window.DUR)
    for t in beats(bpm=120, dur=8):  m.add(kick(), t, -6)
    m.add(whoosh(0.5), 1.6, -8, pan=-0.3)          # el whoosh termina justo antes del golpe
    m.add(impact(), 2.0, -3)                       # el momento fuerte
    m.add(pad([48, 55, 60, 64], 8), 0, -18)        # colchón armónico
    m.add(pop(), 3.1, -9); m.add(ding(84), 7.0, -10)
    m.write("out/mix.wav")                         # luego: render.mjs <carpeta> --audio out/mix.wav

Reglas: cada acción visible tiene su sonido; pon los tiempos desde los eventos de la página (window.EV) para que caigan
en el cuadro exacto; deja al menos un silencio antes del momento fuerte. Requiere numpy (pip install numpy).
"""
import wave
import numpy as np

SR = 48000
_rng = np.random.default_rng(7)  # semilla fija: el audio sale igual cada vez

def _t(d): return np.arange(int(d * SR)) / SR
def _env(n, a=0.002, r=0.1):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / max(r, 1e-4))
def db(x): return 10 ** (x / 20)
def mtof(m): return 440 * 2 ** ((m - 69) / 12)

def _lp(x, cutoff):
    """paso bajo de un polo; cutoff puede ser un número o un arreglo (barrido)."""
    c = np.broadcast_to(np.asarray(cutoff, float), x.shape)
    a = 1 - np.exp(-2 * np.pi * c / SR)
    y = np.empty_like(x); s = 0.0
    for i in range(len(x)):
        s += a[i] * (x[i] - s); y[i] = s
    return y

def noise(d): return _rng.uniform(-1, 1, int(d * SR))

# ---- efectos ----
def click(): n = noise(0.02); return n * _env(len(n), 0.0005, 0.004)
def pop(f=600):
    t = _t(0.12); f0 = f * (1 + 2 * np.exp(-t * 60))
    return np.sin(2 * np.pi * np.cumsum(f0) / SR) * _env(len(t), 0.001, 0.04)
def thump(f=70):
    t = _t(0.35); return np.sin(2 * np.pi * np.cumsum(f * (1 + np.exp(-t * 30))) / SR) * _env(len(t), 0.002, 0.12)
def kick(): return thump(55) * 1.2
def snare():
    t = _t(0.25); body = np.sin(2 * np.pi * 190 * t) * _env(len(t), 0.001, 0.05)
    return 0.6 * body + _lp(noise(0.25), 6000) * _env(len(t), 0.001, 0.08)
def hat(): n = noise(0.08); return (n - _lp(n, 7000)) * _env(len(n), 0.0005, 0.02)
def whoosh(d=0.6, up=True):
    n = noise(d); x = np.linspace(0, 1, len(n))
    sweep = 300 + 5000 * (x if up else 1 - x) ** 2
    shape = np.sin(np.pi * x) ** 1.5
    return _lp(n, sweep) * shape * 1.5
def riser(d=2.0):
    t = _t(d); x = t / d
    return (np.sin(2 * np.pi * np.cumsum(200 + 1800 * x ** 2) / SR) * 0.3 + _lp(noise(d), 500 + 8000 * x) * 0.7) * x ** 2
def impact():
    return np.concatenate([thump(45) * 1.4, np.zeros(int(0.5 * SR))])[: int(0.85 * SR)] + \
        np.pad(_lp(noise(0.85), 2500) * _env(int(0.85 * SR), 0.001, 0.25) * 0.8, (0, 0))
def ding(m=84, d=1.2):
    t = _t(d); f = mtof(m)
    return sum(np.sin(2 * np.pi * f * k * t) / k ** 1.5 for k in (1, 2.76, 5.4)) * _env(len(t), 0.001, d / 4)
def paper(d=0.2): n = noise(d); return _lp(n, 3000) * _env(len(n), 0.01, d / 3) * (0.5 + 0.5 * np.abs(np.sin(np.linspace(0, 40, len(n)))))
def typewriter(): return click() * 0.8 + pop(1800) * 0.2

# ---- música ----
def tone(m, d, kind="tri", vel=1.0):
    t = _t(d); f = mtof(m); ph = 2 * np.pi * f * t
    w = {"sine": np.sin(ph), "tri": 2 / np.pi * np.arcsin(np.sin(ph)), "square": np.sign(np.sin(ph)) * 0.5,
         "saw": 2 * (t * f % 1) - 1}[kind]
    a = np.minimum(1, t / 0.01) * np.minimum(1, (d - t) / 0.05)
    return w * a * vel
def pluck(m, d=0.6): return tone(m, d, "saw") * np.exp(-_t(d) * 6) * 0.6
def bass(m, d): x = tone(m, d, "saw"); return _lp(x, 400) * 1.5 + tone(m, d, "sine") * 0.5
def pad(notes, d, cutoff=1400):
    x = sum(tone(n, d, "saw", 0.25) + tone(n + 0.07, d, "saw", 0.25) for n in notes)
    fade = np.minimum(1, _t(d) / 0.8) * np.minimum(1, (d - _t(d)) / 1.0)
    return _lp(x, cutoff) * fade
def beats(bpm, dur, start=0.0, every=1):
    step = 60 / bpm * every; return list(np.arange(start, dur - 1e-6, step))

class Mix:
    def __init__(self, dur): self.L = np.zeros(int(dur * SR) + SR); self.R = np.zeros_like(self.L); self.dur = dur
    def add(self, x, at, gain_db=0.0, pan=0.0):
        i = int(at * SR); x = np.asarray(x) * db(gain_db)
        j = min(len(self.L), i + len(x)); x = x[: j - i]
        self.L[i:j] += x * np.sqrt((1 - pan) / 2) * 1.4142; self.R[i:j] += x * np.sqrt((1 + pan) / 2) * 1.4142
        return self
    def write(self, path):
        n = int(self.dur * SR); st = np.stack([self.L[:n], self.R[:n]], 1)
        peak = np.max(np.abs(st)) or 1; st = st / peak * 0.89  # master.py fija el volumen final (−14 LUFS)
        with wave.open(path, "wb") as w:
            w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
            w.writeframes((st * 32767).astype("<i2").tobytes())
        return path
