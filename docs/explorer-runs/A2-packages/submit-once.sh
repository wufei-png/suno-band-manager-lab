#!/bin/bash
set -euo pipefail
export PYTHONUNBUFFERED=1
ROOT="/Users/wufei2/github.com/wufei-png/suno/suno-band-manager-lab/docs/explorer-runs/A2-packages"
LOCK="/Users/wufei2/github.com/wufei-png/suno/suno-band-manager-lab/docs/explorer-runs/playwright.lock"
SESSION="suno-A2"

cleanup() {
  playwright-cli -s="$SESSION" detach >/dev/null 2>&1 || true
  if [ -f "$LOCK" ]; then
    h=$(tr -d '[:space:]' < "$LOCK" || true)
    if [ "$h" = "A2" ]; then
      rm -f "$LOCK"
      echo "released lock"
    fi
  fi
}
trap cleanup EXIT

python3 -u - <<'PY'
import os, time, pathlib
lock = pathlib.Path("/Users/wufei2/github.com/wufei-png/suno/suno-band-manager-lab/docs/explorer-runs/playwright.lock")
deadline = time.time() + 480
while time.time() < deadline:
    exists = lock.exists()
    holder = lock.read_text().strip() if exists else ""
    now = time.strftime("%H:%M:%S")
    print(f"{now} lock exists={exists} holder={holder!r}", flush=True)
    if not exists:
        try:
            fd = os.open(str(lock), os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o644)
            os.write(fd, b"A2\n")
            os.close(fd)
            print(f"{now} ACQUIRED", flush=True)
            break
        except FileExistsError:
            print(f"{now} race", flush=True)
    time.sleep(12)
else:
    print("TIMEOUT waiting for lock", flush=True)
    raise SystemExit(2)
PY

echo "ATTACH $(date +%H:%M:%S)"
playwright-cli attach --cdp=http://localhost:9222 --session "$SESSION"
playwright-cli -s="$SESSION" --raw tab-list > "$ROOT/tabs.txt" || true
cat "$ROOT/tabs.txt"

INDEX=$(python3 -u - <<'PY'
import pathlib, re, sys
text = pathlib.Path("/Users/wufei2/github.com/wufei-png/suno/suno-band-manager-lab/docs/explorer-runs/A2-packages/tabs.txt").read_text()
idx = None
for line in text.splitlines():
    if "run=A2" in line:
        m = re.search(r"(\d+)", line)
        if m:
            idx = m.group(1)
            break
if idx is None:
    sys.stderr.write(text + "\n")
    raise SystemExit("no run=A2 tab in tab-list")
print(idx, flush=True)
PY
)
echo "SELECT $INDEX"
playwright-cli -s="$SESSION" tab-select "$INDEX"
HREF=$(playwright-cli -s="$SESSION" --raw eval "location.href" || true)
echo "HREF=$HREF"
echo "$HREF" | grep -q "run=A2" || { echo "WRONG TAB"; exit 3; }

echo "FILL $(date +%H:%M:%S)"
playwright-cli -s="$SESSION" run-code --filename="$ROOT/fill-create.js" | tee "$ROOT/last-fill.txt"

echo "POLL SONGS $(date +%H:%M:%S)"
playwright-cli -s="$SESSION" --raw eval "JSON.stringify({href:location.href,credits:document.querySelector('button[aria-label*=Credits]')?.getAttribute('aria-label'),ids:[...new Set([...document.querySelectorAll(\"a[href*='/song/']\")].map(a=>(a.getAttribute('href')||'').match(/[0-9a-f-]{36}/i)?.[0]).filter(Boolean))]})" | tee "$ROOT/after-eval.txt"
