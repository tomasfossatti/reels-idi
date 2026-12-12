"""Genera la voz de un reel con la voz de marca y deja los tiempos por palabra.

Uso: python3 herramientas/voz.py videos/<ID>-<fecha>

Lee <carpeta>/voz/frases.json: lista de {"id", "tts", "texto"}.
- "tts" es lo que lee el motor (números y siglas escritos como se dicen).
- "texto" es lo que se muestra en subtítulos.

Escribe en <carpeta>/voz/: frase_<id>.wav, voz.wav, segmentos.json, words.json y control.json.
"""
import difflib
import json
import re
import sys
import time
import unicodedata
from pathlib import Path

import numpy as np
import soundfile as sf

REPO = Path(__file__).resolve().parent.parent
REF_AUDIO = REPO / "assets/voz/voz_marca.wav"
REF_TEXT = ("Entre que alguien tiene una idea y vos la tenés en la mano pueden pasar meses, o incluso años. "
            "Hoy te mostramos tres atajos que usan las empresas para achicar ese tiempo.")
SR_OUT = 24000
PAUSA_S = 0.28          # silencio entre frases
INTENTOS = 3


def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9ñ ]+", " ", s).split()


def numeros_a_palabras(tokens):
    try:
        from num2words import num2words
    except ImportError:
        return tokens
    out = []
    for t in tokens:
        if t.isdigit():
            out += norm(num2words(int(t), lang="es"))
        else:
            out.append(t)
    return out


def faltantes(texto, tts, oido):
    """Diferencias entre lo que había que decir y lo que oyó Whisper, comparando la secuencia en orden.

    Whisper a veces escribe números y siglas como el subtítulo («777», «TTM») y a veces como se dicen
    («tres de»), así que se compara contra las dos versiones y se queda con la que menos difiere.
    """
    a, b = _dif(texto, oido), _dif(tts, oido)
    return a if len(a) <= len(b) else b


def _dif(esperado, oido):
    esp = numeros_a_palabras(norm(esperado))
    oid = numeros_a_palabras(norm(oido))
    # Whisper transcribe el imperativo con voseo («comentá») como el vosotros de España («comentad»):
    # las dos llevan el acento en la última sílaba, así que se acepta.
    esp_set = set(esp)
    oid = [w[:-1] if w.endswith("d") and w[:-1] in esp_set and w not in esp_set else w for w in oid]
    sm = difflib.SequenceMatcher(a=esp, b=oid, autojunk=False)
    out = []
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag in ("replace", "delete"):
            out.append(" ".join(esp[i1:i2]) + (f" → {' '.join(oid[j1:j2])}" if j2 > j1 else " → (nada)"))
    return out


def recortar_silencio(w, sr, umbral=0.01):
    idx = np.where(np.abs(w) > umbral)[0]
    if len(idx) == 0:
        return w
    a = max(0, idx[0] - int(0.03 * sr))
    b = min(len(w), idx[-1] + int(0.08 * sr))
    return w[a:b]


def main(carpeta):
    carpeta = Path(carpeta)
    dvoz = carpeta / "voz"
    frases = json.loads((dvoz / "frases.json").read_text(encoding="utf-8"))

    import torch
    from faster_whisper import WhisperModel
    from qwen_tts import Qwen3TTSModel

    t0 = time.time()
    tts = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.bfloat16)
    asr = WhisperModel("small", device="cpu", compute_type="int8")
    print(f"modelos cargados en {time.time() - t0:.0f} s", flush=True)

    control = []
    for f in frases:
        hecha = dvoz / f"frase_{f['id']}.wav"
        if hecha.exists():   # retoma una corrida cortada: controla la frase ya generada y sigue
            w, sr = sf.read(hecha, dtype="float32")
            w16 = np.interp(np.arange(0, len(w), sr / 16000), np.arange(len(w)), w).astype(np.float32)
            oido = " ".join(s.text for s in asr.transcribe(w16, language="es")[0])
            falta = faltantes(f["texto"], f["tts"], oido)
            print(f"{f['id']} ya estaba: faltan {falta}", flush=True)
            if not falta:
                control.append({"id": f["id"], "intentos": "retomada", "faltan": [], "oido": oido.strip()})
                continue
        mejor = None
        for intento in range(1, INTENTOS + 1):
            t = time.time()
            w, sr = tts.generate_voice_clone(text=f["tts"], language="Spanish",
                                             ref_audio=str(REF_AUDIO), ref_text=REF_TEXT)
            w = recortar_silencio(np.asarray(w[0], dtype=np.float32), sr)
            w16 = np.interp(np.arange(0, len(w), sr / 16000), np.arange(len(w)), w).astype(np.float32)
            oido = " ".join(s.text for s in asr.transcribe(w16, language="es")[0])
            falta = faltantes(f["texto"], f["tts"], oido)
            print(f"{f['id']} intento {intento}: {time.time() - t:.0f} s, faltan {falta}", flush=True)
            if mejor is None or len(falta) < len(mejor[2]):
                mejor = (w, sr, falta, oido, intento)
            if not falta:
                break
        w, sr, falta, oido, intento = mejor
        sf.write(dvoz / f"frase_{f['id']}.wav", w, sr)
        control.append({"id": f["id"], "intentos": intento, "faltan": falta, "oido": oido.strip()})

    # Unir con pausas y registrar los segmentos de cada frase
    partes, segmentos, cursor = [], [], 0.0
    for f in frases:
        w, sr = sf.read(dvoz / f"frase_{f['id']}.wav", dtype="float32")
        if sr != SR_OUT:
            w = np.interp(np.arange(0, len(w), sr / SR_OUT), np.arange(len(w)), w).astype(np.float32)
        segmentos.append({"id": f["id"], "inicio": round(cursor, 3), "fin": round(cursor + len(w) / SR_OUT, 3)})
        partes += [w, np.zeros(int(PAUSA_S * SR_OUT), dtype=np.float32)]
        cursor += len(w) / SR_OUT + PAUSA_S
    voz = np.concatenate(partes[:-1])
    pico = np.max(np.abs(voz))
    voz = voz / pico * 0.89 if pico > 0 else voz            # pico en -1 dBFS
    sf.write(dvoz / "voz.wav", voz, SR_OUT)

    # Tiempos por palabra: Whisper sobre cada frase, mapeado a las palabras de "texto"
    words = []
    for f, seg in zip(frases, segmentos):
        w, _ = sf.read(dvoz / f"frase_{f['id']}.wav", dtype="float32")
        sr_f = sf.info(dvoz / f"frase_{f['id']}.wav").samplerate
        w16 = np.interp(np.arange(0, len(w), sr_f / 16000), np.arange(len(w)), w).astype(np.float32)
        res, _ = asr.transcribe(w16, language="es", word_timestamps=True)
        wp = [(x.word.strip(), x.start, x.end) for s in res for x in s.words]
        tts_tok = f["tts"].split()
        # tiempos de cada palabra del tts por alineación con lo oído
        oidos = [norm(x[0])[0] if norm(x[0]) else "" for x in wp]
        tts_n = [norm(x)[0] if norm(x) else "" for x in tts_tok]
        tiempos = [None] * len(tts_tok)
        sm = difflib.SequenceMatcher(a=tts_n, b=oidos, autojunk=False)
        for tag, i1, i2, j1, j2 in sm.get_opcodes():
            if tag == "equal" or (tag == "replace" and i2 - i1 == j2 - j1):
                for k in range(i2 - i1):
                    tiempos[i1 + k] = (wp[j1 + k][1], wp[j1 + k][2])
            elif tag == "replace" and j2 > j1:
                a, b = wp[j1][1], wp[j2 - 1][2]
                n = i2 - i1
                for k in range(n):
                    tiempos[i1 + k] = (a + (b - a) * k / n, a + (b - a) * (k + 1) / n)
        # rellenar huecos interpolando
        dur = len(w) / sr_f
        for k in range(len(tiempos)):
            if tiempos[k] is None:
                prev = tiempos[k - 1][1] if k > 0 and tiempos[k - 1] else 0.0
                nxt = next((t[0] for t in tiempos[k + 1:] if t), dur)
                tiempos[k] = (prev, prev + max(0.12, (nxt - prev) / 2))
        # mapear tokens del tts a tokens de "texto"
        txt_tok = f["texto"].split()
        sm2 = difflib.SequenceMatcher(a=[norm(x)[0] if norm(x) else x for x in txt_tok], b=tts_n, autojunk=False)
        for tag, i1, i2, j1, j2 in sm2.get_opcodes():
            if tag == "equal" or (tag == "replace" and i2 - i1 == j2 - j1):
                pares = [(i1 + k, j1 + k, j1 + k) for k in range(i2 - i1)]
            elif tag == "replace" or tag == "delete":
                jj1, jj2 = (j1, max(j1, j2 - 1)) if j2 > j1 else (max(0, j1 - 1), max(0, j1 - 1))
                pares = [(i, jj1, jj2) for i in range(i1, i2)]
            else:
                pares = []
            for i, ja, jb in pares:
                words.append({"palabra": txt_tok[i], "frase": f["id"],
                              "inicio": round(seg["inicio"] + tiempos[ja][0], 3),
                              "fin": round(seg["inicio"] + tiempos[jb][1], 3)})

    (dvoz / "segmentos.json").write_text(json.dumps(segmentos, ensure_ascii=False, indent=1), encoding="utf-8")
    (dvoz / "words.json").write_text(json.dumps(words, ensure_ascii=False, indent=1), encoding="utf-8")
    (dvoz / "control.json").write_text(json.dumps(control, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"listo: {len(voz) / SR_OUT:.1f} s de voz, {len(words)} palabras, total {time.time() - t0:.0f} s", flush=True)


if __name__ == "__main__":
    main(sys.argv[1])
