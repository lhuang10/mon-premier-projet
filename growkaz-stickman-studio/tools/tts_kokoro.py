"""tools/tts_kokoro.py — generate a voiceover offline with Kokoro, plus a timestamped script.

  python tools/tts_kokoro.py --script script.txt --out-audio voice.wav --out-json script.json \
      [--voice ff_siwis --lang fr-fr --speed 1.15]

Script format: one sentence per line, '|' = short pause, blank line = long pause, '#' = comment.
Each phrase is synthesised separately, so the JSON cues ({start,end,text}) are exact.
Needs: pip install kokoro-onnx soundfile; models/kokoro-v1.0.onnx + models/voices-v1.0.bin
"""
import argparse, json, os, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def trim(a, thr=0.01):
    idx = np.where(np.abs(a) > thr)[0]
    if len(idx) == 0:
        return a[:0]
    pad = int(0.03 * 24000)
    return a[max(0, idx[0] - pad): idx[-1] + pad]

ap = argparse.ArgumentParser()
ap.add_argument("--script", required=True); ap.add_argument("--out-audio", required=True); ap.add_argument("--out-json", required=True)
ap.add_argument("--voice", default="ff_siwis"); ap.add_argument("--lang", default="fr-fr"); ap.add_argument("--speed", type=float, default=1.15)
ap.add_argument("--lead", type=float, default=0.25); ap.add_argument("--gap", type=float, default=0.18)
ap.add_argument("--line-gap", type=float, default=0.32); ap.add_argument("--para-gap", type=float, default=0.55)
a = ap.parse_args()

k = Kokoro(os.path.join(ROOT, "models/kokoro-v1.0.onnx"), os.path.join(ROOT, "models/voices-v1.0.bin"))
SR = 24000
out = [np.zeros(int(a.lead * SR), np.float32)]; t = a.lead; cues = []; pending_para = False
for raw in open(a.script, encoding="utf-8").read().split("\n"):
    line = raw.strip()
    if line.startswith("#"):
        continue
    if not line:
        pending_para = True; continue
    if cues:
        g = a.para_gap if pending_para else a.line_gap
        out.append(np.zeros(int(g * SR), np.float32)); t += g
    pending_para = False
    parts = [p.strip() for p in line.split("|") if p.strip()]
    for i, p in enumerate(parts):
        if i:
            out.append(np.zeros(int(a.gap * SR), np.float32)); t += a.gap
        audio, sr = k.create(p, voice=a.voice, speed=a.speed, lang=a.lang)
        audio = trim(audio.astype(np.float32))
        d = len(audio) / SR
        cues.append({"start": round(t, 3), "end": round(t + d, 3), "text": p})
        out.append(audio); t += d
        print(f"{cues[-1]['start']:6.2f}-{cues[-1]['end']:6.2f}  {p}")
wav = np.concatenate(out)
wav = wav / max(1e-6, np.abs(wav).max()) * 0.89
sf.write(a.out_audio, wav, SR)
json.dump(cues, open(a.out_json, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"TOTAL {t:.2f}s  {len(cues)} cues  {sum(len(c['text'].split()) for c in cues)} words")
