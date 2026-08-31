#!/usr/bin/env node
/**
 * Fill + optionally submit Suno Create on the logged-in Chrome tab whose URL contains &run=D1.
 * Uses CDP Runtime.evaluate only (no new window, no untagged tabs).
 */
const fs = require("fs");
const path = require("path");

const PKG_DIR = "/Users/wufei2/github.com/wufei-png/suno/suno-band-manager-lab/docs/explorer-runs/D1-packages";
const SUBMIT = process.argv.includes("--submit");

function loadPkg() {
  const meta = JSON.parse(fs.readFileSync(path.join(PKG_DIR, "current.json"), "utf8"));
  return {
    ...meta,
    lyrics: fs.readFileSync(path.join(PKG_DIR, meta.lyricsFile), "utf8").replace(/\n$/, ""),
    style: fs.readFileSync(path.join(PKG_DIR, meta.styleFile), "utf8").trim(),
    exclude: fs.readFileSync(path.join(PKG_DIR, meta.excludeFile), "utf8").trim(),
  };
}

async function listTabs() {
  const res = await fetch("http://127.0.0.1:9222/json/list");
  if (!res.ok) throw new Error("cdp list " + res.status);
  return res.json();
}

function findD1(tabs) {
  const hits = tabs.filter(
    (t) => t.type === "page" && typeof t.url === "string" && t.url.includes("suno.com/create") && t.url.includes("run=D1")
  );
  if (hits.length !== 1) {
    throw new Error(
      "D1 tab count=" +
        hits.length +
        " urls=" +
        tabs.filter((t) => t.url && t.url.includes("suno.com/create")).map((t) => t.url).join(" | ")
    );
  }
  return hits[0];
}

class Cdp {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.id = 0;
    this.pending = new Map();
  }
  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve);
      this.ws.addEventListener("error", reject);
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error("timeout " + method));
        }
      }, 20000);
    });
  }
  async evaluate(expression, awaitPromise = false) {
    const result = await this.send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise,
    });
    if (result.exceptionDetails) {
      throw new Error("eval: " + (result.exceptionDetails.text || JSON.stringify(result.exceptionDetails)));
    }
    return result.result.value;
  }
  close() {
    try {
      this.ws.close();
    } catch {}
  }
}

const FILL_FN = `async (pkg, submit) => {
  if (!location.href.includes("run=D1")) return { ok: false, error: "wrong tab " + location.href };

  const setNative = (el, value) => {
    const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
    el.focus();
    setter.call(el, value);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  };

  const overlay = document.getElementById("redeviation-bs-sidebar");
  if (overlay) overlay.style.display = "none";

  const write = [...document.querySelectorAll("[role=radio]")].find((el) => el.innerText.trim() === "Write");
  if (write && write.getAttribute("aria-checked") !== "true") write.click();
  await new Promise((r) => setTimeout(r, 500));

  const editor = document.querySelector('[aria-label="Lyrics editor"]');
  if (!editor) return { ok: false, error: "no lyrics editor" };
  editor.focus();
  const sel = window.getSelection();
  sel.selectAllChildren(editor);
  const okInsert = document.execCommand("insertText", false, pkg.lyrics);
  if (!okInsert || !(editor.innerText || "").includes("[Chorus]")) {
    editor.textContent = pkg.lyrics;
    editor.dispatchEvent(new InputEvent("input", { bubbles: true, data: pkg.lyrics, inputType: "insertFromPaste" }));
  }

  const styleTa = [...document.querySelectorAll("textarea")].find((el) => {
    const ph = el.getAttribute("placeholder") || "";
    return ph.includes("didgeridoo") || ph.includes("retrowave") || (el.offsetHeight >= 80 && !ph.includes("Funny") && el.getAttribute("aria-label") !== "Cowriter prompt");
  });
  if (!styleTa) return { ok: false, error: "no styles textarea" };
  setNative(styleTa, pkg.style);

  const excludeInp = document.querySelector('input[placeholder="Exclude styles"]');
  if (!excludeInp) return { ok: false, error: "no exclude" };
  setNative(excludeInp, pkg.exclude);

  const titleInp = [...document.querySelectorAll('input[placeholder="Song Title (Optional)"]')].find((el) => el.offsetWidth > 200);
  if (!titleInp) return { ok: false, error: "no title" };
  setNative(titleInp, pkg.title);

  const male = [...document.querySelectorAll("button")].find((el) => el.innerText.trim() === "Male");
  if (male) male.click();

  const custom = [...document.querySelectorAll("button")].find((el) => el.innerText.trim() === "Custom");
  if (custom) custom.click();
  await new Promise((r) => setTimeout(r, 200));
  const dur = [...document.querySelectorAll("input[type=number]")].find((el) => el.placeholder === "Auto");
  if (dur) setNative(dur, String(pkg.durationSeconds));

  const clickSlider = (aria, pct) => {
    const el = document.querySelector('[role=slider][aria-label="' + aria + '"]');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const x = r.left + r.width * pct;
    const y = r.top + r.height / 2;
    el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, clientX: x, clientY: y }));
    el.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, clientX: x, clientY: y }));
    el.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, clientX: x, clientY: y }));
    el.dispatchEvent(new MouseEvent("mouseup", { bubbles: true, clientX: x, clientY: y }));
    el.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: x, clientY: y }));
    return el.getAttribute("aria-valuenow");
  };
  const weird = clickSlider("Weirdness", pkg.weirdness / 100);
  const si = clickSlider("Style Influence", pkg.styleInfluence / 100);

  await new Promise((r) => setTimeout(r, 400));
  const create = document.querySelector('button[aria-label="Create song"]');
  const state = {
    href: location.href,
    lyricsLen: (editor.innerText || "").length,
    lyricsHead: (editor.innerText || "").slice(0, 48),
    styleVal: styleTa.value.slice(0, 120),
    excludeVal: excludeInp.value,
    titleVal: titleInp.value,
    durationVal: dur ? dur.value : null,
    maleClass: male ? male.className.includes("standard") : null,
    weird,
    si,
    weirdNow: document.querySelector('[role=slider][aria-label=Weirdness]')?.getAttribute("aria-valuenow"),
    siNow: document.querySelector('[role=slider][aria-label="Style Influence"]')?.getAttribute("aria-valuenow"),
    createDisabled: !!(create?.disabled || create?.getAttribute("aria-disabled") === "true"),
    createText: create?.innerText,
    credits: document.querySelector('button[aria-label*="Credits"]')?.getAttribute("aria-label"),
  };
  if (!submit) return { ok: true, submitted: false, state };
  if (!state.href.includes("run=D1")) return { ok: false, error: "tab drifted", state };
  if (state.createDisabled) return { ok: false, error: "create disabled", state };
  create.click();
  await new Promise((r) => setTimeout(r, 4000));
  return {
    ok: true,
    submitted: true,
    state,
    after: {
      href: location.href,
      credits: document.querySelector('button[aria-label*="Credits"]')?.getAttribute("aria-label"),
      createText: document.querySelector('button[aria-label="Create song"]')?.innerText,
      toast: [...document.querySelectorAll("[role=status], [role=alert]")].map((e) => e.innerText.slice(0, 160)).slice(0, 6),
    },
  };
}`;

async function main() {
  const pkg = loadPkg();
  const tabs = await listTabs();
  const tab = findD1(tabs);
  const cdp = new Cdp(tab.webSocketDebuggerUrl);
  await cdp.connect();
  try {
    await cdp.send("Runtime.enable");
    const arg = JSON.stringify({
      lyrics: pkg.lyrics,
      style: pkg.style,
      exclude: pkg.exclude,
      title: pkg.title,
      weirdness: pkg.weirdness,
      styleInfluence: pkg.styleInfluence,
      durationSeconds: pkg.durationSeconds,
    });
    const result = await cdp.evaluate(`(${FILL_FN})(${arg}, ${SUBMIT})`, true);
    console.log(JSON.stringify({ tab: tab.url, submit: SUBMIT, result }, null, 2));
  } finally {
    cdp.close();
  }
}

main().catch((err) => {
  console.error(JSON.stringify({ ok: false, error: String(err.stack || err) }));
  process.exit(1);
});
