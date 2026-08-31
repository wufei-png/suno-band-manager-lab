#!/usr/bin/env python3
"""Submit one Suno Custom Create using the same v2-web API as OpenCLI,
from an already-logged-in Chrome-AgentDebug tab (&run=A1)."""
from __future__ import annotations

import asyncio
import json
import sys
import time
import urllib.request
import uuid
from pathlib import Path

import websockets

CDP = "http://127.0.0.1:9222"
RUN = "run=A1"
CREATE_URL = "https://suno.com/create?wid=default&run=A1"
STUDIO = "https://studio-api-prod.suno.com"
ROOT = Path(__file__).resolve().parent


def cdp_get(path: str):
    with urllib.request.urlopen(CDP + path, timeout=5) as resp:
        return json.loads(resp.read().decode())


def list_pages():
    tabs = cdp_get("/json/list")
    pages = []
    for t in tabs:
        if t.get("type") != "page":
            continue
        pages.append(t)
    return pages


async def call(ws, method, params=None, timeout=30, mid=None):
    if mid is None:
        call.n = getattr(call, "n", 0) + 1
        mid = call.n
    await ws.send(json.dumps({"id": mid, "method": method, "params": params or {}}))
    deadline = time.time() + timeout
    while True:
        remaining = deadline - time.time()
        if remaining <= 0:
            raise TimeoutError(method)
        msg = json.loads(await asyncio.wait_for(ws.recv(), timeout=remaining))
        if msg.get("id") == mid:
            if msg.get("error"):
                raise RuntimeError(f"{method}: {msg['error']}")
            return msg.get("result")


async def evaluate(ws, expression, timeout=45):
    result = await call(
        ws,
        "Runtime.evaluate",
        {
            "expression": expression,
            "returnByValue": True,
            "awaitPromise": True,
        },
        timeout=timeout,
    )
    if result.get("exceptionDetails"):
        raise RuntimeError(json.dumps(result["exceptionDetails"])[:800])
    return result.get("result", {}).get("value")


async def ensure_a1_page():
    pages = list_pages()
    for t in pages:
        if CREATE_URL.replace("https://", "") in t.get("url", "") or (
            "suno.com/create" in t.get("url", "") and RUN in t.get("url", "")
        ):
            return t
    version = cdp_get("/json/version")
    browser_ws = version["webSocketDebuggerUrl"]
    async with websockets.connect(browser_ws, max_size=8_000_000) as bws:
        result = await call(
            bws,
            "Target.createTarget",
            {"url": CREATE_URL},
            timeout=15,
        )
        target_id = result["targetId"]
    for _ in range(20):
        await asyncio.sleep(0.5)
        for t in list_pages():
            if t.get("id") == target_id or (RUN in t.get("url", "") and "suno.com/create" in t.get("url", "")):
                return t
    raise RuntimeError("failed to create run=A1 tab")


async def submit(pkg: dict):
    page = await ensure_a1_page()
    ws_url = page["webSocketDebuggerUrl"]
    async with websockets.connect(ws_url, max_size=16_000_000) as ws:
        await call(ws, "Runtime.enable", timeout=10)
        href = await evaluate(ws, "location.href", timeout=10)
        if RUN not in str(href):
            await call(ws, "Page.enable", timeout=10)
            await call(ws, "Page.navigate", {"url": CREATE_URL}, timeout=15)
            await asyncio.sleep(4)
            href = await evaluate(ws, "location.href", timeout=10)
        if RUN not in str(href):
            raise RuntimeError(f"refusing non-A1 tab: {href}")

        clerk = None
        for _ in range(30):
            clerk = await evaluate(
                ws,
                "!!(window.Clerk && window.Clerk.session)",
                timeout=10,
            )
            if clerk:
                break
            await asyncio.sleep(1)
        if not clerk:
            raise RuntimeError("Clerk session unavailable on A1 tab")

        session = await evaluate(
            ws,
            r"""
(async () => {
  const device = (() => {
    try {
      const fromCookie = document.cookie.split(';').map(s => s.trim()).find(s => s.startsWith('suno_device_id='));
      if (fromCookie) return decodeURIComponent(fromCookie.split('=')[1]);
      for (const key of ['device_id', 'deviceId', 'suno_device_id']) {
        const v = localStorage.getItem(key);
        if (v) return v.replace(/^"|"$/g, '');
      }
    } catch {}
    return crypto.randomUUID();
  })();
  const token = await window.Clerk.session.getToken();
  const headers = {
    'Authorization': 'Bearer ' + token,
    'browser-token': JSON.stringify({ token: btoa(JSON.stringify({ timestamp: Date.now() })) }),
    'device-id': device,
  };
  const billingRes = await fetch('https://studio-api-prod.suno.com/api/billing/info/', { headers });
  const billingText = await billingRes.text();
  let billing = null;
  try { billing = JSON.parse(billingText); } catch {}
  const captchaRes = await fetch('https://studio-api-prod.suno.com/api/c/check', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ ctype: 'generation' }),
  });
  const captcha = await captchaRes.json().catch(() => ({ ok: false, status: captchaRes.status }));
  return {
    href: location.href,
    device,
    billingOk: billingRes.ok,
    billingStatus: billingRes.status,
    planId: billing && (billing.plan && billing.plan.id),
    subscription_type: billing && billing.subscription_type,
    total_credits_left: billing && billing.total_credits_left,
    captcha,
  };
})()
""",
            timeout=40,
        )
        if not session or not session.get("planId"):
            raise RuntimeError("no planId: " + json.dumps(session)[:800])
        if session.get("captcha", {}).get("required"):
            print("WARN captcha.required=true; trying generate anyway", flush=True)
        if session.get("total_credits_left") is not None and session["total_credits_left"] < 10:
            raise RuntimeError("low credits: " + str(session["total_credits_left"]))

        device = session["device"]
        plan_id = session["planId"]
        transaction = str(uuid.uuid4())
        create_session = str(uuid.uuid4())
        body = {
            "token": None,
            "generation_type": "TEXT",
            "title": pkg["title"],
            "tags": pkg["tags"],
            "negative_tags": pkg["exclude"],
            "mv": "chirp-fenix",
            "prompt": pkg["lyrics"],
            "make_instrumental": True,
            "user_uploaded_images_b64": None,
            "metadata": {
                "web_client_pathname": "/create",
                "is_max_mode": False,
                "is_mumble": False,
                "create_mode": "custom",
                "user_tier": plan_id,
                "create_session_token": create_session,
                "disable_volume_normalization": False,
                "control_sliders": {
                    "weirdness_constraint": pkg["weirdness"],
                    "style_weight": pkg["style_weight"],
                },
            },
            "override_fields": [],
            "cover_clip_id": None,
            "cover_start_s": None,
            "cover_end_s": None,
            "persona_id": None,
            "artist_clip_id": None,
            "artist_start_s": None,
            "artist_end_s": None,
            "continue_clip_id": None,
            "continued_aligned_prompt": None,
            "continue_at": None,
            "transaction_uuid": transaction,
            "token_provider": None,
        }
        gen_js = f"""
(async () => {{
  const device = {json.dumps(device)};
  const token = await window.Clerk.session.getToken();
  const headers = {{
    'Authorization': 'Bearer ' + token,
    'browser-token': JSON.stringify({{ token: btoa(JSON.stringify({{ timestamp: Date.now() }})) }}),
    'device-id': device,
    'Content-Type': 'application/json',
  }};
  const res = await fetch('https://studio-api-prod.suno.com/api/generate/v2-web/', {{
    method: 'POST',
    headers,
    body: {json.dumps(json.dumps(body))},
  }});
  const text = await res.text();
  let parsed = null;
  try {{ parsed = JSON.parse(text); }} catch {{}}
  return {{ status: res.status, ok: res.ok, body: parsed, raw: parsed ? null : text.slice(0, 600) }};
}})()
"""
        gen = await evaluate(ws, gen_js, timeout=60)
        clips = ((gen or {}).get("body") or {}).get("clips") or []
        out = {
            "href": href,
            "session": {k: session.get(k) for k in ("planId", "total_credits_left", "captcha", "billingStatus")},
            "generate": {
                "status": gen.get("status") if gen else None,
                "ok": gen.get("ok") if gen else None,
                "clip_ids": [c.get("id") for c in clips if c.get("id")],
                "titles": [c.get("title") for c in clips],
                "raw_error": None if (gen and gen.get("ok")) else gen,
            },
        }
        return out


def load_pkg(stem: str) -> dict:
    return {
        "id": stem,
        "title": None,  # filled by caller via argv/json
        "lyrics": (ROOT / f"{stem}-lyrics.txt").read_text(),
        "tags": (ROOT / f"{stem}-tags.txt").read_text().strip(),
        "exclude": (ROOT / f"{stem}-exclude.txt").read_text().strip(),
        "weirdness": 0.42,
        "style_weight": 0.74,
    }


def main():
    meta_path = Path(sys.argv[1])
    meta = json.loads(meta_path.read_text())
    stem = meta["stem"]
    pkg = load_pkg(stem)
    pkg["title"] = meta["title"]
    pkg["weirdness"] = meta.get("weirdness", 0.42)
    pkg["style_weight"] = meta.get("style_weight", 0.74)
    out = asyncio.run(submit(pkg))
    out_path = ROOT / f"{stem}-result.json"
    out_path.write_text(json.dumps({"meta": meta, **out}, indent=2))
    print(json.dumps(out, indent=2)[:4000])
    ids = out.get("generate", {}).get("clip_ids") or []
    if not ids:
        sys.exit(2)


if __name__ == "__main__":
    main()
