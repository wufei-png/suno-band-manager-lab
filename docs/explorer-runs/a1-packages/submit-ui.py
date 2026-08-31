#!/usr/bin/env python3
"""Fill the run=A1 Create form and click Create song once. Capture generate API."""
from __future__ import annotations

import asyncio
import json
import sys
import time
import urllib.request
from pathlib import Path

import websockets

CDP = "http://127.0.0.1:9222"
RUN = "run=A1"
ROOT = Path(__file__).resolve().parent


def list_pages():
    with urllib.request.urlopen(CDP + "/json/list", timeout=5) as resp:
        return [t for t in json.loads(resp.read().decode()) if t.get("type") == "page"]


def a1_page():
    for t in list_pages():
        if "suno.com/create" in t.get("url", "") and RUN in t.get("url", ""):
            return t
    raise RuntimeError("no run=A1 create tab")


class Page:
    def __init__(self, ws):
        self.ws = ws
        self.n = 0
        self.pending = {}

    async def call(self, method, params=None, timeout=30):
        self.n += 1
        mid = self.n
        fut = asyncio.get_event_loop().create_future()
        self.pending[mid] = fut
        await self.ws.send(json.dumps({"id": mid, "method": method, "params": params or {}}))
        return await asyncio.wait_for(fut, timeout=timeout)

    async def pump(self, events):
        async for raw in self.ws:
            msg = json.loads(raw)
            if "id" in msg and msg["id"] in self.pending:
                fut = self.pending.pop(msg["id"])
                if msg.get("error"):
                    fut.set_exception(RuntimeError(f"{msg['error']}"))
                else:
                    fut.set_result(msg.get("result"))
            elif msg.get("method"):
                events.append(msg)

    async def evaluate(self, expression, timeout=40, await_promise=False):
        result = await self.call(
            "Runtime.evaluate",
            {"expression": expression, "returnByValue": True, "awaitPromise": await_promise},
            timeout=timeout,
        )
        if result.get("exceptionDetails"):
            raise RuntimeError(json.dumps(result["exceptionDetails"])[:800])
        return result.get("result", {}).get("value")


FILL_JS = r"""
((pkg) => {
  const setNative = (el, value) => {
    const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
    el.focus();
    setter.call(el, value);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  };
  const clickText = (t) => {
    const el = [...document.querySelectorAll('button, [role=radio], [role=tab]')].find(
      (e) => (e.innerText || '').trim() === t
    );
    if (el) el.click();
    return !!el;
  };
  document.getElementById('redeviation-bs-sidebar') && (document.getElementById('redeviation-bs-sidebar').style.display = 'none');
  document.querySelectorAll('#onetrust-consent-sdk,.immersive-translate-popup').forEach((e) => e.remove());

  const clicks = {
    Advanced: clickText('Advanced'),
    Write: clickText('Write'),
    v55: clickText('v5.5'),
    Instrumental: clickText('Instrumental'),
  };

  const editor = document.querySelector('[aria-label="Lyrics editor"]');
  if (editor) {
    editor.focus();
    document.execCommand('selectAll', false, null);
    document.execCommand('insertText', false, pkg.lyrics);
  }

  const styleTa =
    [...document.querySelectorAll('textarea')].find((el) =>
      (el.getAttribute('placeholder') || '').toLowerCase().includes('retrowave')
    ) ||
    [...document.querySelectorAll('textarea')].find(
      (el) =>
        el.offsetHeight >= 80 &&
        el.getAttribute('aria-label') !== 'Cowriter prompt' &&
        !(el.getAttribute('placeholder') || '').includes('Funny')
    );
  if (!styleTa) return { ok: false, error: 'no styles textarea', clicks };

  setNative(styleTa, pkg.style);
  const excludeInp = document.querySelector('input[placeholder="Exclude styles"]');
  if (!excludeInp) return { ok: false, error: 'no exclude', clicks };
  setNative(excludeInp, pkg.exclude);
  const titleInp = [...document.querySelectorAll('input[placeholder="Song Title (Optional)"]')].find(
    (el) => el.offsetWidth > 200
  );
  if (!titleInp) return { ok: false, error: 'no title', clicks };
  setNative(titleInp, pkg.title);

  const create = document.querySelector('button[aria-label="Create song"]');
  return {
    ok: true,
    clicks,
    href: location.href,
    lyricsLen: (editor && editor.innerText || '').length,
    styleVal: styleTa.value.slice(0, 80),
    titleVal: titleInp.value,
    excludeLen: excludeInp.value.length,
    createDisabled: !!(create && (create.disabled || create.getAttribute('aria-disabled') === 'true')),
    credits: document.querySelector('button[aria-label*="Credit"]')?.getAttribute('aria-label'),
  };
})
"""


async def submit(pkg):
    page_meta = a1_page()
    events = []
    async with websockets.connect(page_meta["webSocketDebuggerUrl"], max_size=16_000_000) as ws:
        page = Page(ws)
        pump_task = asyncio.create_task(page.pump(events))
        try:
            await page.call("Runtime.enable")
            await page.call("Network.enable")
            href = await page.evaluate("location.href")
            if RUN not in str(href):
                await page.call("Page.enable")
                await page.call("Page.navigate", {"url": "https://suno.com/create?wid=default&run=A1"})
                await asyncio.sleep(4)
                href = await page.evaluate("location.href")
            if RUN not in str(href):
                raise RuntimeError("wrong tab " + str(href))

            fill_expr = "(" + FILL_JS + ")(" + json.dumps({
                "lyrics": pkg["lyrics"],
                "style": pkg["tags"],
                "exclude": pkg["exclude"],
                "title": pkg["title"],
            }) + ")"
            filled = await page.evaluate(fill_expr)
            if not filled or not filled.get("ok"):
                return {"ok": False, "filled": filled}

            await asyncio.sleep(0.6)
            # sliders
            for label, percent in (("Weirdness", pkg["weirdness_pct"]), ("Style Influence", pkg["style_pct"])):
                box = await page.evaluate(
                    f'''(() => {{
                      const el = document.querySelector('[role=slider][aria-label="{label}"]');
                      if (!el) return null;
                      const r = el.getBoundingClientRect();
                      return {{x: r.x, y: r.y, w: r.width, h: r.height, now: el.getAttribute("aria-valuenow")}};
                    }})()'''
                )
                if box and box.get("w"):
                    x = box["x"] + max(2, min(box["w"] - 2, (percent / 100) * box["w"]))
                    y = box["y"] + box["h"] / 2
                    await page.call("Input.dispatchMouseEvent", {"type": "mousePressed", "x": x, "y": y, "button": "left", "clickCount": 1})
                    await page.call("Input.dispatchMouseEvent", {"type": "mouseReleased", "x": x, "y": y, "button": "left", "clickCount": 1})
            await asyncio.sleep(0.4)

            ready = await page.evaluate(
                '''(() => {
                  const create = document.querySelector('button[aria-label="Create song"]');
                  return {
                    href: location.href,
                    disabled: !!(create && (create.disabled || create.getAttribute("aria-disabled") === "true")),
                    credits: document.querySelector('button[aria-label*="Credit"]')?.getAttribute("aria-label"),
                    w: document.querySelector('[role=slider][aria-label="Weirdness"]')?.getAttribute("aria-valuenow"),
                    si: document.querySelector('[role=slider][aria-label="Style Influence"]')?.getAttribute("aria-valuenow"),
                  };
                })()'''
            )
            if RUN not in str(ready.get("href")):
                raise RuntimeError("tab drifted " + str(ready))
            if ready.get("disabled"):
                return {"ok": False, "error": "create disabled", "filled": filled, "ready": ready}

            await page.evaluate(
                '''(() => {
                  const b = document.querySelector('button[aria-label="Create song"]');
                  b.scrollIntoView({block:"center"});
                  b.click();
                })()'''
            )

            gen = None
            deadline = time.time() + 45
            while time.time() < deadline:
                await asyncio.sleep(0.4)
                for ev in events:
                    method = ev.get("method")
                    params = ev.get("params") or {}
                    url = (params.get("response") or params.get("request") or {}).get("url") or params.get("url") or ""
                    if "generate" in url.lower() and "v2-web" in url:
                        if method == "Network.responseReceived":
                            gen = {"requestId": params.get("requestId"), "response": params.get("response")}
                if gen:
                    break
            body = None
            if gen and gen.get("requestId"):
                try:
                    body = await page.call("Network.getResponseBody", {"requestId": gen["requestId"]}, timeout=15)
                except Exception as e:
                    body = {"error": str(e)}

            after = await page.evaluate(
                '''(() => ({
                  href: location.href,
                  credits: document.querySelector('button[aria-label*="Credit"]')?.getAttribute("aria-label"),
                  toasts: [...document.querySelectorAll("[role=status],[role=alert]")].map(e=>e.innerText.slice(0,160)).filter(Boolean).slice(0,6),
                  createDisabled: !!(document.querySelector('button[aria-label="Create song"]')?.disabled)
                }))()'''
            )
            if RUN not in str(after.get("href") or ""):
                try:
                    await page.call("Page.enable")
                    await page.call("Page.navigate", {"url": "https://suno.com/create?wid=default&run=A1"})
                except Exception:
                    pass
            parsed = None
            if isinstance(body, dict) and body.get("body"):
                try:
                    parsed = json.loads(body["body"])
                except Exception:
                    parsed = None
            clips = (parsed or {}).get("clips") or []
            return {
                "ok": bool(clips),
                "filled": filled,
                "ready": ready,
                "after": after,
                "generate_status": (gen or {}).get("response", {}).get("status"),
                "clip_ids": [c.get("id") for c in clips if c.get("id")],
                "titles": [c.get("title") for c in clips],
                "body_error": None if clips else (parsed or body),
            }
        finally:
            pump_task.cancel()


def main():
    meta = json.loads(Path(sys.argv[1]).read_text())
    stem = meta["stem"]
    pkg = {
        "title": meta["title"],
        "lyrics": (ROOT / f"{stem}-lyrics.txt").read_text(),
        "tags": (ROOT / f"{stem}-tags.txt").read_text().strip(),
        "exclude": (ROOT / f"{stem}-exclude.txt").read_text().strip(),
        "weirdness_pct": int(round(float(meta.get("weirdness", 0.42)) * 100)),
        "style_pct": int(round(float(meta.get("style_weight", 0.74)) * 100)),
    }
    out = asyncio.run(submit(pkg))
    Path(str(ROOT / f"{stem}-ui-result.json")).write_text(json.dumps({"meta": meta, **out}, indent=2, default=str))
    print(json.dumps(out, indent=2, default=str)[:5000])
    if not out.get("clip_ids"):
        sys.exit(2)


if __name__ == "__main__":
    main()
