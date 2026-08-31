#!/usr/bin/env node
/**
 * Fill + submit Suno Create on the logged-in Chrome tab whose URL contains &run=C2.
 * Page-level CDP only. Does not use OpenCLI or playwright.lock.
 */
const fs = require("fs");
const path = require("path");

const RUN = "C2";
const PKG_PATH = process.argv[2] || path.join(__dirname, "p001.json");
const pkg = JSON.parse(fs.readFileSync(PKG_PATH, "utf8"));
const OUT = PKG_PATH.replace(/\.json$/, "-result.json");

async function listTabs() {
  const res = await fetch("http://127.0.0.1:9222/json/list");
  if (!res.ok) throw new Error("cdp list " + res.status);
  return res.json();
}

function findC2(tabs) {
  const hits = tabs.filter(
    (t) =>
      t.type === "page" &&
      typeof t.url === "string" &&
      t.url.includes("suno.com/create") &&
      /[?&]run=C2(?:&|$)/.test(t.url)
  );
  if (hits.length !== 1) {
    throw new Error(
      "C2 tab count=" +
        hits.length +
        " urls=" +
        tabs
          .filter((t) => t.url && t.url.includes("suno.com/create"))
          .map((t) => t.url)
          .join(" | ")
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
  send(method, params = {}, timeoutMs = 20000) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error("timeout " + method));
        }
      }, timeoutMs);
    });
  }
  async evaluate(expression, awaitPromise = false, timeoutMs = 20000) {
    const result = await this.send(
      "Runtime.evaluate",
      { expression, returnByValue: true, awaitPromise },
      timeoutMs
    );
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

const FILL_FN = `async (pkg) => {
  if (!/[?&]run=C2(?:&|$)/.test(location.href)) return { ok: false, error: "wrong tab " + location.href };

  const setNative = (el, value) => {
    const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
    el.focus();
    setter.call(el, value);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  };
  const clickText = (name) => {
    const b = [...document.querySelectorAll("button")].find((el) => el.innerText.trim() === name);
    if (b) { b.scrollIntoView({ block: "center" }); b.click(); }
    return !!b;
  };

  const overlay = document.getElementById("redeviation-bs-sidebar");
  if (overlay) overlay.style.display = "none";

  clickText("Advanced");
  await new Promise((r) => setTimeout(r, 400));
  clickText("v5.5");
  const write = [...document.querySelectorAll("[role=radio]")].find((el) => el.innerText.trim() === "Write");
  if (write && write.getAttribute("aria-checked") !== "true") write.click();
  clickText("Write");
  await new Promise((r) => setTimeout(r, 400));

  const editor = document.querySelector('[aria-label="Lyrics editor"]');
  if (!editor) return { ok: false, error: "no lyrics editor" };
  editor.focus();
  const sel = window.getSelection();
  sel.selectAllChildren(editor);
  const okInsert = document.execCommand("insertText", false, pkg.lyrics);
  if (!okInsert || (editor.innerText || "").length < 20) {
    editor.textContent = pkg.lyrics;
    editor.dispatchEvent(new InputEvent("input", { bubbles: true, data: pkg.lyrics, inputType: "insertFromPaste" }));
  }

  const styleTa = [...document.querySelectorAll("textarea")].find((el) => {
    const ph = el.getAttribute("placeholder") || "";
    const r = el.getBoundingClientRect();
    return r.x < 700 && r.width > 200 && ph.includes(",") && el.getAttribute("aria-label") !== "Cowriter prompt";
  });
  if (!styleTa) return { ok: false, error: "no styles textarea" };
  setNative(styleTa, pkg.style);

  const excludeInp = document.querySelector('input[placeholder="Exclude styles"]');
  if (!excludeInp) return { ok: false, error: "no exclude" };
  setNative(excludeInp, pkg.exclude);

  const titleInp = [...document.querySelectorAll('input[placeholder="Song Title (Optional)"]')].find((el) => el.offsetWidth > 200);
  if (!titleInp) return { ok: false, error: "no title" };
  setNative(titleInp, pkg.title);

  clickText(pkg.vocal || "Female");
  clickText("Custom");
  await new Promise((r) => setTimeout(r, 400));
  const dur = document.querySelector('input[aria-label="Duration"]')
    || [...document.querySelectorAll("input[type=number]")].find((el) => el.placeholder === "Auto");
  if (dur) setNative(dur, pkg.duration.includes(":") ? pkg.duration : String(pkg.duration_seconds));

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
  const si = clickSlider("Style Influence", pkg.style_influence / 100);

  await new Promise((r) => setTimeout(r, 400));
  const create = document.querySelector('button[aria-label="Create song"]');
  const state = {
    href: location.href,
    lyricsLen: (editor.innerText || "").length,
    lyricsHead: (editor.innerText || "").slice(0, 48),
    styleVal: styleTa.value.slice(0, 140),
    excludeVal: excludeInp.value,
    titleVal: titleInp.value,
    durationVal: dur ? dur.value : null,
    vocal: pkg.vocal,
    weird,
    si,
    weirdNow: document.querySelector('[role=slider][aria-label=Weirdness]')?.getAttribute("aria-valuenow"),
    siNow: document.querySelector('[role=slider][aria-label="Style Influence"]')?.getAttribute("aria-valuenow"),
    createDisabled: !!(create?.disabled || create?.getAttribute("aria-disabled") === "true"),
    credits: document.querySelector('button[aria-label*="Credits"]')?.getAttribute("aria-label"),
  };
  if (!/[?&]run=C2(?:&|$)/.test(state.href)) return { ok: false, error: "tab drifted", state };
  if (state.createDisabled) return { ok: false, error: "create disabled", state };
  if (state.lyricsLen < 20 || !state.titleVal) return { ok: false, error: "form incomplete", state };

  const origFetch = window.fetch.bind(window);
  const waiter = new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("generate fetch timeout")), 40000);
    window.fetch = async (...args) => {
      const res = await origFetch(...args);
      const url = typeof args[0] === "string" ? args[0] : (args[0] && args[0].url) || "";
      const method = (args[1] && args[1].method) || "GET";
      if (/\\/generate|\\/api\\/generate/i.test(url) && method.toUpperCase() === "POST") {
        try {
          const text = await res.clone().text();
          clearTimeout(t);
          resolve({ url, status: res.status, text: text.slice(0, 8000) });
        } catch (e) {
          clearTimeout(t);
          reject(e);
        }
      }
      return res;
    };
  });
  create.scrollIntoView({ block: "center" });
  create.click();
  let gen;
  try {
    gen = await waiter;
  } catch (e) {
    window.fetch = origFetch;
    return {
      ok: false,
      error: String(e.message || e),
      state,
      after: {
        credits: document.querySelector('button[aria-label*="Credits"]')?.getAttribute("aria-label"),
        toast: [...document.querySelectorAll("[role=status], [role=alert]")].map((e) => e.innerText.slice(0, 160)).slice(0, 6),
      },
    };
  }
  window.fetch = origFetch;
  let parsed = null;
  try { parsed = JSON.parse(gen.text); } catch {}
  const clips = (parsed && parsed.clips) ? parsed.clips.map((c) => ({ id: c.id, title: c.title, status: c.status })) : [];
  return {
    ok: gen.status === 200 && clips.length > 0,
    submitted: true,
    state,
    generateStatus: gen.status,
    generateUrl: gen.url,
    clips,
    batch: parsed && parsed.id,
    after: {
      href: location.href,
      credits: document.querySelector('button[aria-label*="Credits"]')?.getAttribute("aria-label"),
      toast: [...document.querySelectorAll("[role=status], [role=alert]")].map((e) => e.innerText.slice(0, 160)).slice(0, 6),
    },
  };
}`;

async function main() {
  const tabs = await listTabs();
  const tab = findC2(tabs);
  console.log("TAB", tab.url);
  const cdp = new Cdp(tab.webSocketDebuggerUrl);
  await cdp.connect();
  try {
    await cdp.send("Runtime.enable");
    const arg = JSON.stringify({
      lyrics: pkg.lyrics,
      style: pkg.style,
      exclude: pkg.exclude,
      title: pkg.title,
      vocal: pkg.vocal || "Female",
      weirdness: pkg.weirdness,
      style_influence: pkg.style_influence,
      duration: pkg.duration,
      duration_seconds: pkg.duration_seconds,
    });
    const result = await cdp.evaluate(`(${FILL_FN})(${arg})`, true, 70000);
    fs.writeFileSync(OUT, JSON.stringify({ tab: tab.url, pkg: pkg.id, result }, null, 2));
    console.log(JSON.stringify({ tab: tab.url, pkg: pkg.id, result }, null, 2));
    if (!result || !result.ok) process.exit(1);
  } finally {
    cdp.close();
  }
}

main().catch((err) => {
  console.error(JSON.stringify({ ok: false, error: String(err.stack || err) }));
  process.exit(1);
});
