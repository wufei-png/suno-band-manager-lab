#!/bin/bash
# Submit one Custom vocal Create via OpenCLI. On poll-timeout, recover clip ids from list.
set -euo pipefail
ROOT="/Users/wufei2/github.com/wufei-png/suno/suno-band-manager-lab/docs/explorer-runs/b1-packages"
STEM="${1:?stem}"
TITLE="${2:?title}"
WEIRDNESS="${3:?weirdness 0-1}"
STYLE_WEIGHT="${4:?style-weight 0-1}"
cd "$ROOT"
LYRICS=$(cat "${STEM}-lyrics.txt")
TAGS=$(cat "${STEM}-tags.txt")
EXCLUDE=$(cat "${STEM}-exclude.txt")
LOG="${STEM}-generate.log"
OUT="${STEM}-result.json"

set +e
script -q "$LOG" opencli suno generate \
  --site-session ephemeral \
  --lyrics "$LYRICS" \
  --tags "$TAGS" \
  --negative-tags "$EXCLUDE" \
  --title "$TITLE" \
  --model chirp-fenix \
  --weirdness "$WEIRDNESS" \
  --style-weight "$STYLE_WEIGHT" \
  --sd true \
  --timeout 90 \
  -f json
GEN_EXIT=$?
set -e
echo "GENERATE_EXIT:$GEN_EXIT"

python3 - "$STEM" "$TITLE" "$GEN_EXIT" "$LOG" "$OUT" <<'PY'
import json, re, subprocess, sys
stem, title, gen_exit, log, out = sys.argv[1:]
text = ""
try:
    text = open(log, "rb").read().decode("utf-8", "replace")
except Exception:
    text = ""
clip_ids = re.findall(r"https://suno.com/song/([0-9a-f-]{36})", text, re.I)
captcha = bool(re.search(r"CAPTCHA|/api/c/check", text, re.I))
if len(clip_ids) < 2 and not captcha:
    raw = subprocess.check_output(
        ["opencli", "suno", "list", "--site-session", "ephemeral", "-f", "json"],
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
                cid = m.group(0)
                if cid not in clip_ids:
                    clip_ids.append(cid)
        if len(clip_ids) >= 2:
            break
result = {
    "stem": stem,
    "title": title,
    "generate_exit": int(gen_exit),
    "clip_ids": clip_ids[:2],
    "captcha": captcha,
    "recovered_from_list": len(re.findall(r"https://suno.com/song/([0-9a-f-]{36})", text, re.I)) < 2,
}
open(out, "w").write(json.dumps(result, indent=2) + "\n")
print(json.dumps(result, indent=2))
if captcha:
    sys.exit(3)
if len(clip_ids) < 2:
    sys.exit(2)
PY
