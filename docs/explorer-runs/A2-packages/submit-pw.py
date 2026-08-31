#!/usr/bin/env python3
"""Fill Create form, click once, recover clip ids from studio feed API."""
from __future__ import annotations

import asyncio
import json
import sys
import time
import urllib.request
from pathlib import Path

import websockets

ROOT = Path("/Users/wufei2/github.com/wufei-png/suno/suno-band-manager-lab/docs/explorer-runs/A2-packages")
CDP = "http://127.0.0.1:9222"


def tabs():
    with urllib.request.urlopen(CDP + "/json/list", timeout=5) as resp:
        return [t for t in json.loads(resp.read().decode()) if t.get("type") == "page"]


def page_for(substr: str):
    for t in tabs():
        if substr in (t.get("url") or ""):
            return t
    raise RuntimeError("no tab " + substr)


async def evaluate(page, expr, await_promise=False, timeout=40):
    async with websockets.connect(page["webSocketDebuggerUrl"], max_size=16_000_000) as ws:
        await ws.send(json.dumps({
            "id": 1,
            "method": "Runtime.evaluate",
            "params": {"expression": expr, "returnByValue": True, "awaitPromise": await_promise},
        }))
        deadline = time.time() + timeout
        while time.time() < deadline:
            msg = json.loads(await asyncio.wait_for(ws.recv(), timeout=max(0.2, deadline - time.time())))
            if msg.get("id") == 1:
                if msg.get("error"):
                    raise RuntimeError(msg["error"])
                details = msg.get("result", {}).get("exceptionDetails")
                if details:
                    raise RuntimeError(json.dumps(details)[:800])
                return msg.get("result", {}).get("result", {}).get("value")
        raise TimeoutError("evaluate")


FEED_JS = r"""
(async () => {
  const token = await window.Clerk.session.getToken();
  const fromCookie = document.cookie.split(';').map(s => s.trim()).find(s => s.startsWith('suno_device_id='));
  const device = fromCookie ? decodeURIComponent(fromCookie.split('=')[1]) : crypto.randomUUID();
  const headers = {
    'Authorization': 'Bearer ' + token,
    'browser-token': JSON.stringify({ token: btoa(JSON.stringify({ timestamp: Date.now() })) }),
    'device-id': device,
  };
  const billing = await fetch('https://studio-api-prod.suno.com/api/billing/info/', { headers }).then(r => r.json());
  const feed = await fetch('https://studio-api-prod.suno.com/api/feed/v2?page=0', { headers }).then(r => r.json());
  const clips = (feed.clips || []).slice(0, 12).map(c => ({id: c.id, title: c.title, status: c.status}));
  return { credits: billing.total_credits_left, clips };
})()
"""


def feed():
    page = page_for("suno.com")
    return asyncio.run(evaluate(page, FEED_JS, await_promise=True, timeout=45))


def fill_and_click(pkg: dict):
    page = page_for("suno.com/create")
    expr = f"""(() => {{
      const pkg = {json.dumps(pkg)};
      const overlay = document.getElementById("redeviation-bs-sidebar");
      if (overlay) overlay.style.display = "none";
      const setNative = (el, value) => {{
        const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
        el.focus();
        setter.call(el, value);
        el.dispatchEvent(new Event("input", {{ bubbles: true }}));
        el.dispatchEvent(new Event("change", {{ bubbles: true }}));
      }};
      [...document.querySelectorAll("button, [role=tab]")].find(e => (e.innerText||"").trim()==="Advanced")?.click();
      [...document.querySelectorAll("button, [role=radio]")].find(e => (e.innerText||"").trim()==="Instrumental")?.click();
      const more = [...document.querySelectorAll("button")].find(e => (e.innerText||"").trim()==="More Options");
      if (more && !document.querySelector('input[placeholder="Exclude styles"]')) more.click();
      const styleTa = [...document.querySelectorAll("textarea")].find(el =>
        (el.getAttribute("placeholder")||"").toLowerCase().includes("humorvoll") ||
        (el.getAttribute("placeholder")||"").toLowerCase().includes("retrowave") ||
        (el.offsetHeight>=80 && el.getAttribute("aria-label")!=="Cowriter prompt")
      );
      if (!styleTa) return JSON.stringify({{ok:false, error:"no style"}});
      setNative(styleTa, pkg.style);
      const excludeInp = document.querySelector('input[placeholder="Exclude styles"]');
      if (excludeInp) setNative(excludeInp, pkg.exclude);
      const titleInp = [...document.querySelectorAll('input[placeholder="Song Title (Optional)"]')].find(el => el.offsetWidth>200);
      if (titleInp) setNative(titleInp, pkg.title);
      const create = document.querySelector('button[aria-label="Create song"]');
      const disabled = !!(create && (create.disabled || create.getAttribute("aria-disabled")==="true"));
      if (!create || disabled) return JSON.stringify({{ok:false, error:"create disabled", title: titleInp && titleInp.value}});
      create.click();
      return JSON.stringify({{ok:true, title: titleInp && titleInp.value, href: location.href}});
    }})()"""
    raw = asyncio.run(evaluate(page, expr, timeout=20))
    return json.loads(raw)


def ids_for(title, data):
    return [c["id"] for c in (data.get("clips") or []) if c.get("title") == title and c.get("id")]


def main():
    stem = sys.argv[1]
    title = sys.argv[2]
    pkg = {
        "style": (ROOT / f"{stem}-style.txt").read_text().strip(),
        "exclude": (ROOT / f"{stem}-exclude.txt").read_text().strip(),
        "title": title,
    }
    before = feed()
    before_ids = set(ids_for(title, before))
    before_credits = before.get("credits")
    print("before", json.dumps({"credits": before_credits, "existing": list(before_ids)}), flush=True)
    clicked = fill_and_click(pkg)
    print("clicked", json.dumps(clicked), flush=True)
    if not clicked.get("ok"):
        raise SystemExit("click failed")
    new = []
    last = before
    for i in range(24):
        time.sleep(5)
        last = feed()
        now = [i for i in ids_for(title, last) if i not in before_ids]
        print(f"poll {i} credits={last.get('credits')} new={now}", flush=True)
        if len(now) >= 2:
            new = now[:2]
            break
        if last.get("credits") is not None and before_credits is not None and last["credits"] < before_credits and len(now) >= 1:
            # keep waiting for second id
            new = now
    out = {
        "stem": stem,
        "title": title,
        "transport": "playwright",
        "clip_ids": new[:2],
        "credits": last.get("credits"),
        "clicked": clicked,
    }
    (ROOT / f"{stem}-result.json").write_text(json.dumps(out, indent=2) + "\n")
    print(json.dumps(out, indent=2), flush=True)
    if len(out["clip_ids"]) < 2:
        raise SystemExit(2)


if __name__ == "__main__":
    main()
