#!/bin/bash
# Submit one Custom Create via OpenCLI. On poll-timeout, recover clip ids from list.
set -euo pipefail
ROOT="/Users/wufei2/github.com/wufei-png/suno/suno-band-manager-lab/docs/explorer-runs/A2-packages"
STEM="${1:?stem}"
TITLE="${2:?title}"
cd "$ROOT"
LYRICS=$(cat "${STEM}-lyrics.txt")
TAGS=$(cat "${STEM}-style.txt")
EXCLUDE=$(cat "${STEM}-exclude.txt")
LOG="${STEM}-generate.log"
OUT="${STEM}-result.json"

set +e
script -q "$LOG" opencli suno generate \
  --lyrics "$LYRICS" \
  --tags "$TAGS" \
  --negative-tags "$EXCLUDE" \
  --title "$TITLE" \
  --model chirp-fenix \
  --weirdness 0.35 \
  --style-weight 0.80 \
  --instrumental true \
  --sd true \
  --timeout 90 \
  -f json
GEN_EXIT=$?
set -e
echo "GENERATE_EXIT:$GEN_EXIT"

python3 - "$STEM" "$TITLE" "$GEN_EXIT" "$LOG" "$OUT" <<'PY'
import json, os, re, subprocess, sys, time
stem, title, gen_exit, log, out = sys.argv[1:]
text = ""
try:
    text = open(log, "rb").read().decode("utf-8", "replace")
except Exception:
    text = ""
clip_ids = re.findall(r"https://suno.com/song/([0-9a-f-]{36})", text, re.I)
# also uuid-looking ids near Heater titles
if len(clip_ids) < 2:
    raw = subprocess.check_output(
        ["opencli", "suno", "list", "-f", "json"],
        text=True,
        timeout=90,
    )
    start = raw.find("[")
    data = json.loads(raw[start:])
    clip_ids = []
    for row in data:
        if (row.get("title") or "") == title:
            link = row.get("link") or ""
            m = re.search(r"[0-9a-f-]{36}", link, re.I)
            if m:
                clip_ids.append(m.group(0))
        if len(clip_ids) >= 2:
            break
result = {
    "stem": stem,
    "title": title,
    "generate_exit": int(gen_exit),
    "clip_ids": clip_ids[:2],
    "recovered_from_list": len(re.findall(r"https://suno.com/song/([0-9a-f-]{36})", text, re.I)) < 2,
}
open(out, "w").write(json.dumps(result, indent=2) + "\n")
print(json.dumps(result, indent=2))
if len(clip_ids) < 2:
    sys.exit(2)
PY
