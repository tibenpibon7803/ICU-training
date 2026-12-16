#!/usr/bin/env bash
# Pre-render the 3D journey narration with Piper neural TTS (offline, male US-English voice).
# Run from the repo root:   bash assets/audio/generate_narration.sh [voice]
#   voice (default en_US-joe-medium, CC0). Alternatives: en_US-john-medium / en_US-bryce-medium /
#   en_US-norman-medium (public domain), en_US-ryan-high (best quality, but CC BY-NC-SA 4.0: non-commercial only).
# Needs: python3, node, ffmpeg, network access to huggingface.co AND its file CDN (us.aws.cdn.hf.co / cdn-lfs.hf.co).
# Output: assets/audio/hypovolemic/<scene id>-<n>.mp3 (64 kbps mono), then sets narrator.audio.enabled = true.
set -euo pipefail
VOICE="${1:-en_US-joe-medium}"
LENGTH_SCALE="${LENGTH_SCALE:-1.1}"          # >1 = slower, calmer delivery
WORK="${WORK:-${TMPDIR:-/tmp}/piper-narration}"
DATA=assets/shock/journey-hypovolemic-data.js
OUT=assets/audio/hypovolemic
[ -f "$DATA" ] || { echo "run from the repo root"; exit 1; }
mkdir -p "$WORK" "$OUT"
[ -x "$WORK/venv/bin/python" ] || { python3 -m venv "$WORK/venv"; "$WORK/venv/bin/pip" install -q piper-tts; }
NAME="${VOICE#en_US-}"; SPK="${NAME%-*}"; Q="${NAME##*-}"
BASE="https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/$SPK/$Q"
for f in "$VOICE.onnx" "$VOICE.onnx.json" MODEL_CARD; do
  [ -s "$WORK/$VOICE.$f.ok" ] || { curl -fSL -o "$WORK/${f/MODEL_CARD/$VOICE.MODEL_CARD}" "$BASE/$f"; echo ok > "$WORK/$VOICE.$f.ok"; }
done
echo "Voice license: $(grep -i license "$WORK/$VOICE.MODEL_CARD" || echo 'see model card')"
# scene lines -> TSV: file<TAB>text (same naming as the player: <scene id>-<n>)
node -e '
  global.window = {}; require(require("path").resolve(process.argv[1]));
  for (const s of window.JOURNEY_DATA.hypovolemic.scenes) {
    const n = s.narration; if (!n) continue;
    (typeof n === "string" ? [{ text: n }] : n).forEach((x, k) => console.log(`${s.id}-${k + 1}\t${x.text.replace(/’/g, "\x27")}`));
  }' "$DATA" > "$WORK/lines.tsv"
total=0
while IFS=$'\t' read -r id text; do
  printf '%s' "$text" | "$WORK/venv/bin/python" -m piper -m "$WORK/$VOICE.onnx" --length-scale "$LENGTH_SCALE" --sentence-silence 0.35 -f "$WORK/$id.wav"
  # 0.15 s lead-in, light fade-out, loudness-normalised, 64 kbps mono MP3
  ffmpeg -nostdin -loglevel error -y -i "$WORK/$id.wav" -af "adelay=150,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=44100" -ac 1 -b:a 64k "$OUT/$id.mp3"
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT/$id.mp3"); total=$(python3 -c "print($total+$d)")
  printf '%-12s %6.2fs  %s\n' "$id" "$d" "$(du -h "$OUT/$id.mp3" | cut -f1)"
done < "$WORK/lines.tsv"
echo "total speech: ${total}s   total size: $(du -ch "$OUT"/*.mp3 | tail -1 | cut -f1)"
sed -i "s/audio: { enabled: false,/audio: { enabled: true,/" "$DATA"
LIC=$(grep -i license "$WORK/$VOICE.MODEL_CARD" | sed 's/^[* ]*//')
cat > assets/audio/CREDITS.txt <<TXT
Narration audio (assets/audio/hypovolemic/*.mp3)
Synthesised offline with Piper neural text-to-speech (https://github.com/OHF-Voice/piper1-gpl).
Voice: $VOICE (https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/$SPK/$Q)
Voice $LIC
Narration script: ICU Training (assets/shock/journey-hypovolemic-data.js).
TXT
echo "Done. narrator.audio.enabled set to true in $DATA"
