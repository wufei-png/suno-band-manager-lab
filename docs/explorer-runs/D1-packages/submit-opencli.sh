#!/bin/bash
# Submit one Custom vocal Create via OpenCLI. On poll-timeout, recover clip ids from list.
set -euo pipefail
ROOT="/Users/wufei2/github.com/wufei-png/suno/suno-band-manager-lab/docs/explorer-runs/D1-packages"
STEM="${1:?stem}"
cd "$ROOT"
TITLE=$(python3 -c "import json; print(json.load(open('${STEM}.json'))['title'])")
WEIRDNESS=$(python3 -c "import json; print(json.load(open('${STEM}.json'))['weirdness'])")
STYLE_WEIGHT=$(python3 -c "import json; print(json.load(open('${STEM}.json'))['style_weight'])")
LYRICS=$(cat "${STEM}-lyrics.txt")
TAGS=$(cat "${STEM}-tags.txt")
EXCLUDE=$(cat "${STEM}-exclude.txt")
LOG="${STEM}-generate.log"
OUT="${STEM}-result.json"

python3 - "$TITLE" "${STEM}-before.json" <<'PY'
import json, re, subprocess, sys
title, out = sys.argv[1:]
raw = subprocess.check_output(
    ["opencli", "suno", "list", "--site-session", "ephemeral", "-f", "json"],
    text=True,
    timeout=90,
)
start = raw.find("[")
data = json.loads(raw[start:])
ids = []
for row in data:
    if (row.get("title") or "") == title:
        link = row.get("link") or ""
        m = re.search(r"[0-9a-f-]{36}", link, re.I)
        if m and m.group(0) not in ids:
            ids.append(m.group(0))
json.dump({"title": title, "ids": ids}, open(out, "w"), indent=2)
print(json.dumps({"before": ids}))
PY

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
import json, re, subprocess, sys, time
stem, title, gen_exit, log, out = sys.argv[1:]
text = ""
try:
    text = open(log, "rb").read().decode("utf-8", "replace")
except Exception:
    text = ""
clip_ids = re.findall(r"https://suno.com/song/([0-9a-f-]{36})", text, re.I)
captcha = bool(re.search(r"CAPTCHA|/api/c/check", text, re.I))
before = []
try:
    before = json.load(open(f"{stem}-before.json")).get("ids") or []
except Exception:
    before = []

def list_ids_for_title(title):
    raw = subprocess.check_output(
        ["opencli", "suno", "list", "--site-session", "ephemeral", "-f", "json"],
        text=True,
        timeout=90,
    )
    start = raw.find("[")
    data = json.loads(raw[start:])
    ids = []
    for row in data:
        if (row.get("title") or "") == title:
            link = row.get("link") or ""
            m = re.search(r"[0-9a-f-]{36}", link, re.I)
            if m:
                cid = m.group(0)
                if cid not in ids:
                    ids.append(cid)
    return ids

if len(clip_ids) < 2 and not captcha:
    for _ in range(4):
        now = list_ids_for_title(title)
        new = [i for i in now if i not in before]
        if len(new) >= 2:
            clip_ids = new[:2]
            break
        time.sleep(8)

# unique preserve order
seen = []
for cid in clip_ids:
    if cid not in seen and cid not in before:
        seen.append(cid)
clip_ids = seen[:2] if seen else clip_ids[:2]

result = {
    "stem": stem,
    "title": title,
    "generate_exit": int(gen_exit),
    "clip_ids": clip_ids[:2],
    "captcha": captcha,
    "before_ids": before,
    "recovered_from_list": len(re.findall(r"https://suno.com/song/([0-9a-f-]{36})", text, re.I)) < 2,
}
open(out, "w").write(json.dumps(result, indent=2) + "\n")
print(json.dumps(result, indent=2))
if captcha:
    sys.exit(3)
if len(clip_ids) < 2:
    sys.exit(2)
PY
