import fs from 'fs';
import path from 'path';

const LOCK = '/Users/wufei2/github.com/wufei-png/suno/suno-band-manager-lab/docs/explorer-runs/playwright.lock';
const STALE_MS = 180_000;
const pkgPath = process.argv[2];
if (!pkgPath) {
  console.error('usage: node submit-cdp.mjs <package.json>');
  process.exit(2);
}
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
const pkgDir = path.dirname(path.resolve(pkgPath));
const readSidecar = (file, fallback) => {
  if (fallback) return fallback;
  if (!file) return '';
  return fs.readFileSync(path.join(pkgDir, file), 'utf8').trimEnd();
};
pkg.lyrics = readSidecar(pkg.lyrics_file, pkg.lyrics);
pkg.style = readSidecar(pkg.style_file, pkg.style);
pkg.exclude = readSidecar(pkg.exclude_file, pkg.exclude);
const RUN = pkg.run;
if (!RUN) throw new Error('package missing run');
const resultPath = pkgPath.replace(/\.json$/, '-result.json');
if (fs.existsSync(resultPath)) throw new Error('refusing resubmit, result exists: ' + resultPath);

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
function lockHolder() {
  try {
    return fs.readFileSync(LOCK, 'utf8').trim();
  } catch {
    return '';
  }
}
function lockAgeMs() {
  try {
    return Date.now() - fs.statSync(LOCK).mtimeMs;
  } catch {
    return Infinity;
  }
}
async function acquireLock() {
  for (let i = 0; i < 60; i++) {
    const holder = lockHolder();
    const age = lockAgeMs();
    const free = !holder || holder === RUN || holder === 'free' || age > STALE_MS;
    if (free) {
      fs.mkdirSync(path.dirname(LOCK), { recursive: true });
      fs.writeFileSync(LOCK, RUN);
      await sleep(150);
      if (lockHolder() === RUN) {
        console.log('LOCK acquired', RUN);
        return;
      }
    }
    await sleep(3000);
  }
  throw new Error('could not acquire playwright.lock holder=' + lockHolder());
}
function releaseLock() {
  try {
    if (lockHolder() === RUN) fs.unlinkSync(LOCK);
  } catch {}
}

class Cdp {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.id = 0;
    this.pending = new Map();
    this.network = [];
  }
  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.method === 'Network.responseReceived') {
        const url = msg.params?.response?.url || '';
        if (/suno\.com\/api/i.test(url) && /generat/i.test(url)) {
          this.network.push({
            requestId: msg.params.requestId,
            url,
            status: msg.params.response.status,
          });
        }
      }
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    });
  }
  send(method, params = {}, timeoutMs = 25000) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error('timeout ' + method));
        }
      }, timeoutMs);
    });
  }
  async evaluate(expression, awaitPromise = false, timeoutMs = 90000) {
    const result = await this.send(
      'Runtime.evaluate',
      { expression, returnByValue: true, awaitPromise },
      timeoutMs
    );
    if (result.exceptionDetails) {
      throw new Error('eval: ' + (result.exceptionDetails.text || JSON.stringify(result.exceptionDetails)));
    }
    return result.result.value;
  }
  async key(key, code, vk) {
    await this.send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
    await this.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
  }
  close() {
    try {
      this.ws.close();
    } catch {}
  }
}

async function findCreateTab() {
  const tabs = await (await fetch('http://127.0.0.1:9222/json/list')).json();
  const tagged = tabs.filter(
    (t) => t.type === 'page' && typeof t.url === 'string' && t.url.includes('suno.com/create') && t.url.includes(`run=${RUN}`)
  );
  if (tagged.length === 1) return tagged[0];
  const untagged = tabs.filter(
    (t) => t.type === 'page' && typeof t.url === 'string' && t.url.includes('suno.com/create') && !/run=/.test(t.url)
  );
  if (untagged.length === 1) return untagged[0];
  const any = tabs.filter((t) => t.type === 'page' && typeof t.url === 'string' && t.url.includes('suno.com/create') && !t.url.includes('stripe'));
  if (any.length === 1) return any[0];
  throw new Error(
    'create tab count tagged=' +
      tagged.length +
      ' untagged=' +
      untagged.length +
      ' urls=' +
      tabs.filter((t) => t.url && t.url.includes('suno.com/create')).map((t) => t.url).join(' | ')
  );
}

const FILL_FN = `async (pkg) => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const setNative = (el, value) => {
    const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
    el.focus();
    setter.call(el, value);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  };
  const clickNamed = (name) => {
    const b = [...document.querySelectorAll("button, [role=tab], [role=radio]")].find((el) => (el.innerText || "").trim() === name);
    if (!b) return false;
    b.scrollIntoView({ block: "center" });
    b.click();
    return true;
  };

  const overlay = document.getElementById("redeviation-bs-sidebar");
  if (overlay) overlay.style.display = "none";
  document.querySelectorAll("[data-base-ui-portal], [id^='redeviation'], .immersive-translate-popup").forEach((el) => { el.style.display = "none"; });

  const clearBtn = document.querySelector('button[aria-label="Clear all form inputs"]');
  if (clearBtn) {
    clearBtn.click();
    await wait(400);
    const confirm = [...document.querySelectorAll("button")].find((el) => /confirm/i.test((el.innerText || "").trim()));
    if (confirm) {
      confirm.click();
      await wait(700);
    }
  }

  clickNamed("Advanced");
  await wait(400);
  clickNamed("Write");
  await wait(300);
  clickNamed("v5.5");
  await wait(250);

  if (!document.querySelector('input[placeholder="Exclude styles"]')) {
    clickNamed("More Options");
    await wait(300);
  }

  const editor = document.querySelector('[aria-label="Lyrics editor"]');
  if (!editor) return { ok: false, error: "no lyrics editor" };
  editor.scrollIntoView({ block: "center" });
  editor.focus();

  const styleTa = [...document.querySelectorAll("textarea")].find((el) => {
    const r = el.getBoundingClientRect();
    const ph = el.getAttribute("placeholder") || "";
    return r.x < 700 && r.width > 200 && ph.includes(",") && el.getAttribute("aria-label") !== "Cowriter prompt";
  });
  if (!styleTa) return { ok: false, error: "no styles textarea" };
  setNative(styleTa, pkg.style);

  const excludeInp = document.querySelector('input[placeholder="Exclude styles"]');
  if (!excludeInp) return { ok: false, error: "no exclude" };
  setNative(excludeInp, pkg.exclude);

  for (const el of document.querySelectorAll('input[placeholder="Song Title (Optional)"]')) setNative(el, pkg.title);

  if (pkg.vocal) clickNamed(pkg.vocal);
  if (pkg.duration) {
    clickNamed("Custom");
    await wait(700);
    const dur = document.querySelector('input[aria-label="Duration"]') || [...document.querySelectorAll("input[type=number]")].find((el) => el.placeholder === "Auto");
    if (dur) {
      setNative(dur, String(pkg.duration));
      dur.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    }
  }

  await wait(300);
  return {
    ok: true,
    href: location.href,
    lyricsLen: (editor.innerText || "").length,
    lyricsHead: (editor.innerText || "").slice(0, 80),
    editorFocused: document.activeElement === editor || editor.contains(document.activeElement),
    style: styleTa.value,
    exclude: excludeInp.value,
    title: [...document.querySelectorAll('input[placeholder="Song Title (Optional)"]')].map((i) => i.value),
    duration: document.querySelector('input[aria-label="Duration"]')?.value || [...document.querySelectorAll("input[type=number]")].find((el) => el.placeholder === "Auto")?.value || null,
    weirdness: document.querySelector('[role=slider][aria-label="Weirdness"]')?.getAttribute("aria-valuenow"),
    styleInf: document.querySelector('[role=slider][aria-label="Style Influence"]')?.getAttribute("aria-valuenow"),
    createDisabled: document.querySelector('button[aria-label="Create song"]')?.disabled,
    credits: document.querySelector('button[aria-label*="Credits remaining"]')?.getAttribute("aria-label"),
  };
}`;

async function clickCss(cdp, x, y) {
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
  await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
}

async function dismissClearDialog(cdp, mode = 'cancel') {
  await cdp.evaluate(`(() => {
    const dlg = [...document.querySelectorAll('div')].find((el) => /Clear entire form\\?/i.test(el.innerText || ''));
    if (!dlg) return false;
    const label = ${JSON.stringify(mode)} === 'confirm' ? /confirm/i : /^cancel$/i;
    const b = [...dlg.querySelectorAll('button')].find((el) => label.test((el.innerText || '').trim()));
    if (b) b.click();
    return true;
  })()`);
  await sleep(400);
}

async function setSlider(cdp, label, value) {
  const target = Number(value);
  await dismissClearDialog(cdp, 'cancel');
  try { await cdp.send('Page.bringToFront'); } catch {}
  const before = await cdp.evaluate(`(() => {
    const overlay = document.getElementById("redeviation-bs-sidebar");
    if (overlay) overlay.style.display = "none";
    document.querySelectorAll("[data-base-ui-portal], [id^='redeviation'], .immersive-translate-popup").forEach((el) => { el.style.display = "none"; });
    const el = document.querySelector('[role="slider"][aria-label="${label}"]');
    if (!el) return null;
    el.scrollIntoView({ block: "center" });
    el.focus();
    const r = el.getBoundingClientRect();
    return { val: Number(el.getAttribute("aria-valuenow")), x: r.x, y: r.y, w: r.width, h: r.height, min: Number(el.getAttribute("aria-valuemin") || 0), max: Number(el.getAttribute("aria-valuemax") || 100) };
  })()`);
  if (!before || Number.isNaN(before.val)) throw new Error('missing slider ' + label);
  if (before.val === target) {
    console.log('slider', label, before.val, 'ok');
    return before.val;
  }
  const cx = before.x + before.w / 2;
  const cy = before.y + before.h / 2;
  await clickCss(cdp, cx, cy);
  await sleep(120);
  const steps = target - before.val;
  const key = steps >= 0 ? 'ArrowRight' : 'ArrowLeft';
  const vk = steps >= 0 ? 39 : 37;
  for (let i = 0; i < Math.abs(steps); i++) await cdp.key(key, 'Arrow' + (steps >= 0 ? 'Right' : 'Left'), vk);
  let now = Number(await cdp.evaluate(`document.querySelector('[role="slider"][aria-label="${label}"]')?.getAttribute("aria-valuenow")`));
  if (now !== target && before.w > 10) {
    const min = Number.isFinite(before.min) ? before.min : 0;
    const max = Number.isFinite(before.max) && before.max > min ? before.max : 100;
    const tx = before.x + 2 + (before.w - 4) * ((target - min) / (max - min));
    await clickCss(cdp, tx, cy);
    await sleep(200);
    now = Number(await cdp.evaluate(`document.querySelector('[role="slider"][aria-label="${label}"]')?.getAttribute("aria-valuenow")`));
    if (now !== target) {
      const nsteps = target - now;
      const nkey = nsteps >= 0 ? 'ArrowRight' : 'ArrowLeft';
      const nvk = nsteps >= 0 ? 39 : 37;
      for (let i = 0; i < Math.abs(nsteps) && i < 120; i++) await cdp.key(nkey, 'Arrow' + (nsteps >= 0 ? 'Right' : 'Left'), nvk);
      now = Number(await cdp.evaluate(`document.querySelector('[role="slider"][aria-label="${label}"]')?.getAttribute("aria-valuenow")`));
    }
  }
  console.log('slider', label, before.val, '->', now);
  if (now !== target) throw new Error('slider ' + label + ' would not reach ' + target + ' (now ' + now + ')');
  return now;
}

async function hideOverlays(cdp) {
  await cdp.evaluate(`(() => {
    const overlay = document.getElementById("redeviation-bs-sidebar");
    if (overlay) overlay.style.display = "none";
    document.querySelectorAll("[data-base-ui-portal], [id^='redeviation'], .immersive-translate-popup").forEach((el) => { el.style.display = "none"; });
  })()`);
}

async function tryCompassAudio(cdp, filePath) {
  if (!filePath) return { mode: 'skipped' };
  await hideOverlays(cdp);
  const opened = await cdp.evaluate(`(() => {
    const b = document.querySelector('button[aria-label="Add audio - Browse, upload, or record audio"]');
    if (!b) return { ok: false, error: 'no audio button' };
    b.scrollIntoView({ block: 'center' });
    b.click();
    return { ok: true };
  })()`);
  console.log('AUDIO open', JSON.stringify(opened));
  if (!opened?.ok) return { mode: 'no-button', opened };
  await sleep(900);
  const clickedUpload = await cdp.evaluate(`(() => {
    const item = [...document.querySelectorAll("button, [role=menuitem], [role=option], [role=menuitemradio]")].find((el) => /^Upload$/i.test((el.innerText || "").trim()));
    if (item) {
      item.click();
      return true;
    }
    return false;
  })()`);
  console.log('AUDIO upload-click', clickedUpload);
  await sleep(500);
  let nodeId = null;
  try {
    const doc = await cdp.send('DOM.getDocument', { depth: -1 });
    const q = await cdp.send('DOM.querySelector', { nodeId: doc.root.nodeId, selector: 'input[type=file]' });
    nodeId = q.nodeId;
  } catch (e) {
    console.log('AUDIO query file input', e.message);
  }
  if (!nodeId) {
    await cdp.evaluate(`(() => {
      const b = [...document.querySelectorAll("button")].find((el) => (el.innerText || "").trim() === "Cancel" || /close/i.test(el.getAttribute("aria-label") || ""));
      if (b) b.click();
    })()`);
    return { mode: 'no-file-input' };
  }
  try {
    await cdp.send('DOM.setFileInputFiles', { nodeId, files: [filePath] });
  } catch (e) {
    console.log('AUDIO setFileInputFiles failed', e.message);
    await cdp.evaluate(`(() => {
      const b = [...document.querySelectorAll("button")].find((el) => (el.innerText || "").trim() === "Cancel");
      if (b) b.click();
    })()`);
    return { mode: 'set-files-failed', error: e.message };
  }
  let last = null;
  for (let i = 0; i < 50; i++) {
    await sleep(500);
    last = await cdp.evaluate(`(() => {
      const body = document.body.innerText || "";
      return {
        existing: /existing recording/i.test(body) || /This audio matches/i.test(body) || /already (been )?uploaded/i.test(body) || /audio already/i.test(body),
        uploading: /Uploading Clip/i.test(body),
        hasInspo: /Inspo/i.test(body),
        hasCover: /\\bCover\\b/.test(body),
        hasContinue: /\\bContinue\\b/i.test(body),
        condition: document.querySelector('button[aria-label*="Change condition type"]')?.getAttribute("aria-label") || null,
        toast: [...document.querySelectorAll("[role=status], [role=alert]")].map((e) => (e.innerText || "").slice(0, 220)).filter(Boolean).slice(0, 6),
      };
    })()`);
    if (i % 6 === 0) console.log('AUDIO poll', i, JSON.stringify(last));
    if (last.existing) {
      await cdp.evaluate(`(() => {
        const labels = /^(Cancel|Close|OK|Got it|Don't use)$/i;
        const b = [...document.querySelectorAll("button")].find((el) => labels.test((el.innerText || "").trim()));
        if (b) b.click();
        const x = document.querySelector('[aria-label="Close"], [aria-label="Dismiss"]');
        if (x) x.click();
      })()`);
      await sleep(800);
      return { mode: 'existing-recording', last };
    }
    if (last.condition || (last.hasInspo && last.hasCover && !last.uploading && i > 4)) {
      await cdp.evaluate(`(() => {
        const full = [...document.querySelectorAll("button, [role=radio], [role=option]")].find((el) => /Full Song/i.test(el.innerText || ""));
        if (full) full.click();
        const inspo = [...document.querySelectorAll("button, [role=radio], [role=option], [role=tab]")].find((el) => /Inspo/i.test((el.innerText || "") + (el.getAttribute("aria-label") || "")));
        if (inspo) inspo.click();
        const cover = [...document.querySelectorAll("button, [role=radio], [role=option]")].find((el) => /\\bCover\\b/.test((el.innerText || "") + (el.getAttribute("aria-label") || "")));
        const inspoOn = /Inspo/i.test(document.querySelector('button[aria-label*="Change condition type"]')?.getAttribute("aria-label") || "");
        if (cover && /Cover/i.test(cover.getAttribute("aria-label") || cover.innerText || "") && !inspoOn) {
          // prefer Inspo; if Cover is selected, click Inspo again
        }
        const cont = [...document.querySelectorAll("button")].find((el) => /^Continue$/i.test((el.innerText || "").trim()));
        if (cont) cont.click();
      })()`);
      await sleep(700);
      const after = await cdp.evaluate(`(() => ({
        condition: document.querySelector('button[aria-label*="Change condition type"]')?.getAttribute("aria-label") || null,
        influence: document.querySelector('[role=slider][aria-label="Audio Influence"]')?.getAttribute("aria-valuenow") || null,
      }))()`);
      return { mode: 'attached', last, after };
    }
  }
  await cdp.evaluate(`(() => {
    const b = [...document.querySelectorAll("button")].find((el) => (el.innerText || "").trim() === "Cancel");
    if (b) b.click();
  })()`);
  await sleep(1500);
  const still = await cdp.evaluate(`(/Uploading Clip/i.test(document.body.innerText || ""))`);
  return { mode: still ? 'hung' : 'hung-cancelled', last };
}

async function readState(cdp) {
  return cdp.evaluate(`(() => {
    const slider = (l) => document.querySelector('[role="slider"][aria-label="'+l+'"]')?.getAttribute("aria-valuenow");
    const styleBox = [...document.querySelectorAll("textarea")].find((el) => (el.getAttribute("placeholder") || "").includes(",") && el.getAttribute("aria-label") !== "Cowriter prompt");
    return {
      url: location.href,
      credits: document.querySelector('button[aria-label*="Credits remaining"]')?.getAttribute("aria-label"),
      title: [...document.querySelectorAll('input[placeholder="Song Title (Optional)"]')].map((i) => i.value),
      lyricsHas: (document.querySelector('[aria-label="Lyrics editor"]')?.innerText || "").length,
      lyricsHead: (document.querySelector('[aria-label="Lyrics editor"]')?.innerText || "").slice(0, 80),
      style: styleBox?.value || "",
      exclude: document.querySelector('input[placeholder="Exclude styles"]')?.value || "",
      duration: document.querySelector('input[aria-label="Duration"]')?.value || null,
      weirdness: slider("Weirdness"),
      styleInf: slider("Style Influence"),
      audio: document.querySelector('button[aria-label*="Change condition type"]')?.getAttribute("aria-label") || null,
      createDisabled: document.querySelector('button[aria-label="Create song"]')?.disabled,
    };
  })()`);
}

let held = false;
let cdp = null;
try {
  await acquireLock();
  held = true;
  let tab = await findCreateTab();
  console.log('TAB', tab.url);
  cdp = new Cdp(tab.webSocketDebuggerUrl);
  await cdp.connect();
  await cdp.send('Runtime.enable');
  await cdp.send('Page.enable');

  const href = await cdp.evaluate('location.href');
  if (!href.includes(`run=${RUN}`)) {
    console.log('navigating to run=' + RUN);
    await cdp.send('Page.navigate', { url: `https://suno.com/create?wid=default&run=${RUN}` }, 30000);
    cdp.close();
    cdp = null;
    await sleep(3000);
    for (let i = 0; i < 15; i++) {
      try {
        tab = await findCreateTab();
        if ((tab.url || '').includes(`run=${RUN}`)) break;
      } catch {}
      await sleep(1000);
    }
    tab = await findCreateTab();
    console.log('RECONNECT', tab.url);
    cdp = new Cdp(tab.webSocketDebuggerUrl);
    await cdp.connect();
    await cdp.send('Runtime.enable');
    await cdp.send('Page.enable');
    await sleep(8000);
  }

  await cdp.send('Network.enable');
  let editorReady = false;
  for (let i = 0; i < 40; i++) {
    editorReady = await cdp.evaluate(`!!document.querySelector('[aria-label="Lyrics editor"]')`);
    if (editorReady) break;
    await sleep(500);
  }
  if (!editorReady) throw new Error('lyrics editor never appeared on ' + (await cdp.evaluate('location.href')));

  let fill = null;
  for (let attempt = 0; attempt < 4; attempt++) {
    fill = await cdp.evaluate(`(${FILL_FN})(${JSON.stringify({
      style: pkg.style,
      exclude: pkg.exclude,
      title: pkg.title,
      vocal: pkg.vocal || null,
      duration: pkg.duration || null,
    })})`, true);
    console.log('FILL', attempt, JSON.stringify(fill));
    if (fill?.ok) break;
    await sleep(3000);
  }
  if (!fill?.ok) throw new Error('fill failed ' + JSON.stringify(fill));

  await cdp.evaluate(`(() => {
    const editor = document.querySelector('[aria-label="Lyrics editor"]');
    if (!editor) throw new Error('no lyrics editor');
    editor.scrollIntoView({ block: "center" });
    editor.focus();
    const sel = window.getSelection();
    sel.selectAllChildren(editor);
  })()`);
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Meta', code: 'MetaLeft', modifiers: 4, windowsVirtualKeyCode: 91, nativeVirtualKeyCode: 91 });
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'a', code: 'KeyA', modifiers: 4, windowsVirtualKeyCode: 65, nativeVirtualKeyCode: 65 });
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'a', code: 'KeyA', modifiers: 4, windowsVirtualKeyCode: 65, nativeVirtualKeyCode: 65 });
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Meta', code: 'MetaLeft', modifiers: 4, windowsVirtualKeyCode: 91, nativeVirtualKeyCode: 91 });
  await sleep(120);
  await cdp.send('Input.insertText', { text: pkg.lyrics });
  await sleep(250);

  if (pkg.duration) {
    await cdp.evaluate(`(() => {
      const setNative = (el, value) => {
        const proto = window.HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(proto, "value").set.call(el, value);
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
      };
      const dur = document.querySelector('input[aria-label="Duration"]') || [...document.querySelectorAll("input[type=number]")].find((el) => el.placeholder === "Auto");
      if (dur) setNative(dur, ${JSON.stringify(pkg.duration)});
    })()`);
  }

  await setSlider(cdp, 'Weirdness', pkg.weirdness);
  await setSlider(cdp, 'Style Influence', pkg.style_influence);

  let compass = { mode: 'skipped' };
  if (pkg.try_compass_audio && pkg.compass_audio) {
    compass = await tryCompassAudio(cdp, pkg.compass_audio);
    console.log('COMPASS', JSON.stringify(compass));
    if (compass.mode === 'attached') {
      try {
        await setSlider(cdp, 'Audio Influence', pkg.audio_influence || 22);
      } catch (e) {
        console.log('AUDIO influence slider', e.message);
        const switched = await cdp.evaluate(`(() => {
          const b = [...document.querySelectorAll("button, [role=radio], [role=option], [role=tab]")].find((el) => /Inspo/i.test((el.innerText || "") + (el.getAttribute("aria-label") || "")));
          if (b) { b.click(); return true; }
          return false;
        })()`);
        console.log('AUDIO switch Inspo', switched);
        if (switched) {
          await sleep(500);
          try { await setSlider(cdp, 'Audio Influence', pkg.audio_influence || 22); } catch (e2) {
            console.log('AUDIO influence retry', e2.message);
          }
        }
      }
    } else if (compass.mode === 'hung' || compass.mode === 'hung-cancelled') {
      console.log('COMPASS giving up, prompt-only');
    }
  }

  if (pkg.duration) {
    await cdp.evaluate(`(() => {
      const setNative = (el, value) => {
        const proto = window.HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(proto, "value").set.call(el, value);
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
      };
      const dur = document.querySelector('input[aria-label="Duration"]') || [...document.querySelectorAll("input[type=number]")].find((el) => el.placeholder === "Auto");
      if (dur) setNative(dur, ${JSON.stringify(pkg.duration)});
    })()`);
  }

  const pre = await readState(cdp);
  console.log('PRE', JSON.stringify(pre));
  if (!String(pre.url || '').includes(`run=${RUN}`)) throw new Error('tab not on run=' + RUN + ' ' + pre.url);
  const firstLine = pkg.lyrics.trim().split('\n')[0].slice(0, 28);
  const titleOk = (pre.title || []).includes(pkg.title);
  const styleOk = (pre.style || '').startsWith(pkg.style.slice(0, 24));
  const lyricsOk = (pre.lyricsHead || '').includes(firstLine.slice(0, 20)) && pre.lyricsHas >= Math.min(80, pkg.lyrics.length - 20);
  const durationOk = !pkg.duration || String(pre.duration || '').includes(pkg.duration) || String(pre.duration || '') === pkg.duration;
  const weirdOk = Number(pre.weirdness) === Number(pkg.weirdness);
  const siOk = Number(pre.styleInf) === Number(pkg.style_influence);
  if (!titleOk || !styleOk || !lyricsOk || !durationOk || !weirdOk || !siOk || pre.createDisabled) {
    throw new Error('form not ready: ' + JSON.stringify({ titleOk, styleOk, lyricsOk, durationOk, weirdOk, siOk, firstLine, pre }));
  }
  const wantAudio = compass.mode === 'attached';
  if (wantAudio && !pre.audio) {
    console.log('COMPASS attached but condition missing; continuing prompt-only');
  }
  if (!wantAudio && pre.audio) {
    console.log('COMPASS leftover audio, attempting cancel');
    await cdp.evaluate(`(() => {
      const b = [...document.querySelectorAll("button")].find((el) => (el.innerText || "").trim() === "Cancel" || /remove audio/i.test(el.getAttribute("aria-label") || ""));
      if (b) b.click();
    })()`);
    await sleep(800);
  }

  cdp.network = [];
  await cdp.evaluate(`(() => {
    const b = document.querySelector('button[aria-label="Create song"]');
    if (!b) throw new Error('no Create song');
    if (b.disabled) throw new Error('Create song disabled');
    b.scrollIntoView({ block: "center" });
    b.click();
  })()`);

  let parsed = null;
  let hit = null;
  let bodyText = '';
  for (let i = 0; i < 50; i++) {
    await sleep(800);
    for (const n of cdp.network) {
      if (n._seen) continue;
      try {
        const body = await cdp.send('Network.getResponseBody', { requestId: n.requestId });
        let text = body.body || '';
        if (body.base64Encoded) text = Buffer.from(text, 'base64').toString('utf8');
        n._seen = true;
        n._text = text;
        const p = JSON.parse(text);
        if (n.status !== 200) throw new Error('generate ' + n.status + ' ' + text.slice(0, 400));
        if ((p.clips || []).some((c) => c.id)) {
          hit = n;
          parsed = p;
          bodyText = text;
          break;
        }
      } catch (e) {
        if (String(e.message).startsWith('generate ')) throw e;
      }
    }
    if (parsed) break;
  }
  if (!parsed) {
    const recovered = await cdp.evaluate(`(() => {
      const rows = [];
      for (const a of document.querySelectorAll("a[href*='/song/']")) {
        const id = (a.getAttribute('href') || '').match(/[0-9a-f-]{36}/i)?.[0];
        const title = (a.innerText || '').trim();
        if (id && title.includes(${JSON.stringify(pkg.title)})) rows.push({ id, title, status: 'recovered-from-library' });
      }
      return rows.slice(0, 2);
    })()`);
    if (recovered.length >= 2) {
      parsed = { id: null, clips: recovered };
      hit = { status: 200 };
      bodyText = JSON.stringify({ recovered });
      console.log('recovered from library', JSON.stringify(recovered));
    }
  }
  if (!parsed) throw new Error('no generate clips ' + bodyText.slice(0, 400));
  const clips = (parsed.clips || []).map((c) => ({ id: c.id, title: c.title, status: c.status }));
  const out = {
    id: pkg.id,
    identity: pkg.identity || null,
    title: pkg.title,
    hypothesis: pkg.hypothesis || null,
    batch: parsed.id,
    clips,
    clip_ids: clips.map((c) => c.id).filter(Boolean),
    status: hit.status,
    creditsBefore: pre.credits,
    url: pre.url,
    transport: 'playwright-cdp-page',
    compass,
    audio: pre.audio || null,
  };
  if (!out.clip_ids.length) throw new Error('empty clips ' + bodyText.slice(0, 400));
  fs.writeFileSync(resultPath, JSON.stringify(out, null, 2) + '\n');
  console.log('CREATE', JSON.stringify(out));
  await cdp.evaluate(`history.replaceState(null, "", "/create?wid=default&run=${RUN}")`).catch(() => {});
} finally {
  if (cdp) cdp.close();
  if (held) releaseLock();
}
process.exit(0);
