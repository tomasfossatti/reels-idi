"""Control técnico de subtítulos: mide la banda cuadro por cuadro y lista los tramos vacíos.

Uso: python3 herramientas/control_subtitulos.py videos/<ID>-<fecha> <video.mp4>

Lee voz/segmentos.json y ficha.json (hook y pantallaCompleta). En cada frase que lleva subtítulos,
la banda tiene que tener texto desde que empieza la frase hasta que empieza la siguiente.
Sale con código 1 si encuentra tramos vacíos de más de 2 cuadros.
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np

FPS = 30
BANDA = (90, 1230, 870, 140)   # x, y, ancho, alto (sobre 1080x1920)
UMBRAL_BRILLO = 140            # píxel de texto blanco o naranja (el naranja #FE9900 en gris da ~166)
MIN_PIXELES = 40               # píxeles brillantes para considerar que hay texto


def main(carpeta, video):
    carpeta = Path(carpeta)
    segs = json.loads((carpeta / "voz/segmentos.json").read_text(encoding="utf-8"))
    ficha = json.loads((carpeta / "ficha.json").read_text(encoding="utf-8"))
    x, y, w, h = BANDA
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(video), "-vf", f"crop={w}:{h}:{x}:{y},format=gray", "-f", "rawvideo", "-"],
        capture_output=True, check=True).stdout
    frames = np.frombuffer(raw, dtype=np.uint8).reshape(-1, h, w)
    hay_texto = (frames > UMBRAL_BRILLO).sum(axis=(1, 2)) >= MIN_PIXELES

    sin_sub = {ficha.get("hook")} | set(ficha.get("pantallaCompleta", []))
    fallas = []
    for i, s in enumerate(segs):
        if s["id"] in sin_sub:
            continue
        fin = segs[i + 1]["inicio"] if i + 1 < len(segs) else s["fin"] + 0.5
        a, b = int((s["inicio"] + 0.15) * FPS), min(len(hay_texto), int(fin * FPS))
        vacio = None
        for k in range(a, b):
            if not hay_texto[k] and vacio is None:
                vacio = k
            if (hay_texto[k] or k == b - 1) and vacio is not None:
                if k - vacio > 2:
                    fallas.append((s["id"], vacio / FPS, k / FPS))
                vacio = None
    for frase, a, b in fallas:
        print(f"banda vacía en «{frase}»: {a:.2f}–{b:.2f} s")
    print("subtítulos: OK" if not fallas else f"subtítulos: {len(fallas)} tramos vacíos")
    sys.exit(1 if fallas else 0)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
