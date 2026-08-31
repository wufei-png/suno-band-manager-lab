#!/usr/bin/env python3
"""One Create: OpenCLI with 3-minute timeouts, then CDP check, then playwright click."""
from __future__ import annotations

import asyncio
import json
import os
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

import websockets

ROOT = Path("/Users/wufei2/github.com/wufei-png/suno/suno-band-manager-lab/docs/explorer-runs/A2-packages")
CDP = "http://127.0.0.1:9222"
BROWSER_TIMEOUT = "180"


def cdp_tabs():
    with urllib.request.urlopen(CDP + "/json/list", timeout=5) as resp:
        return [t for t in json.loads(resp.read().decode()) if t.get("type") == "page"]


def create_tab():
    tabs = cdp_tabs()
    for t in tabs:
        if "suno.com/create" in (t.get("url") or "") and "run=A2" in (t.get("url") or ""):
            return t
    for t in tabs:
        if "suno.com/create" in (t.get("url") or ""):
            return t
    raise RuntimeError("no suno create tab")


async def evaluate(expr: str, timeout: float = 30):
    page = create_tab()
    async with websockets.connect(page["webSocketDebuggerUrl"], max_size=8_000_000) as ws:
        await ws.send(json.dumps({
            "id": 1,
            "method": "Runtime.evaluate",
            "params": {"expression": expr, "returnByValue": True, "awaitPromise": False},
        }))
        deadline = time.time() + timeout
        while time.time() < deadline:
            msg = json.loads(await asyncio.wait_for(ws.recv(), timeout=max(0.1, deadline - time.time())))
            if msg.get("id") == 1:
                if msg.get("error"):
                    raise RuntimeError(msg["error"])
                return msg.get("result", {}).get("result", {}).get("value")
        raise TimeoutError("cdp evaluate")


def library_state():
    expr = """(() => {
      const rows = [];
      for (const a of document.querySelectorAll("a[href*='/song/']")) {
        const id = (a.getAttribute('href')||'').match(/[0-9a-f-]{36}/i)?.[0];
        const title = (a.innerText||'').trim();
        if (id) rows.push({id, title});
      }
      return JSON.stringify({
        href: location.href,
        credits: document.querySelector('button[aria-label*=Credit]')?.getAttribute('aria-label'),
        rows: rows.slice(0, 20)
      });
    })()"""
    raw = asyncio.run(evaluate(expr))
    return json.loads(raw)


def ids_for_title(state, title):
    return [r["id"] for r in state.get("rows") or [] if r.get("title") == title]


def fill_form(pkg: dict):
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
      [...document.querySelectorAll("button")].find(e => (e.innerText||"").trim()==="More Options")?.click();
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
      return JSON.stringify({{
        ok: true,
        title: titleInp && titleInp.value,
        styleLen: styleTa.value.length,
        createDisabled: !!(create && (create.disabled || create.getAttribute("aria-disabled")==="true")),
        credits: document.querySelector('button[aria-label*="Credit"]')?.getAttribute("aria-label"),
        href: location.href,
      }});
    }})()"""
    return json.loads(asyncio.run(evaluate(expr)))


def click_create():
    expr = """(() => {
      const overlay = document.getElementById("redeviation-bs-sidebar");
      if (overlay) overlay.style.display = "none";
      const create = document.querySelector('button[aria-label="Create song"]');
      if (!create) return JSON.stringify({ok:false, error:"no create"});
      if (create.disabled || create.getAttribute("aria-disabled")==="true") {
        return JSON.stringify({ok:false, error:"create disabled"});
      }
      create.click();
      return JSON.stringify({ok:true, href: location.href});
    })()"""
    return json.loads(asyncio.run(evaluate(expr)))


def wait_new_ids(title: str, before: list[str], seconds: int = 90):
    deadline = time.time() + seconds
    while time.time() < deadline:
        try:
            state = library_state()
        except Exception:
            time.sleep(3)
            continue
        now = ids_for_title(state, title)
        new = [i for i in now if i not in before]
        # unique preserve order
        seen = []
        for i in new:
            if i not in seen:
                seen.append(i)
        if len(seen) >= 2:
            return seen[:2], state
        time.sleep(4)
    state = library_state()
    now = ids_for_title(state, title)
    new = [i for i in now if i not in before]
    return new[:2], state


def opencli_generate(pkg: dict, log_path: Path):
    env = os.environ.copy()
    env["OPENCLI_BROWSER_COMMAND_TIMEOUT"] = BROWSER_TIMEOUT
    cmd = [
        "script", "-q", str(log_path),
        "opencli", "suno", "generate",
        "--lyrics", pkg["lyrics"],
        "--tags", pkg["style"],
        "--negative-tags", pkg["exclude"],
        "--title", pkg["title"],
        "--model", "chirp-fenix",
        "--weirdness", "0.35",
        "--style-weight", "0.80",
        "--instrumental", "true",
        "--sd", "true",
        "--timeout", "180",
        "-f", "json",
    ]
    proc = subprocess.run(cmd, env=env)
    return proc.returncode


def main():
    stem = sys.argv[1]
    title = sys.argv[2]
    pkg = {
        "lyrics": (ROOT / f"{stem}-lyrics.txt").read_text(),
        "style": (ROOT / f"{stem}-style.txt").read_text().strip(),
        "exclude": (ROOT / f"{stem}-exclude.txt").read_text().strip(),
        "title": title,
    }
    before_state = library_state()
    before = ids_for_title(before_state, title)
    print("before", json.dumps({"credits": before_state.get("credits"), "existing": before}), flush=True)

    log = ROOT / f"{stem}-generate.log"
    print("opencli generate start", flush=True)
    gen_exit = opencli_generate(pkg, log)
    print("opencli exit", gen_exit, flush=True)

    new, state = wait_new_ids(title, before, seconds=45)
    transport = "opencli"
    if len(new) < 2:
        print("opencli did not land pair; playwright fill+click", flush=True)
        filled = fill_form(pkg)
        print("filled", json.dumps(filled), flush=True)
        if not filled.get("ok") or filled.get("createDisabled"):
            raise SystemExit("fill failed: " + json.dumps(filled))
        clicked = click_create()
        print("clicked", json.dumps(clicked), flush=True)
        if not clicked.get("ok"):
            raise SystemExit("click failed: " + json.dumps(clicked))
        new, state = wait_new_ids(title, before, seconds=90)
        transport = "playwright"

    out = {
        "stem": stem,
        "title": title,
        "generate_exit": gen_exit,
        "transport": transport,
        "clip_ids": new,
        "credits": state.get("credits"),
    }
    (ROOT / f"{stem}-result.json").write_text(json.dumps(out, indent=2) + "\n")
    print(json.dumps(out, indent=2), flush=True)
    if len(new) < 2:
        raise SystemExit(2)


if __name__ == "__main__":
    main()
