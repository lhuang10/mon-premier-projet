"""tools/tts_eleven.py — voiceover with ElevenLabs (one take, natural prosody) + exact cue timings.

  python tools/tts_eleven.py --script script.txt --voice VOICE_ID --out-audio voice.mp3 --out-json script.json [--speed 1.05]

Script format: same as tts_kokoro.py (one sentence per line, '|' splits a line into cues, '#' comments).
Uses /v1/text-to-speech/{voice}/with-timestamps; the API key is injected by the network proxy
(or set ELEVEN_API_KEY to send it yourself).
"""
import argparse, base64, json, os, sys, urllib.request

ap = argparse.ArgumentParser()
ap.add_argument("--script", required=True); ap.add_argument("--voice", required=True)
ap.add_argument("--out-audio", required=True); ap.add_argument("--out-json", required=True)
ap.add_argument("--model", default="eleven_multilingual_v2"); ap.add_argument("--speed", type=float, default=1.05)
ap.add_argument("--stability", type=float, default=0.4); ap.add_argument("--style", type=float, default=0.35)
a = ap.parse_args()

segs = []   # (text, separator-after)
for raw in open(a.script, encoding="utf-8").read().split("\n"):
    line = raw.strip()
    if not line or line.startswith("#"):
        if segs and not line: segs[-1][1] = "\n\n"
        continue
    parts = [p.strip() for p in line.split("|") if p.strip()]
    for i, p in enumerate(parts):
        segs.append([p, " " if i < len(parts) - 1 else "\n"])
text, spans = "", []
for p, sep in segs:
    spans.append((len(text), len(text) + len(p), p)); text += p + sep
text = text.strip()

body = {"text": text, "model_id": a.model, "language_code": "fr",
        "voice_settings": {"stability": a.stability, "similarity_boost": 0.8, "style": a.style, "use_speaker_boost": True, "speed": a.speed}}
req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{a.voice}/with-timestamps?output_format=mp3_44100_128",
                             data=json.dumps(body).encode(), headers={"Content-Type": "application/json", "xi-api-key": os.environ.get("ELEVEN_API_KEY", "proxy-injected")})
try:
    d = json.load(urllib.request.urlopen(req, timeout=300))
except urllib.error.HTTPError as e:
    sys.exit(f"HTTP {e.code}: {e.read().decode()[:400]}")
open(a.out_audio, "wb").write(base64.b64decode(d["audio_base64"]))
al = d.get("normalized_alignment") or d["alignment"]
chars, st, en = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
assert "".join(chars) == text[:len(chars)] or len(chars) == len(text), "alignment/text mismatch"
cues = []
for s0, s1, p in spans:
    s1 = min(s1, len(st)) - 1
    cues.append({"start": round(st[s0], 3), "end": round(en[s1], 3), "text": p})
json.dump(cues, open(a.out_json, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for c in cues: print(f"{c['start']:6.2f}-{c['end']:6.2f}  {c['text']}")
print(f"TOTAL {en[-1]:.2f}s  {len(cues)} cues")
