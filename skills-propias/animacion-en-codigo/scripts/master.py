#!/usr/bin/env python3
"""master.py — une video + audio y masteriza a −14 LUFS integrados, pico real ≤ −1 dBTP (normalización de dos pasadas).

Uso:  python master.py video_sin_audio.mp4 mezcla.wav salida.mp4 [--lufs -14] [--grain 6]
- El audio se recorta o rellena con silencio a la duración exacta del video.
- --grain N añade grano de película en ffmpeg (no en la página: el grano dibujado en el navegador hace el render lento).
Al final imprime la medición real (LUFS, pico) para el reporte.
"""
import json, re, subprocess, sys

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)

def dur(f):
    r = run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f])
    return float(r.stdout.strip())

def main():
    a = sys.argv[1:]
    if len(a) < 3:
        print(__doc__); sys.exit(1)
    vid, wav, out = a[:3]
    lufs = float(a[a.index("--lufs") + 1]) if "--lufs" in a else -14.0
    grain = int(a[a.index("--grain") + 1]) if "--grain" in a else 0
    D = dur(vid)
    pre = f"apad,atrim=0:{D:.3f},aresample=48000"
    # pasada 1: medir
    r = run(["ffmpeg", "-hide_banner", "-i", wav, "-af", f"{pre},loudnorm=I={lufs}:TP=-1:LRA=11:print_format=json", "-f", "null", "-"])
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", r.stderr, re.S)
    if not m:
        print(r.stderr[-2000:]); sys.exit("No pude medir el audio")
    j = json.loads(m.group(0))
    ln = (f"loudnorm=I={lufs}:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:"
          f"measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
    vf = ["-c:v", "copy"] if not grain else ["-vf", f"noise=alls={grain}:allf=t", "-c:v", "libx264", "-crf", "16", "-tune", "grain", "-pix_fmt", "yuv420p"]
    # pasada 2: aplicar y unir
    r = run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", vid, "-i", wav, "-map", "0:v", "-map", "1:a",
             *vf, "-af", f"{pre},{ln},alimiter=limit=0.84:level=false", "-c:a", "aac", "-b:a", "256k", "-ar", "48000", "-ac", "2",
             "-t", f"{D:.3f}", "-movflags", "+faststart", out])
    if r.returncode:
        print(r.stderr); sys.exit("ffmpeg falló al unir")
    # verificación
    r = run(["ffmpeg", "-hide_banner", "-i", out, "-af", "ebur128=peak=true", "-f", "null", "-"])
    I = re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr)
    P = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r.stderr)
    print(f"Masterizado: {out} · duración {dur(out):.2f} s · {I[-1] if I else '?'} LUFS · pico real {P[-1] if P else '?'} dBTP")

if __name__ == "__main__":
    main()
