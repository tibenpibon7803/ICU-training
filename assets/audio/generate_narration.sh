#!/usr/bin/env bash
# Pre-render the 3D journey narration with Piper neural TTS (offline, male US-English voice).
# Run from the repo root:   bash assets/audio/generate_narration.sh [voice] [journey]
#   voice   (default en_US-joe-medium, CC0). Other candidates: en_US-john-medium / en_US-bryce-medium /
#           en_US-norman-medium (reportedly public domain — read each MODEL_CARD's license line before using one).
#           DO NOT USE for this site: en_US-ryan-high (CC BY-NC-SA 4.0: non-commercial + share-alike). The script refuses
#           voices whose model card names a non-commercial or share-alike license unless ALLOW_NC=1 is set.
#   journey (default hypovolemic) = the key in window.JOURNEY_DATA, e.g. hypovolemic | acs.
#           Data file: assets/*/journey-<journey>-data.js (override with DATA=...). Output: assets/audio/<journey>/
#   e.g.    bash assets/audio/generate_narration.sh en_US-joe-medium acs
# Needs: python3, node, ffmpeg, network access to huggingface.co AND its file CDN (us.aws.cdn.hf.co / cdn-lfs.hf.co)
#        (or a WORK folder that already holds venv/ with piper-tts and the voice files).
# Output: assets/audio/<journey>/<scene id>-<n>.mp3 (64 kbps mono), then sets narrator.audio.enabled = true in the data file
#         and rewrites assets/audio/CREDITS.txt to cover every narration folder.
set -euo pipefail
VOICE="${1:-en_US-joe-medium}"
JOURNEY="${2:-${JOURNEY:-hypovolemic}}"
LENGTH_SCALE="${LENGTH_SCALE:-1.1}"          # >1 = slower, calmer delivery
WORK="${WORK:-${TMPDIR:-/tmp}/piper-narration}"
if [ -z "${DATA:-}" ]; then DATA=$(ls assets/*/journey-"$JOURNEY"-data.js 2>/dev/null | head -1 || true); fi
OUT=assets/audio/$JOURNEY
[ -d assets/audio ] || { echo "run from the repo root"; exit 1; }
[ -n "$DATA" ] && [ -f "$DATA" ] || { echo "no data file assets/*/journey-$JOURNEY-data.js"; exit 1; }
mkdir -p "$WORK" "$OUT"
[ -x "$WORK/venv/bin/python" ] || { python3 -m venv "$WORK/venv"; "$WORK/venv/bin/pip" install -q piper-tts; }
NAME="${VOICE#en_US-}"; SPK="${NAME%-*}"; Q="${NAME##*-}"
BASE="https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/$SPK/$Q"
for f in "$VOICE.onnx" "$VOICE.onnx.json" MODEL_CARD; do
  [ -s "$WORK/$VOICE.$f.ok" ] || { curl -fSL -o "$WORK/${f/MODEL_CARD/$VOICE.MODEL_CARD}" "$BASE/$f"; echo ok > "$WORK/$VOICE.$f.ok"; }
done
echo "Journey: $JOURNEY ($DATA -> $OUT)"
echo "Voice license: $(grep -i license "$WORK/$VOICE.MODEL_CARD" || echo 'see model card')"
# license guard: NC / share-alike audio would conflict with the site's terms and any future monetization
if grep -i license "$WORK/$VOICE.MODEL_CARD" | grep -qiE 'non-?commercial|share-?alike|by-nc|by-sa|nc-sa|nc-nd' && [ -z "${ALLOW_NC:-}" ]; then
  echo "Refusing: $VOICE license is non-commercial and/or share-alike (see $WORK/$VOICE.MODEL_CARD). Pick a CC0/public-domain voice."; exit 1
fi
# scene lines -> TSV: file<TAB>text (same naming as the player: <scene id>-<n>)
node -e '
  global.window = {}; require(require("path").resolve(process.argv[1]));
  const d = window.JOURNEY_DATA[process.argv[2]]; if (!d) { console.error("no JOURNEY_DATA." + process.argv[2]); process.exit(1); }
  for (const s of d.scenes) {
    const n = s.narration; if (!n) continue;
    (typeof n === "string" ? [{ text: n }] : n).forEach((x, k) => console.log(`${s.id}-${k + 1}\t${x.text.replace(/’/g, "\x27")}`));
  }' "$DATA" "$JOURNEY" > "$WORK/lines-$JOURNEY.tsv"
total=0
while IFS=$'\t' read -r id text; do
  printf '%s' "$text" | "$WORK/venv/bin/python" -m piper -m "$WORK/$VOICE.onnx" --length-scale "$LENGTH_SCALE" --sentence-silence 0.35 -f "$WORK/$JOURNEY-$id.wav"
  # 0.15 s lead-in, light fade-out, loudness-normalised, 64 kbps mono MP3
  ffmpeg -nostdin -loglevel error -y -i "$WORK/$JOURNEY-$id.wav" -af "adelay=150,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=44100" -ac 1 -b:a 64k "$OUT/$id.mp3"
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT/$id.mp3" < /dev/null); total=$(python3 -c "print($total+$d)")
  printf '%-14s %6.2fs  %s\n' "$id" "$d" "$(du -h "$OUT/$id.mp3" | cut -f1)"
done < "$WORK/lines-$JOURNEY.tsv"
echo "total speech: ${total}s   total size: $(du -ch "$OUT"/*.mp3 | tail -1 | cut -f1)"
sed -i "s/audio: { enabled: false,/audio: { enabled: true,/" "$DATA"
LIC=$(grep -i license "$WORK/$VOICE.MODEL_CARD" | sed 's/^[* ]*//')
# keep any other credits (e.g. lung sound recordings) that follow the narration block
REST=$(awk 'f{print} /^Narration scripts:/{f=1}' assets/audio/CREDITS.txt 2>/dev/null || true)
{
  echo "Narration audio (3D journeys)"
  for dir in assets/audio/*/; do
    j=$(basename "$dir"); ls "$dir"*.mp3 >/dev/null 2>&1 || continue
    df=$(ls assets/*/journey-"$j"-data.js 2>/dev/null | head -1 || true)
    [ -n "$df" ] || continue   # not a journey (e.g. heart-sounds, lung-sounds: credited further down)
    echo "- assets/audio/$j/*.mp3  (narration script: $df)"
  done
  echo
  echo "Synthesised offline with Piper neural text-to-speech (https://github.com/OHF-Voice/piper1-gpl)."
  echo "Voice model: $VOICE (https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/$SPK/$Q)"
  echo "Voice model license, per its MODEL_CARD retrieved $(date +%F): $LIC"
  echo "Engine: Piper (GPL-3.0), used offline as a tool; not distributed with this site. The narration is a synthetic voice."
  echo "Narration scripts: ICU Training. Regenerate with: bash assets/audio/generate_narration.sh <voice> <journey>"
  [ -n "$REST" ] && printf '%s\n' "$REST"
} > assets/audio/CREDITS.txt
echo "Done. narrator.audio.enabled set to true in $DATA"
